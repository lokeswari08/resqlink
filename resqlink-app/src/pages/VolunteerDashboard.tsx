import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EmergencyMap } from '../components/map/EmergencyMap';
import {
  HeartHandshake,
  Navigation,
  CheckCircle,
  Clock,
  Phone,
  AlertTriangle,
  Radio,
  MapPin,
  ShieldCheck,
  Shield,
  Send
} from 'lucide-react';

interface VolunteerDashboardProps {
  onOpenChatModal: () => void;
}

export const VolunteerDashboard: React.FC<VolunteerDashboardProps> = ({ onOpenChatModal }) => {
  const { volunteers, sosRequests, acceptSOS, updateSOSStatus, currentUser } = useApp();
  const [onDuty, setOnDuty] = useState<boolean>(true);

  // My volunteer profile or default mock
  const myVolunteer = volunteers[0];

  // Assigned active SOS (if any)
  const activeSOS = sosRequests.find(s => s.assignedVolunteerId === myVolunteer.id || s.status === 'PENDING');

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase border border-amber-300">
            Registered Rescue Officer
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-1">{myVolunteer.name}</h1>
          <p className="text-xs text-slate-500 font-bold">
            Skills: {myVolunteer.skills.join(' • ')} | Completed Missions: <strong className="text-green-600 font-extrabold">{myVolunteer.completedRescues} Rescues</strong>
          </p>
        </div>

        {/* Duty Toggle Switch */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-600">Duty Availability Status:</span>
          <button
            onClick={() => setOnDuty(!onDuty)}
            className={`px-5 py-2.5 rounded-xl font-black text-xs transition-all border-2 flex items-center gap-2 ${
              onDuty
                ? 'bg-green-600 text-white border-green-700 shadow-md'
                : 'bg-slate-200 text-slate-700 border-slate-300'
            }`}
          >
            <Radio className={`w-4 h-4 ${onDuty ? 'animate-pulse' : ''}`} />
            <span>{onDuty ? 'ACTIVE ON DUTY (READY FOR DISPATCH)' : 'OFF DUTY (INACTIVE)'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Incoming SOS Alert Dispatch + Live Turn-by-Turn Navigation Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Active Rescue Dispatch Assignment */}
        <div className="space-y-4">
          <h2 className="text-base font-black text-slate-900 uppercase flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" /> Nearby Emergency Dispatches
          </h2>

          {sosRequests.filter(s => s.status !== 'RESOLVED').map(sos => {
            const isAssignedToMe = sos.assignedVolunteerId === myVolunteer.id;
            return (
              <div
                key={sos.id}
                className={`card-emergency space-y-3 border-2 ${
                  isAssignedToMe ? 'border-red-600 bg-red-50/40 shadow-lg' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-xs">
                  <span className="bg-red-600 text-white px-2 py-0.5 rounded font-extrabold uppercase">{sos.type} SOS</span>
                  <span className="text-red-700 font-extrabold">{sos.priority}</span>
                </div>

                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">{sos.citizenName}</h4>
                  <p className="text-xs text-slate-500 font-semibold">{sos.location.address}</p>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs space-y-1">
                  <p className="text-slate-800 font-bold">{sos.description}</p>
                  <div className="flex justify-between text-slate-500 font-semibold pt-1 border-t">
                    <span>Trapped: <strong>{sos.peopleTrapped} people</strong></span>
                    <span>Medical: <strong>{sos.medicalAssistanceNeeded ? 'REQUIRED' : 'No'}</strong></span>
                  </div>
                </div>

                {/* Dispatch Action Buttons */}
                {sos.status === 'PENDING' ? (
                  <button
                    onClick={() => acceptSOS(sos.id, myVolunteer.id, myVolunteer.name)}
                    className="w-full btn-emergency py-2.5 text-xs font-black rounded-xl shadow-md"
                  >
                    ACCEPT DISPATCH & NAVIGATE NOW
                  </button>
                ) : isAssignedToMe ? (
                  <div className="space-y-2">
                    <div className="bg-green-100 text-green-800 p-2 rounded text-center text-xs font-extrabold border border-green-300">
                      DISPATCH ACCEPTED — EN ROUTE (ETA 8 MINS)
                    </div>
                    <button
                      onClick={() => updateSOSStatus(sos.id, 'RESOLVED')}
                      className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs rounded-xl shadow-md"
                    >
                      MARK VICTIMS RESCUED & RESOLVED ✓
                    </button>
                  </div>
                ) : (
                  <span className="block text-center text-xs font-bold text-slate-400 py-1">Assigned to another team</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column: Live Turn-by-Turn GIS Navigation Map */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-slate-900 uppercase flex items-center gap-2">
              <Navigation className="w-5 h-5 text-blue-600" /> Live Vector Navigation to Victim
            </h2>
            <button
              onClick={onOpenChatModal}
              className="btn-secondary py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> Emergency Team Chat
            </button>
          </div>

          <EmergencyMap height="480px" />

          {/* Rescue Gear Inventory Checklist */}
          <div className="card-emergency space-y-3">
            <h3 className="font-extrabold text-sm text-slate-900 uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600" /> Active Rescue Gear Check
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
              {myVolunteer.equipment.map((eq, i) => (
                <div key={i} className="p-2 bg-slate-100 rounded-lg border border-slate-200 text-slate-800 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600 shrink-0" />
                  <span className="truncate">{eq}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
