import React from 'react';
import { Heart, MapPin, Scale, MessageSquare } from 'lucide-react';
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
  const sellerFirstName = product.sellerName.split(' ')[0];

  return (
    <article
      onClick={() => onSelect(product)}
      className="group bg-white border border-zinc-200 hover:border-zinc-300 hover:shadow-md rounded-xl overflow-hidden cursor-pointer transition-all duration-200 flex flex-col justify-between"
    >
      {/* Product Photo */}
      <div className="relative aspect-[4/3] bg-zinc-100 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />

        {/* Quick Actions */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            onClick={(e) => onToggleCompare(product, e)}
            className={`p-1.5 rounded-full shadow-sm transition-colors cursor-pointer ${
              isCompared
                ? 'bg-zinc-900 text-white'
                : 'bg-white/90 hover:bg-white text-zinc-700'
            }`}
            title={isCompared ? 'Remove from Compare' : 'Compare'}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={(e) => onToggleWishlist(product.id, e)}
            className={`p-1.5 rounded-full shadow-sm transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-rose-600 text-white'
                : 'bg-white/90 hover:bg-white text-zinc-700 hover:text-rose-600'
            }`}
            title={isWishlisted ? 'Remove from Saved' : 'Save Item'}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            {product.sellingPrice > 0 ? (
              <span className="text-base font-bold text-zinc-950 tabular-nums">
                ₹{product.sellingPrice.toLocaleString()}
              </span>
            ) : (
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                Free
              </span>
            )}

            <span className="text-[11px] font-medium text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded">
              {product.condition}
            </span>
          </div>

          <h3 className="font-semibold text-sm text-zinc-900 line-clamp-1">
            {product.title}
          </h3>

          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="flex items-center space-x-1 truncate">
              <MapPin className="w-3 h-3 text-zinc-400 shrink-0" />
              <span className="truncate">{product.pickupLocation}</span>
            </span>
            {product.rentPrice && (
              <span className="text-[11px] font-medium text-teal-700 shrink-0 ml-2">
                Rent ₹{product.rentPrice}/{product.rentPeriod}
              </span>
            )}
          </div>
        </div>

        {/* Seller & Message Row */}
        <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2 min-w-0">
            <img
              src={product.sellerAvatar}
              alt={product.sellerName}
              className="w-5 h-5 rounded-full object-cover border border-zinc-200 shrink-0"
            />
            <span className="text-xs text-zinc-600 truncate">
              {sellerFirstName} · {product.sellerDepartment.split(' ')[0]}
            </span>
          </div>

          <button
            onClick={(e) => onOpenChatWithSeller(product.sellerId, product.id, e)}
            className="text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200/80 py-1 px-2.5 rounded-md transition-colors flex items-center space-x-1 shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-3 h-3" />
            <span>Message</span>
          </button>
        </div>
      </div>
    </article>
  );
};
