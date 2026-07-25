import React from 'react';
import { ShieldAlert, Sun, Moon, User, Activity, AlertOctagon, MessageSquare, Brain } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

interface HeaderProps {
  onOpenChat: () => void;
  onOpenAI: () => void;
  onOpenQR: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenChat, onOpenAI, onOpenQR }) => {
  const { activeRole, setActiveRole, highContrast, setHighContrast, currentUser, activeSosCount, setIsAuthModalOpen } = useApp();

  const roles: { id: UserRole; label: string; icon: string }[] = [
    { id: 'citizen', label: 'Citizen', icon: '👤' },
    { id: 'volunteer', label: 'Volunteer', icon: '🤝' },
    { id: 'hospital', label: 'Hospital', icon: '🏥' },
    { id: 'ngo', label: 'NGO Relief', icon: '📦' },
    { id: 'government', label: 'Gov Command', icon: '🏛️' },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-colors ${highContrast ? 'bg-black text-yellow-300 border-b-2 border-yellow-400' : 'bg-slate-900 text-white border-b border-slate-800 shadow-md'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & System Identity */}
          <div className="flex items-center gap-3">
            <div className="bg-red-600 text-white p-2 rounded-lg shadow-lg flex items-center justify-center font-bold">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-wider text-white">ResQ<span className="text-red-500">Link</span></span>
                <span className="bg-red-600/30 text-red-400 border border-red-500/50 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase">LIVE OPS</span>
              </div>
              <p className="text-[11px] text-gray-400 font-medium hidden sm:block">National Smart Disaster & Emergency Command System</p>
            </div>
          </div>

          {/* Quick Tools & AI Navigation */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700">
            <button 
              onClick={onOpenAI}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition"
            >
              <Brain className="w-4 h-4 text-amber-300" />
              <span>AI Damage Analyzer</span>
            </button>
            <button 
              onClick={onOpenChat}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
            >
              <MessageSquare className="w-4 h-4 text-blue-400" />
              <span>Emergency Chat</span>
            </button>
            <button 
              onClick={onOpenQR}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
            >
              <AlertOctagon className="w-4 h-4 text-emerald-400" />
              <span>Medical QR Card</span>
            </button>
          </div>

          {/* Role Switcher */}
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1 rounded-xl border border-slate-700 flex items-center overflow-x-auto max-w-[280px] sm:max-w-none">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setActiveRole(r.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    activeRole === r.id
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-gray-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                  title={`Switch view to ${r.label}`}
                >
                  <span>{r.icon}</span>
                  <span className="hidden md:inline">{r.label}</span>
                </button>
              ))}
            </div>

            {/* High Contrast Mode Toggle */}
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`p-2 rounded-lg transition border ${
                highContrast ? 'bg-yellow-400 text-black border-yellow-300 font-bold' : 'bg-slate-800 text-gray-300 border-slate-700 hover:text-white'
              }`}
              title="Toggle High Contrast UX Mode"
              aria-label="High Contrast UX"
            >
              {highContrast ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Profile / Auth Modal trigger */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-semibold transition"
            >
              <User className="w-4 h-4 text-red-400" />
              <span className="hidden sm:inline">{currentUser.name}</span>
            </button>

            {/* Live SOS Counter Badge */}
            {activeSosCount > 0 && (
              <div className="flex items-center gap-1.5 bg-red-600/20 text-red-400 border border-red-500/40 px-2.5 py-1 rounded-lg text-xs font-bold animate-pulse">
                <Activity className="w-3.5 h-3.5 text-red-400" />
                <span>{activeSosCount} Active SOS</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
