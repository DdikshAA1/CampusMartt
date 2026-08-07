import React from 'react';
import {
  Heart,
  MapPin,
  ShieldCheck,
  Scale,
  RefreshCw,
  Gift,
  Handshake,
  Tag,
  Eye,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  isCompared: boolean;
  onToggleCompare: (product: Product, e: React.MouseEvent) => void;
  onOpenChatWithSeller: (sellerId: string, productId: string, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  isWishlisted,
  onToggleWishlist,
  isCompared,
  onToggleCompare,
  onOpenChatWithSeller,
}) => {
  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'New':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Like New':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'Good':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
      default:
        return 'bg-slate-700/60 text-slate-300 border-slate-600';
    }
  };

  return (
    <div
      onClick={() => onSelect(product)}
      className="group bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/[0.08] hover:border-indigo-500/30 transition-all duration-300 flex flex-col justify-between shadow-lg"
    >
      {/* Card Header & Image Container */}
      <div className="relative aspect-video bg-slate-800/80 rounded-xl mb-3 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Overlay Badges */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5 z-10">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border backdrop-blur-md ${getConditionColor(
              product.condition
            )}`}
          >
            {product.condition}
          </span>
        </div>

        {/* Top Right Action Overlay (Wishlist & Compare) */}
        <div className="absolute top-2 right-2 flex flex-row gap-1 z-10">
          <button
            onClick={(e) => onToggleWishlist(product.id, e)}
            className={`p-1.5 rounded-lg backdrop-blur-md transition shadow ${
              isWishlisted
                ? 'bg-rose-500 text-white'
                : 'bg-black/60 hover:bg-black/80 text-slate-300'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={(e) => onToggleCompare(product, e)}
            className={`p-1.5 rounded-lg backdrop-blur-md transition shadow ${
              isCompared
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'bg-black/60 hover:bg-black/80 text-slate-300'
            }`}
            title={isCompared ? 'Comparing' : 'Compare with another item'}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* AI Smart Price Badge */}
        {product.aiSuggestedPrice && (
          <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] font-bold text-indigo-300 flex items-center space-x-1">
            <Sparkles className="w-2.5 h-2.5 text-cyan-400" />
            <span>AI SMARTPRICE</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between space-y-2">
        <div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
            <span className="font-bold text-indigo-400 uppercase tracking-widest">
              {product.category}
            </span>
            <span className="flex items-center space-x-1">
              <Eye className="w-3 h-3 text-slate-500" />
              <span>{product.views}</span>
            </span>
          </div>

          <h3 className="font-semibold text-sm text-slate-100 line-clamp-1 group-hover:text-indigo-300 transition-colors">
            {product.title}
          </h3>

          <p className="text-xs text-slate-400 mt-0.5 line-clamp-2 leading-snug">{product.description}</p>
        </div>

        {/* Pricing & Badges */}
        <div className="pt-2 border-t border-white/5 space-y-2">
          <div className="flex justify-between items-baseline">
            <div>
              {product.sellingPrice > 0 ? (
                <div className="flex items-baseline space-x-1">
                  <span className="text-base font-bold text-indigo-400">₹{product.sellingPrice}</span>
                  {product.rentPrice && (
                    <span className="text-[10px] text-amber-400 font-semibold">
                      • Rent ₹{product.rentPrice}/{product.rentPeriod}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-xs font-extrabold text-emerald-400">FREE DONATION</span>
              )}
            </div>

            <span className="text-[10px] text-slate-500">{product.sellerDepartment}</span>
          </div>

          <div className="flex items-center justify-between gap-1 text-[10px]">
            <div className="flex items-center space-x-1 text-slate-400 truncate max-w-[130px]">
              <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
              <span className="truncate">{product.pickupLocation}</span>
            </div>

            <div className="flex gap-1 shrink-0">
              {product.transactionTypes.includes('buy') && (
                <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] rounded uppercase font-bold tracking-wider">
                  Buy
                </span>
              )}
              {product.transactionTypes.includes('rent') && (
                <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded uppercase font-bold tracking-wider">
                  Rent
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="pt-2 flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="flex-1 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold py-1.5 px-3 rounded-lg border border-white/10 transition"
          >
            Details
          </button>

          <button
            onClick={(e) => onOpenChatWithSeller(product.sellerId, product.id, e)}
            className="bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold py-1.5 px-3 rounded-lg transition shadow-md shadow-indigo-500/20"
          >
            Chat
          </button>
        </div>
      </div>
    </div>
  );
};
