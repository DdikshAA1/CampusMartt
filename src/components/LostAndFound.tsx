import React, { useState } from 'react';
import {
  HelpCircle,
  MapPin,
  Clock,
  Sparkles,
  Plus,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  Search,
  X,
  FileText,
} from 'lucide-react';
import { LostFoundItem, User } from '../types';

interface LostAndFoundProps {
  items: LostFoundItem[];
  currentUser: User;
  onReportItem: (newItem: LostFoundItem) => void;
}

export const LostAndFound: React.FC<LostAndFoundProps> = ({
  items,
  currentUser,
  onReportItem,
}) => {
  const [filterType, setFilterType] = useState<'All' | 'Lost' | 'Found'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);

  // AI Matching state
  const [isAiMatching, setIsAiMatching] = useState(false);
  const [aiMatchResults, setAiMatchResults] = useState<
    Array<{ itemId: string; matchConfidence: number; reason: string }>
  >([]);

  // Report Form state
  const [reportType, setReportType] = useState<'Lost' | 'Found'>('Lost');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal Belongings');
  const [location, setLocation] = useState('Central Canteen');
  const [date, setDate] = useState('Today');
  const [description, setDescription] = useState('');
  const [contactPhone, setContactPhone] = useState(currentUser.phone || '+91 98765 43210');

  const filtered = items.filter((item) => {
    const matchesType = filterType === 'All' || item.type === filterType;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  // AI Auto Match lost vs found items
  const handleRunAiMatch = async (report: LostFoundItem) => {
    setIsAiMatching(true);
    try {
      const res = await fetch('/api/ai/lost-found-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report,
          existingItems: items,
        }),
      });

      const data = await res.json();
      if (data.matches) {
        setAiMatchResults(data.matches);
      }
    } catch (err) {
      console.error('AI match error:', err);
    } finally {
      setIsAiMatching(false);
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newItem: LostFoundItem = {
      id: `lf_${Date.now()}`,
      type: reportType,
      title,
      category,
      description,
      location,
      date,
      contactName: currentUser.name,
      contactEmail: currentUser.email,
      contactPhone,
      imageUrl:
        'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
      status: 'Open',
      createdAt: new Date().toISOString(),
    };

    onReportItem(newItem);
    setShowReportModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-900 via-slate-900 to-rose-900 rounded-3xl p-6 sm:p-8 border border-amber-500/30 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold border border-amber-500/40">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Campus Recovery & Lost Item Matching</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Campus Lost & Found Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Lost a wallet, ID card, earbuds, or keys? Report it instantly. AI matches lost descriptions against items found across campus.
          </p>
        </div>

        <button
          onClick={() => setShowReportModal(true)}
          className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold px-5 py-3 rounded-2xl text-xs sm:text-sm flex items-center space-x-2 shadow-lg shrink-0 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Report Lost / Found Item</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lost or found items by keyword or location..."
            className="w-full bg-slate-900 text-sm text-white rounded-xl pl-9 pr-3 py-2 border border-slate-700 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex space-x-1 shrink-0">
          {(['All', 'Lost', 'Found'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                filterType === type
                  ? type === 'Lost'
                    ? 'bg-rose-600 text-white'
                    : type === 'Found'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-700'
              }`}
            >
              {type} Items
            </button>
          ))}
        </div>
      </div>

      {/* AI Match Notification Overlay */}
      {aiMatchResults.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-950 to-slate-900 border border-indigo-500/50 p-4 rounded-2xl text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-cyan-300 flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>AI Matching Results ({aiMatchResults.length} Possible Matches Found)</span>
            </span>
            <button
              onClick={() => setAiMatchResults([])}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {aiMatchResults.map((m) => {
              const matchedItem = items.find((i) => i.id === m.itemId);
              if (!matchedItem) return null;
              return (
                <div
                  key={m.itemId}
                  className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold text-white">{matchedItem.title}</p>
                    <p className="text-[11px] text-emerald-400 font-medium">
                      Match Confidence: {m.matchConfidence}%
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{m.reason}</p>
                  </div>
                  <a
                    href={`tel:${matchedItem.contactPhone}`}
                    className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg"
                  >
                    Call
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-slate-800/90 rounded-2xl border border-slate-700/80 hover:border-amber-500/60 p-5 space-y-4 shadow-md hover:shadow-xl transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md border ${
                    item.type === 'Lost'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}
                >
                  {item.type.toUpperCase()}
                </span>

                <span className="text-[11px] text-slate-400 font-medium">{item.date}</span>
              </div>

              <h3 className="font-bold text-base text-white">{item.title}</h3>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {item.description}
              </p>

              <div className="space-y-1 text-xs text-slate-300 pt-1">
                <div className="flex items-center space-x-1.5 text-amber-300">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <span className="font-semibold text-slate-200">Contact:</span>
                  <span>
                    {item.contactName} ({item.contactPhone})
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center gap-2">
              <button
                onClick={() => handleRunAiMatch(item)}
                disabled={isAiMatching}
                className="flex-1 bg-indigo-950 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-200 text-xs font-semibold py-2 rounded-xl transition flex items-center justify-center space-x-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isAiMatching ? 'Matching...' : 'AI Auto-Match'}</span>
              </button>

              <a
                href={`mailto:${item.contactEmail}`}
                className="bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition flex items-center justify-center space-x-1 shadow"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Owner</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl relative">
            <button
              onClick={() => setShowReportModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-4">Report Lost / Found Item</h3>

            <form onSubmit={handleReportSubmit} className="space-y-3 text-xs">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setReportType('Lost')}
                  className={`flex-1 py-2 font-bold rounded-xl border transition ${
                    reportType === 'Lost'
                      ? 'bg-rose-600 border-rose-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  I Lost Something
                </button>
                <button
                  type="button"
                  onClick={() => setReportType('Found')}
                  className={`flex-1 py-2 font-bold rounded-xl border transition ${
                    reportType === 'Found'
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  I Found Something
                </button>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Item Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Boat Airdopes Black Case / Fastrack Wallet"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Campus Location *</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Central Library 2nd Floor / Canteen"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Distinct markings, contents, exact time..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2 text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
