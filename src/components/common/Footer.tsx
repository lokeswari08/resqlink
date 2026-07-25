import React from 'react';
import { PhoneCall, Shield, Wifi, WifiOff, FileCheck, LifeBuoy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { highContrast } = useApp();
  const isOnline = navigator.onLine;

  return (
    <footer className={`mt-auto border-t transition-colors ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-950 text-gray-400 border-slate-800'}`}>
      
      {/* Emergency Hotlines Banner */}
      <div className="bg-slate-900 border-b border-slate-800 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-bold text-gray-300">
          <div className="flex items-center gap-2 text-red-400 uppercase tracking-wider">
            <PhoneCall className="w-4 h-4 animate-bounce" />
            <span>National Emergency Direct Lines:</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="tel:911" className="hover:text-red-400 font-mono text-sm bg-red-950/50 border border-red-500/30 px-2.5 py-1 rounded">
              🚨 911 Emergency
            </a>
            <a href="tel:18002277678" className="hover:text-blue-400 font-mono text-sm bg-slate-800 px-2.5 py-1 rounded">
              🌪️ 1-800-DISASTER
            </a>
            <a href="tel:18002221222" className="hover:text-emerald-400 font-mono text-sm bg-slate-800 px-2.5 py-1 rounded">
              🏥 Poison Control (800-222-1222)
            </a>
            <a href="tel:988" className="hover:text-amber-400 font-mono text-sm bg-slate-800 px-2.5 py-1 rounded">
              🧠 988 Crisis Line
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Platform Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-red-500" />
              <span className="font-black text-lg text-white">ResQLink</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              ResQLink is a mission-critical emergency & disaster response management framework. Designed for instant SOS triage, high-stress UX accessibility, multi-agency coordination, and offline survival capabilities.
            </p>
            <div className="flex items-center gap-2 text-xs">
              {isOnline ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded font-mono">
                  <Wifi className="w-3.5 h-3.5" /> PWA Online Mode Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-400 bg-amber-950/40 border border-amber-500/30 px-2 py-0.5 rounded font-mono">
                  <WifiOff className="w-3.5 h-3.5" /> Offline Cache Active
                </span>
              )}
            </div>
          </div>

          {/* Quick Citizen Navigation */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-200 mb-3">Emergency Actions</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#map" className="hover:text-red-400 transition">Find Evacuation Shelter</a></li>
              <li><a href="#map" className="hover:text-red-400 transition">Locate Trauma Centers</a></li>
              <li><a href="#missing" className="hover:text-red-400 transition">Report Missing Person</a></li>
              <li><a href="#medical" className="hover:text-red-400 transition">Generate Medical QR Card</a></li>
            </ul>
          </div>

          {/* Agency & Government Links */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-200 mb-3">Agency Portals</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#volunteer" className="hover:text-blue-400 transition">Volunteer Corps Network</a></li>
              <li><a href="#hospital" className="hover:text-blue-400 transition">Hospital Bed Management</a></li>
              <li><a href="#government" className="hover:text-blue-400 transition">Government Command Center</a></li>
              <li><a href="#ngo" className="hover:text-blue-400 transition">NGO Relief Distribution</a></li>
            </ul>
          </div>

          {/* Standards & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-200 mb-2">Compliance & Standards</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-gray-300">
                <FileCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WCAG 2.1 AA Compliant UI</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <LifeBuoy className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Sub-Second Emergency Dispatch</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Shield className="w-4 h-4 text-blue-400 shrink-0" />
                <span>AES-256 Encrypted Chat Logs</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 ResQLink Emergency Management Agency. Built for life-saving operations.</p>
          <p className="mt-2 sm:mt-0 font-mono">System Status: OPERATIONAL (v1.0.0-PROD)</p>
        </div>
      </div>
    </footer>
  );
};
