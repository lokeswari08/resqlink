import React from 'react';
import { useApp } from '../context/AppContext';
import { EmergencyMap } from '../components/map/EmergencyMap';
import { AIDamageClassifier } from '../components/ai/AIDamageClassifier';
import {
  ShieldAlert,
  AlertTriangle,
  Building2,
  HeartHandshake,
  Landmark,
  MapPin,
  PhoneCall,
  Users,
  Activity,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Radio,
  ExternalLink
} from 'lucide-react';

interface LandingPageProps {
  onOpenSOSModal: () => void;
  setActiveTab: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenSOSModal, setActiveTab }) => {
  const { activeDisasterCount, totalLivesSaved, shelters, hospitals, volunteers } = useApp();

  return (
    <div className="space-y-8 pb-12">
      {/* Emergency Hero Banner */}
      <section className="relative bg-gradient-to-br from-red-700 via-red-600 to-red-800 text-white rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden border-4 border-red-500">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-black uppercase tracking-wider">
            <Radio className="w-4 h-4 text-yellow-300 animate-pulse" />
            <span>Official Government Disaster Response Network</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight uppercase">
            LIFE-SAVING DISASTER RESPONSE & EMERGENCY COMMAND
          </h1>

          <p className="text-sm sm:text-base text-red-100 font-medium leading-relaxed max-w-2xl">
            ResQLink connects citizens in immediate danger directly with NDRF rescue boats, hospital emergency rooms, shelter centers, and volunteer teams in real time.
          </p>

          {/* Core Emergency Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={onOpenSOSModal}
              className="btn-emergency text-base sm:text-lg px-8 py-4 bg-white text-red-700 hover:bg-slate-100 border-2 border-white shadow-2xl font-black rounded-xl"
            >
              <AlertTriangle className="w-6 h-6 text-red-600 fill-red-600" />
              <span>REQUEST EMERGENCY RESCUE (SOS)</span>
            </button>

            <button
              onClick={() => setActiveTab('citizen')}
              className="btn-secondary px-6 py-4 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl border border-blue-500 shadow-md"
            >
              <Building2 className="w-5 h-5" />
              <span>Find Nearby Shelters & Hospitals</span>
            </button>

            <button
              onClick={() => setActiveTab('volunteer')}
              className="btn-outline px-6 py-4 text-sm font-bold bg-black/40 hover:bg-black/60 text-white border-2 border-white/30 rounded-xl"
            >
              <HeartHandshake className="w-5 h-5 text-yellow-300" />
              <span>Become Volunteer</span>
            </button>
          </div>
        </div>

        {/* Live Counters Banner */}
        <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10">
            <div className="text-2xl sm:text-3xl font-black text-yellow-300">{activeDisasterCount}</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-red-100">Active Crisis Calls</div>
          </div>
          <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10">
            <div className="text-2xl sm:text-3xl font-black text-green-300">{totalLivesSaved}+</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-red-100">Lives Saved & Evacuated</div>
          </div>
          <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10">
            <div className="text-2xl sm:text-3xl font-black text-white">{shelters.filter(s => s.status === 'OPEN').length}</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-red-100">Relief Shelters Open</div>
          </div>
          <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10">
            <div className="text-2xl sm:text-3xl font-black text-white">{volunteers.length}</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-red-100">Volunteers On Duty</div>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Real-Time GIS Map + Quick Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-time Map Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-600" />
              Live National Disaster & Evacuation Map
            </h2>
            <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-green-600" /> GIS Layer Live
            </span>
          </div>

          <EmergencyMap height="460px" />
        </div>

        {/* Emergency Helplines & AI Widget Column (1 Col) */}
        <div className="space-y-6">
          {/* Toll Free Emergency Helplines */}
          <div className="card-emergency border-2 border-red-200 bg-red-50/50 space-y-3">
            <h3 className="font-extrabold text-sm text-red-900 uppercase tracking-wider flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-red-600" /> National Toll-Free Helplines
            </h3>
            <div className="space-y-2 text-xs font-bold">
              <div className="p-2.5 bg-white rounded-lg border border-red-200 flex justify-between items-center">
                <span className="text-slate-700">National Disaster (NDRF):</span>
                <a href="tel:1078" className="text-red-700 font-extrabold text-sm hover:underline">1078</a>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-red-200 flex justify-between items-center">
                <span className="text-slate-700">Medical Emergency Ambulance:</span>
                <a href="tel:102" className="text-blue-700 font-extrabold text-sm hover:underline">102 / 108</a>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-red-200 flex justify-between items-center">
                <span className="text-slate-700">Police & Women Helpline:</span>
                <a href="tel:112" className="text-slate-900 font-extrabold text-sm hover:underline">112</a>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-red-200 flex justify-between items-center">
                <span className="text-slate-700">Fire Brigade Command:</span>
                <a href="tel:101" className="text-amber-700 font-extrabold text-sm hover:underline">101</a>
              </div>
            </div>
          </div>

          {/* AI Damage Assessment Box */}
          <AIDamageClassifier />
        </div>
      </div>
    </div>
  );
};
