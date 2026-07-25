import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MessageSquare,
  Send,
  X,
  ShieldAlert,
  Bot,
  User,
  Radio
} from 'lucide-react';

interface EmergencyChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyChatModal: React.FC<EmergencyChatModalProps> = ({ isOpen, onClose }) => {
  const { chatMessages, sendChatMessage, currentUser, currentRole } = useApp();
  const [inputText, setInputText] = useState('');

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage('global_emergency', inputText);
    setInputText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border-4 border-slate-900 overflow-hidden flex flex-col h-[550px]">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-red-500" />
            <div>
              <h3 className="font-extrabold text-sm uppercase tracking-wide">Live Inter-Agency Emergency Radio</h3>
              <p className="text-[10px] text-slate-400">Encrypted Field Channel #GLOBAL-COMMAND</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-full">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Chat Messages Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
          {chatMessages.map(msg => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold mb-0.5">
                  <span>{msg.senderName}</span>
                  <span className="uppercase px-1 py-0.2 rounded bg-slate-200 text-slate-700">{msg.senderRole}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <div
                  className={`p-3 rounded-2xl max-w-[85%] font-medium ${
                    msg.isEmergencyAlert
                      ? 'bg-red-600 text-white font-extrabold shadow-md'
                      : isMe
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-900 border border-slate-200 rounded-tl-none shadow-sm'
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Footer */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder={`Type field message as ${currentUser.name} (${currentRole})...`}
            className="flex-1 p-2.5 rounded-xl border border-slate-300 text-xs focus:border-red-600 focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center gap-1"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
