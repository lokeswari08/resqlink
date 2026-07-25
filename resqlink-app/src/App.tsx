import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { PersistentSOSButton } from './components/common/PersistentSOSButton';
import { LandingPage } from './pages/LandingPage';
import { CitizenDashboard } from './pages/CitizenDashboard';
import { VolunteerDashboard } from './pages/VolunteerDashboard';
import { HospitalDashboard } from './pages/HospitalDashboard';
import { GovDashboard } from './pages/GovDashboard';
import { NGODashboard } from './pages/NGODashboard';
import { EmergencyChatModal } from './pages/EmergencyChatModal';
import { ShieldAlert, Heart, PhoneCall } from 'lucide-react';

const MainContent: React.FC = () => {
  const { currentRole } = useApp();
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [sosModalOpen, setSosModalOpen] = useState<boolean>(false);
  const [chatModalOpen, setChatModalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <div>
        {/* Navigation Bar */}
        <Navbar
          onOpenSOSModal={() => setSosModalOpen(true)}
          onOpenChatModal={() => setChatModalOpen(true)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Main Application Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          {activeTab === 'landing' && (
            <LandingPage
              onOpenSOSModal={() => setSosModalOpen(true)}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'citizen' && (
            <CitizenDashboard onOpenSOSModal={() => setSosModalOpen(true)} />
          )}

          {activeTab === 'volunteer' && (
            <VolunteerDashboard onOpenChatModal={() => setChatModalOpen(true)} />
          )}

          {activeTab === 'hospital' && <HospitalDashboard />}

          {activeTab === 'government' && <GovDashboard />}

          {activeTab === 'ngo' && <NGODashboard />}
        </main>
      </div>

      {/* Persistent SOS Modal & Floating Button */}
      <PersistentSOSButton
        isOpen={sosModalOpen}
        onClose={() => setSosModalOpen(!sosModalOpen)}
      />

      {/* Emergency Chat Dialog */}
      <EmergencyChatModal
        isOpen={chatModalOpen}
        onClose={() => setChatModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 text-xs py-8 border-t-4 border-red-600 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2 text-white font-extrabold text-lg">
              <ShieldAlert className="w-6 h-6 text-red-500" />
              <span>ResQLink National Emergency System</span>
            </div>
            <div className="flex items-center gap-4 text-slate-400 font-semibold">
              <span className="hover:text-white cursor-pointer">NDRF Guidelines</span>
              <span className="hover:text-white cursor-pointer">WCAG 2.1 Accessibility</span>
              <span className="hover:text-white cursor-pointer">API Gateway Docs</span>
              <span className="hover:text-white cursor-pointer">Security Protocol</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <p>© 2026 ResQLink Emergency Response Platform. Built for National Disaster Authorities & Citizens.</p>
            <p className="flex items-center gap-1 font-mono">
              System Status: <span className="text-green-400 font-bold">OPERATIONAL (LATENCY 14MS)</span>
            </p>
          </div>
        </div>
      </footer>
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
