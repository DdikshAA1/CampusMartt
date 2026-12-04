import React, { useState } from 'react';
import {
  ShoppingBag,
  BookOpen,
  Briefcase,
  Calendar,
  Search,
  Plus,
  Heart,
  MessageSquare,
  Bell,
  MessageCircleQuestion,
  UserCheck,
  ShieldCheck,
  Scale,
  Users,
  Code2,
  HelpCircle,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { User, Role } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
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
    } else if (activeTab === 'admin') {
      setActiveTab('marketplace');
    }
  };

  const mainNavItems = [
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'notes', label: 'Notes', icon: BookOpen },
    { id: 'internships', label: 'Internships', icon: Briefcase },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'lostfound', label: 'Lost & Found', icon: HelpCircle },
    { id: 'roommates', label: 'Roommates', icon: Users },
    { id: 'teammates', label: 'Project Teams', icon: Code2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200 text-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <div
            onClick={() => setActiveTab('marketplace')}
            className="flex items-center space-x-2.5 cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <span className="text-base font-bold tracking-tight text-zinc-950 block">
                CampusMart
              </span>
              <span className="hidden lg:block text-[11px] text-zinc-500 truncate max-w-[190px]">
                {currentUser.college}
              </span>
            </div>
          </div>

          {/* Search Input */}
          <div className="flex-1 max-w-md hidden md:block">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerAISearch?.();
              }}
              className="relative flex items-center"
            >
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery?.(e.target.value)}
                placeholder="Search textbooks, calculators, notes..."
                className="w-full bg-zinc-100 hover:bg-zinc-200/60 focus:bg-white border border-transparent focus:border-zinc-300 text-zinc-900 text-sm placeholder-zinc-500 rounded-full py-1.5 pl-10 pr-16 focus:outline-none transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 bg-white hover:bg-zinc-50 text-zinc-700 border border-zinc-200 text-xs px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right Utilities */}
          <div className="flex items-center space-x-1 sm:space-x-1.5 shrink-0">
            <button
              onClick={openAIChat}
              className="text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 border border-zinc-200 px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer"
              title="Open Student Helper"
            >
              <MessageCircleQuestion className="w-4 h-4 text-teal-700" />
              <span className="hidden sm:inline">Campus Helper</span>
            </button>

            {compareCount > 0 && (
              <button
                onClick={openCompareModal || onOpenCompare}
                className="relative text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 p-2 rounded-lg transition-colors cursor-pointer"
                title="Compare Items"
              >
                <Scale className="w-4 h-4" />
                <span className="absolute top-0.5 right-0.5 bg-zinc-900 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {compareCount}
                </span>
              </button>
            )}

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`relative p-2 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'wishlist'
                  ? 'bg-rose-50 text-rose-600'
                  : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
              }`}
              title="Saved Items"
            >
              <Heart className={`w-4 h-4 ${activeTab === 'wishlist' ? 'fill-current' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-rose-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={openChatDrawer || onOpenChat}
              className="relative text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 p-2 rounded-lg transition-colors cursor-pointer"
              title="Messages"
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            <button
              onClick={openNotificationDrawer || onOpenNotifications}
              className="relative text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 p-2 rounded-lg transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-teal-700 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            <button
              onClick={openCreateModal}
              className="ml-1 bg-zinc-900 hover:bg-zinc-800 text-white font-medium px-3 py-1.5 rounded-lg text-xs sm:text-sm flex items-center space-x-1 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">List Item</span>
            </button>

            {/* Profile Menu */}
            <div className="relative pl-1">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-1.5 p-1 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer focus:outline-none"
              >
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-zinc-200"
                />
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500 hidden sm:block" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-zinc-200 py-1.5 z-50 text-zinc-800">
                  <div className="px-4 py-2.5 border-b border-zinc-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm text-zinc-950 truncate">{currentUser.name}</p>
                      {currentUser.isVerified && (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 truncate mt-0.5">{currentUser.email}</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      {currentUser.department} • {currentUser.semester}
                    </p>
                  </div>

                  {/* Role Toggle */}
                  <div className="px-3 py-2 border-b border-zinc-100">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5 px-1">
                      Account View
                    </p>
                    <div className="grid grid-cols-2 gap-1 bg-zinc-100 p-1 rounded-lg">
                      <button
                        onClick={() => {
                          handleRoleSwitch('student');
                          setShowProfileMenu(false);
                        }}
                        className={`py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          currentUser.role === 'student'
                            ? 'bg-white text-zinc-950 shadow-xs'
                            : 'text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        Student
                      </button>
                      <button
                        onClick={() => {
                          handleRoleSwitch('admin');
                          setShowProfileMenu(false);
                        }}
                        className={`py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          currentUser.role === 'admin'
                            ? 'bg-white text-zinc-950 shadow-xs'
                            : 'text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        Admin
                      </button>
                    </div>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveTab('my_listings');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-zinc-50 flex items-center space-x-2 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-zinc-400" />
                      <span>My Listings</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('roommates');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-zinc-50 flex items-center space-x-2 cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Roommate Profile</span>
                    </button>

                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => {
                          setActiveTab('admin');
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-amber-700 hover:bg-amber-50 flex items-center space-x-2 cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                        <span>Moderator Console</span>
                      </button>
                    )}
                  </div>

                  <div className="border-t border-zinc-100 pt-1">
                    <button
                      onClick={() => {
                        (openAuthModal || onOpenAuth)?.();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 flex items-center space-x-2 cursor-pointer"
                    >
                      <UserCheck className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Switch Account</span>
                    </button>

                    {onLogout && (
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onLogout();
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center space-x-2 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Underline Tab Navigation */}
        <nav className="flex items-center space-x-1 overflow-x-auto scrollbar-none -mb-px">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2.5 text-xs font-medium flex items-center space-x-1.5 border-b-2 transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-zinc-900 text-zinc-950 font-semibold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-900 hover:border-zinc-300'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-zinc-900' : 'text-zinc-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          {currentUser.role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3 py-2.5 text-xs font-medium flex items-center space-x-1.5 border-b-2 transition-colors shrink-0 cursor-pointer ${
                activeTab === 'admin'
                  ? 'border-amber-600 text-amber-800 font-semibold'
                  : 'border-transparent text-amber-700/80 hover:text-amber-800'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
