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
        return { icon: Tag, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
      case 'chat':
        return { icon: MessageSquare, color: 'text-teal-700 bg-teal-50 border-zinc-200' };
      case 'event':
      case 'internship':
        return { icon: Calendar, color: 'text-zinc-700 bg-zinc-100 border-zinc-200' };
      case 'admin':
        return { icon: ShieldAlert, color: 'text-amber-700 bg-amber-50 border-amber-200' };
      default:
        return { icon: ShieldCheck, color: 'text-teal-700 bg-sky-50 border-zinc-200' };
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-xs flex justify-end">
      <div className="bg-white border-l border-zinc-200 w-full max-w-md h-full flex flex-col shadow-xl animate-in slide-in-from-right duration-300">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-bold text-zinc-900">Campus Notifications</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-600 transition"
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
                className="bg-zinc-50 p-4 rounded-2xl border border-zinc-200 space-y-2 flex items-start space-x-3"
              >
                <div className={`p-2.5 rounded-xl border shrink-0 ${meta.color}`}>
                  <IconComponent className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-zinc-900">{n.title}</h4>
                    <span className="text-[10px] text-zinc-500">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">{n.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
