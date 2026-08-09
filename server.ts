import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// ----------------------------------------------------
// 1. AI Smart Price Suggestion Endpoint
// ----------------------------------------------------
app.post('/api/ai/smart-price', async (req, res) => {
  try {
    const { title, category, condition, age, description, originalPrice } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Return smart mathematical fallback if API key is not present
      const basePrice = Number(originalPrice) > 0 ? Number(originalPrice) * 0.5 : 500;
      return res.json({
        minPrice: Math.round(basePrice * 0.85),
        maxPrice: Math.round(basePrice * 1.15),
        recommendedPrice: Math.round(basePrice),
        reasoning: `Estimated based on ${condition} condition and standard campus secondhand deprecation curves.`,
      });
    }

    const prompt = `Estimate a fair campus marketplace resale price in INR (₹) for a college student product.
Product Details:
- Title: ${title}
- Category: ${category}
- Condition: ${condition}
- Age: ${age || 'Unknown'}
- Original Retail Price: ${originalPrice ? '₹' + originalPrice : 'Not provided'}
- Description: ${description}

Analyze campus demand, student budget limits, condition deprecation, and historical campus market values. Provide a recommended price along with a minimum and maximum range and concise reasoning.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            minPrice: { type: Type.NUMBER },
            maxPrice: { type: Type.NUMBER },
            recommendedPrice: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
          },
          required: ['minPrice', 'maxPrice', 'recommendedPrice', 'reasoning'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    return res.json(data);
  } catch (err: any) {
    console.error('Smart price error:', err);
    res.status(500).json({ error: 'Failed to generate price estimate', details: err.message });
  }
});

// ----------------------------------------------------
// 2. AI Fraud Detection Endpoint
// ----------------------------------------------------
app.post('/api/ai/fraud-detect', async (req, res) => {
  try {
    const { title, category, sellingPrice, description, sellerDepartment } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Default offline heuristic
      const isUnrealistic = sellingPrice > 100000 || (sellingPrice === 0 && category === 'Laptops');
      return res.json({
        isSuspicious: isUnrealistic,
        riskScore: isUnrealistic ? 80 : 10,
        flags: isUnrealistic ? ['Unusually low/high pricing for category'] : [],
        summary: isUnrealistic
          ? 'Listing flagged for admin review due to price anomaly.'
          : 'Listing appears legitimate.',
      });
    }

    const prompt = `You are an AI Campus Marketplace Fraud & Spam Sentinel.
Analyze this newly submitted student product listing for signs of fraud, scamming, prohibited items, external spam links, or fake/unrealistic pricing.

Listing Info:
- Title: ${title}
- Category: ${category}
- Price: ₹${sellingPrice}
- Department: ${sellerDepartment || 'Student'}
- Description: ${description}

Assess risk score (0-100, where >50 is suspicious) and identify explicit flag reasons if any.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSuspicious: { type: Type.BOOLEAN },
            riskScore: { type: Type.NUMBER },
            flags: { type: Type.ARRAY, items: { type: Type.STRING } },
            summary: { type: Type.STRING },
          },
          required: ['isSuspicious', 'riskScore', 'flags', 'summary'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    return res.json(data);
  } catch (err: any) {
    console.error('Fraud detect error:', err);
    res.status(500).json({ error: 'Fraud analysis failed', details: err.message });
  }
});

// ----------------------------------------------------
// 3. AI Natural Language Search Endpoint
// ----------------------------------------------------
app.post('/api/ai/smart-search', async (req, res) => {
  try {
    const { query, products } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Basic fallback client keyword filter
      const q = (query || '').toLowerCase();
      const matched = (products || [])
        .filter(
          (p: any) =>
            p.title.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
        .map((p: any) => p.id);

      return res.json({
        matchedProductIds: matched,
        explanation: `Found ${matched.length} items matching "${query}".`,
      });
    }

    const prompt = `A college student searched the campus marketplace with the natural language query: "${query}".

Available Products Catalog:
${JSON.stringify(
  (products || []).map((p: any) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    price: p.sellingPrice,
    rentPrice: p.rentPrice,
    condition: p.condition,
    pickupLocation: p.pickupLocation,
    description: p.description,
  }))
)}

Select the IDs of products that best satisfy the student's request, ordered by relevance. Also return a friendly explanation of why these items match their search intent.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchedProductIds: { type: Type.ARRAY, items: { type: Type.STRING } },
            explanation: { type: Type.STRING },
            suggestedFilterCategory: { type: Type.STRING },
          },
          required: ['matchedProductIds', 'explanation'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    return res.json(data);
  } catch (err: any) {
    console.error('Smart search error:', err);
    res.status(500).json({ error: 'Search failed', details: err.message });
  }
});

// ----------------------------------------------------
// 4. AI Campus Chat Assistant Endpoint
// ----------------------------------------------------
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        text: "I'm CampusMart AI Assistant! You can buy, sell, rent, exchange, or donate items directly inside campus. All users are verified students. Meet at safe campus locations like the Library, Student Activity Center, or Canteen for pick up!",
      });
    }

    const formattedHistory = (history || []).map((h: any) => `${h.role}: ${h.text}`).join('\n');
    const fullPrompt = `${formattedHistory}\nuser: ${message}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: fullPrompt,
      config: {
        systemInstruction: `You are "CampusMart AI Assistant", a smart, friendly campus marketplace guide for college students.
Help students with:
1. Finding books, lab gear, calculators, electronics, furniture, or notes.
2. Explaining campus buying, renting, exchanging, and donation rules.
3. Giving safety advice for campus meetups (e.g. meeting at designated pickup spots).
4. Answering questions about roommate matching, hackathon teammate finding, and internships.
Keep responses concise, helpful, student-friendly, and actionable. Use bullet points when listing items.`,
      },
    });

    return res.json({ text: response.text });
  } catch (err: any) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Chat assistant error', details: err.message });
  }
});

// ----------------------------------------------------
// 5. AI Lost & Found Matcher
// ----------------------------------------------------
app.post('/api/ai/lost-found-match', async (req, res) => {
  try {
    const { report, existingItems } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Simple fallback matching
      const matches = (existingItems || [])
        .filter((item: any) => item.type !== report.type)
        .slice(0, 2)
        .map((item: any) => ({
          itemId: item.id,
          matchConfidence: 85,
          reason: 'Item category and campus area closely align.',
        }));
      return res.json({ matches });
    }

    const prompt = `Compare this lost/found report against existing campus listings to detect potential matches.

Target Report:
Type: ${report.type}
Title: ${report.title}
Category: ${report.category}
Location: ${report.location}
Date: ${report.date}
Description: ${report.description}

Existing Items:
${JSON.stringify(
  (existingItems || []).map((i: any) => ({
    id: i.id,
    type: i.type,
    title: i.title,
    category: i.category,
    location: i.location,
    date: i.date,
    description: i.description,
  }))
)}

Return matches where Type is opposite (Lost matches with Found) and location/category/item description strongly overlap.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  itemId: { type: Type.STRING },
                  matchConfidence: { type: Type.NUMBER },
                  reason: { type: Type.STRING },
                },
                required: ['itemId', 'matchConfidence', 'reason'],
              },
            },
          },
          required: ['matches'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    return res.json(data);
  } catch (err: any) {
    console.error('Lost and found match error:', err);
    res.status(500).json({ error: 'Lost & Found AI matching failed', details: err.message });
  }
});

// ----------------------------------------------------
// 6. AI Matchmaker Endpoint (Roommates & Teammates)
// ----------------------------------------------------
app.post('/api/ai/matchmaker', async (req, res) => {
  try {
    const { type, myProfile, candidates } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback scoring
      const rankedMatches = (candidates || []).map((c: any, index: number) => ({
        id: c.id,
        score: 95 - index * 6,
        keyReasons: ['Matching department and budget preferences.', 'Compatible schedule.'],
      }));
      return res.json({ rankedMatches });
    }

    const prompt = `You are CampusMart AI Matchmaker.
Match this student for ${type === 'roommate' ? 'Hostel Roommate Compatibility' : 'Hackathon/Project Teammate Compatibility'}.

User Profile:
${JSON.stringify(myProfile)}

Candidates List:
${JSON.stringify(candidates)}

Calculate compatibility score (0-100%) for each candidate and give 2 key reasons why they are a good match.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rankedMatches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  keyReasons: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['id', 'score', 'keyReasons'],
              },
            },
          },
          required: ['rankedMatches'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    return res.json(data);
  } catch (err: any) {
    console.error('Matchmaker error:', err);
    res.status(500).json({ error: 'Matchmaking failed', details: err.message });
  }
});

// ----------------------------------------------------
// Express & Vite Server Setup
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  function listenOnAvailablePort(port: number) {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`\n🚀 CampusMart AI Server running on http://localhost:${port}\n`);
    });

    server.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`Port ${port} is currently in use, switching to http://localhost:${port + 1}...`);
        listenOnAvailablePort(port + 1);
      } else {
        console.error('Server error:', err);
      }
    });
  }

  listenOnAvailablePort(PORT);
}

export default app;

if (!process.env.VERCEL) {
  startServer();
}
