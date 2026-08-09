import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CreateListingModal } from './components/CreateListingModal';
import { CompareModal } from './components/CompareModal';
import { NotesMarketplace } from './components/NotesMarketplace';
import { InternshipBoard } from './components/InternshipBoard';
import { CampusEventBoard } from './components/CampusEventBoard';
import { LostAndFound } from './components/LostAndFound';
import { RoommateFinder } from './components/RoommateFinder';
import { TeammateFinder } from './components/TeammateFinder';
import { AdminDashboard } from './components/AdminDashboard';
import { ChatDrawer } from './components/ChatDrawer';
import { AIChatBot } from './components/AIChatBot';
import { AuthModal } from './components/AuthModal';
import { AuthGate } from './components/AuthGate';
import { NotificationDrawer } from './components/NotificationDrawer';

import {
  currentUser as mockUser,
  mockProducts,
  mockNotes,
  mockInternships,
  mockEvents,
  mockLostFound,
  mockRoommates,
  mockTeammates,
  mockChatThreads,
} from './data/mockData';

import {
  Product,
  ProductCategory,
  TransactionType,
  User,
  UserRole,
  NoteResource,
  Internship,
  CampusEvent,
  LostFoundItem,
  ChatThread,
} from './types';

import {
  Filter,
  Sparkles,
  ShoppingBag,
  SlidersHorizontal,
  Scale,
  Plus,
  Search,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

export default function App() {
  // Navigation & User State
  const [activeTab, setActiveTab] = useState<
    'marketplace' | 'notes' | 'internships' | 'events' | 'lostfound' | 'roommates' | 'teammates' | 'admin'
  >('marketplace');
  
  // Mandatory Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('campusmart_user');
    return !!saved;
  });

  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('campusmart_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return mockUser;
  });

  const [role, setRole] = useState<UserRole>(() => user?.role || 'student');

  const handleLoginSuccess = (loggedUser: User) => {
    setUser(loggedUser);
    setRole(loggedUser.role);
    setIsAuthenticated(true);
    localStorage.setItem('campusmart_user', JSON.stringify(loggedUser));
  };

  const handleLogout = () => {
    localStorage.removeItem('campusmart_user');
    setIsAuthenticated(false);
  };

  // Marketplace State
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [selectedTransactionType, setSelectedTransactionType] = useState<TransactionType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'newest'>('popular');

  // Secondary Data Collections
  const [notes, setNotes] = useState<NoteResource[]>(mockNotes);
  const [internships, setInternships] = useState<Internship[]>(mockInternships);
  const [events, setEvents] = useState<CampusEvent[]>(mockEvents);
  const [lostFoundItems, setLostFoundItems] = useState<LostFoundItem[]>(mockLostFound);

  // User Wishlist & Comparison
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod_1']);
  const [comparedIds, setComparedIds] = useState<string[]>([]);

  // Modals & Drawers
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);

  // Chat State
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(mockChatThreads);
  const [activeThreadId, setActiveThreadId] = useState<string | null>('thread_1');
  const [isChatOpen, setIsChatOpen] = useState(false);

  // AI Smart Search Trigger
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [aiSearchSummary, setAiSearchSummary] = useState<string | null>(null);

  const handleRoleToggle = () => {
    const newRole: UserRole = role === 'student' ? 'admin' : 'student';
    setRole(newRole);
    setUser({ ...user, role: newRole });
  };

  const handleToggleWishlist = (productId: string) => {
    if (wishlistIds.includes(productId)) {
      setWishlistIds(wishlistIds.filter((id) => id !== productId));
    } else {
      setWishlistIds([...wishlistIds, productId]);
    }
  };

  const handleToggleCompare = (productId: string) => {
    if (comparedIds.includes(productId)) {
      setComparedIds(comparedIds.filter((id) => id !== productId));
    } else {
      if (comparedIds.length >= 4) {
        alert('You can compare up to 4 items at once.');
        return;
      }
      setComparedIds([...comparedIds, productId]);
    }
  };

  // AI Natural Language Search Execution
  const handleAiSmartSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) return;

    setIsAiSearching(true);
    setAiSearchSummary(null);

    try {
      const res = await fetch('/api/ai/smart-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          products,
        }),
      });

      const data = await res.json();
      if (data.matchedProductIds && data.matchedProductIds.length > 0) {
        setAiSearchSummary(data.naturalLanguageSummary || `Found ${data.matchedProductIds.length} campus items matching "${query}".`);
      } else {
        setAiSearchSummary(`No exact AI match found for "${query}". Displaying all campus listings.`);
      }
    } catch (err) {
      console.error('Smart search error:', err);
    } finally {
      setIsAiSearching(false);
    }
  };

  // Chat Handlers
  const handleOpenChatWithSeller = (sellerId: string, productId: string) => {
    const existing = chatThreads.find((t) => t.id === `thread_${sellerId}`);
    if (existing) {
      setActiveThreadId(existing.id);
    } else {
      const newThread: ChatThread = {
        id: `thread_${sellerId}`,
        participant1Id: user.id,
        participant1Name: user.name,
        participant1Avatar: user.avatarUrl,
        participant2Id: sellerId,
        participant2Name: 'Rohan Verma',
        participant2Avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        itemTitle: 'Campus Item',
        lastMessage: 'Hi! Is this still available?',
        unreadCount: 0,
        messages: [
          {
            id: `msg_${Date.now()}`,
            senderId: user.id,
            senderName: user.name,
            text: 'Hi! Is this item available for campus pickup near the library?',
            timestamp: new Date().toISOString(),
          },
        ],
      };
      setChatThreads([newThread, ...chatThreads]);
      setActiveThreadId(newThread.id);
    }
    setIsChatOpen(true);
  };

  const handleSendMessage = (threadId: string, text: string) => {
    setChatThreads((prev) =>
      prev.map((t) => {
        if (t.id === threadId) {
          const newMsg = {
            id: `msg_${Date.now()}`,
            senderId: user.id,
            senderName: user.name,
            text,
            timestamp: new Date().toISOString(),
          };
          return {
            ...t,
            lastMessage: text,
            messages: [...t.messages, newMsg],
          };
        }
        return t;
      })
    );
  };

  // Product CRUD
  const handleCreateProduct = (newProd: Product) => {
    setProducts([newProd, ...products]);
  };

  const handleApproveProduct = (id: string) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, isApproved: true, isFlaggedFraud: false } : p))
    );
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleFlagProduct = (id: string) => {
    setProducts(
      products.map((p) =>
        p.id === id
          ? { ...p, isFlaggedFraud: true, fraudReason: 'Flagged by Moderator' }
          : p
      )
    );
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesType =
      selectedTransactionType === 'all' ||
      p.transactionTypes.includes(selectedTransactionType as TransactionType);
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesType && matchesSearch;
  });

  // Sort
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.sellingPrice - b.sellingPrice;
    if (sortBy === 'price-high') return b.sellingPrice - a.sellingPrice;
    if (sortBy === 'newest')
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return b.views - a.views;
  });

  const categories: Array<ProductCategory | 'All'> = [
    'All',
    'Calculators',
    'Books',
    'Notes',
    'Electronics',
    'Hostel Furniture',
    'Cycles',
    'Lab Coats',
    'Sports Equipment',
  ];

  if (!isAuthenticated || !user) {
    return <AuthGate onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Main Navigation Header */}
      <Header
        currentUser={user}
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        wishlistCount={wishlistIds.length}
        compareCount={comparedIds.length}
        setCurrentUserRole={(newRole) => {
          setRole(newRole);
          setUser({ ...user, role: newRole });
        }}
        onToggleRole={handleRoleToggle}
        openCreateModal={() => setShowCreateModal(true)}
        openChatDrawer={() => setIsChatOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        openNotificationDrawer={() => setShowNotificationDrawer(true)}
        onOpenNotifications={() => setShowNotificationDrawer(true)}
        openCompareModal={() => setShowCompareModal(true)}
        onOpenCompare={() => setShowCompareModal(true)}
        openAuthModal={() => setShowAuthModal(true)}
        onOpenAuth={() => setShowAuthModal(true)}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        triggerAISearch={() => handleAiSmartSearch(searchQuery)}
      />

      {/* Dynamic View Sections */}
      <main className="flex-1 pb-16">
        {activeTab === 'marketplace' && (
          <div className="space-y-8">
            {/* Hero AI Search Section */}
            <HeroBanner
              onSearch={handleAiSmartSearch}
              onPostClick={() => setShowCreateModal(true)}
            />

            {/* AI Summary Banner if query active */}
            {aiSearchSummary && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-indigo-950/60 border border-indigo-500/40 p-4 rounded-2xl flex items-center justify-between text-xs text-indigo-200">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{aiSearchSummary}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setAiSearchSummary(null);
                    }}
                    className="text-slate-400 hover:text-white font-semibold"
                  >
                    Clear Filter
                  </button>
                </div>
              </div>
            )}

            {/* Main Marketplace Controls & Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              {/* Filter Controls Bar */}
              <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-md">
                {/* Categories Horizontal Scroll */}
                <div className="flex items-center space-x-1.5 overflow-x-auto w-full lg:w-auto scrollbar-none pb-1 lg:pb-0">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition ${
                        selectedCategory === cat
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                          : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Right Filter Chips: Transaction Mode & Sorting */}
                <div className="flex items-center space-x-3 w-full lg:w-auto justify-between lg:justify-end shrink-0">
                  {/* Transaction Types */}
                  <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-semibold">
                    {[
                      { type: 'all', label: 'All' },
                      { type: 'buy', label: 'Buy' },
                      { type: 'rent', label: 'Rent' },
                      { type: 'exchange', label: 'Exchange' },
                      { type: 'donate', label: 'Free' },
                    ].map((item) => (
                      <button
                        key={item.type}
                        onClick={() => setSelectedTransactionType(item.type as any)}
                        className={`px-2.5 py-1 rounded-lg transition ${
                          selectedTransactionType === item.type
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-slate-800 text-xs text-slate-200 border border-slate-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest Listed</option>
                  </select>
                </div>
              </div>

              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    isCompared={comparedIds.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onToggleCompare={handleToggleCompare}
                    onSelect={(product) => setSelectedProduct(product)}
                    onOpenChatWithSeller={handleOpenChatWithSeller}
                  />
                ))}
              </div>

              {sortedProducts.length === 0 && (
                <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-lg font-bold text-white">No Campus Listings Match Your Search</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Be the first student to list an item in this category or search using natural language!
                  </p>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-lg mt-2 inline-flex items-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Post Item Now</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Notes Hub */}
        {activeTab === 'notes' && (
          <NotesMarketplace
            notes={notes}
            onUploadNote={(newNote) => setNotes([newNote, ...notes])}
          />
        )}

        {/* Internships & Opportunities */}
        {activeTab === 'internships' && (
          <InternshipBoard
            internships={internships}
            onPostInternship={(newOpp) => setInternships([newOpp, ...internships])}
          />
        )}

        {/* Campus Events */}
        {activeTab === 'events' && (
          <CampusEventBoard
            events={events}
            onAddEvent={(newEvt) => setEvents([newEvt, ...events])}
          />
        )}

        {/* Lost & Found */}
        {activeTab === 'lostfound' && (
          <LostAndFound
            items={lostFoundItems}
            currentUser={user}
            onReportItem={(newItem) => setLostFoundItems([newItem, ...lostFoundItems])}
          />
        )}

        {/* Roommate Finder */}
        {activeTab === 'roommates' && (
          <RoommateFinder
            roommates={mockRoommates}
            currentUser={user}
            onOpenChat={(id) => handleOpenChatWithSeller(id, 'roommate')}
          />
        )}

        {/* Teammate Finder */}
        {activeTab === 'teammates' && (
          <TeammateFinder
            teammates={mockTeammates}
            currentUser={user}
            onOpenChat={(id) => handleOpenChatWithSeller(id, 'teammate')}
          />
        )}

        {/* Admin Portal */}
        {activeTab === 'admin' && (
          <AdminDashboard
            products={products}
            users={[user, mockUser]}
            onApproveProduct={handleApproveProduct}
            onDeleteProduct={handleDeleteProduct}
            onFlagProduct={handleFlagProduct}
          />
        )}
      </main>

      {/* Floating 24/7 Gemini AI Assistant */}
      <AIChatBot onSearchCampus={handleAiSmartSearch} />

      {/* Modals & Drawers */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          currentUser={user}
          onClose={() => setSelectedProduct(null)}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onOpenChatWithSeller={handleOpenChatWithSeller}
        />
      )}

      {showCreateModal && (
        <CreateListingModal
          currentUser={user}
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateProduct}
        />
      )}

      {showCompareModal && (
        <CompareModal
          comparedProducts={products.filter((p) => comparedIds.includes(p.id))}
          onRemove={(id) => setComparedIds(comparedIds.filter((i) => i !== id))}
          onClearAll={() => setComparedIds([])}
          onClose={() => setShowCompareModal(false)}
        />
      )}

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={(loggedUser) => setUser(loggedUser)}
        />
      )}

      <ChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        currentUser={user}
        threads={chatThreads}
        activeThreadId={activeThreadId}
        onSelectThread={(id) => setActiveThreadId(id)}
        onSendMessage={handleSendMessage}
      />

      <NotificationDrawer
        isOpen={showNotificationDrawer}
        onClose={() => setShowNotificationDrawer(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900 py-6 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-400">
          CampusMart AI © 2026 • Verified College Student Marketplace Platform
        </p>
        <p className="text-[11px] text-slate-600 mt-1">
          Zero Commission • Campus Pickup Verified • Powered by Google Gemini AI
        </p>
      </footer>
    </div>
  );
}
