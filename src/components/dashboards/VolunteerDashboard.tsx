import React, { useState } from 'react';
import { HeartHandshake, ShieldAlert, Navigation, CheckCircle2, Radio, MapPin, Award, Tool, MessageSquare, Power } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface VolunteerDashboardProps {
  onOpenChat: () => void;
}

export const VolunteerDashboard: React.FC<VolunteerDashboardProps> = ({ onOpenChat }) => {
  const { sosRequests, volunteers, updateSOSStatus, updateVolunteerStatus, highContrast } = useApp();

  const currentVol = volunteers[0]; // Marcus Vance
  const [volStatus, setVolStatus] = useState<typeof currentVol.status>(currentVol.status);

  const pendingSOS = sosRequests.filter(s => s.status === 'PENDING');
  const myAssignedSOS = sosRequests.find(s => s.assignedVolunteerId === currentVol.id && s.status === 'DISPATCHED');

  const toggleStatus = () => {
    const nextStatus = volStatus === 'AVAILABLE' ? 'OFFLINE' : 'AVAILABLE';
    setVolStatus(nextStatus);
    updateVolunteerStatus(currentVol.id, nextStatus);
  };

  return (
    <div className="space-y-8">
      
      {/* Volunteer Status & Operational Header */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl ${
        highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'
      }`}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-lg">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl text-white">{currentVol.name}</span>
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                SCORE: ⭐ {currentVol.rating} ({currentVol.completedRescues} Rescues)
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">Skills: {currentVol.skills.join(' • ')}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button
            onClick={onOpenChat}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2"
          >
            <Radio className="w-4 h-4 text-amber-400" />
            <span>Volunteer Channel</span>
          </button>

          <button
            onClick={toggleStatus}
            className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center gap-2 ${
              volStatus === 'AVAILABLE'
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-red-600 hover:bg-red-500 text-white'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>Duty: {volStatus}</span>
          </button>
        </div>
      </div>

      {/* Active Assigned Rescue Mission (If Any) */}
      {myAssignedSOS && (
        <div className="bg-amber-950/80 border-2 border-amber-500 p-6 rounded-2xl shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-400 font-extrabold uppercase tracking-wider text-xs">
              <Navigation className="w-5 h-5 animate-spin" />
              <span>ACTIVE DISPATCHED RESCUE MISSION</span>
            </div>
            <span className="bg-amber-500 text-slate-950 text-xs font-mono font-bold px-3 py-1 rounded-full uppercase">
              EST. ARRIVAL: 4 MINS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 text-xs">
              <h3 className="text-xl font-black text-white">{myAssignedSOS.userName} ({myAssignedSOS.userPhone})</h3>
              <p className="text-gray-300 font-semibold">Location: {myAssignedSOS.location.address}</p>
              <p className="text-gray-300">Situation: {myAssignedSOS.details}</p>
              <div className="flex items-center gap-2 pt-2">
                <span className="bg-red-600 text-white px-2 py-0.5 rounded font-bold">{myAssignedSOS.priority}</span>
                <span className="bg-slate-800 text-gray-300 px-2 py-0.5 rounded font-mono">{myAssignedSOS.peopleCount} People Needing Evacuation</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-amber-500/40 p-4 rounded-xl flex flex-col justify-between space-y-3">
              <div className="text-xs space-y-1">
                <span className="font-bold text-amber-400 uppercase">Turn-by-Turn GPS Navigation:</span>
                <p className="text-gray-200">1. Head North on 6th St toward Folsom St (0.2 mi)</p>
                <p className="text-gray-200">2. Turn Left on Valencia St avoiding flooded underpass (0.4 mi)</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => updateSOSStatus(myAssignedSOS.id, 'RESCUED')}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition"
                >
                  MARK CITIZEN RESCUED
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Rescue Task Dispatch Queue */}
      <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-xl uppercase tracking-wider text-red-500 flex items-center gap-2">
              <ShieldAlert className="w-6 h-6" />
              <span>Pending Emergency Rescue Queue</span>
            </h3>
            <p className="text-xs text-gray-400">Click to accept mission and initiate immediate GPS navigation</p>
          </div>
          <span className="bg-red-950 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs font-mono font-bold">
            {pendingSOS.length} UNASSIGNED
          </span>
        </div>

        {pendingSOS.length === 0 ? (
          <div className="py-8 text-center text-gray-400 text-xs">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
            <span>No pending SOS requests in your sector right now. Ready on standby.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingSOS.map((sos) => (
              <div key={sos.id} className="p-4 bg-slate-800/80 rounded-xl border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-red-400 text-sm uppercase">{sos.type} EMERGENCY</span>
                  <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">{sos.priority}</span>
                </div>
                
                <div className="text-xs space-y-1 text-gray-300">
                  <p className="font-bold text-white">{sos.userName} ({sos.userPhone})</p>
                  <p className="flex items-center gap-1 text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span>{sos.location.address}</span>
                  </p>
                  <p className="text-gray-300 italic">"{sos.details}"</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                  <span className="text-[11px] font-mono text-amber-400">{sos.peopleCount} Person(s)</span>
                  <button
                    onClick={() => updateSOSStatus(sos.id, 'DISPATCHED', currentVol.id)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg shadow transition"
                  >
                    ACCEPT RESCUE MISSION
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Equipment Readiness & Inventory Status */}
      <div className={`p-6 rounded-2xl border ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
        <h3 className="font-extrabold text-lg uppercase tracking-wider text-amber-400 mb-4">Equipment & Resource Readiness</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold">
          {currentVol.equipment.map((eq, idx) => (
            <div key={idx} className="p-3 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-between text-gray-200">
              <span>{eq}</span>
              <span className="text-emerald-400 font-mono text-[10px] uppercase">OPERATIONAL</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
