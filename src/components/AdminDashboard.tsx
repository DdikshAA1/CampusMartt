import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  Users,
  ShoppingBag,
  AlertTriangle,
  BarChart2,
  Trash2,
} from 'lucide-react';
import { Product, User } from '../types';

interface AdminDashboardProps {
  products: Product[];
  users: User[];
  onApproveProduct: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
  onFlagProduct: (productId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  users,
  onApproveProduct,
  onDeleteProduct,
  onFlagProduct,
}) => {
  const [activeTab, setActiveTab] = useState<'fraud' | 'listings' | 'users' | 'analytics'>(
    'fraud'
  );
  const flaggedProducts = products.filter((p) => p.isFlaggedFraud);
  const pendingApprovals = products.filter((p) => !p.isApproved);
  const approvedListings = products.filter((p) => p.isApproved);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 rounded-3xl p-6 sm:p-8 border border-rose-500/40 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-rose-500/20 text-rose-300 px-3 py-1 rounded-full text-xs font-semibold border border-rose-500/40">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Campus Moderator & Security Admin Portal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            CampusMart AI Security Control Panel
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Monitor real-time AI fraud signals, approve pending student listings, verify college email credentials, and maintain marketplace trust.
          </p>
        </div>
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-center shrink-0">
          <p className="text-2xl font-black text-rose-400">{flaggedProducts.length}</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Flagged AI Fraud Risk
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Verified Students</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-white">{users.length}</p>
          <p className="text-[10px] text-emerald-400 font-semibold">100% College Email Verified</p>
        </div>
        <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Active Listings</span>
            <ShoppingBag className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-white">{approvedListings.length}</p>
          <p className="text-[10px] text-indigo-300 font-semibold">Campus Marketplace Live</p>
        </div>
        <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>AI Risk Detections</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black text-amber-400">{flaggedProducts.length}</p>
          <p className="text-[10px] text-amber-300 font-semibold">Automated Flagging</p>
        </div>
        <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Resolved Pickup QR</span>
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-black text-cyan-300">142</p>
          <p className="text-[10px] text-cyan-400 font-semibold">Zero Commission Completed</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('fraud')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'fraud'
              ? 'border-rose-500 text-rose-400 bg-rose-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>AI Fraud Inspector ({flaggedProducts.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('listings')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'listings'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Listing Approvals ({products.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'users'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Verified Students ({users.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'analytics'
              ? 'border-cyan-500 text-cyan-400 bg-cyan-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>Market Analytics</span>
        </button>
      </div>

      {/* Tab 1: AI Fraud Inspector */}
      {activeTab === 'fraud' && (
        <div className="space-y-4">
          {flaggedProducts.length === 0 ? (
            <div className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <p className="text-white font-bold text-sm">All Clean! No High-Risk Listings Pending Review</p>
              <p className="text-xs text-slate-400">
                CampusMart AI continually scans all new postings for price anomalies, off-campus spam, and fake accounts.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {flaggedProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-slate-800/90 p-5 rounded-2xl border border-rose-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={product.images[0]}
                      alt=""
                      className="w-16 h-16 rounded-xl object-cover border border-slate-700 shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="bg-rose-500/20 text-rose-300 text-[10px] font-bold px-2 py-0.5 rounded border border-rose-500/40">
                          Flagged Fraud Risk
                        </span>
                        <span className="text-xs text-slate-400">{product.category}</span>
                      </div>
                      <h4 className="font-bold text-white text-sm">{product.title}</h4>
                      <p className="text-xs text-rose-300 font-mono">
                        Reason: {product.fraudReason || 'Price outlier / off-campus external link'}
                      </p>
                      <p className="text-xs text-slate-400">
                        Seller: {product.sellerName} ({product.sellerDepartment})
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={() => onDeleteProduct(product.id)}
                      className="bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center space-x-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove & Ban</span>
                    </button>
                    <button
                      onClick={() => onApproveProduct(product.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center space-x-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Safe</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: All Listings */}
      {activeTab === 'listings' && (
        <div className="space-y-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 flex items-center justify-between gap-4 text-xs"
            >
              <div className="flex items-center space-x-3">
                <img src={p.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div>
                  <p className="font-bold text-white text-sm">{p.title}</p>
                  <p className="text-slate-400">
                    ₹{p.sellingPrice} • {p.category} • Posted by {p.sellerName}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onFlagProduct(p.id)}
                  className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 px-3 py-1.5 rounded-xl font-bold transition"
                >
                  Flag Risk
                </button>
                <button
                  onClick={() => onDeleteProduct(p.id)}
                  className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 rounded-xl font-bold transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Verified Students */}
      {activeTab === 'users' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 flex items-center justify-between text-xs"
            >
              <div className="flex items-center space-x-3">
                <img src={u.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover border border-emerald-500" />
                <div>
                  <p className="font-bold text-white">{u.name}</p>
                  <p className="text-slate-400">{u.email}</p>
                  <p className="text-indigo-300">{u.department} • {u.semester}</p>
                </div>
              </div>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                VERIFIED STUDENT
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Market Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800/90 p-5 rounded-2xl border border-slate-700 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Inventory Value</span>
              <p className="text-3xl font-black text-white">
                ₹{products.reduce((sum, p) => sum + (p.sellingPrice || 0), 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-400">Total valuation of student listings</p>
            </div>
            <div className="bg-slate-800/90 p-5 rounded-2xl border border-slate-700 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Item Price</span>
              <p className="text-3xl font-black text-cyan-400">
                ₹{products.length > 0 ? Math.round(products.reduce((sum, p) => sum + (p.sellingPrice || 0), 0) / products.length).toLocaleString() : 0}
              </p>
              <p className="text-[11px] text-slate-400">Across all college categories</p>
            </div>
            <div className="bg-slate-800/90 p-5 rounded-2xl border border-slate-700 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Market Safety Index</span>
              <p className="text-3xl font-black text-emerald-400">
                {products.length > 0 ? Math.round(((products.length - flaggedProducts.length) / products.length) * 100) : 100}%
              </p>
              <p className="text-[11px] text-slate-400">Verified clean, non-flagged listings</p>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-slate-800/90 p-6 rounded-2xl border border-slate-700 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-cyan-400" />
              <span>Listings by Category</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
              {Array.from(new Set(products.map((p) => p.category))).map((cat) => {
                const count = products.filter((p) => p.category === cat).length;

                return (
                  <div key={cat} className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/80 flex items-center justify-between">
                    <span className="text-slate-300 font-medium">{cat}</span>
                    <span className="bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded-lg border border-indigo-500/30">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
