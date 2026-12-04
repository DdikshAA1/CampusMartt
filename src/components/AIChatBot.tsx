import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Sparkles,
  X,
  Send,
  Copy,
  Check,
  RotateCcw,
  Maximize2,
  Minimize2,
  BookOpen,
  Lightbulb,
  Code2,
  ShoppingBag,
  FileText,
  Zap,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { generateStudentAIResponse, AgentMode } from '../utils/campusAiEngine';

interface AIChatBotProps {
  onSearchCampus: (query: string) => void;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  mode?: AgentMode;
}

export const AIChatBot: React.FC<AIChatBotProps> = ({
  onSearchCampus: _onSearchCampus,
  isOpen: controlledIsOpen,
  onOpenChange,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  const setIsOpen = (open: boolean) => {
    setInternalIsOpen(open);
    onOpenChange?.(open);
  };

  const [isExpanded, setIsExpanded] = useState(false);
  const [activeMode, setActiveMode] = useState<AgentMode>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<string | null>(null);

  const initialGreeting: ChatMessage = {
    id: 'msg_welcome',
    sender: 'ai',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    mode: 'all',
    text: `### 👋 Hello and Welcome! I am CampusMart AI — Your University Copilot

It is my genuine pleasure to assist you with your academic coursework and campus life today. Here are the core areas I specialize in:

* 📚 **Assignments & Papers:** Structured essay outlines, formula derivations, and IEEE/APA citation assistance.
* 💡 **Project & Hackathon Ideas:** High-scoring capstone topics, modern tech stacks, and MVP architectures.
* 💻 **Code & Technical DSA:** Clean, syntax-highlighted code in Python/JS/C++, bug diagnosis, and Big-O analysis.
* 📝 **Exam Cheat Sheets:** High-yield semester recaps, key formula tables, and rapid study protocols.
* 🛒 **Campus Marketplace:** Fair secondhand valuations, safe library/canteen pickups, and roommate matching.

---
#### 💡 Suggested Questions to Get Started
Tap any question below to immediately ask:
* Would you like 3 innovative Hackathon project ideas using Next.js and Gemini?
* How can I outline an engineering term paper on Generative AI Ethics?
* Can you explain the Two-Pointer algorithmic technique in Python?
* What is a fair campus secondhand price for a Casio FX-991EX calculator?

How may I assist you with your studies or campus questions today? Please choose an inquiry above or type your question below!`,
  };

  const [messages, setMessages] = useState<ChatMessage[]>([initialGreeting]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  const modes: Array<{ id: AgentMode; label: string; icon: React.FC<{ className?: string }>; color: string }> = [
    { id: 'all', label: 'General', icon: Sparkles, color: 'text-zinc-700 bg-zinc-100 border-zinc-200' },
    { id: 'academic', label: 'Assignments', icon: BookOpen, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { id: 'ideas', label: 'Project Ideas', icon: Lightbulb, color: 'text-amber-700 bg-amber-50 border-amber-200' },
    { id: 'code', label: 'Code & DSA', icon: Code2, color: 'text-teal-700 bg-teal-50 border-teal-200' },
    { id: 'exam', label: 'Exam Prep', icon: FileText, color: 'text-rose-700 bg-rose-50 border-rose-200' },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag, color: 'text-zinc-700 bg-zinc-100 border-zinc-200' },
  ];

  const quickPrompts: Record<AgentMode, string[]> = {
    all: [
      '3 unique Hackathon project ideas using Next.js & AI',
      'How to write an academic literature review outline?',
      'Explain Dijkstra algorithm with time complexity',
      'Fair campus price for a Casio FX-991EX calculator?',
    ],
    academic: [
      'Outline an engineering term paper on AI Ethics',
      'Step-by-step methodology for differential equations',
      'How to structure an abstract for an IEEE paper',
      'Tips to improve clarity and flow in my essay',
    ],
    ideas: [
      '3 Hackathon ideas with MVP architecture & stack',
      'Final-year CS capstone project suggestions',
      'App concept for hostel laundry & dining',
      'Smart IoT campus sustainability project idea',
    ],
    code: [
      'Python & TypeScript Two-Sum with O(N) time',
      'Fix common React infinite re-render in useEffect',
      'Explain Dynamic Programming 0/1 Knapsack problem',
      'QuickSort vs MergeSort time complexity tradeoffs',
    ],
    exam: [
      '📋 Create a high-yield Operating Systems semester cheat sheet',
      '⏰ 30-Minute active recall study protocol before an exam',
      '🎯 5 must-know practice questions for Database Management (DBMS)',
      '⚡ Engineering Math: Fourier Series formula recap',
    ],
    marketplace: [
      '💰 Fair resale pricing rules for campus books & calculators',
      '📍 What are the safest meetup spots for college pickups?',
      '🚲 Essential checklist for buying a used bicycle on campus',
      '🛡️ How does the CampusMart QR pickup verification work?',
    ],
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard?.writeText?.(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCode = (codeKey: string, codeText: string) => {
    navigator.clipboard?.writeText?.(codeText);
    setCopiedCodeIdx(codeKey);
    setTimeout(() => setCopiedCodeIdx(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([initialGreeting]);
  };

  const handleSendPrompt = (promptText: string) => {
    if (isLoading) return;
    executeChat(promptText);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    executeChat(input);
  };

  const executeChat = async (userMsgText: string) => {
    const trimmed = userMsgText.trim();
    if (!trimmed) return;

    const userMessageObj: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: activeMode,
    };

    setMessages((prev) => [...prev, userMessageObj]);
    setInput('');
    setIsLoading(true);

    let aiReplyText = '';

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: activeMode,
          history: messages.slice(-8).map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            text: m.text,
          })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.text === 'string' && data.text.trim().length > 0) {
          aiReplyText = data.text.trim();
        }
      }
    } catch (networkErr) {
      console.warn('[CampusMart AI] Backend call bypassed, using Client Copilot Engine:', networkErr);
    }

    // Bulletproof: If backend returned error or is offline, generate high-yield Gemini-grade response locally
    if (!aiReplyText) {
      aiReplyText = generateStudentAIResponse(trimmed, activeMode, messages);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: activeMode,
      },
    ]);
    setIsLoading(false);
  };

  // Helper to parse and render styled markdown blocks, code containers, and interactive questions
  const renderFormattedContent = (content: string, msgId: string) => {
    // Normalize line breaks
    const normalized = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    // Robust split for triple backtick code fences
    const parts = normalized.split(/(```[\s\S]*?```)/g);

    return parts.map((part, partIndex) => {
      const trimmedPart = part.trim();

      // Robust Code block detection
      if (trimmedPart.startsWith('```') && trimmedPart.endsWith('```') && trimmedPart.length >= 6) {
        const inner = trimmedPart.slice(3, -3);
        const newlineIdx = inner.indexOf('\n');
        let lang = '';
        let codeBody = inner;

        if (newlineIdx !== -1) {
          const potentialLang = inner.slice(0, newlineIdx).trim();
          if (/^[a-zA-Z0-9_#+-]+$/.test(potentialLang)) {
            lang = potentialLang;
            codeBody = inner.slice(newlineIdx + 1);
          }
        }
        // Trim boundary newlines from code body
        codeBody = codeBody.replace(/^\n+|\n+$/g, '');

        const codeKey = `${msgId}_code_${partIndex}`;
        const isCopied = copiedCodeIdx === codeKey;

        return (
          <div key={partIndex} className="my-3 rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0a0e1a] shadow-xl text-xs font-mono">
            <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
              <span className="font-semibold text-cyan-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{lang || 'Code'}</span>
              </span>
              <button
                type="button"
                onClick={() => handleCopyCode(codeKey, codeBody)}
                className="inline-flex items-center space-x-1.5 text-slate-300 hover:text-white transition px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-slate-100 leading-relaxed font-mono selection:bg-indigo-600 bg-[#060a12] text-xs">
              <code>{codeBody}</code>
            </pre>
          </div>
        );
      }

      // Regular markdown text lines
      const textLines = part.split('\n');
      return (
        <div key={partIndex} className="space-y-1.5 leading-relaxed">
          {textLines.map((line, lineIdx) => {
            const trimmed = line.trim();
            if (!trimmed) return <div key={lineIdx} className="h-1.5" />;

            // Horizontal dividers
            if (trimmed === '---' || trimmed === '***' || trimmed === '___') {
              return <hr key={lineIdx} className="border-zinc-200 my-2.5" />;
            }

            // Headings
            if (trimmed.startsWith('#### ')) {
              const headingText = trimmed.replace('#### ', '');
              return (
                <h5 key={lineIdx} className="text-xs font-bold text-teal-800 mt-2.5 mb-1.5 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                  <span>{headingText}</span>
                </h5>
              );
            }
            if (trimmed.startsWith('### ')) {
              return (
                <h4 key={lineIdx} className="text-sm font-bold text-zinc-950 mt-3 mb-1.5 flex items-center space-x-1.5">
                  <span className="w-1 h-3.5 rounded-full bg-teal-700 inline-block mr-1"></span>
                  <span>{trimmed.replace('### ', '')}</span>
                </h4>
              );
            }
            if (trimmed.startsWith('## ')) {
              return (
                <h3 key={lineIdx} className="text-base font-bold text-zinc-950 mt-3 mb-1.5">
                  {trimmed.replace('## ', '')}
                </h3>
              );
            }

            // Interactive Question Chips (starts with bullet and ends with question mark or asks question)
            if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
              const rawBullet = trimmed.slice(2).trim();
              const isQuestion =
                rawBullet.endsWith('?') ||
                rawBullet.startsWith('Would you') ||
                rawBullet.startsWith('Can you') ||
                rawBullet.startsWith('How can') ||
                rawBullet.startsWith('What is');

              if (isQuestion) {
                const cleanPrompt = rawBullet.replace(/\*\*/g, '').replace(/`/g, '');
                return (
                  <button
                    key={lineIdx}
                    type="button"
                    onClick={() => handleSendPrompt(cleanPrompt)}
                    className="w-full text-left my-1.5 p-2.5 sm:p-3 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-300 text-zinc-800 hover:text-zinc-950 transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center space-x-2.5 flex-1 pr-2">
                      <div className="w-6 h-6 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <HelpCircle className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs sm:text-[13px] font-medium leading-snug">
                        {renderInlineStyles(rawBullet)}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                );
              }

              // Standard bullet point
              return (
                <div key={lineIdx} className="flex items-start space-x-2 pl-1.5">
                  <span className="text-teal-700 mt-1 shrink-0 text-sm leading-none">•</span>
                  <div className="flex-1 text-zinc-700">{renderInlineStyles(rawBullet)}</div>
                </div>
              );
            }

            // Numbered items (e.g. "1. ")
            const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
            if (numMatch) {
              return (
                <div key={lineIdx} className="flex items-start space-x-2 pl-1.5">
                  <span className="text-teal-700 font-bold text-xs shrink-0 mt-0.5">{numMatch[1]}.</span>
                  <div className="flex-1 text-zinc-700">{renderInlineStyles(numMatch[2])}</div>
                </div>
              );
            }

            // Blockquote
            if (trimmed.startsWith('> ')) {
              return (
                <blockquote key={lineIdx} className="pl-3 py-1 my-1.5 border-l-2 border-teal-600 text-zinc-600 italic text-xs bg-zinc-50 rounded-r-lg">
                  {renderInlineStyles(trimmed.slice(2))}
                </blockquote>
              );
            }

            return <p key={lineIdx} className="text-zinc-700">{renderInlineStyles(line)}</p>;
          })}
        </div>
      );
    });
  };

  // Helper for inline bold, italic, and inline code formatting
  const renderInlineStyles = (raw: string) => {
    // Replace **bold**
    const boldParts = raw.split(/(\*\*.*?\*\*)/g);
    return boldParts.map((bPart, bIdx) => {
      if (bPart.startsWith('**') && bPart.endsWith('**')) {
        return (
          <strong key={bIdx} className="font-semibold text-zinc-950">
            {bPart.slice(2, -2)}
          </strong>
        );
      }

      // Replace `inline code`
      const codeParts = bPart.split(/(`.*?`)/g);
      return codeParts.map((cPart, cIdx) => {
        if (cPart.startsWith('`') && cPart.endsWith('`')) {
          return (
            <code key={cIdx} className="bg-zinc-100 text-zinc-900 px-1.5 py-0.5 rounded text-[11px] font-mono border border-zinc-200">
              {cPart.slice(1, -1)}
            </code>
          );
        }
        return cPart;
      });
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-3 rounded-full shadow-lg flex items-center space-x-2 transition-colors border border-zinc-700 cursor-pointer"
          title="Open Campus Helper"
        >
          <Bot className="w-5 h-5 text-white" />
          <span className="hidden sm:inline text-xs font-semibold tracking-tight">Campus Helper</span>
        </button>
      )}

      {/* Expanded AI Copilot Interface */}
      {isOpen && (
        <div
          className={`bg-white border border-zinc-200 rounded-2xl flex flex-col shadow-2xl overflow-hidden transition-all duration-200 ${
            isExpanded
              ? 'w-[95vw] sm:w-[820px] h-[85vh] max-h-[820px] fixed bottom-4 right-4 sm:bottom-6 sm:right-6'
              : 'w-[92vw] sm:w-[440px] h-[580px] max-h-[88vh]'
          }`}
        >
          {/* Top Brand Bar */}
          <div className="px-4 py-3 bg-white border-b border-zinc-200 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-sm text-zinc-950">Campus Helper</h3>
                  <span className="bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-medium px-1.5 py-0.5 rounded">
                    Student Guide
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500">Study support, coding &amp; campus marketplace</p>
              </div>
            </div>

            {/* Window Controls */}
            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={handleClearChat}
                className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-950 transition cursor-pointer"
                title="Start New Chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-950 transition cursor-pointer"
                title={isExpanded ? 'Collapse View' : 'Expand Workspace'}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-950 transition cursor-pointer"
                title="Close Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mode Selector Pill Bar */}
          <div className="px-3 py-2 bg-zinc-50 border-b border-zinc-200 flex items-center space-x-1.5 overflow-x-auto scrollbar-none shrink-0">
            {modes.map((mode) => {
              const IconComp = mode.icon;
              const isActive = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1.5 shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-zinc-900 text-white'
                      : 'bg-white hover:bg-zinc-100 text-zinc-600 hover:text-zinc-950 border border-zinc-200'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-3.5 sm:p-5 overflow-y-auto space-y-4 bg-zinc-50/70 text-xs sm:text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`group relative rounded-2xl p-4 max-w-[88%] leading-relaxed shadow-xs ${
                    m.sender === 'user'
                      ? 'bg-zinc-900 text-white rounded-br-xs'
                      : 'bg-white text-zinc-800 border border-zinc-200 rounded-bl-xs'
                  }`}
                >
                  {/* Message Content */}
                  <div className={`space-y-1 ${m.sender === 'user' ? '[&_p]:text-white' : ''}`}>
                    {renderFormattedContent(m.text, m.id)}
                  </div>

                  {/* Message Bottom Action Tray */}
                  <div
                    className={`flex items-center justify-between pt-2.5 mt-2 border-t text-[10px] ${
                      m.sender === 'user'
                        ? 'border-white/15 text-zinc-300'
                        : 'border-zinc-100 text-zinc-400'
                    }`}
                  >
                    <span className="font-mono">{m.timestamp}</span>

                    {m.sender === 'ai' && (
                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => handleCopyText(m.id, m.text)}
                          className="inline-flex items-center space-x-1 hover:text-zinc-900 transition px-2 py-0.5 rounded bg-zinc-100 hover:bg-zinc-200 text-zinc-600 cursor-pointer"
                          title="Copy Full Response"
                        >
                          {copiedId === m.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-700 font-semibold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-2.5 text-zinc-500 text-xs bg-white p-3 rounded-xl border border-zinc-200 w-fit shadow-xs">
                <Sparkles className="w-4 h-4 animate-spin text-teal-700" />
                <span className="text-zinc-700 font-medium">Drafting response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Suggestions Tray */}
          <div className="px-3 py-2 bg-white border-t border-zinc-200 flex items-center space-x-2 overflow-x-auto scrollbar-none shrink-0">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider shrink-0 flex items-center space-x-1">
              <Zap className="w-3 h-3 text-amber-500" />
              <span>Suggestions:</span>
            </span>
            {quickPrompts[activeMode].map((prompt, pIdx) => (
              <button
                key={pIdx}
                type="button"
                onClick={() => handleSendPrompt(prompt)}
                disabled={isLoading}
                className="bg-zinc-50 hover:bg-zinc-100 text-zinc-700 hover:text-zinc-950 border border-zinc-200 text-[11px] px-3 py-1 rounded-full whitespace-nowrap transition-all shrink-0 font-medium flex items-center space-x-1 cursor-pointer"
              >
                <span>{prompt}</span>
                <ArrowRight className="w-3 h-3 text-zinc-400" />
              </button>
            ))}
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 sm:p-3.5 bg-white border-t border-zinc-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                activeMode === 'academic'
                  ? 'Ask for essay outline, formula breakdown, or concept explanation...'
                  : activeMode === 'ideas'
                  ? 'Ask for Hackathon ideas, capstone projects, or tech stacks...'
                  : activeMode === 'code'
                  ? 'Paste code to debug, or ask for DSA algorithms in Python/JS/C++...'
                  : activeMode === 'exam'
                  ? 'Ask for high-yield exam cheat sheets or practice questions...'
                  : activeMode === 'marketplace'
                  ? 'Ask about fair prices, calculators, textbooks, or roommate match...'
                  : 'Ask anything about assignments, project ideas, code, or campus...'
              }
              className="flex-1 bg-zinc-100 focus:bg-white text-xs sm:text-sm text-zinc-900 placeholder-zinc-500 rounded-xl px-4 py-2.5 border border-transparent focus:border-zinc-300 focus:outline-none transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-white p-2.5 sm:px-4 sm:py-2.5 rounded-xl transition-colors flex items-center space-x-1 font-medium text-xs shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
