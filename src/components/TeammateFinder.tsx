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
      <div className="bg-gradient-to-r from-cyan-900 via-slate-900 to-blue-900 rounded-3xl p-6 sm:p-8 border border-cyan-500/30 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold border border-cyan-500/40">
            <Code2 className="w-3.5 h-3.5" />
            <span>AI Project & Hackathon Teammate Matcher</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Build Your Hackathon Winning Team
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Match with developers, ML engineers, UI designers, and hardware geeks across departments for college hackathons and coursework projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleAiTeammateMatchmaker}
            disabled={isAiMatching}
            className="bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/50 text-indigo-200 font-bold px-4 py-3 rounded-2xl text-xs sm:text-sm flex items-center space-x-2 shadow transition"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>{isAiMatching ? 'Matching...' : 'AI Teammate Matcher'}</span>
          </button>

          <button
            onClick={() => setShowPostModal(true)}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold px-5 py-3 rounded-2xl text-xs sm:text-sm flex items-center space-x-2 shadow-lg transition"
          >
            <Plus className="w-4 h-4" />
            <span>Post Teammate Request</span>
          </button>
        </div>
      </div>

      {/* Teammates Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {profiles.map((item) => (
          <div
            key={item.id}
            className="bg-slate-800/90 rounded-2xl border border-slate-700/80 hover:border-cyan-500/60 p-6 space-y-4 shadow-md hover:shadow-xl transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={item.studentAvatar}
                    alt={item.studentName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-cyan-500"
                  />
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <h3 className="font-bold text-base text-white">{item.studentName}</h3>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-xs text-cyan-300">
                      {item.branch} • {item.semester}
                    </p>
                  </div>
                </div>

                {item.matchScore && (
                  <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-3 py-1 rounded-xl text-center">
                    <p className="text-xs font-black">{item.matchScore}%</p>
                    <p className="text-[9px] font-semibold">Match Score</p>
                  </div>
                )}
              </div>

              {/* Goal & Looking For */}
              <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-300">{item.projectGoal}</span>
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30">
                    {item.hackathonExperience}
                  </span>
                </div>
                <p className="text-xs text-slate-200 font-semibold">
                  Looking for:{' '}
                  <span className="text-cyan-300 font-normal">{item.lookingForRole}</span>
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{item.bio}</p>

              {/* Skills tags */}
              <div className="space-y-1 pt-1">
                <p className="text-[10px] text-slate-400 font-semibold uppercase">Core Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((s) => (
                    <span
                      key={s}
                      className="bg-cyan-950/60 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-700/50"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-400">{item.availableHoursPerWeek} hrs/week available</span>

              <button
                onClick={() => onOpenChat(item.studentId)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow"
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
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl relative">
            <button
              onClick={() => setShowPostModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-4">Post Teammate Request</h3>

            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Project / Hackathon Title *</label>
                <input
                  type="text"
                  required
                  value={projectGoal}
                  onChange={(e) => setProjectGoal(e.target.value)}
                  placeholder="e.g. HackCampus 2026 AI Track"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Role Needed *</label>
                <input
                  type="text"
                  required
                  value={lookingForRole}
                  onChange={(e) => setLookingForRole(e.target.value)}
                  placeholder="e.g. Full Stack Developer (React)"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Required Skills (Comma separated)</label>
                <input
                  type="text"
                  value={skillsStr}
                  onChange={(e) => setSkillsStr(e.target.value)}
                  placeholder="React, Tailwind, Gemini API"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Hours / Week</label>
                  <input
                    type="number"
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Experience Level</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Pro / Winner">Pro / Winner</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Short Pitch</label>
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
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-5 py-2 rounded-xl"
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
