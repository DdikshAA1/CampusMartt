import React, { useState } from 'react';
import {
  Users,
  Moon,
  Sun,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Home,
  Clock,
  DollarSign,
  Plus,
  Heart,
  X,
} from 'lucide-react';
import { RoommateProfile, User } from '../types';

interface RoommateFinderProps {
  roommates: RoommateProfile[];
  currentUser: User;
  onOpenChat: (studentId: string) => void;
}

export const RoommateFinder: React.FC<RoommateFinderProps> = ({
  roommates,
  currentUser,
  onOpenChat,
}) => {
  const [profiles, setProfiles] = useState<RoommateProfile[]>(roommates);
  const [isAiMatching, setIsAiMatching] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Profile Form state
  const [hostelPreference, setHostelPreference] = useState('Hostel Block B or 2BHK Flat');
  const [budgetRange, setBudgetRange] = useState('₹4,000 - ₹6,000 / month');
  const [sleepSchedule, setSleepSchedule] = useState<'Early Bird' | 'Night Owl' | 'Flexible'>(
    'Night Owl'
  );
  const [studyHabits, setStudyHabits] = useState<
    'Quiet / Library' | 'Group Study' | 'Music while studying'
  >('Quiet / Library');
  const [cleanliness, setCleanliness] = useState<'Neat Freak' | 'Moderate' | 'Casual'>('Neat Freak');
  const [foodPreference, setFoodPreference] = useState<'Veg' | 'Non-Veg' | 'Eggetarian' | 'Vegan'>(
    'Veg'
  );
  const [smokingPreference, setSmokingPreference] = useState<'Non-Smoker' | 'Occasional'>(
    'Non-Smoker'
  );
  const [bio, setBio] = useState(
    'Looking for a quiet, clean hostel roommate who respects exam study schedules.'
  );

  // Run AI Roommate Compatibility Engine
  const handleAiMatchmaker = async () => {
    setIsAiMatching(true);
    try {
      const myProfile = {
        department: currentUser.department,
        semester: currentUser.semester,
        hostelPreference,
        budgetRange,
        sleepSchedule,
        cleanliness,
        studyHabits,
        foodPreference,
        smokingPreference,
      };

      const res = await fetch('/api/ai/matchmaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'roommate',
          myProfile,
          candidates: profiles,
        }),
      });

      const data = await res.json();
      if (data.rankedMatches) {
        const updated = profiles.map((p) => {
          const match = data.rankedMatches.find((m: any) => m.id === p.id);
          return {
            ...p,
            matchScore: match ? match.score : p.matchScore,
          };
        });
        setProfiles(
          updated.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
        );
      }
    } catch (err) {
      console.error('Roommate match error:', err);
    } finally {
      setIsAiMatching(false);
    }
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const newProfile: RoommateProfile = {
      id: `rm_${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentAvatar: currentUser.avatarUrl,
      department: currentUser.department,
      semester: currentUser.semester,
      hostelPreference,
      budgetRange,
      sleepSchedule,
      studyHabits,
      cleanliness,
      foodPreference,
      smokingPreference,
      bio,
      lookingForRoomIn: hostelPreference,
      matchScore: 95,
    };

    setProfiles([newProfile, ...profiles]);
    setShowProfileModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-indigo-900 rounded-3xl p-6 sm:p-8 border border-teal-500/30 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full text-xs font-semibold border border-teal-500/40">
            <Users className="w-3.5 h-3.5" />
            <span>AI Roommate Compatibility Matching</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Find Your Ideal Campus Roommate
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Match based on hostel blocks, sleep schedules, cleanliness habits, budget range, and food preferences.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleAiMatchmaker}
            disabled={isAiMatching}
            className="bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/50 text-indigo-200 font-bold px-4 py-3 rounded-2xl text-xs sm:text-sm flex items-center space-x-2 shadow transition"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>{isAiMatching ? 'Matching...' : 'Run AI Compatibility Engine'}</span>
          </button>

          <button
            onClick={() => setShowProfileModal(true)}
            className="bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white font-bold px-5 py-3 rounded-2xl text-xs sm:text-sm flex items-center space-x-2 shadow-lg transition"
          >
            <Plus className="w-4 h-4" />
            <span>Setup My Profile</span>
          </button>
        </div>
      </div>

      {/* Roommates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {profiles.map((item) => (
          <div
            key={item.id}
            className="bg-slate-800/90 rounded-2xl border border-slate-700/80 hover:border-teal-500/60 p-6 space-y-4 shadow-md hover:shadow-xl transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={item.studentAvatar}
                    alt={item.studentName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-teal-500"
                  />
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <h3 className="font-bold text-base text-white">{item.studentName}</h3>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-xs text-teal-300">
                      {item.department} • {item.semester}
                    </p>
                  </div>
                </div>

                {item.matchScore && (
                  <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-3 py-1 rounded-xl text-center">
                    <p className="text-xs font-black">{item.matchScore}%</p>
                    <p className="text-[9px] font-semibold">AI Match</p>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-950/40 p-3 rounded-xl border border-slate-800">
                "{item.bio}"
              </p>

              {/* Preference Badges Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-700/60 flex items-center space-x-2">
                  <Home className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-slate-400">Hostel / Location</p>
                    <p className="font-semibold text-white truncate">{item.hostelPreference}</p>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-700/60 flex items-center space-x-2">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-slate-400">Budget Range</p>
                    <p className="font-semibold text-white truncate">{item.budgetRange}</p>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-700/60 flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-slate-400">Sleep Schedule</p>
                    <p className="font-semibold text-white truncate">{item.sleepSchedule}</p>
                  </div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-700/60 flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-slate-400">Cleanliness</p>
                    <p className="font-semibold text-white truncate">{item.cleanliness}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-400">{item.foodPreference} • {item.smokingPreference}</span>

              <button
                onClick={() => onOpenChat(item.studentId)}
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Connect & Chat</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Setup Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl relative">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-4">Setup Roommate Profile</h3>

            <form onSubmit={handleCreateProfile} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Hostel Preference</label>
                <input
                  type="text"
                  value={hostelPreference}
                  onChange={(e) => setHostelPreference(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Monthly Budget</label>
                <input
                  type="text"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Sleep Schedule</label>
                  <select
                    value={sleepSchedule}
                    onChange={(e) => setSleepSchedule(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                  >
                    <option value="Early Bird">Early Bird</option>
                    <option value="Night Owl">Night Owl</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Cleanliness</label>
                  <select
                    value={cleanliness}
                    onChange={(e) => setCleanliness(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                  >
                    <option value="Neat Freak">Neat Freak</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Casual">Casual</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Short Bio</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="px-4 py-2 text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
