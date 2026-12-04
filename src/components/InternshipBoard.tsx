import React, { useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Send,
  Plus,
  CheckCircle2,
  Bookmark,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import { Internship } from '../types';

interface InternshipBoardProps {
  internships: Internship[];
  onPostInternship: (newInternship: Internship) => void;
}

export const InternshipBoard: React.FC<InternshipBoardProps> = ({
  internships,
  onPostInternship,
}) => {
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showApplyModal, setShowApplyModal] = useState<Internship | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);

  // New Internship Form State
  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [type, setType] = useState<
    'Internship' | 'Campus Ambassador' | 'Workshop' | 'Hackathon' | 'Training'
  >('Internship');
  const [location, setLocation] = useState<'Remote' | 'On-Campus' | 'Hybrid'>('Hybrid');
  const [stipend, setStipend] = useState('₹15,000 / month');
  const [duration, setDuration] = useState('3 Months');
  const [skills, setSkills] = useState('React, Node.js, Python');
  const [description, setDescription] = useState('');

  const types = ['All', 'Internship', 'Campus Ambassador', 'Workshop', 'Hackathon', 'Training'];

  const filtered = internships.filter((item) => {
    const matchesType = filterType === 'All' || item.type === filterType;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.companyName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const toggleSave = (id: string) => {
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter((i) => i !== id));
    } else {
      setSavedIds([...savedIds, id]);
    }
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !companyName) return;

    const newOpp: Internship = {
      id: `int_${Date.now()}`,
      title,
      companyName,
      companyLogo:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80',
      type,
      location,
      stipend,
      duration,
      deadline: 'In 2 weeks',
      skillsRequired: skills.split(',').map((s) => s.trim()),
      description,
      applicantsCount: 1,
      postedAt: new Date().toISOString(),
      isApproved: true,
    };

    onPostInternship(newOpp);
    setShowPostModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner */}
      <div className="border-b border-zinc-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-teal-50 text-teal-800 px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-200">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Campus Internships & Opportunities</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Launch Your Career From Campus
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            Verified tech internships, campus ambassador programs, hands-on workshops, and hackathons curated for college students.
          </p>
        </div>

        <button
          onClick={() => setShowPostModal(true)}
          className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 shrink-0 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Post Opportunity</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-zinc-200 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or company name..."
              className="w-full bg-white text-sm text-zinc-900 rounded-xl pl-9 pr-3 py-2 border border-zinc-200 focus:outline-none focus:border-zinc-900"
            />
          </div>

          <div className="flex items-center space-x-1 overflow-x-auto scrollbar-none">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition ${
                  filterType === t
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-zinc-500 hover:text-zinc-950 border border-zinc-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Internship Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item) => {
          const isSaved = savedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-zinc-200 hover:border-zinc-300 p-6 space-y-4 shadow-md hover:shadow-xl transition flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.companyLogo}
                      alt={item.companyName}
                      className="w-12 h-12 rounded-xl object-cover border border-zinc-200"
                    />
                    <div>
                      <h3 className="font-bold text-base text-zinc-900">{item.title}</h3>
                      <p className="text-xs text-zinc-700 font-medium">{item.companyName}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleSave(item.id)}
                    className={`p-2 rounded-xl border transition ${
                      isSaved
                        ? 'bg-amber-50 border-amber-500 text-amber-800'
                        : 'bg-white border-zinc-200 text-zinc-500 hover:text-zinc-950'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-teal-50 text-teal-800 border border-zinc-200 px-2.5 py-0.5 rounded-md font-semibold">
                    {item.type}
                  </span>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-md font-semibold">
                    {item.stipend}
                  </span>
                  <span className="bg-sky-50 text-teal-800 border border-zinc-200 px-2.5 py-0.5 rounded-md font-semibold">
                    {item.location}
                  </span>
                  <span className="bg-zinc-200 text-zinc-600 px-2.5 py-0.5 rounded-md font-semibold">
                    {item.duration}
                  </span>
                </div>

                <p className="text-xs text-zinc-600 leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.skillsRequired.map((skill) => (
                    <span
                      key={skill}
                      className="bg-white text-zinc-600 text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-xs">
                <span className="text-zinc-500">{item.applicantsCount} students applied</span>

                <button
                  onClick={() => setShowApplyModal(item)}
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Apply Now</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-2xl max-w-md w-full p-6 text-zinc-900 shadow-xl relative">
            <button
              onClick={() => setShowApplyModal(null)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 bg-zinc-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 mb-1">Apply to {showApplyModal.companyName}</h3>
            <p className="text-xs text-zinc-700 mb-4">{showApplyModal.title}</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Resume / Portfolio Link</label>
                <input
                  type="text"
                  placeholder="https://drive.google.com/your-resume or github.com/username"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Why are you a good fit?</label>
                <textarea
                  rows={3}
                  placeholder="Mention your campus projects, tech stack experience..."
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:outline-none"
                />
              </div>

              <button
                onClick={() => {
                  alert(`Application submitted successfully for "${showApplyModal.title}"!`);
                  setShowApplyModal(null);
                }}
                className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-2.5 rounded-xl text-xs transition shadow"
              >
                Submit Campus Application
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-2xl max-w-lg w-full p-6 text-zinc-900 shadow-xl relative">
            <button
              onClick={() => setShowPostModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 bg-zinc-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 mb-4">Post Campus Opportunity</h3>

            <form onSubmit={handlePostSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Full Stack Web Developer Intern"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Company / Organization</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. TechNova Labs"
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  >
                    <option value="Internship">Internship</option>
                    <option value="Campus Ambassador">Campus Ambassador</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Training">Training</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Stipend</label>
                  <input
                    type="text"
                    value={stipend}
                    onChange={(e) => setStipend(e.target.value)}
                    placeholder="₹15,000 / month"
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Duration</label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="3 Months"
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Skills (Comma separated)</label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="React, Node.js, Python"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Outline responsibilities, learning outcomes..."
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
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
