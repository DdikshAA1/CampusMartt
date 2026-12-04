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
      <div className="border-b border-zinc-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-rose-50 text-rose-800 px-2.5 py-1 rounded-md text-xs font-medium border border-rose-200">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Moderator & Security Console</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Marketplace Control Panel
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            Monitor fraud signals, approve pending student listings, verify student accounts, and oversee marketplace safety.
          </p>
        </div>
        <div className="bg-zinc-50 px-5 py-3.5 rounded-xl border border-zinc-200 text-center shrink-0">
          <p className="text-2xl font-bold text-rose-700">{flaggedProducts.length}</p>
          <p className="text-[11px] text-zinc-500 font-medium">
            Flagged Listings
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 space-y-1">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span>Verified Students</span>
            <Users className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-2xl font-black text-zinc-900">{users.length}</p>
          <p className="text-[10px] text-emerald-700 font-semibold">100% College Email Verified</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 space-y-1">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span>Active Listings</span>
            <ShoppingBag className="w-4 h-4 text-teal-700" />
          </div>
          <p className="text-2xl font-black text-zinc-900">{approvedListings.length}</p>
          <p className="text-[10px] text-teal-800 font-semibold">Campus Marketplace Live</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 space-y-1">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span>AI Risk Detections</span>
            <AlertTriangle className="w-4 h-4 text-amber-700" />
          </div>
          <p className="text-2xl font-black text-amber-700">{flaggedProducts.length}</p>
          <p className="text-[10px] text-amber-800 font-semibold">Automated Flagging</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-zinc-200 space-y-1">
          <div className="flex items-center justify-between text-zinc-500 text-xs">
            <span>Resolved Pickup QR</span>
            <CheckCircle2 className="w-4 h-4 text-teal-700" />
          </div>
          <p className="text-2xl font-black text-teal-800">142</p>
          <p className="text-[10px] text-teal-700 font-semibold">Zero Commission Completed</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200">
        <button
          onClick={() => setActiveTab('fraud')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'fraud'
              ? 'border-rose-500 text-rose-700 bg-rose-50'
              : 'border-transparent text-zinc-500 hover:text-zinc-950'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>AI Fraud Inspector ({flaggedProducts.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('listings')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'listings'
              ? 'border-zinc-900 text-teal-700 bg-teal-50'
              : 'border-transparent text-zinc-500 hover:text-zinc-950'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Listing Approvals ({products.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'users'
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50'
              : 'border-transparent text-zinc-500 hover:text-zinc-950'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Verified Students ({users.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-5 py-3 text-xs font-bold transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'analytics'
              ? 'border-zinc-900 text-teal-700 bg-sky-50'
              : 'border-transparent text-zinc-500 hover:text-zinc-950'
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
            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <p className="text-zinc-900 font-bold text-sm">All Clean! No High-Risk Listings Pending Review</p>
              <p className="text-xs text-zinc-500">
                CampusMart AI continually scans all new postings for price anomalies, off-campus spam, and fake accounts.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {flaggedProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white p-5 rounded-2xl border border-rose-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={product.images[0]}
                      alt=""
                      className="w-16 h-16 rounded-xl object-cover border border-zinc-200 shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="bg-rose-50 text-rose-800 text-[10px] font-bold px-2 py-0.5 rounded border border-rose-200">
                          Flagged Fraud Risk
                        </span>
                        <span className="text-xs text-zinc-500">{product.category}</span>
                      </div>
                      <h4 className="font-bold text-zinc-900 text-sm">{product.title}</h4>
                      <p className="text-xs text-rose-800 font-mono">
                        Reason: {product.fraudReason || 'Price outlier / off-campus external link'}
                      </p>
                      <p className="text-xs text-zinc-500">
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
              className="bg-white p-4 rounded-2xl border border-zinc-200 flex items-center justify-between gap-4 text-xs"
            >
              <div className="flex items-center space-x-3">
                <img src={p.images[0]} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div>
                  <p className="font-bold text-zinc-900 text-sm">{p.title}</p>
                  <p className="text-zinc-500">
                    ₹{p.sellingPrice} • {p.category} • Posted by {p.sellerName}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onFlagProduct(p.id)}
                  className="bg-amber-50 hover:bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-xl font-bold transition"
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
              className="bg-white p-4 rounded-2xl border border-zinc-200 flex items-center justify-between text-xs"
            >
              <div className="flex items-center space-x-3">
                <img src={u.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover border border-emerald-600" />
                <div>
                  <p className="font-bold text-zinc-900">{u.name}</p>
                  <p className="text-zinc-500">{u.email}</p>
                  <p className="text-teal-800">{u.department} • {u.semester}</p>
                </div>
              </div>
              <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2.5 py-1 rounded-lg">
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
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-2">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Total Inventory Value</span>
              <p className="text-3xl font-black text-zinc-900">
                ₹{products.reduce((sum, p) => sum + (p.sellingPrice || 0), 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-zinc-500">Total valuation of student listings</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-2">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Average Item Price</span>
              <p className="text-3xl font-black text-teal-700">
                ₹{products.length > 0 ? Math.round(products.reduce((sum, p) => sum + (p.sellingPrice || 0), 0) / products.length).toLocaleString() : 0}
              </p>
              <p className="text-[11px] text-zinc-500">Across all college categories</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-2">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Market Safety Index</span>
              <p className="text-3xl font-black text-emerald-700">
                {products.length > 0 ? Math.round(((products.length - flaggedProducts.length) / products.length) * 100) : 100}%
              </p>
              <p className="text-[11px] text-zinc-500">Verified clean, non-flagged listings</p>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-teal-700" />
              <span>Listings by Category</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
              {Array.from(new Set(products.map((p) => p.category))).map((cat) => {
                const count = products.filter((p) => p.category === cat).length;

                return (
                  <div key={cat} className="bg-white p-3 rounded-xl border border-zinc-200 flex items-center justify-between">
                    <span className="text-zinc-600 font-medium">{cat}</span>
                    <span className="bg-teal-50 text-teal-800 font-bold px-2 py-0.5 rounded-lg border border-zinc-200">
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
