import React, { useState } from 'react';
import { MessageSquare, Send, Image, Mic, Radio, X, CheckCheck, Paperclip } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface EmergencyChatModalProps {
  onClose: () => void;
}

export const EmergencyChatModal: React.FC<EmergencyChatModalProps> = ({ onClose }) => {
  const { chatMessages, sendMessage, currentUser, activeRole } = useApp();
  const [inputText, setInputText] = useState('');

  const emergencyTemplates = [
    "🚨 TRAPPED: Need rescue skiff at balcony",
    "💉 MEDICAL: Patient requires oxygen & IV fluids",
    "🚧 ROAD BLOCK: Valencia St underpass submerged",
    "🏠 SHELTER: Rations required for 50 evacuees"
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full h-[600px] flex flex-col overflow-hidden shadow-2xl text-white">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl">
              <Radio className="w-5 h-5 animate-pulse text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base uppercase text-white">Encrypted Emergency Radio Channel</h3>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono px-2 py-0.5 rounded font-bold">AES-256</span>
              </div>
              <p className="text-xs text-gray-400">Broadcasting as: <strong className="text-red-400">{currentUser.name} ({activeRole.toUpperCase()})</strong></p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Emergency Templates Bar */}
        <div className="bg-slate-800/80 p-2 border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] font-extrabold text-amber-400 uppercase shrink-0 px-2">Quick Templates:</span>
          {emergencyTemplates.map((t, idx) => (
            <button
              key={idx}
              onClick={() => sendMessage(t)}
              className="px-2.5 py-1 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-semibold text-gray-200 whitespace-nowrap transition border border-slate-600"
            >
              {t}
            </button>
          ))}
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/60">
          {chatMessages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono mb-1">
                  <span className="font-bold text-white">{msg.senderName}</span>
                  <span className="bg-slate-800 text-red-400 px-1.5 py-0.2 rounded uppercase">{msg.senderRole}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <div className={`p-3 rounded-2xl max-w-md text-xs font-medium ${
                  isMe
                    ? 'bg-red-600 text-white rounded-tr-none'
                    : 'bg-slate-800 text-gray-100 rounded-tl-none border border-slate-700'
                }`}>
                  <p>{msg.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message Input Form */}
        <form onSubmit={handleSend} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
          <button
            type="button"
            onClick={() => sendMessage("📷 Photo Attachment: Damage Scene Snapshot", "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=400")}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-gray-300 rounded-xl transition"
            title="Attach Photo"
          >
            <Image className="w-5 h-5" />
          </button>
          
          <input
            type="text"
            placeholder="Type emergency radio transmission..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
          />

          <button
            type="submit"
            className="p-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl shadow transition"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>

      </div>
    </div>
  );
};
