import React from 'react';
import { X, QrCode, ShieldCheck, MapPin, CheckCircle2, Download, Share2 } from 'lucide-react';
import { Product, User } from '../types';

interface QRCodeModalProps {
  product: Product;
  currentUser: User;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({
  product,
  currentUser,
  onClose,
}) => {
  const codeValue = `CAMPUSMART-VERIFIED-${product.id}-${currentUser.id}-PICKUP`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-indigo-500/40 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center mx-auto text-indigo-400">
            <QrCode className="w-6 h-6" />
          </div>

          <h3 className="text-xl font-bold text-white">Campus Pickup QR Code</h3>
          <p className="text-xs text-slate-300">
            Show this QR code to <span className="font-semibold text-indigo-300">{product.sellerName}</span> when meeting on campus to instantly confirm item exchange & completion.
          </p>

          {/* QR Code Container */}
          <div className="bg-white p-6 rounded-2xl border-4 border-indigo-500/30 max-w-[220px] mx-auto shadow-inner flex flex-col items-center justify-center">
            {/* SVG Simulated QR Pattern */}
            <svg
              className="w-40 h-40 text-slate-900"
              viewBox="0 0 100 100"
              fill="currentColor"
            >
              <rect x="0" y="0" width="30" height="30" />
              <rect x="5" y="5" width="20" height="20" fill="white" />
              <rect x="10" y="10" width="10" height="10" />

              <rect x="70" y="0" width="30" height="30" />
              <rect x="75" y="5" width="20" height="20" fill="white" />
              <rect x="80" y="10" width="10" height="10" />

              <rect x="0" y="70" width="30" height="30" />
              <rect x="5" y="75" width="20" height="20" fill="white" />
              <rect x="10" y="80" width="10" height="10" />

              <rect x="35" y="10" width="10" height="10" />
              <rect x="50" y="10" width="10" height="10" />
              <rect x="35" y="25" width="15" height="15" />
              <rect x="55" y="35" width="20" height="10" />
              <rect x="10" y="35" width="20" height="10" />
              <rect x="40" y="50" width="20" height="20" />
              <rect x="70" y="50" width="15" height="15" />
              <rect x="70" y="75" width="20" height="15" />
              <rect x="35" y="80" width="15" height="10" />
            </svg>
            <p className="text-[10px] text-slate-600 font-mono mt-2 tracking-tight">
              {codeValue.slice(0, 24)}...
            </p>
          </div>

          {/* Details */}
          <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/80 text-left text-xs space-y-2 mt-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Item:</span>
              <span className="font-semibold text-white truncate max-w-[180px]">{product.title}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Pickup Location:</span>
              <span className="font-medium text-rose-300 flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{product.pickupLocation}</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Seller:</span>
              <span className="font-medium text-emerald-300">{product.sellerName} ({product.sellerDepartment})</span>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-2 text-[11px] text-emerald-400 pt-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Campus Security Verified • Zero Commission</span>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-xl text-xs transition shadow-lg mt-2"
          >
            Done & Close
          </button>
        </div>
      </div>
    </div>
  );
};
