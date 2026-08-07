import React, { useState } from 'react';
import {
  X,
  Send,
  ShieldCheck,
  MapPin,
  MessageSquare,
  QrCode,
  User,
  CheckCheck,
} from 'lucide-react';
import { ChatMessage, ChatThread, User as UserType } from '../types';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserType;
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (threadId: string) => void;
  onSendMessage: (threadId: string, text: string) => void;
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  isOpen,
  onClose,
  currentUser,
  threads,
  activeThreadId,
  onSelectThread,
  onSendMessage,
}) => {
  const [inputText, setInputText] = useState('');

  if (!isOpen) return null;

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeThread) return;
    onSendMessage(activeThread.id, inputText);
    setInputText('');
  };

  const quickReplies = [
    'Is this item still available?',
    'Can we meet near Central Canteen?',
    'Will you take ₹800 for it?',
    'I can pick it up today at 4 PM!',
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="bg-slate-900 border-l border-slate-700/80 w-full max-w-2xl h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Campus Student Messenger</h2>
              <p className="text-xs text-slate-400">End-to-End Encrypted Campus Chat</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Layout: Thread List + Chat Messages */}
        <div className="flex-1 flex overflow-hidden">
          {/* Thread List Sidebar */}
          <div className="w-1/3 border-r border-slate-800 overflow-y-auto bg-slate-950/50 hidden sm:block">
            {threads.map((thread) => {
              const otherUser =
                thread.participant1Id === currentUser.id
                  ? { name: thread.participant2Name, avatar: thread.participant2Avatar }
                  : { name: thread.participant1Name, avatar: thread.participant1Avatar };

              const isSelected = thread.id === activeThreadId;

              return (
                <button
                  key={thread.id}
                  onClick={() => onSelectThread(thread.id)}
                  className={`w-full p-3.5 text-left flex items-start space-x-3 border-b border-slate-800/60 transition ${
                    isSelected ? 'bg-indigo-950/50 border-l-4 border-l-indigo-500' : 'hover:bg-slate-800/40'
                  }`}
                >
                  <img
                    src={otherUser.avatar}
                    alt={otherUser.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-700"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-xs text-white truncate">{otherUser.name}</p>
                      {thread.unreadCount > 0 && (
                        <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0"></span>
                      )}
                    </div>
                    {thread.itemTitle && (
                      <p className="text-[10px] text-indigo-300 truncate mt-0.5">
                        Item: {thread.itemTitle}
                      </p>
                    )}
                    <p className="text-[11px] text-slate-400 truncate mt-1">
                      {thread.lastMessage || 'Start conversation...'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Chat Thread Panel */}
          <div className="flex-1 flex flex-col bg-slate-900 justify-between">
            {activeThread ? (
              <>
                {/* Active Chat Header */}
                <div className="px-5 py-3 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={
                        activeThread.participant1Id === currentUser.id
                          ? activeThread.participant2Avatar
                          : activeThread.participant1Avatar
                      }
                      alt=""
                      className="w-9 h-9 rounded-full object-cover border border-indigo-500"
                    />
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="font-bold text-sm text-white">
                          {activeThread.participant1Id === currentUser.id
                            ? activeThread.participant2Name
                            : activeThread.participant1Name}
                        </span>
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <p className="text-[10px] text-slate-400">Verified Campus Student</p>
                    </div>
                  </div>

                  {activeThread.itemTitle && (
                    <span className="text-[10px] bg-slate-800 border border-slate-700 text-indigo-300 font-medium px-2.5 py-1 rounded-lg truncate max-w-[150px]">
                      {activeThread.itemTitle}
                    </span>
                  )}
                </div>

                {/* Messages Body */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/30">
                  {activeThread.messages.map((msg) => {
                    const isMe = msg.senderId === currentUser.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl p-3 text-xs shadow ${
                            isMe
                              ? 'bg-indigo-600 text-white rounded-br-none'
                              : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                          }`}
                        >
                          <p className="leading-relaxed">{msg.text}</p>
                          <div className="flex items-center justify-end space-x-1 mt-1 text-[9px] text-slate-300 opacity-80">
                            <span>
                              {new Date(msg.timestamp).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                            {isMe && <CheckCheck className="w-3 h-3 text-cyan-300" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick replies & Form */}
                <div className="p-3 border-t border-slate-800 bg-slate-900 space-y-2">
                  <div className="flex items-center space-x-1 overflow-x-auto scrollbar-none pb-1">
                    {quickReplies.map((reply) => (
                      <button
                        key={reply}
                        onClick={() => onSendMessage(activeThread.id, reply)}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] px-2.5 py-1 rounded-lg border border-slate-700 shrink-0 transition"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSend} className="flex gap-2">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Type your message to agree on campus pickup point..."
                      className="flex-1 bg-slate-800 border border-slate-700 text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="submit"
                      className="bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-xl transition shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center p-6 text-center text-slate-500 text-xs">
                Select a conversation thread on the left to start messaging.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
