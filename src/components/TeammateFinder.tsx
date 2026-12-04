import React, { useState } from 'react';
import {
  Code2,
  Sparkles,
  ShieldCheck,
  MessageSquare,
  Clock,
  Plus,
  Layers,
  Award,
  X,
  User,
} from 'lucide-react';
import { TeammateProfile, User as UserType } from '../types';

interface TeammateFinderProps {
  teammates: TeammateProfile[];
  currentUser: UserType;
  onOpenChat: (studentId: string) => void;
}

export const TeammateFinder: React.FC<TeammateFinderProps> = ({
  teammates,
  currentUser,
  onOpenChat,
}) => {
  const [profiles, setProfiles] = useState<TeammateProfile[]>(teammates);
  const [isAiMatching, setIsAiMatching] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);

  // New Teammate Request Form
  const [projectGoal, setProjectGoal] = useState('HackCampus 2026 AI Track');
  const [lookingForRole, setLookingForRole] = useState(
    'Full Stack Web Developer (React + Node.js)'
  );
  const [skillsStr, setSkillsStr] = useState('React, Tailwind, Node.js, Gemini API');
  const [techStackStr, setTechStackStr] = useState('TypeScript, Vite, Express, MongoDB');
  const [hours, setHours] = useState(15);
  const [experience, setExperience] = useState<'Beginner' | 'Intermediate' | 'Pro / Winner'>(
    'Intermediate'
  );
  const [bio, setBio] = useState('Building a campus AI app for HackCampus 2026. Need a designer/dev!');

  const handleAiTeammateMatchmaker = async () => {
    setIsAiMatching(true);
    try {
      const myProfile = {
        branch: currentUser.department,
        semester: currentUser.semester,
        skills: ['React', 'TypeScript', 'Node.js', 'AI'],
        projectGoal,
        lookingForRole,
      };

      const res = await fetch('/api/ai/matchmaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'teammate',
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
        setProfiles(updated.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)));
      }
    } catch (err) {
      console.error('Teammate match error:', err);
    } finally {
      setIsAiMatching(false);
    }
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newTeammate: TeammateProfile = {
      id: `tm_${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentAvatar: currentUser.avatarUrl,
      branch: currentUser.department,
      semester: currentUser.semester,
      skills: skillsStr.split(',').map((s) => s.trim()),
      preferredTechStack: techStackStr.split(',').map((s) => s.trim()),
      availableHoursPerWeek: Number(hours),
      hackathonExperience: experience,
      projectGoal,
      lookingForRole,
      bio,
      matchScore: 96,
    };

    setProfiles([newTeammate, ...profiles]);
    setShowPostModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner */}
      <div className="border-b border-zinc-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-teal-50 text-teal-800 px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-200">
            <Code2 className="w-3.5 h-3.5" />
            <span>Hackathon & Project Teams</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Build Your Project Team
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            Connect with developers, ML engineers, UI designers, and builders across departments for hackathons and coursework.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={handleAiTeammateMatchmaker}
            disabled={isAiMatching}
            className="bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-800 font-medium px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-teal-700" />
            <span>{isAiMatching ? 'Matching...' : 'Smart Match'}</span>
          </button>

          <button
            onClick={() => setShowPostModal(true)}
            className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Post Request</span>
          </button>
        </div>
      </div>

      {/* Teammates Cards */}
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
                      {item.branch} • {item.semester}
                    </p>
                  </div>
                </div>

                {item.matchScore && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 rounded-xl text-center">
                    <p className="text-xs font-black">{item.matchScore}%</p>
                    <p className="text-[9px] font-semibold">Match Score</p>
                  </div>
                )}
              </div>

              {/* Goal & Looking For */}
              <div className="bg-zinc-100 p-3.5 rounded-xl border border-zinc-200 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-800">{item.projectGoal}</span>
                  <span className="text-[10px] bg-teal-50 text-teal-800 px-2 py-0.5 rounded border border-zinc-200">
                    {item.hackathonExperience}
                  </span>
                </div>
                <p className="text-xs text-zinc-800 font-semibold">
                  Looking for:{' '}
                  <span className="text-teal-800 font-normal">{item.lookingForRole}</span>
                </p>
              </div>

              <p className="text-xs text-zinc-600 leading-relaxed">{item.bio}</p>

              {/* Skills tags */}
              <div className="space-y-1 pt-1">
                <p className="text-[10px] text-zinc-500 font-semibold uppercase">Core Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((s) => (
                    <span
                      key={s}
                      className="bg-sky-50 text-teal-800 text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200 flex items-center justify-between text-xs">
              <span className="text-zinc-500">{item.availableHoursPerWeek} hrs/week available</span>

              <button
                onClick={() => onOpenChat(item.studentId)}
                className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Recruit / Chat</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Post Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-2xl max-w-md w-full p-6 text-zinc-900 shadow-xl relative">
            <button
              onClick={() => setShowPostModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 bg-zinc-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 mb-4">Post Teammate Request</h3>

            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Project / Hackathon Title *</label>
                <input
                  type="text"
                  required
                  value={projectGoal}
                  onChange={(e) => setProjectGoal(e.target.value)}
                  placeholder="e.g. HackCampus 2026 AI Track"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Role Needed *</label>
                <input
                  type="text"
                  required
                  value={lookingForRole}
                  onChange={(e) => setLookingForRole(e.target.value)}
                  placeholder="e.g. Full Stack Developer (React)"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Required Skills (Comma separated)</label>
                <input
                  type="text"
                  value={skillsStr}
                  onChange={(e) => setSkillsStr(e.target.value)}
                  placeholder="React, Tailwind, Gemini API"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Hours / Week</label>
                  <input
                    type="number"
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Experience Level</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value as any)}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Pro / Winner">Pro / Winner</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Short Pitch</label>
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
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Post Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
