import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  ShieldAlert,
  Bell,
  Sun,
  Eye,
  User,
  HeartHandshake,
  Building2,
  Landmark,
  AlertTriangle,
  Menu,
  X,
  PhoneCall,
  Volume2
} from 'lucide-react';

interface NavbarProps {
  onOpenSOSModal: () => void;
  onOpenChatModal: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSOSModal,
  onOpenChatModal,
  activeTab,
  setActiveTab
}) => {
  const { currentRole, setRole, notifications, highContrast, toggleHighContrast, activeDisasterCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const rolesList: { role: UserRole; label: string; icon: any }[] = [
    { role: 'citizen', label: 'Citizen Hub', icon: User },
    { role: 'volunteer', label: 'Volunteer', icon: HeartHandshake },
    { role: 'hospital', label: 'Hospital', icon: Building2 },
    { role: 'government', label: 'Gov Admin', icon: Landmark },
    { role: 'ngo', label: 'NGO Relief', icon: ShieldAlert },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-slate-200 shadow-sm">
      {/* Top National Emergency Broadcast Ticker */}
      <div className="bg-red-700 text-white text-xs font-semibold px-4 py-1.5 flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2 animate-pulse min-w-max">
          <span className="bg-white text-red-700 font-extrabold px-1.5 py-0.5 rounded text-[10px] uppercase">
            LIVE BROADCAST
          </span>
          <span className="truncate max-w-[85vw] md:max-w-none">
            NATIONAL DISASTER RESPONSE ACTIVE — Yamuna Basin Flood Evacuation Order in Place. Emergency Toll-Free: 1078 / 112
          </span>
        </div>
        <div className="hidden md:flex items-center gap-3 text-[11px] font-mono shrink-0">
          <span className="flex items-center gap-1"><PhoneCall className="w-3 h-3" /> NDRF: 1078</span>
          <span className="flex items-center gap-1"><Volume2 className="w-3 h-3" /> AMBULANCE: 102</span>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="bg-red-600 text-white p-2 rounded-lg shadow-md flex items-center justify-center">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-slate-900">ResQ<span className="text-red-600">Link</span></span>
              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border border-blue-200">Gov Certified</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium leading-none hidden sm:block">National Disaster & Emergency Command Platform</p>
          </div>
        </div>

        {/* Desktop Role Selector Tabs */}
        <nav className="hidden lg:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveTab('landing')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'landing' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Overview
          </button>

          {rolesList.map(item => {
            const Icon = item.icon;
            const isActive = currentRole === item.role && activeTab !== 'landing';
            return (
              <button
                key={item.role}
                onClick={() => {
                  setRole(item.role);
                  setActiveTab(item.role);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  isActive ? 'bg-red-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Buttons & SOS trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* High Contrast Toggle */}
          <button
            onClick={toggleHighContrast}
            title="Toggle Accessibility High Contrast Mode"
            className={`p-2 rounded-lg border transition-all ${
              highContrast ? 'bg-slate-900 text-yellow-300 border-slate-900' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
            aria-label="High contrast mode"
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Notifications Dropdown Toggle */}
          <div className="relative">
            <button
              onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
              className="relative p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {notifications.length}
                </span>
              )}
            </button>

            {/* Notification Dropdown Menu */}
            {notifDropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 p-3 max-h-96 overflow-y-auto">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-red-600" /> Live Disaster Alerts
                  </h4>
                  <span className="text-[11px] text-slate-500">{notifications.length} Unread</span>
                </div>
                <div className="space-y-2">
                  {notifications.map(n => (
                    <div key={n.id} className="p-2.5 rounded-lg bg-red-50 border border-red-100 text-xs">
                      <div className="flex items-center justify-between font-bold text-red-900 mb-1">
                        <span>{n.title}</span>
                        <span className="text-[10px] text-red-600 font-normal">{n.timestamp}</span>
                      </div>
                      <p className="text-red-800 leading-relaxed">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Persistent SOS Quick Trigger Button */}
          <button
            onClick={onOpenSOSModal}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs tracking-wider uppercase px-4 py-2 rounded-lg shadow-md hover:shadow-red-300 transition-all flex items-center gap-1.5 border border-red-700 animate-pulse"
          >
            <AlertTriangle className="w-4 h-4 fill-white" />
            <span>SOS DISTRESS</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Select View / Role</div>
          <button
            onClick={() => { setActiveTab('landing'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 text-sm font-semibold rounded-lg hover:bg-slate-100"
          >
            Public Overview
          </button>
          {rolesList.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.role}
                onClick={() => {
                  setRole(item.role);
                  setActiveTab(item.role);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-bold rounded-lg ${
                  currentRole === item.role && activeTab !== 'landing' ? 'bg-red-600 text-white' : 'hover:bg-slate-100 text-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
