import React, { useState } from 'react';
import {
  X,
  MapPin,
  ShieldCheck,
  MessageSquare,
  QrCode,
  Sparkles,
  Heart,
  Share2,
  RefreshCw,
  Gift,
  Handshake,
  Tag,
  Star,
  CheckCircle2,
  AlertTriangle,
  Clock,
  UserCheck,
} from 'lucide-react';
import { Product, User } from '../types';
import { QRCodeModal } from './QRCodeModal';

interface ProductDetailModalProps {
  product: Product;
  currentUser: User;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenChatWithSeller: (sellerId: string, productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currentUser,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onOpenChatWithSeller,
}) => {
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full text-slate-100 shadow-2xl relative my-auto overflow-hidden animate-in fade-in zoom-in duration-200">
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                {product.category}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-400 flex items-center space-x-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>Posted on Campus</span>
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                title="Share Listing"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`p-2 rounded-xl transition ${
                  isWishlisted
                    ? 'bg-rose-500 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {copiedLink && (
            <div className="bg-emerald-500 text-slate-950 text-xs font-semibold py-1 px-4 text-center">
              Listing link copied to clipboard!
            </div>
          )}

          {/* Modal Grid Content */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[80vh] overflow-y-auto">
            {/* Left Column: Image Gallery */}
            <div className="space-y-3">
              <div className="aspect-[4/3] rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 relative">
                <img
                  src={product.images[selectedImageIndex] || product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />

                <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-lg border border-slate-700 text-indigo-300">
                  {product.condition} Condition
                </span>
              </div>

              {/* Thumbnails if multiple */}
              {product.images.length > 1 && (
                <div className="flex space-x-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition ${
                        selectedImageIndex === idx ? 'border-indigo-500' : 'border-slate-800'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* AI Valuation Insights */}
              {product.aiSuggestedPrice && (
                <div className="bg-indigo-950/40 border border-indigo-500/30 p-4 rounded-2xl text-xs space-y-1.5">
                  <div className="flex items-center space-x-1.5 font-bold text-indigo-300">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span>AI Campus Price Valuation</span>
                  </div>
                  <p className="text-slate-300">
                    Fair market estimate:{' '}
                    <span className="font-bold text-emerald-400">
                      ₹{product.aiSuggestedPrice.minPrice} - ₹{product.aiSuggestedPrice.maxPrice}
                    </span>
                  </p>
                  <p className="text-slate-400 text-[11px]">{product.aiSuggestedPrice.reasoning}</p>
                </div>
              )}

              {/* Pickup Location Box */}
              <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 text-xs space-y-1">
                <div className="flex items-center space-x-1.5 text-rose-300 font-semibold">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Campus Pickup Location</span>
                </div>
                <p className="text-slate-200 font-medium">{product.pickupLocation}</p>
                <p className="text-[11px] text-slate-400">
                  Designated safe pickup point. Meet during daylight hours near the security desk or main hall.
                </p>
              </div>
            </div>

            {/* Right Column: Listing Details & Actions */}
            <div className="space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Title & Transaction Type Badges */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {product.transactionTypes.map((t) => (
                      <span
                        key={t}
                        className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {product.title}
                  </h2>
                </div>

                {/* Price Display */}
                <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700 flex items-center justify-between">
                  <div>
                    {product.sellingPrice > 0 ? (
                      <div>
                        <span className="text-2xl font-black text-white">
                          ₹{product.sellingPrice}
                        </span>
                        <span className="text-xs text-slate-400 ml-2">Asking Price</span>
                      </div>
                    ) : (
                      <span className="text-xl font-black text-emerald-400">
                        FREE DONATION
                      </span>
                    )}

                    {product.rentPrice && (
                      <p className="text-xs text-amber-400 font-semibold mt-1">
                        Rent Option: ₹{product.rentPrice} / {product.rentPeriod}
                      </p>
                    )}
                  </div>

                  {product.exchangeTarget && (
                    <div className="text-right max-w-[150px]">
                      <span className="text-[10px] text-purple-300 font-semibold block">
                        Open for Exchange:
                      </span>
                      <span className="text-xs text-slate-300 italic line-clamp-2">
                        "{product.exchangeTarget}"
                      </span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Item Description
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 rounded-xl border border-slate-800">
                    {product.description}
                  </p>
                </div>

                {/* Seller Card */}
                <div className="bg-gradient-to-r from-slate-800 to-indigo-950/60 p-4 rounded-2xl border border-indigo-500/30 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={product.sellerAvatar}
                      alt={product.sellerName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500"
                    />
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="font-bold text-sm text-white">{product.sellerName}</span>
                        <ShieldCheck className="w-4 h-4 text-emerald-400" title="Verified Student" />
                      </div>
                      <p className="text-xs text-indigo-300">{product.sellerDepartment}</p>
                      <div className="flex items-center space-x-1 text-xs text-amber-400 mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="font-semibold">{product.sellerRating}</span>
                        <span className="text-slate-400 text-[11px]">(Campus Verified)</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onOpenChatWithSeller(product.sellerId, product.id);
                      onClose();
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Direct Chat</span>
                  </button>
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="space-y-2 pt-3 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowQRModal(true)}
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center space-x-2 transition shadow-lg"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Generate Campus Pickup QR</span>
                  </button>

                  <button
                    onClick={() => {
                      onOpenChatWithSeller(product.sellerId, product.id);
                      onClose();
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-5 rounded-xl text-xs sm:text-sm transition flex items-center space-x-1.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Contact Seller</span>
                  </button>
                </div>

                <div className="flex items-center justify-center space-x-1 text-[11px] text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Campus Safety Protocol: Meet at public areas, verify product before payment.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showQRModal && (
        <QRCodeModal
          product={product}
          currentUser={currentUser}
          onClose={() => setShowQRModal(false)}
        />
      )}
    </>
  );
};
