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
  Star,
  CheckCircle2,
  Clock,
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
      <div className="fixed inset-0 z-50 bg-zinc-950/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <div className="bg-white border border-zinc-200 rounded-2xl max-w-4xl w-full text-zinc-900 shadow-xl relative my-auto overflow-hidden animate-in fade-in zoom-in duration-200">
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 bg-white">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                {product.category}
              </span>
              <span className="text-zinc-400">•</span>
              <span className="text-xs text-zinc-500 flex items-center space-x-1">
                <Clock className="w-3 h-3 text-zinc-500" />
                <span>Posted on Campus</span>
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-600 transition"
                title="Share Listing"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`p-2 rounded-xl transition ${
                  isWishlisted
                    ? 'bg-rose-500 text-white'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {copiedLink && (
            <div className="bg-emerald-600 text-white text-xs font-semibold py-1.5 px-4 text-center">
              Listing link copied to clipboard!
            </div>
          )}

          {/* Modal Grid Content */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[80vh] overflow-y-auto">
            {/* Left Column: Image Gallery */}
            <div className="space-y-3">
              <div className="aspect-[4/3] rounded-2xl bg-zinc-50 overflow-hidden border border-zinc-200 relative">
                <img
                  src={product.images[selectedImageIndex] || product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />

                <span className="absolute top-3 left-3 bg-white backdrop-blur-md text-xs font-bold px-3 py-1 rounded-lg border border-zinc-200 text-teal-800">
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
                        selectedImageIndex === idx ? 'border-zinc-900' : 'border-zinc-200'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* AI Valuation Insights */}
              {product.aiSuggestedPrice && (
                <div className="bg-teal-50 border border-zinc-200 p-4 rounded-2xl text-xs space-y-1.5">
                  <div className="flex items-center space-x-1.5 font-bold text-teal-800">
                    <Sparkles className="w-4 h-4 text-teal-700" />
                    <span>AI Campus Price Valuation</span>
                  </div>
                  <p className="text-zinc-600">
                    Fair market estimate:{' '}
                    <span className="font-bold text-emerald-700">
                      ₹{product.aiSuggestedPrice.minPrice} - ₹{product.aiSuggestedPrice.maxPrice}
                    </span>
                  </p>
                  <p className="text-zinc-500 text-[11px]">{product.aiSuggestedPrice.reasoning}</p>
                </div>
              )}

              {/* Pickup Location Box */}
              <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-200 text-xs space-y-1">
                <div className="flex items-center space-x-1.5 text-rose-800 font-semibold">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Campus Pickup Location</span>
                </div>
                <p className="text-zinc-800 font-medium">{product.pickupLocation}</p>
                <p className="text-[11px] text-zinc-500">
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
                        className="bg-teal-50 text-teal-800 border border-zinc-200 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 leading-snug">
                    {product.title}
                  </h2>
                </div>

                {/* Price Display */}
                <div className="bg-white p-4 rounded-2xl border border-zinc-200 flex items-center justify-between">
                  <div>
                    {product.sellingPrice > 0 ? (
                      <div>
                        <span className="text-2xl font-black text-zinc-900">
                          ₹{product.sellingPrice}
                        </span>
                        <span className="text-xs text-zinc-500 ml-2">Asking Price</span>
                      </div>
                    ) : (
                      <span className="text-xl font-black text-emerald-700">
                        FREE DONATION
                      </span>
                    )}

                    {product.rentPrice && (
                      <p className="text-xs text-amber-700 font-semibold mt-1">
                        Rent Option: ₹{product.rentPrice} / {product.rentPeriod}
                      </p>
                    )}
                  </div>

                  {product.exchangeTarget && (
                    <div className="text-right max-w-[150px]">
                      <span className="text-[10px] text-zinc-700 font-semibold block">
                        Open for Exchange:
                      </span>
                      <span className="text-xs text-zinc-600 italic line-clamp-2">
                        "{product.exchangeTarget}"
                      </span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1">
                    Item Description
                  </h4>
                  <p className="text-sm text-zinc-600 leading-relaxed bg-zinc-50 p-3.5 rounded-xl border border-zinc-200">
                    {product.description}
                  </p>
                </div>

                {/* Seller Card */}
                <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-200 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={product.sellerAvatar}
                      alt={product.sellerName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-zinc-900"
                    />
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="font-bold text-sm text-zinc-900">{product.sellerName}</span>
                        <ShieldCheck className="w-4 h-4 text-emerald-700" title="Verified Student" />
                      </div>
                      <p className="text-xs text-teal-800">{product.sellerDepartment}</p>
                      <div className="flex items-center space-x-1 text-xs text-amber-700 mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="font-semibold">{product.sellerRating}</span>
                        <span className="text-zinc-500 text-[11px]">(Campus Verified)</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onOpenChatWithSeller(product.sellerId, product.id);
                      onClose();
                    }}
                    className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Direct Chat</span>
                  </button>
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="space-y-2 pt-3 border-t border-zinc-200">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowQRModal(true)}
                    className="flex-1 bg-teal-700 hover:bg-teal-600 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center space-x-2 transition shadow-lg"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Generate Campus Pickup QR</span>
                  </button>

                  <button
                    onClick={() => {
                      onOpenChatWithSeller(product.sellerId, product.id);
                      onClose();
                    }}
                    className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3 px-5 rounded-xl text-xs sm:text-sm transition flex items-center space-x-1.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Contact Seller</span>
                  </button>
                </div>

                <div className="flex items-center justify-center space-x-1 text-[11px] text-zinc-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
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
