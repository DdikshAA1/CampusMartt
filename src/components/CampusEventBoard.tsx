import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  CheckCircle2,
  Ticket,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { CampusEvent } from '../types';

interface CampusEventBoardProps {
  events: CampusEvent[];
  onAddEvent: (newEvent: CampusEvent) => void;
}

export const CampusEventBoard: React.FC<CampusEventBoardProps> = ({ events, onAddEvent }) => {
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Event Form
  const [title, setTitle] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [category, setCategory] = useState<
    'Tech Fest' | 'Cultural' | 'Hackathon' | 'Workshop' | 'Sports' | 'Seminar'
  >('Tech Fest');
  const [date, setDate] = useState('Sep 20, 2026');
  const [time, setTime] = useState('10:00 AM');
  const [venue, setVenue] = useState('Main Campus Auditorium');
  const [description, setDescription] = useState('');

  const toggleRegister = (id: string) => {
    if (registeredEventIds.includes(id)) {
      setRegisteredEventIds(registeredEventIds.filter((e) => e !== id));
    } else {
      setRegisteredEventIds([...registeredEventIds, id]);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newEvt: CampusEvent = {
      id: `evt_${Date.now()}`,
      title,
      organizer: organizer || 'Campus Student Club',
      category,
      date,
      time,
      venue,
      bannerImage:
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
      description,
      registrationFee: 0,
      registeredCount: 1,
      maxCapacity: 500,
      contactEmail: 'events@campus.edu',
    };

    onAddEvent(newEvt);
    setShowAddModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner */}
      <div className="border-b border-zinc-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-teal-50 text-teal-800 px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-200">
            <Calendar className="w-3.5 h-3.5" />
            <span>Official Campus Events Calendar</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Tech Fests, Hackathons & Clubs
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            Discover and register for technical workshops, inter-college fests, hackathons, and campus sports tournaments.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 shrink-0 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Publish Event</span>
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((evt) => {
          const isRegistered = registeredEventIds.includes(evt.id);
          return (
            <div
              key={evt.id}
              className="bg-white rounded-2xl border border-zinc-200 hover:border-zinc-300 overflow-hidden shadow-md hover:shadow-xl transition flex flex-col justify-between"
            >
              <div className="relative aspect-[16/9] bg-zinc-50 overflow-hidden">
                <img src={evt.bannerImage} alt={evt.title} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 bg-white text-zinc-700 border border-zinc-200 text-[10px] font-bold px-3 py-1 rounded-lg">
                  {evt.category}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-700 font-semibold">
                    <span>{evt.organizer}</span>
                    <span className="text-zinc-500">
                      Fee: {evt.registrationFee === 0 ? 'FREE' : `₹${evt.registrationFee}`}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-zinc-900 leading-snug">{evt.title}</h3>

                  <p className="text-xs text-zinc-600 leading-relaxed line-clamp-3">
                    {evt.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs text-zinc-600 pt-2 border-t border-zinc-200">
                    <div className="flex items-center space-x-1.5 text-zinc-600">
                      <Calendar className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                      <span className="truncate">{evt.date}</span>
                    </div>

                    <div className="flex items-center space-x-1.5 text-zinc-600">
                      <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span className="truncate">{evt.time}</span>
                    </div>

                    <div className="flex items-center space-x-1.5 text-zinc-600 col-span-2">
                      <MapPin className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                      <span className="truncate">{evt.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1 text-zinc-500">
                    <Users className="w-3.5 h-3.5 text-zinc-500" />
                    <span>
                      {evt.registeredCount + (isRegistered ? 1 : 0)} / {evt.maxCapacity} Registered
                    </span>
                  </div>

                  <button
                    onClick={() => toggleRegister(evt.id)}
                    className={`font-bold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow ${
                      isRegistered
                        ? 'bg-emerald-600 text-white'
                        : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                    }`}
                  >
                    {isRegistered ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Pass Registered</span>
                      </>
                    ) : (
                      <>
                        <Ticket className="w-4 h-4" />
                        <span>Register Now</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-zinc-200 rounded-2xl max-w-lg w-full p-6 text-zinc-900 shadow-xl relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-950 bg-zinc-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-zinc-900 mb-4">Publish Campus Event</h3>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. HackCampus 2026 AI Hackathon"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Club / Organizer</label>
                  <input
                    type="text"
                    value={organizer}
                    onChange={(e) => setOrganizer(e.target.value)}
                    placeholder="CSE Society"
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  >
                    <option value="Tech Fest">Tech Fest</option>
                    <option value="Hackathon">Hackathon</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Sports">Sports</option>
                    <option value="Seminar">Seminar</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Date</label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="Sep 20, 2026"
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-600 font-semibold mb-1">Venue</label>
                  <input
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Main Campus Auditorium"
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-600 font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details, prize pool, speaker details..."
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold px-5 py-2 rounded-xl"
                >
                  Publish Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
