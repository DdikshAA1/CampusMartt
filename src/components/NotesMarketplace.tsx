import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  Star,
  FileText,
  Filter,
  Plus,
  Sparkles,
  CheckCircle2,
  Lock,
  Eye,
  Search,
  X,
} from 'lucide-react';
import { NoteResource } from '../types';

interface NotesMarketplaceProps {
  notes: NoteResource[];
  onUploadNote: (newNote: NoteResource) => void;
}

export const NotesMarketplace: React.FC<NotesMarketplaceProps> = ({ notes, onUploadNote }) => {
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedSemester, setSelectedSemester] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewNote, setPreviewNote] = useState<NoteResource | null>(null);

  // New Note Form
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [semester, setSemester] = useState('4th Semester');
  const [description, setDescription] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [price, setPrice] = useState(29);

  const branches = [
    'All',
    'Computer Science & Engineering',
    'Electrical Engineering',
    'Electronics & Comm',
    'Mechanical Engineering',
    'Civil Engineering',
    'Biotechnology',
  ];

  const semesters = [
    'All',
    '1st Semester',
    '2nd Semester',
    '3rd Semester',
    '4th Semester',
    '5th Semester',
    '6th Semester',
    '7th Semester',
    '8th Semester',
  ];

  const filteredNotes = notes.filter((n) => {
    const matchesBranch = selectedBranch === 'All' || n.branch.includes(selectedBranch);
    const matchesSem = selectedSemester === 'All' || n.semester === selectedSemester;
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBranch && matchesSem && matchesSearch;
  });

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newNote: NoteResource = {
      id: `note_${Date.now()}`,
      title,
      subject,
      branch,
      semester,
      description,
      isPremium,
      price: isPremium ? Number(price) : 0,
      authorName: 'Aarav Sharma',
      authorDepartment: 'CSE',
      rating: 5.0,
      downloadsCount: 1,
      fileType: 'PDF',
      fileSize: '12.4 MB',
      previewPages: 8,
      isApproved: true,
      createdAt: new Date().toISOString(),
    };

    onUploadNote(newNote);
    setShowUploadModal(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner */}
      <div className="border-b border-zinc-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-teal-50 text-teal-800 px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-200">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Academic Notes & PYQs Repository</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Campus Notes & Exam Prep
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            Access verified handwritten notes, solved university papers, formulas, and presentations contributed by top branch students.
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 shrink-0 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Study Material</span>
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
              placeholder="Search by subject name, topic, or keyword..."
              className="w-full bg-white text-sm text-zinc-900 rounded-xl pl-9 pr-3 py-2 border border-zinc-200 focus:outline-none focus:border-zinc-900"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="bg-white text-xs text-zinc-800 border border-zinc-200 rounded-xl px-3 py-2 focus:outline-none"
            >
              {branches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="bg-white text-xs text-zinc-800 border border-zinc-200 rounded-xl px-3 py-2 focus:outline-none"
            >
              {semesters.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className="bg-white rounded-2xl border border-zinc-200 hover:border-zinc-300 p-5 space-y-4 shadow-md hover:shadow-xl transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-teal-50 text-teal-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-zinc-200">
                  {note.branch}
                </span>

                {note.isPremium ? (
                  <span className="bg-amber-50 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-amber-200 flex items-center space-x-1">
                    <Lock className="w-2.5 h-2.5" />
                    <span>PREMIUM (₹{note.price})</span>
                  </span>
                ) : (
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-200">
                    FREE DOWNLOAD
                  </span>
                )}
              </div>

              <h3 className="font-bold text-base text-zinc-900 line-clamp-2">{note.title}</h3>

              <p className="text-xs text-zinc-600 line-clamp-3">{note.description}</p>

              <div className="flex items-center space-x-3 text-xs text-zinc-500 pt-1">
                <span className="font-medium text-zinc-800">{note.subject}</span>
                <span>•</span>
                <span>{note.semester}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-200 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <div className="flex items-center space-x-1 text-amber-700">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-bold">{note.rating}</span>
                </div>
                <span>{note.downloadsCount} downloads</span>
                <span>{note.fileSize}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPreviewNote(note)}
                  className="flex-1 bg-zinc-200 hover:bg-zinc-300 text-zinc-900 text-xs font-semibold py-2 rounded-xl transition flex items-center justify-center space-x-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview ({note.previewPages} pgs)</span>
                </button>

                <button
                  onClick={() =>
                    alert(
                      note.isPremium
                        ? `Unlocked "${note.title}" for ₹${note.price}! Download starting...`
                        : `Downloading free study resource "${note.title}"...`
                    )
                  }
                  className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold py-2 rounded-xl transition flex items-center justify-center space-x-1 shadow"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{note.isPremium ? `Buy ₹${note.price}` : 'Download'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Note Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-2xl max-w-lg w-full p-6 text-zinc-900 shadow-xl relative">
            <button
              onClick={() => setShowUploadModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 bg-zinc-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 mb-4">Upload Study Material / PYQ</h3>

            <form onSubmit={handleCreateNote} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Operating Systems Complete Gate Handwritten Notes"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Subject Name</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Operating Systems"
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Semester</label>
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  >
                    {semesters.slice(1).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize key chapters, topics, formulas..."
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="premiumCheck"
                  checked={isPremium}
                  onChange={(e) => setIsPremium(e.target.checked)}
                  className="rounded bg-zinc-100 border-zinc-200 text-indigo-600 focus:ring-0"
                />
                <label htmlFor="premiumCheck" className="text-zinc-600 font-semibold">
                  Charge for this note (Premium Resource)
                </label>
              </div>

              {isPremium && (
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-1.5 text-zinc-900 focus:outline-none"
                  />
                </div>
              )}

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Publish Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Note Modal */}
      {previewNote && (
        <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-2xl max-w-xl w-full p-6 text-zinc-900 shadow-xl relative">
            <button
              onClick={() => setPreviewNote(null)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 bg-zinc-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 mb-2">{previewNote.title}</h3>
            <p className="text-xs text-teal-800 mb-4">{previewNote.subject} • Previewing Page 1 of {previewNote.previewPages}</p>

            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-200 space-y-3 min-h-[220px] flex flex-col justify-center text-center">
              <FileText className="w-12 h-12 text-teal-700 mx-auto" />
              <p className="text-xs font-semibold text-zinc-600">[Sample Handwritten PDF Page Preview]</p>
              <p className="text-[11px] text-zinc-500 max-w-md mx-auto">{previewNote.description}</p>
            </div>

            <button
              onClick={() => {
                alert(`Downloading "${previewNote.title}"...`);
                setPreviewNote(null);
              }}
              className="w-full mt-4 bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-2.5 rounded-xl text-xs"
            >
              Download Full Document
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
