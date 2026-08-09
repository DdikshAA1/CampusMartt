import React, { useState } from 'react';
import {
  X,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Upload,
  Plus,
  CheckCircle2,
  MapPin,
  Tag,
  DollarSign,
  Info,
} from 'lucide-react';
import { Product, ProductCategory, ProductCondition, TransactionType, User } from '../types';

interface CreateListingModalProps {
  currentUser: User;
  onClose: () => void;
  onSubmit: (newProduct: Product) => void;
}

export const CreateListingModal: React.FC<CreateListingModalProps> = ({
  currentUser,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Calculators');
  const [condition, setCondition] = useState<ProductCondition>('Like New');
  const [description, setDescription] = useState('');
  const [sellingPrice, setSellingPrice] = useState<number>(1000);
  const [rentPrice, setRentPrice] = useState<number>(0);
  const [rentPeriod, setRentPeriod] = useState<'day' | 'month' | 'semester'>('semester');
  const [exchangeTarget, setExchangeTarget] = useState('');
  const [pickupLocation, setPickupLocation] = useState('Central Library Ground Floor');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
  );

  const [transactionTypes, setTransactionTypes] = useState<TransactionType[]>(['buy', 'rent']);

  // AI loading states & responses
  const [isAiEstimatingPrice, setIsAiEstimatingPrice] = useState(false);
  const [aiPriceResult, setAiPriceResult] = useState<{
    minPrice: number;
    maxPrice: number;
    recommendedPrice: number;
    reasoning: string;
  } | null>(null);

  const [isCheckingFraud, setIsCheckingFraud] = useState(false);
  const [fraudResult, setFraudResult] = useState<{
    isSuspicious: boolean;
    riskScore: number;
    flags: string[];
    summary: string;
  } | null>(null);

  const categories: ProductCategory[] = [
    'Books',
    'Notes',
    'Electronics',
    'Laptops',
    'Mobile Phones',
    'Hostel Furniture',
    'Cycles',
    'Calculators',
    'Lab Coats',
    'Lab Equipment',
    'Sports Equipment',
    'Musical Instruments',
    'Fashion',
    'Stationery',
    'Miscellaneous',
  ];

  const campusLocations = [
    'Central Library Ground Floor',
    'Boys Hostel Block A Main Gate',
    'Hostel Block B Room Hall',
    'Girls Hostel 2 Common Room',
    'Student Activity Center (SAC)',
    'Central Canteen Lawn',
    'Mechanical Dept Block',
    'Sports Complex Gate',
  ];

  const toggleTransactionType = (type: TransactionType) => {
    if (transactionTypes.includes(type)) {
      if (transactionTypes.length > 1) {
        setTransactionTypes(transactionTypes.filter((t) => t !== type));
      }
    } else {
      setTransactionTypes([...transactionTypes, type]);
    }
  };

  // AI Price Estimation Trigger
  const handleAiPriceSuggest = async () => {
    if (!title) {
      alert('Please enter an item title first to run AI Price Estimation.');
      return;
    }

    setIsAiEstimatingPrice(true);
    try {
      const res = await fetch('/api/ai/smart-price', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          condition,
          description,
          originalPrice: sellingPrice || 2000,
        }),
      });

      const data = await res.json();
      if (data.recommendedPrice) {
        setAiPriceResult(data);
        setSellingPrice(data.recommendedPrice);
      }
    } catch (err) {
      console.error('AI Price Error:', err);
    } finally {
      setIsAiEstimatingPrice(false);
    }
  };

  // AI Fraud Check Trigger
  const handleAiFraudCheck = async () => {
    if (!title || !description) {
      alert('Please fill title and description before running AI Fraud Check.');
      return;
    }

    setIsCheckingFraud(true);
    try {
      const res = await fetch('/api/ai/fraud-detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          sellingPrice,
          description,
          sellerDepartment: currentUser.department,
        }),
      });

      const data = await res.json();
      setFraudResult(data);
    } catch (err) {
      console.error('Fraud check error:', err);
    } finally {
      setIsCheckingFraud(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      title,
      category,
      condition,
      description,
      sellingPrice: transactionTypes.includes('donate') ? 0 : Number(sellingPrice),
      rentPrice: transactionTypes.includes('rent') ? Number(rentPrice) : undefined,
      rentPeriod: transactionTypes.includes('rent') ? rentPeriod : undefined,
      transactionTypes,
      exchangeTarget: transactionTypes.includes('exchange') ? exchangeTarget : undefined,
      images: [imageUrl],
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerEmail: currentUser.email,
      sellerAvatar: currentUser.avatarUrl,
      sellerDepartment: currentUser.department,
      sellerRating: currentUser.rating,
      pickupLocation,
      isAvailable: true,
      isApproved: true,
      isFlaggedFraud: fraudResult?.isSuspicious || false,
      fraudReason: fraudResult?.summary,
      aiSuggestedPrice: aiPriceResult || undefined,
      tags: [category, condition, 'Campus verified'],
      createdAt: new Date().toISOString(),
      views: 1,
      likesCount: 0,
    };

    onSubmit(newProduct);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-2xl w-full text-slate-100 shadow-2xl relative my-auto overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Post an Item on CampusMart</h2>
              <p className="text-xs text-slate-400">Verified student-to-student marketplace</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[78vh] overflow-y-auto">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Product Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Casio FX-991EX Calculator / DSA Book 3rd Sem"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Category & Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ProductCondition)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="New">Brand New</option>
                <option value="Like New">Like New (Mint Condition)</option>
                <option value="Good">Good (Minor wear)</option>
                <option value="Fair">Fair (Fully functional)</option>
              </select>
            </div>
          </div>

          {/* Transaction Options checkboxes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Transaction Mode (Select all that apply)
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { type: 'buy', label: 'Sell / Buy' },
                { type: 'rent', label: 'Allow Renting' },
                { type: 'exchange', label: 'Allow Item Exchange' },
                { type: 'donate', label: 'Donate for Free' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.type}
                  onClick={() => toggleTransactionType(item.type as TransactionType)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    transactionTypes.includes(item.type as TransactionType)
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing fields */}
          <div className="p-4 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center space-x-1">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>Pricing & Smart AI Estimate</span>
              </span>

              <button
                type="button"
                onClick={handleAiPriceSuggest}
                disabled={isAiEstimatingPrice}
                className="bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-700/60 px-3 py-1 rounded-xl text-xs font-semibold flex items-center space-x-1 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isAiEstimatingPrice ? 'Estimating...' : 'AI Price Estimate'}</span>
              </button>
            </div>

            {aiPriceResult && (
              <div className="bg-indigo-900/30 p-3 rounded-xl border border-indigo-500/40 text-xs text-slate-200">
                <p className="font-bold text-emerald-400">
                  AI Fair Price Suggestion: ₹{aiPriceResult.recommendedPrice} (Range: ₹
                  {aiPriceResult.minPrice} - ₹{aiPriceResult.maxPrice})
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5">{aiPriceResult.reasoning}</p>
              </div>
            )}

            {!transactionTypes.includes('donate') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Selling Price (₹)
                  </label>
                  <input
                    type="number"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {transactionTypes.includes('rent') && (
                  <div>
                    <label className="block text-[11px] font-semibold text-amber-400 mb-1">
                      Rent Fee (₹ / {rentPeriod})
                    </label>
                    <div className="flex gap-1">
                      <input
                        type="number"
                        value={rentPrice}
                        onChange={(e) => setRentPrice(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                      <select
                        value={rentPeriod}
                        onChange={(e) =>
                          setRentPeriod(e.target.value as 'day' | 'month' | 'semester')
                        }
                        className="bg-slate-900 border border-slate-700 rounded-xl text-xs text-white px-2"
                      >
                        <option value="month">/mo</option>
                        <option value="semester">/sem</option>
                        <option value="day">/day</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            )}

            {transactionTypes.includes('exchange') && (
              <div>
                <label className="block text-[11px] font-semibold text-purple-300 mb-1">
                  What would you accept in exchange?
                </label>
                <input
                  type="text"
                  value={exchangeTarget}
                  onChange={(e) => setExchangeTarget(e.target.value)}
                  placeholder="e.g. Mechanical Keyboard, Gate CS Papers, Electric Kettle"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Pickup Location */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Campus Pickup Location
            </label>
            <select
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            >
              {campusLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Item Description & Notes
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mention age, usage history, included accessories, or reasons for selling..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Image URL / Simulator */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Image URL</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
            />
          </div>

          {/* AI Fraud Check Pre-submission */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleAiFraudCheck}
              disabled={isCheckingFraud}
              className="w-full bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/40 py-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{isCheckingFraud ? 'Scanning Listing...' : 'Run AI Fraud & Safety Scan'}</span>
            </button>

            {fraudResult && (
              <div
                className={`mt-2 p-3 rounded-xl border text-xs ${
                  fraudResult.isSuspicious
                    ? 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                    : 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                }`}
              >
                <p className="font-bold">
                  {fraudResult.isSuspicious
                    ? `⚠️ Suspicious Listing Flagged (Risk Score: ${fraudResult.riskScore}/100)`
                    : `✅ Verified Clean Listing (Safety Score: ${100 - fraudResult.riskScore}/100)`}
                </p>
                <p className="mt-1 text-[11px]">{fraudResult.summary}</p>
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg transition"
            >
              Post Item Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
