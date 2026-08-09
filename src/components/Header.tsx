import React, { useState } from 'react';
import {
  ShoppingBag,
  BookOpen,
  Briefcase,
  Calendar,
  Search,
  PlusCircle,
  Heart,
  MessageSquare,
  Bell,
  Sparkles,
  Bot,
  UserCheck,
  ShieldCheck,
  Scale,
  Users,
  Code2,
  HelpCircle,
  ChevronDown,
  LogOut,
  SlidersHorizontal,
} from 'lucide-react';
import { User, NotificationItem, Role } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser?: User;
  user?: User;
  setCurrentUserRole?: (role: Role) => void;
  onToggleRole?: () => void;
  role?: Role;
  wishlistCount?: number;
  compareCount?: number;
  openCreateModal?: () => void;
  openChatDrawer?: () => void;
  onOpenChat?: () => void;
  openNotificationDrawer?: () => void;
  onOpenNotifications?: () => void;
  openAIChat?: () => void;
  openCompareModal?: () => void;
  onOpenCompare?: () => void;
  openAuthModal?: () => void;
  onOpenAuth?: () => void;
  onLogout?: () => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  triggerAISearch?: () => void;
  unreadNotifsCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currentUser: propCurrentUser,
  user,
  setCurrentUserRole,
  onToggleRole,
  role,
  wishlistCount = 0,
  compareCount = 0,
  openCreateModal,
  openChatDrawer,
  onOpenChat,
  openNotificationDrawer,
  onOpenNotifications,
  openAIChat,
  openCompareModal,
  onOpenCompare,
  openAuthModal,
  onOpenAuth,
  onLogout,
  searchQuery = '',
  setSearchQuery,
  triggerAISearch,
  unreadNotifsCount = 0,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Fallback to user prop if currentUser is not explicitly passed
  const currentUser = propCurrentUser || user || {
    id: 'guest',
    name: 'Verified Student',
    email: 'student@campus.edu',
    college: 'National Institute of Technology Campus',
    department: 'Computer Science & Engineering',
    semester: '6th Semester',
    role: role || 'student',
    isVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 4.9,
    totalTransactions: 12,
    joinDate: 'Aug 2024',
  };

  const handleRoleSwitch = (newRole: Role) => {
    if (setCurrentUserRole) setCurrentUserRole(newRole);
    else if (onToggleRole) onToggleRole();
    if (newRole === 'admin') {
      setActiveTab('admin');
    }
  };

  const mainNavItems = [
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'notes', label: 'Notes Hub', icon: BookOpen },
    { id: 'internships', label: 'Internships', icon: Briefcase },
    { id: 'events', label: 'Campus Events', icon: Calendar },
    { id: 'lostfound', label: 'Lost & Found', icon: HelpCircle },
    { id: 'roommates', label: 'Roommates', icon: Users },
    { id: 'teammates', label: 'Project Teams', icon: Code2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0B10]/90 backdrop-blur-md border-b border-white/5 text-white shadow-xl">
      {/* Top Banner Bar for Role & Campus Identity */}
      <div className="bg-white/5 text-xs px-4 py-1.5 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Verified Student</span>
          </div>
          <span className="text-slate-300 hidden sm:inline-block font-medium">{currentUser.college}</span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Role Switcher */}
          <div className="flex items-center space-x-1 bg-white/5 rounded-full p-0.5 border border-white/10">
            <button
              onClick={() => handleRoleSwitch('student')}
              className={`px-2.5 py-0.5 rounded-full font-medium transition-all text-[11px] flex items-center space-x-1 ${
                currentUser.role === 'student'
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-3 h-3" />
              <span>Student View</span>
            </button>
            <button
              onClick={() => handleRoleSwitch('admin')}
              className={`px-2.5 py-0.5 rounded-full font-medium transition-all text-[11px] flex items-center space-x-1 ${
                currentUser.role === 'admin'
                  ? 'bg-amber-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin Console</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo & Tagline */}
          <div
            onClick={() => setActiveTab('marketplace')}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  CampusMart <span className="text-indigo-400">AI</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden md:block font-medium">
                Campus Peer-to-Peer Marketplace
              </p>
            </div>
          </div>

          {/* Natural Language AI Search Bar */}
          <div className="flex-1 max-w-xl mx-2 hidden md:block">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerAISearch();
              }}
              className="relative flex items-center"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 'DSA notes', 'Casio calculator', or 'Roommate'..."
                className="w-full bg-white/5 border border-white/10 text-white text-sm placeholder-slate-500 rounded-full py-2 px-10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5" />
              <button
                type="submit"
                className="absolute right-1.5 bg-indigo-500 hover:bg-indigo-400 text-white text-xs px-3 py-1 rounded-full font-semibold flex items-center space-x-1 shadow-lg shadow-indigo-500/20 transition-all"
              >
                <Sparkles className="w-3 h-3 text-indigo-200" />
                <span>Search</span>
              </button>
            </form>
          </div>

          {/* Header Right Utility Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {/* Campus AI Assistant Bot Button */}
            <button
              onClick={openAIChat}
              className="bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 hover:text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-sm"
              title="Open CampusMart AI Assistant"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">AI Assistant</span>
            </button>

            {/* Compare Tray Trigger */}
            {compareCount > 0 && (
              <button
                onClick={openCompareModal || onOpenCompare}
                className="relative bg-white/5 hover:bg-white/10 text-slate-200 p-2 rounded-xl border border-white/10 transition"
                title="Product Compare Tray"
              >
                <Scale className="w-4 h-4 text-cyan-400" />
                <span className="absolute -top-1.5 -right-1.5 bg-cyan-500 text-slate-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {compareCount}
                </span>
              </button>
            )}

            {/* Wishlist Button */}
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`relative p-2 rounded-xl border transition ${
                activeTab === 'wishlist'
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
              }`}
              title="Saved Wishlist"
            >
              <Heart className="w-4 h-4 text-rose-400" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Real-time Direct Chat Drawer Button */}
            <button
              onClick={openChatDrawer || onOpenChat}
              className="relative bg-white/5 hover:bg-white/10 text-slate-300 p-2 rounded-xl border border-white/10 transition"
              title="Campus Chats"
            >
              <MessageSquare className="w-4 h-4 text-indigo-400" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0A0B10]"></span>
            </button>

            {/* Notifications Bell */}
            <button
              onClick={openNotificationDrawer || onOpenNotifications}
              className="relative bg-white/5 hover:bg-white/10 text-slate-300 p-2 rounded-xl border border-white/10 transition"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-amber-400" />
              {unreadNotifsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {/* Post Item / Create Listing Button */}
            <button
              onClick={openCreateModal}
              className="bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-3.5 py-1.5 rounded-xl text-xs sm:text-sm flex items-center space-x-1.5 shadow-lg shadow-indigo-500/20 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Item</span>
            </button>

            {/* Profile Menu Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 pl-2 border-l border-white/10 focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center overflow-hidden">
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-[#12141d] rounded-2xl shadow-2xl border border-white/10 py-2 z-50 text-slate-200">
                  <div className="px-4 py-2 border-b border-white/10">
                    <div className="flex items-center space-x-2">
                      <p className="font-semibold text-sm text-white">{currentUser.name}</p>
                      {currentUser.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-400" title="Verified Student" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400">{currentUser.email}</p>
                    <p className="text-[11px] text-indigo-300 mt-0.5">
                      {currentUser.department} • {currentUser.semester}
                    </p>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveTab('my_listings');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-white/5 flex items-center space-x-2"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-slate-400" />
                      <span>My Products & Listings</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('roommates');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-white/5 flex items-center space-x-2"
                    >
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span>Roommate Profile</span>
                    </button>

                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => {
                          setActiveTab('admin_dashboard');
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 flex items-center space-x-2"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                        <span>Admin Dashboard</span>
                      </button>
                    )}
                  </div>

                  <div className="border-t border-white/10 pt-1 space-y-0.5">
                    <button
                      onClick={() => {
                        if (openAuthModal) openAuthModal();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-indigo-300 hover:bg-white/5 flex items-center space-x-2"
                    >
                      <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Switch Account / ID</span>
                    </button>

                    {onLogout && (
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onLogout();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-rose-300 hover:bg-rose-500/10 flex items-center space-x-2"
                      >
                        <LogOut className="w-3.5 h-3.5 text-rose-400" />
                        <span>Log Out / Exit Account</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2 mt-3 pt-2 border-t border-white/5 overflow-x-auto scrollbar-none">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition shrink-0 ${
                  isActive
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 border border-indigo-400/30'
                    : 'bg-white/5 text-slate-400 border border-white/5 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          {currentUser.role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center space-x-1.5 transition shrink-0 ${
                activeTab === 'admin'
                  ? 'bg-amber-600 text-white shadow'
                  : 'bg-amber-500/10 text-amber-300 border border-amber-500/20 hover:bg-amber-500/20'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin Console</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
