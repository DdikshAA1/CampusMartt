import React from 'react';
import { ShieldCheck, Plus, MessageCircleQuestion } from 'lucide-react';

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
  onOpenAIChat?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onPostClick,
  onOpenAIChat,
}) => {
  return (
    <section className="bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
            <span>Verified Campus Exchange • Zero Fees</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
            Buy, rent &amp; pass gear on across campus.
          </h1>

          <p className="text-sm text-zinc-600 leading-relaxed">
            Trade textbooks, scientific calculators, cycles, and dorm essentials directly with verified students—meet safely at the Library, Canteen, or SAC.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {onOpenAIChat && (
            <button
              onClick={onOpenAIChat}
              className="px-4 py-2 bg-white hover:bg-zinc-50 text-zinc-700 border border-zinc-300 rounded-lg font-medium text-sm flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <MessageCircleQuestion className="w-4 h-4 text-teal-700" />
              <span>Ask Campus Helper</span>
            </button>
          )}
          {onPostClick && (
            <button
              onClick={onPostClick}
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg font-medium text-sm flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>List an Item</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
