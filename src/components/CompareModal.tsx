import React from 'react';
import { X, Scale, Trash2, CheckCircle2, MapPin, Tag } from 'lucide-react';
import { Product } from '../types';

interface CompareModalProps {
  comparedProducts: Product[];
  onRemove: (productId: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  comparedProducts,
  onRemove,
  onClearAll,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full text-slate-100 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center space-x-2">
            <Scale className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">Campus Product Comparison</h2>
            <span className="text-xs text-slate-400">({comparedProducts.length} items)</span>
          </div>

          <div className="flex items-center space-x-3">
            {comparedProducts.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Matrix Container */}
        <div className="p-6 overflow-x-auto">
          {comparedProducts.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-slate-400 text-sm">No items selected for comparison.</p>
              <p className="text-xs text-slate-500">
                Click the scale icon on any product card to compare specs, prices, and locations.
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-xs text-slate-300 min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="py-3 px-4 w-1/4 font-semibold text-slate-400">Feature</th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="py-3 px-4 font-bold text-white relative">
                      <button
                        onClick={() => onRemove(p.id)}
                        className="absolute top-2 right-2 p-1 text-slate-500 hover:text-rose-400"
                        title="Remove from comparison"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="w-20 h-16 rounded-lg bg-slate-950 overflow-hidden mb-2 border border-slate-800">
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <p className="line-clamp-2 text-xs font-semibold text-indigo-300">{p.title}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Selling Price</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 font-bold text-emerald-400 text-sm">
                      {p.sellingPrice > 0 ? `₹${p.sellingPrice}` : 'FREE DONATION'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Rent Price</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-amber-400 font-medium">
                      {p.rentPrice ? `₹${p.rentPrice} / ${p.rentPeriod}` : 'N/A'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Condition</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 font-semibold text-white">
                      {p.condition}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Category</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-indigo-300">
                      {p.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Seller & Dept</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4">
                      <p className="font-semibold text-white">{p.sellerName}</p>
                      <p className="text-[10px] text-slate-400">{p.sellerDepartment}</p>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-400">Pickup Location</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-rose-300">
                      {p.pickupLocation}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
