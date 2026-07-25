import React from 'react';
import { ShieldAlert, Hospital, Home, HeartHandshake, MapPin, Activity, PhoneCall, AlertTriangle, ArrowRight, Radio, FileText, CheckCircle2 } from 'lucide-react';
import { DisasterMap } from '../map/DisasterMap';
import { useApp } from '../../context/AppContext';

interface LandingPageProps {
  onSelectRole: (role: any) => void;
  onOpenAI: () => void;
  onOpenQR: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectRole, onOpenAI, onOpenQR }) => {
  const { sosRequests, hospitals, shelters, volunteers, highContrast } = useApp();

  const totalBeds = hospitals.reduce((acc, h) => acc + h.availableBeds, 0);
  const totalShelterSpace = shelters.reduce((acc, s) => acc + (s.totalCapacity - s.currentOccupancy), 0);

  return (
    <div className="space-y-12">
      
      {/* Hero Section */}
      <section className={`relative overflow-hidden rounded-3xl p-8 sm:p-12 shadow-2xl border ${
        highContrast
          ? 'bg-black text-yellow-300 border-yellow-400'
          : 'bg-gradient-to-br from-slate-900 via-slate-900 to-red-950 text-white border-slate-800'
      }`}>
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-wider">
            <Radio className="w-4 h-4 text-red-400 animate-pulse" />
            <span>National Emergency Management System</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-tight">
            Rapid Emergency Response. <br />
            <span className="text-red-500 underline decoration-red-600">Zero Delay.</span> Saved Lives.
          </h1>

          <p className="text-base sm:text-xl text-gray-300 max-w-2xl font-medium leading-relaxed">
            ResQLink coordinates citizens, volunteers, trauma hospitals, and disaster authorities during critical life-threatening events with sub-second dispatch and AI risk analysis.
          </p>

          {/* Quick Action Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            <button
              onClick={() => onSelectRole('citizen')}
              className="p-4 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold flex flex-col items-center justify-center text-center gap-2 shadow-lg shadow-red-600/30 transition transform hover:-translate-y-0.5"
            >
              <ShieldAlert className="w-8 h-8 animate-bounce" />
              <span className="text-sm uppercase tracking-wider">Request Help (SOS)</span>
            </button>

            <button
              onClick={() => onSelectRole('volunteer')}
              className="p-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold flex flex-col items-center justify-center text-center gap-2 shadow-lg shadow-amber-600/20 transition transform hover:-translate-y-0.5"
            >
              <HeartHandshake className="w-8 h-8" />
              <span className="text-sm uppercase tracking-wider">Become Volunteer</span>
            </button>

            <button
              onClick={() => onSelectRole('hospital')}
              className="p-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex flex-col items-center justify-center text-center gap-2 shadow-lg shadow-blue-600/20 transition transform hover:-translate-y-0.5"
            >
              <Hospital className="w-8 h-8" />
              <span className="text-sm uppercase tracking-wider">Trauma Beds</span>
            </button>

            <button
              onClick={() => onSelectRole('citizen')}
              className="p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex flex-col items-center justify-center text-center gap-2 shadow-lg shadow-emerald-600/20 transition transform hover:-translate-y-0.5"
            >
              <Home className="w-8 h-8" />
              <span className="text-sm uppercase tracking-wider">Evacuation Shelter</span>
            </button>
          </div>
        </div>
      </section>

      {/* Live Operational Metrics Counter */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active SOS Incidents', val: sosRequests.filter(s => s.status !== 'RESOLVED').length, icon: Activity, color: 'border-red-500/40 bg-red-950/20 text-red-400' },
          { label: 'Available ICU Beds', val: totalBeds, icon: Hospital, color: 'border-blue-500/40 bg-blue-950/20 text-blue-400' },
          { label: 'Shelter Capacity Left', val: totalShelterSpace, icon: Home, color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-400' },
          { label: 'Volunteers On Duty', val: volunteers.length, icon: HeartHandshake, color: 'border-amber-500/40 bg-amber-950/20 text-amber-400' }
        ].map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className={`p-6 rounded-2xl border backdrop-blur-md shadow-lg ${m.color} flex items-center justify-between`}>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400">{m.label}</p>
                <p className="text-3xl sm:text-4xl font-black mt-1 font-mono">{m.val}</p>
              </div>
              <Icon className="w-10 h-10 opacity-80" />
            </div>
          );
        })}
      </section>

      {/* Live Interactive Map Display */}
      <section id="map" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-black uppercase text-white flex items-center gap-2">
              <MapPin className="w-6 h-6 text-red-500" />
              <span>Live Disaster Operations & Evacuation Map</span>
            </h2>
            <p className="text-xs text-gray-400">Real-time geospatial tracking of hazards, shelters, hospitals, and rescue teams</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAI}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition flex items-center gap-2"
            >
              <span>AI Damage Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <DisasterMap />
      </section>

      {/* Multi-Agency System Roles */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-black uppercase text-white">Role-Based Command Centers</h2>
          <p className="text-sm text-gray-400">Select an agency portal to manage disaster response operations in real-time</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              role: 'citizen',
              title: 'Citizen Portal',
              desc: 'Single-tap SOS dispatch, live rescue vehicle tracking, medical QR profile, family safe check, and offline survival manuals.',
              icon: ShieldAlert,
              bg: 'hover:border-red-500/50'
            },
            {
              role: 'volunteer',
              title: 'Volunteer Corps',
              desc: 'Mission dispatch queue, live GPS navigation, equipment readiness status, and direct radio communications.',
              icon: HeartHandshake,
              bg: 'hover:border-amber-500/50'
            },
            {
              role: 'hospital',
              title: 'Hospital Emergency Desk',
              desc: 'Real-time bed & ICU occupancy manager, blood bank reserve logs, and incoming ambulance tracking.',
              icon: Hospital,
              bg: 'hover:border-blue-500/50'
            },
            {
              role: 'government',
              title: 'Government Command',
              desc: 'National incident heatmaps, city-wide emergency broadcast alerts, resource allocations, and AI flood risk models.',
              icon: Activity,
              bg: 'hover:border-purple-500/50'
            },
            {
              role: 'ngo',
              title: 'NGO Relief Operations',
              desc: 'Food/water ration supply chains, evacuation shelter management, and donation distribution tracking.',
              icon: Home,
              bg: 'hover:border-emerald-500/50'
            }
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.role}
                onClick={() => onSelectRole(card.role)}
                className={`bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition cursor-pointer transform hover:-translate-y-1 ${card.bg} group`}
              >
                <div className="bg-slate-800 p-3 rounded-xl w-fit mb-4 text-red-400 group-hover:bg-red-600 group-hover:text-white transition">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{card.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-bold text-red-400 group-hover:translate-x-1 transition">
                  <span>Enter Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
