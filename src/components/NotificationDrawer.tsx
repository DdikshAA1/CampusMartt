import React from 'react';
import { X, Bell, MessageSquare, Tag, ShieldCheck, Calendar, ShieldAlert } from 'lucide-react';
import { NotificationItem } from '../types';
import { sampleNotifications } from '../data/mockData';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications?: NotificationItem[];
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications = sampleNotifications,
}) => {
  if (!isOpen) return null;

  const getNotifMeta = (type: NotificationItem['type']) => {
    switch (type) {
      case 'price_drop':
        return { icon: Tag, color: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30' };
      case 'chat':
        return { icon: MessageSquare, color: 'text-indigo-400 bg-indigo-500/20 border-indigo-500/30' };
      case 'event':
      case 'internship':
        return { icon: Calendar, color: 'text-purple-400 bg-purple-500/20 border-purple-500/30' };
      case 'admin':
        return { icon: ShieldAlert, color: 'text-amber-400 bg-amber-500/20 border-amber-500/30' };
      default:
        return { icon: ShieldCheck, color: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30' };
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="bg-slate-900 border-l border-slate-700/80 w-full max-w-md h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white">Campus Notifications</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {notifications.map((n) => {
            const meta = getNotifMeta(n.type);
            const IconComponent = meta.icon;
            return (
              <div
                key={n.id}
                className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2 flex items-start space-x-3"
              >
                <div className={`p-2.5 rounded-xl border shrink-0 ${meta.color}`}>
                  <IconComponent className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-white">{n.title}</h4>
                    <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{n.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
