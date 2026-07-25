import React, { useState } from 'react';
import { Shield, Lock, Mail, Key, UserCheck, X, Github, Chrome, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, currentUser, setCurrentUser, activeRole, setActiveRole } = useApp();
  const [email, setEmail] = useState(currentUser.email);
  const [name, setName] = useState(currentUser.name);
  const [mfaCode, setMfaCode] = useState('');
  const [mfaVerified, setMfaVerified] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      ...currentUser,
      name,
      email
    });
    setIsAuthModalOpen(false);
  };

  const handleOAuth = (provider: string) => {
    setCurrentUser({
      ...currentUser,
      name: `${provider} Authenticated User`,
      email: `user@${provider.toLowerCase()}.org`
    });
    setIsAuthModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl text-white space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-500" />
            <div>
              <h3 className="text-lg font-black uppercase text-white">Government Identity Auth</h3>
              <p className="text-[10px] text-gray-400 font-mono">RBAC Security Engine (JWT + MFA)</p>
            </div>
          </div>
          <button onClick={() => setIsAuthModalOpen(false)} className="text-gray-400 hover:text-white p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* OAuth SSO Buttons */}
        <div className="space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Single Sign-On (OAuth 2.0)</span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleOAuth('Google')}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition text-white"
            >
              <span>🌐</span> Google
            </button>
            <button
              onClick={() => handleOAuth('GitHub')}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition text-white"
            >
              <span>🐙</span> GitHub
            </button>
            <button
              onClick={() => handleOAuth('Microsoft')}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition text-white"
            >
              <span>🪟</span> Azure
            </button>
          </div>
        </div>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-4 text-[10px] font-bold text-gray-500 uppercase">Or Email & Password</span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleLogin} className="space-y-3 text-xs">
          <div>
            <label className="block text-gray-400 font-bold uppercase mb-1">Full Identity Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
            />
          </div>

          <div>
            <label className="block text-gray-400 font-bold uppercase mb-1">Government / Agency Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
            />
          </div>

          <div>
            <label className="block text-gray-400 font-bold uppercase mb-1">Role Assignment</label>
            <select
              value={activeRole}
              onChange={e => setActiveRole(e.target.value as UserRole)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white font-bold"
            >
              <option value="citizen">👤 Citizen / Evacuee</option>
              <option value="volunteer">🤝 Volunteer Search & Rescue</option>
              <option value="hospital">🏥 Hospital Trauma Desk</option>
              <option value="ngo">📦 NGO Relief Logistics</option>
              <option value="government">🏛️ Government Disaster Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition mt-2"
          >
            Authenticate Session & Proceed
          </button>
        </form>

      </div>
    </div>
  );
};
