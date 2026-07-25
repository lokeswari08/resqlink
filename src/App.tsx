import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { EmergencyTicker } from './components/common/EmergencyTicker';
import { SOSFloatingButton } from './components/common/SOSFloatingButton';
import { Footer } from './components/common/Footer';
import { LandingPage } from './components/landing/LandingPage';
import { CitizenDashboard } from './components/dashboards/CitizenDashboard';
import { VolunteerDashboard } from './components/dashboards/VolunteerDashboard';
import { HospitalDashboard } from './components/dashboards/HospitalDashboard';
import { GovernmentDashboard } from './components/dashboards/GovernmentDashboard';
import { NGODashboard } from './components/dashboards/NGODashboard';
import { AIDamageAnalyzer } from './components/ai/AIDamageAnalyzer';
import { EmergencyChatModal } from './components/chat/EmergencyChatModal';
import { QRCardModal } from './components/medical/QRCardModal';
import { AuthModal } from './components/auth/AuthModal';

const MainContent: React.FC = () => {
  const { activeRole, setActiveRole } = useApp();
  const [view, setView] = useState<'home' | 'dashboard'>('home');
  
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  const handleSelectRoleFromLanding = (role: any) => {
    setActiveRole(role);
    setView('dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white font-sans selection:bg-red-500 selection:text-white">
      
      {/* Top Emergency Marquee Ticker */}
      <EmergencyTicker />

      {/* Main Header Bar */}
      <Header
        onOpenChat={() => setIsChatModalOpen(true)}
        onOpenAI={() => setIsAIModalOpen(true)}
        onOpenQR={() => setIsQRModalOpen(true)}
      />

      {/* Sub-Navigation Bar to switch between Landing Page & Active Role Dashboard */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('home')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                view === 'home' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Public Operations Center
            </button>
            <button
              onClick={() => setView('dashboard')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                view === 'dashboard' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>Active {activeRole.toUpperCase()} Dashboard</span>
            </button>
          </div>

          <div className="text-[11px] font-mono text-gray-400 hidden sm:block">
            ACTIVE SESSION: <strong className="text-emerald-400">ENCRYPTED & VERIFIED</strong>
          </div>
        </div>
      </div>

      {/* Main Body View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'home' ? (
          <LandingPage
            onSelectRole={handleSelectRoleFromLanding}
            onOpenAI={() => setIsAIModalOpen(true)}
            onOpenQR={() => setIsQRModalOpen(true)}
          />
        ) : (
          <div>
            {activeRole === 'citizen' && (
              <CitizenDashboard
                onOpenAI={() => setIsAIModalOpen(true)}
                onOpenQR={() => setIsQRModalOpen(true)}
                onOpenChat={() => setIsChatModalOpen(true)}
              />
            )}
            {activeRole === 'volunteer' && (
              <VolunteerDashboard
                onOpenChat={() => setIsChatModalOpen(true)}
              />
            )}
            {activeRole === 'hospital' && <HospitalDashboard />}
            {activeRole === 'government' && <GovernmentDashboard />}
            {activeRole === 'ngo' && <NGODashboard />}
          </div>
        )}
      </main>

      {/* Fixed Unmissable Emergency SOS Button */}
      <SOSFloatingButton />

      {/* Modals */}
      {isAIModalOpen && <AIDamageAnalyzer onClose={() => setIsAIModalOpen(false)} />}
      {isChatModalOpen && <EmergencyChatModal onClose={() => setIsChatModalOpen(false)} />}
      {isQRModalOpen && <QRCardModal onClose={() => setIsQRModalOpen(false)} />}
      <AuthModal />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
