import React from 'react';
import { X, Scale, Trash2 } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-zinc-200 rounded-2xl max-w-4xl w-full text-zinc-900 shadow-xl relative overflow-hidden animate-in fade-in zoom-in duration-200 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 bg-white">
          <div className="flex items-center space-x-2">
            <Scale className="w-5 h-5 text-teal-700" />
            <h2 className="text-lg font-bold text-zinc-900">Campus Product Comparison</h2>
            <span className="text-xs text-zinc-500">({comparedProducts.length} items)</span>
          </div>

          <div className="flex items-center space-x-3">
            {comparedProducts.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-rose-700 hover:text-rose-800 flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-600 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Matrix Container */}
        <div className="p-6 overflow-x-auto">
          {comparedProducts.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-zinc-500 text-sm">No items selected for comparison.</p>
              <p className="text-xs text-zinc-400">
                Click the scale icon on any product card to compare specs, prices, and locations.
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-xs text-zinc-600 min-w-[600px]">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="py-3 px-4 w-1/4 font-semibold text-zinc-500">Feature</th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="py-3 px-4 font-bold text-zinc-900 relative">
                      <button
                        onClick={() => onRemove(p.id)}
                        className="absolute top-2 right-2 p-1 text-zinc-400 hover:text-rose-700"
                        title="Remove from comparison"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="w-20 h-16 rounded-lg bg-zinc-50 overflow-hidden mb-2 border border-zinc-200">
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <p className="line-clamp-2 text-xs font-semibold text-teal-800">{p.title}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-500">Selling Price</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 font-bold text-emerald-700 text-sm">
                      {p.sellingPrice > 0 ? `₹${p.sellingPrice}` : 'FREE DONATION'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-500">Rent Price</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-amber-700 font-medium">
                      {p.rentPrice ? `₹${p.rentPrice} / ${p.rentPeriod}` : 'N/A'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-500">Condition</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 font-semibold text-zinc-900">
                      {p.condition}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-500">Category</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-teal-800">
                      {p.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-500">Seller & Dept</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4">
                      <p className="font-semibold text-zinc-900">{p.sellerName}</p>
                      <p className="text-[10px] text-zinc-500">{p.sellerDepartment}</p>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-500">Pickup Location</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-rose-800">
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
