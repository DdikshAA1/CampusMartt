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
  mockUsers,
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
  Sparkles,
  ShoppingBag,
  Plus,
  Heart,
  ArrowLeft,
  PackageOpen,
} from 'lucide-react';

export default function App() {

  // Navigation & User State
  const [activeTab, setActiveTab] = useState<
    'marketplace' | 'notes' | 'internships' | 'events' | 'lostfound' | 'roommates' | 'teammates' | 'admin' | 'wishlist' | 'my_listings'
  >('marketplace');
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  // Authentication State (defaults to demo student session so the app loads immediately)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const loggedOut = localStorage.getItem('campusmart_logged_out');
    if (loggedOut === 'true') return false;
    return true;
  });
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('campusmart_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) { }
    }
    return mockUser;
  });
  const [role, setRole] = useState<UserRole>(() => user?.role || 'student');

  const handleLoginSuccess = (loggedUser: User) => {
    setUser(loggedUser);
    setRole(loggedUser.role);
    setIsAuthenticated(true);
    localStorage.removeItem('campusmart_logged_out');
    localStorage.setItem('campusmart_user', JSON.stringify(loggedUser));
  };

  const handleLogout = () => {
    localStorage.removeItem('campusmart_user');
    localStorage.setItem('campusmart_logged_out', 'true');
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

  // Bug Fix #3: Corrected ID from 'prod_1' to 'prod_01' to match actual mockData IDs
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod_01']);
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
        // Bug Fix #5: Server returns 'explanation', not 'naturalLanguageSummary'
        setAiSearchSummary(data.naturalLanguageSummary ?? data.explanation ?? `Found ${data.matchedProductIds.length} campus items matching "${query}".`);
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
    // Bug Fix #17: Exclude unavailable/sold listings from the grid
    return matchesCategory && matchesType && matchesSearch && p.isAvailable;
  });

  // Sort
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.sellingPrice - b.sellingPrice;
    if (sortBy === 'price-high') return b.sellingPrice - a.sellingPrice;
    if (sortBy === 'newest')
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return b.views - a.views;
  });

  // Bug Fix #15: Include all 15 categories defined in ProductCategory type
  const categories: Array<ProductCategory | 'All'> = [
    'All',
    'Books',
    'Notes',
    'Electronics',
    'Laptops',
    'Mobile Phones',
    'Hostel Furniture',
    'Cycles',
    'Calculators',
    'Lab Coats',
    'Lab Equipment',
    'Sports Equipment',
    'Musical Instruments',
    'Fashion',
    'Stationery',
    'Miscellaneous',
  ];

  if (!isAuthenticated || !user) {
    return <AuthGate onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] text-zinc-900 flex flex-col font-sans selection:bg-zinc-900 selection:text-white">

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
        openAIChat={() => setIsAIChatOpen(true)}
      />

      {/* Dynamic View Sections */}

      <main className="flex-1 pb-16">
        {activeTab === 'marketplace' && (
          <div className="space-y-8">

            {/* Hero Section */}
            <HeroBanner
              onPostClick={() => setShowCreateModal(true)}
              onOpenAIChat={() => setIsAIChatOpen(true)}
            />

            {/* AI Summary Banner if query active */}
            {aiSearchSummary && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-teal-50 border border-teal-200 px-4 py-3 rounded-xl flex items-center justify-between text-xs text-teal-900">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>{aiSearchSummary}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setAiSearchSummary(null);
                    }}
                    className="text-teal-700 hover:text-teal-950 font-semibold cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}

            {/* Main Marketplace Controls & Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">

              {/* Filter Controls Bar */}
              <div className="bg-white p-3 rounded-xl border border-zinc-200 flex flex-col lg:flex-row items-center justify-between gap-3">

                {/* Categories Horizontal Scroll */}
                <div className="flex items-center space-x-1.5 overflow-x-auto w-full lg:w-auto scrollbar-none pb-1 lg:pb-0">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-colors cursor-pointer ${selectedCategory === cat
                        ? 'bg-zinc-900 text-white'
                        : 'bg-zinc-100 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/70'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Right Filter Chips: Transaction Mode & Sorting */}
                <div className="flex items-center space-x-2.5 w-full lg:w-auto justify-between lg:justify-end shrink-0">

                  {/* Transaction Types */}
                  <div className="flex bg-zinc-100 p-1 rounded-lg text-xs font-medium">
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
                        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${selectedTransactionType === item.type
                          ? 'bg-white text-zinc-950 shadow-xs'
                          : 'text-zinc-500 hover:text-zinc-900'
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
                    className="bg-white text-xs text-zinc-700 border border-zinc-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-zinc-400 cursor-pointer"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest Listed</option>
                  </select>
                </div>
              </div>

              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
                <div className="text-center py-16 bg-white rounded-2xl border border-zinc-200 space-y-3">
                  <ShoppingBag className="w-10 h-10 text-zinc-300 mx-auto" />
                  <h3 className="text-base font-semibold text-zinc-900">No listings match your filter</h3>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                    Try clearing your search or list the first item in this category.
                  </p>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors mt-2 inline-flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>List an Item</span>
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
            users={Array.from(new Map([...mockUsers, user].map(u => [u.id, u])).values())}
            onApproveProduct={handleApproveProduct}
            onDeleteProduct={handleDeleteProduct}
            onFlagProduct={handleFlagProduct}
          />
        )}

        {/* Wishlist View */}
        {activeTab === 'wishlist' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
                  <Heart className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-zinc-950">Saved Items</h2>
                  <p className="text-xs text-zinc-500">
                    {wishlistIds.length} {wishlistIds.length === 1 ? 'item' : 'items'} saved
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('marketplace')}
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-white border border-zinc-200 px-3.5 py-2 rounded-lg transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Marketplace</span>
              </button>
            </div>
            {products.filter((p) => wishlistIds.includes(p.id)).length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {products
                  .filter((p) => wishlistIds.includes(p.id))
                  .map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={true}
                      isCompared={comparedIds.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onToggleCompare={handleToggleCompare}
                      onSelect={(p) => setSelectedProduct(p)}
                      onOpenChatWithSeller={handleOpenChatWithSeller}
                    />
                  ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-zinc-200 space-y-3">
                <Heart className="w-10 h-10 text-zinc-300 mx-auto" />
                <h3 className="text-base font-semibold text-zinc-900">No saved items yet</h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Tap the heart icon on any listing to save it here for quick access.
                </p>
                <button
                  onClick={() => setActiveTab('marketplace')}
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors mt-2 inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Browse Marketplace</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* My Listings View */}
        {activeTab === 'my_listings' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-zinc-100 text-zinc-800 border border-zinc-200">
                  <PackageOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-zinc-950">My Listings</h2>
                  <p className="text-xs text-zinc-500">Manage items you have posted on CampusMart</p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors inline-flex items-center space-x-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>List New Item</span>
              </button>
            </div>
            {products.filter((p) => p.sellerId === user.id).length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {products
                  .filter((p) => p.sellerId === user.id)
                  .map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      isCompared={comparedIds.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onToggleCompare={handleToggleCompare}
                      onSelect={(p) => setSelectedProduct(p)}
                      onOpenChatWithSeller={handleOpenChatWithSeller}
                    />
                  ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-zinc-200 space-y-3">
                <PackageOpen className="w-10 h-10 text-zinc-300 mx-auto" />
                <h3 className="text-base font-semibold text-zinc-900">No listings posted yet</h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Have textbooks, calculators, cycles, or notes you no longer need? Post them for fellow students.
                </p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors mt-2 inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>List an Item</span>
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Campus Helper Chat Widget */}
      <AIChatBot onSearchCampus={handleAiSmartSearch} isOpen={isAIChatOpen} onOpenChange={setIsAIChatOpen} />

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
      <footer className="border-t border-zinc-200 bg-white py-6 text-center text-xs text-zinc-500">
        <p className="font-medium text-zinc-700">
          CampusMart © 2026 • Verified Student Marketplace
        </p>
        <p className="text-[11px] text-zinc-400 mt-1">
          Zero Commission • Safe On-Campus Pickups
        </p>
      </footer>
    </div>
  );
}
