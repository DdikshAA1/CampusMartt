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
      <div className="border-b border-zinc-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-teal-50 text-teal-800 px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-200">
            <Users className="w-3.5 h-3.5" />
            <span>Compatibility Matching</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Find a Campus Roommate
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            Match based on hostel blocks, sleep schedules, cleanliness habits, budget range, and study preferences.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={handleAiMatchmaker}
            disabled={isAiMatching}
            className="bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-800 font-medium px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-teal-700" />
            <span>{isAiMatching ? 'Matching...' : 'Run Matchmaker'}</span>
          </button>

          <button
            onClick={() => setShowProfileModal(true)}
            className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 transition-colors cursor-pointer"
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
            className="bg-white rounded-2xl border border-zinc-200 hover:border-zinc-300 p-6 space-y-4 shadow-md hover:shadow-xl transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={item.studentAvatar}
                    alt={item.studentName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-zinc-900"
                  />
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <h3 className="font-bold text-base text-zinc-900">{item.studentName}</h3>
                      <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    </div>
                    <p className="text-xs text-teal-800">
                      {item.department} • {item.semester}
                    </p>
                  </div>
                </div>

                {item.matchScore && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 rounded-xl text-center">
                    <p className="text-xs font-black">{item.matchScore}%</p>
                    <p className="text-[9px] font-semibold">AI Match</p>
                  </div>
                )}
              </div>

              <p className="text-xs text-zinc-600 leading-relaxed italic bg-zinc-50 p-3 rounded-xl border border-zinc-200">
                "{item.bio}"
              </p>

              {/* Preference Badges Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="bg-white p-2.5 rounded-xl border border-zinc-200 flex items-center space-x-2">
                  <Home className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-zinc-500">Hostel / Location</p>
                    <p className="font-semibold text-zinc-900 truncate">{item.hostelPreference}</p>
                  </div>
                </div>

                <div className="bg-white p-2.5 rounded-xl border border-zinc-200 flex items-center space-x-2">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-zinc-500">Budget Range</p>
                    <p className="font-semibold text-zinc-900 truncate">{item.budgetRange}</p>
                  </div>
                </div>

                <div className="bg-white p-2.5 rounded-xl border border-zinc-200 flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-zinc-500">Sleep Schedule</p>
                    <p className="font-semibold text-zinc-900 truncate">{item.sleepSchedule}</p>
                  </div>
                </div>

                <div className="bg-white p-2.5 rounded-xl border border-zinc-200 flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <div className="truncate">
                    <p className="text-[10px] text-zinc-500">Cleanliness</p>
                    <p className="font-semibold text-zinc-900 truncate">{item.cleanliness}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200 flex items-center justify-between text-xs">
              <span className="text-zinc-500">{item.foodPreference} • {item.smokingPreference}</span>

              <button
                onClick={() => onOpenChat(item.studentId)}
                className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow"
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
        <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-2xl max-w-md w-full p-6 text-zinc-900 shadow-xl relative">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 bg-zinc-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 mb-4">Setup Roommate Profile</h3>

            <form onSubmit={handleCreateProfile} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Hostel Preference</label>
                <input
                  type="text"
                  value={hostelPreference}
                  onChange={(e) => setHostelPreference(e.target.value)}
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Monthly Budget</label>
                <input
                  type="text"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Sleep Schedule</label>
                  <select
                    value={sleepSchedule}
                    onChange={(e) => setSleepSchedule(e.target.value as any)}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  >
                    <option value="Early Bird">Early Bird</option>
                    <option value="Night Owl">Night Owl</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Cleanliness</label>
                  <select
                    value={cleanliness}
                    onChange={(e) => setCleanliness(e.target.value as any)}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  >
                    <option value="Neat Freak">Neat Freak</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Casual">Casual</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Short Bio</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="px-4 py-2 text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-5 py-2 rounded-xl"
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
