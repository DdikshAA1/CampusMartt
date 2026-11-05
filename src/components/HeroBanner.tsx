import React from 'react';
import {
  Sparkles,
  Search,
  ShieldCheck,
  RefreshCw,
  Gift,
  Handshake,
  Tag,
  Zap,
  PlusCircle,
} from 'lucide-react';
import { TransactionType, ProductCategory } from '../types';

interface HeroBannerProps {
  selectedTransactionType?: string;
  setSelectedTransactionType?: (type: string) => void;
  selectedCategory?: string;
  setSelectedCategory?: (category: string) => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  triggerAISearch?: () => void;
  onSearch?: (query: string) => void;
  onPostClick?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  selectedTransactionType = 'all',
  setSelectedTransactionType,
  selectedCategory = 'all',
  setSelectedCategory,
  searchQuery = '',
  setSearchQuery,
  triggerAISearch,
  onSearch,
  onPostClick,
}) => {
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

  const transactionTypes = [
    { id: 'all', label: 'All Listings', icon: Tag },
    { id: 'buy', label: 'Buy', icon: Tag },
    { id: 'rent', label: 'Rent', icon: RefreshCw },
    { id: 'exchange', label: 'Exchange', icon: Handshake },
    { id: 'donate', label: 'Free Donation', icon: Gift },
  ];

  const quickSearchPrompts = [
    'Second-hand laptop under ₹25,000',
    'Casio Scientific Calculator',
    'DSA books for 3rd year CSE',
    'Hostel chair near Block A',
    'Free Lab Coat Size M',
  ];

  return (
    <div className="relative text-white py-8 px-4 sm:px-6 lg:px-8 border-b border-white/5 overflow-hidden">
      {/* Immersive glowing background orb */}
      <div className="absolute -right-10 top-0 w-96 h-96 bg-indigo-500/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute left-10 bottom-0 w-80 h-80 bg-teal-500/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-6 relative z-10">
        {/* Banner Card */}
        <div className="relative bg-gradient-to-r from-indigo-600/20 via-slate-900/40 to-teal-600/20 border border-white/10 rounded-3xl p-6 sm:p-8 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl backdrop-blur-md">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 text-indigo-300 text-xs px-3.5 py-1 rounded-full font-medium">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Closed Verified Student Network</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Campus Peer-to-Peer Marketplace &{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                Student Hub
              </span>
            </h1>

            <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
              Buy, sell, rent, or exchange gear directly inside your hostel block or library. AI smart search matches items, notes, roommates, and teammates instantly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto">
            {onPostClick && (
              <button
                onClick={onPostClick}
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-teal-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/25 hover:from-indigo-400 hover:to-teal-400 transition-all text-xs sm:text-sm flex items-center justify-center space-x-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Post Item Now</span>
              </button>
            )}
            <button
              onClick={() => {
                const input = document.querySelector('input[type="text"]') as HTMLInputElement;
                if (input) input.focus();
              }}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/15 rounded-xl font-semibold transition-all text-xs sm:text-sm flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>Explore AI Search</span>
            </button>
          </div>
        </div>

        {/* Natural Language AI Search Box */}
        <div className="max-w-3xl mx-auto space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (triggerAISearch) triggerAISearch();
              else if (onSearch) onSearch(searchQuery);
            }}
            className="bg-white/5 p-2 rounded-2xl border border-white/10 shadow-xl flex flex-col sm:flex-row items-center gap-2 backdrop-blur-md"
          >
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery?.(e.target.value)}
                placeholder='AI Smart Search (e.g. "DSA books", "Scientific Calculator", "Block B Roommate")'
                className="w-full bg-[#0A0B10]/80 text-white text-sm placeholder-slate-500 rounded-xl pl-10 pr-3 py-2 border border-white/10 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-5 py-2 rounded-xl text-xs sm:text-sm flex items-center justify-center space-x-1.5 transition-all shadow-lg shadow-indigo-500/20 shrink-0"
            >
              <Zap className="w-4 h-4 text-cyan-300 fill-cyan-300" />
              <span>AI Search</span>
            </button>
          </form>

          {/* Quick AI search prompts */}
          <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none text-[11px] text-slate-400 py-1">
            <span className="font-semibold text-slate-300 shrink-0">Try AI Prompts:</span>
            {quickSearchPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => {
                  setSearchQuery?.(prompt);
                  if (triggerAISearch) triggerAISearch();
                  else if (onSearch) onSearch(prompt);
                }}
                className="bg-white/5 hover:bg-white/10 text-indigo-300 border border-white/10 px-2.5 py-1 rounded-full shrink-0 transition-all"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>

        {/* Transaction Type Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {transactionTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedTransactionType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => setSelectedTransactionType?.(type.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-2 transition-all ${
                  isSelected
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{type.label}</span>
              </button>
            );
          })}
        </div>

        {/* Categories Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory?.('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all ${
              selectedCategory === 'all'
                ? 'bg-white text-slate-950 font-bold shadow'
                : 'bg-white/5 hover:bg-white/10 text-slate-400 border border-white/5'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory?.(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-500/20'
                  : 'bg-white/5 hover:bg-white/10 text-slate-400 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
