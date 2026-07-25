import React, { useState } from 'react';
import { ShieldAlert, HeartPulse, Home, Hospital as HospitalIcon, PhoneCall, UserCheck, AlertOctagon, FileText, Camera, CheckCircle2, UserX, Plus, QrCode } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CitizenDashboardProps {
  onOpenAI: () => void;
  onOpenQR: () => void;
  onOpenChat: () => void;
}

export const CitizenDashboard: React.FC<CitizenDashboardProps> = ({ onOpenAI, onOpenQR, onOpenChat }) => {
  const { sosRequests, hospitals, shelters, currentUser, missingPersons, addMissingPerson, highContrast } = useApp();

  const mySOS = sosRequests.find(s => s.userId === currentUser.id && s.status !== 'RESOLVED' && s.status !== 'CANCELLED');

  const [missingModalOpen, setMissingModalOpen] = useState(false);
  const [missingForm, setMissingForm] = useState({
    name: '',
    age: 30,
    lastSeenLocation: '',
    lastSeenDate: new Date().toISOString().split('T')[0],
    reporterName: currentUser.name,
    reporterPhone: currentUser.phone,
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    description: ''
  });

  const [familyCheckInStatus, setFamilyCheckInStatus] = useState<boolean>(false);

  const handleMissingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!missingForm.name) return;
    addMissingPerson(missingForm);
    setMissingModalOpen(false);
  };

  return (
    <div className="space-y-8">
      
      {/* Active Rescue Track Banner */}
      {mySOS && (
        <div className="bg-red-950/80 border-2 border-red-600 p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-pulse">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-lg">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-red-400 font-extrabold uppercase text-xs tracking-wider">ACTIVE SOS DISPATCHED</span>
                <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">{mySOS.status}</span>
              </div>
              <h3 className="text-xl font-black text-white mt-0.5">Rescue Team Assigned: {mySOS.assignedVolunteerName || 'Searching nearby responders...'}</h3>
              <p className="text-xs text-gray-300">Type: {mySOS.type} | Location: {mySOS.location.address}</p>
            </div>
          </div>
          <button
            onClick={onOpenChat}
            className="w-full md:w-auto px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-sm shadow-lg transition flex items-center justify-center gap-2"
          >
            <span>Open Rescue Radio Chat</span>
          </button>
        </div>
      )}

      {/* Main Grid Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Quick Citizen Controls */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg uppercase tracking-wider text-red-500">Citizen Actions</h3>
            <UserCheck className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-3">
            {/* Family Safe Check-in */}
            <button
              onClick={() => setFamilyCheckInStatus(!familyCheckInStatus)}
              className={`w-full p-3 rounded-xl border text-xs font-bold flex items-center justify-between transition ${
                familyCheckInStatus
                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-400'
                  : 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-5 h-5 ${familyCheckInStatus ? 'text-emerald-400' : 'text-gray-400'}`} />
                <span>Mark Myself Safe (Family Check)</span>
              </div>
              <span className="text-[10px] uppercase font-mono">{familyCheckInStatus ? 'SAFE' : 'UNVERIFIED'}</span>
            </button>

            {/* Medical QR Profile Card */}
            <button
              onClick={onOpenQR}
              className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold flex items-center justify-between transition text-white"
            >
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-blue-400" />
                <span>My Emergency Medical QR Card</span>
              </div>
              <span className="text-[10px] text-gray-400">VIEW</span>
            </button>

            {/* AI Image Upload */}
            <button
              onClick={onOpenAI}
              className="w-full p-3 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/40 text-xs font-bold flex items-center justify-between transition text-indigo-300"
            >
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-indigo-400" />
                <span>Upload Photo for AI Damage Assessment</span>
              </div>
              <span className="text-[10px] text-indigo-400 font-mono">SCAN</span>
            </button>

            {/* Report Missing Person */}
            <button
              onClick={() => setMissingModalOpen(true)}
              className="w-full p-3 rounded-xl bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/40 text-xs font-bold flex items-center justify-between transition text-amber-300"
            >
              <div className="flex items-center gap-2">
                <UserX className="w-5 h-5 text-amber-400" />
                <span>Report Missing Person</span>
              </div>
              <span className="text-[10px] text-amber-400 font-mono">+ ADD</span>
            </button>
          </div>
        </div>

        {/* Nearby Shelters List */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg uppercase tracking-wider text-emerald-400 flex items-center gap-2">
              <Home className="w-5 h-5" />
              <span>Evacuation Shelters</span>
            </h3>
            <span className="text-xs text-gray-400 font-mono">{shelters.length} Available</span>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {shelters.map((sh) => (
              <div key={sh.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs space-y-1.5">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>{sh.name}</span>
                  <span className="text-emerald-400">{sh.totalCapacity - sh.currentOccupancy} Spots Left</span>
                </div>
                <p className="text-gray-400 text-[11px]">{sh.address}</p>
                <div className="flex items-center justify-between text-gray-300 text-[11px] pt-1">
                  <span>Contact: {sh.phone}</span>
                  <a href={`tel:${sh.phone}`} className="text-emerald-400 font-bold hover:underline">Call Center</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Hospitals & ICU Availability */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg uppercase tracking-wider text-blue-400 flex items-center gap-2">
              <HospitalIcon className="w-5 h-5" />
              <span>Trauma Centers</span>
            </h3>
            <span className="text-xs text-gray-400 font-mono">{hospitals.length} Open</span>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {hospitals.map((h) => (
              <div key={h.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 text-xs space-y-1.5">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>{h.name}</span>
                  <span className="text-blue-400">{h.availableBeds} Beds Free</span>
                </div>
                <div className="flex items-center justify-between text-gray-400 text-[11px]">
                  <span>ICU Available: <strong className="text-red-400">{h.availableIcuBeds}</strong></span>
                  <span>Ambulances: <strong className="text-emerald-400">{h.ambulancesAvailable}</strong></span>
                </div>
                <a href={`tel:${h.phone}`} className="block text-center bg-blue-700 hover:bg-blue-600 text-white py-1 rounded font-bold text-[11px] mt-1 transition">
                  Call Emergency Desk
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Offline First-Aid & Emergency Survival Guide */}
      <div className={`p-6 rounded-2xl border ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-6 h-6 text-amber-400" />
          <h3 className="font-extrabold text-xl uppercase tracking-wider text-white">Offline Emergency Survival Manual</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'CPR & Severe Bleeding',
              steps: ['Apply hard, direct pressure with clean cloth', '30 chest compressions at 100-120 BPM', 'Keep airway open, tilt head back']
            },
            {
              title: 'Earthquake Protocol',
              steps: ['DROP to your hands & knees', 'COVER head and neck under sturdy desk', 'HOLD ON until shaking completely stops']
            },
            {
              title: 'Flash Flood Survival',
              steps: ['Never walk or drive through moving water', 'Move immediately to 2nd floor or roof', 'Do not enter enclosed attics without roof hatch']
            },
            {
              title: 'Structural Collapse',
              steps: ['Protect nose/mouth with shirt filter', 'Tap on pipes/walls to alert search rescue', 'Avoid unnecessary shouting to save oxygen']
            }
          ].map((card, idx) => (
            <div key={idx} className="bg-slate-800/60 border border-slate-700 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-amber-300 text-sm">{card.title}</h4>
              <ul className="text-xs text-gray-300 space-y-1">
                {card.steps.map((s, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold font-mono">{sIdx + 1}.</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Missing Person Modal */}
      {missingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-xl font-extrabold text-amber-400 uppercase">Report Missing Person</h3>
            
            <form onSubmit={handleMissingSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-400 mb-1 font-bold">Full Name of Missing Individual</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={missingForm.name}
                  onChange={e => setMissingForm({ ...missingForm, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-400 mb-1 font-bold">Age</label>
                  <input
                    type="number"
                    value={missingForm.age}
                    onChange={e => setMissingForm({ ...missingForm, age: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-1 font-bold">Last Seen Date</label>
                  <input
                    type="date"
                    value={missingForm.lastSeenDate}
                    onChange={e => setMissingForm({ ...missingForm, lastSeenDate: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-400 mb-1 font-bold">Last Seen Location / Clothes Description</label>
                <textarea
                  rows={3}
                  placeholder="Wearing blue jacket near Valencia St water rescue zone..."
                  value={missingForm.description}
                  onChange={e => setMissingForm({ ...missingForm, description: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setMissingModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-lg"
                >
                  Publish Missing Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
