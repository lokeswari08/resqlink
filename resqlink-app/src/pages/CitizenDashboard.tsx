import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EmergencyMap } from '../components/map/EmergencyMap';
import {
  AlertTriangle,
  Building,
  HeartPulse,
  QrCode,
  UserCheck,
  Search,
  PlusCircle,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  MapPin,
  FileText,
  HelpCircle,
  Share2
} from 'lucide-react';

interface CitizenDashboardProps {
  onOpenSOSModal: () => void;
}

export const CitizenDashboard: React.FC<CitizenDashboardProps> = ({ onOpenSOSModal }) => {
  const {
    currentUser,
    sosRequests,
    shelters,
    hospitals,
    missingPersons,
    addMissingPersonReport
  } = useApp();

  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'SHELTERS' | 'HOSPITALS' | 'MISSING' | 'QR_CARD'>('OVERVIEW');
  const [safeStatusSent, setSafeStatusSent] = useState<boolean>(false);

  // Missing person report form modal state
  const [showMissingModal, setShowMissingModal] = useState<boolean>(false);
  const [mpName, setMpName] = useState('');
  const [mpAge, setMpAge] = useState('28');
  const [mpLocation, setMpLocation] = useState('');
  const [mpNotes, setMpNotes] = useState('');

  // Active citizen SOS request (if any)
  const mySOS = sosRequests.find(s => s.citizenId === currentUser.id) || sosRequests[0];

  const handleReportMissing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mpName) return;
    addMissingPersonReport({
      fullName: mpName,
      age: parseInt(mpAge) || 25,
      gender: 'Unspecified',
      lastSeenLocation: mpLocation || 'Yamuna Bank Relief Camp',
      lastSeenTime: 'Just now',
      contactName: currentUser.name,
      contactPhone: currentUser.phone,
      photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      notes: mpNotes
    });
    setShowMissingModal(false);
    setMpName('');
    setMpNotes('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner Header */}
      <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase border border-blue-200">
            Citizen Command Portal
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-1">Welcome back, {currentUser.name}</h1>
          <p className="text-xs text-slate-500 font-semibold">Registered Phone: {currentUser.phone} | Blood Group: <strong className="text-red-600 font-extrabold">{currentUser.bloodGroup}</strong></p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSafeStatusSent(true)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 border-2 transition-all ${
              safeStatusSent
                ? 'bg-green-100 border-green-600 text-green-800'
                : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
            }`}
          >
            <UserCheck className="w-4 h-4 text-green-600" />
            <span>{safeStatusSent ? 'SAFE STATUS SENT TO FAMILY ✓' : '1-Click Signal "I AM SAFE"'}</span>
          </button>

          <button
            onClick={onOpenSOSModal}
            className="btn-emergency py-2.5 text-xs font-black rounded-xl shadow-md"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>TRIGGER SOS</span>
          </button>
        </div>
      </div>

      {/* Assigned Rescue Live Tracker Widget (If active SOS) */}
      {mySOS && (
        <div className="card-emergency border-2 border-red-500 bg-gradient-to-br from-red-50 via-white to-red-50 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-red-200">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-ping"></span>
              <span className="font-black text-sm text-red-900 uppercase">ACTIVE RESCUE DISPATCH TRACKER</span>
              <span className="bg-red-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">{mySOS.priority}</span>
            </div>
            <span className="text-xs font-mono font-bold text-slate-500">SOS ID: {mySOS.id}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-white p-3 rounded-xl border border-red-200 space-y-1">
              <span className="text-slate-400 font-bold text-[10px] uppercase">Incident Location</span>
              <p className="font-extrabold text-slate-900">{mySOS.location.address}</p>
              <p className="text-red-700 font-semibold">{mySOS.description}</p>
            </div>

            <div className="bg-white p-3 rounded-xl border border-red-200 space-y-1">
              <span className="text-slate-400 font-bold text-[10px] uppercase">Assigned Unit & Vehicle</span>
              <p className="font-extrabold text-blue-700">{mySOS.assignedVolunteerName || 'NDRF Rapid Response Vector'}</p>
              <p className="text-slate-600 font-mono font-bold">Vehicle: {mySOS.assignedVehicleNumber || 'NDRF-BOAT-09'}</p>
            </div>

            <div className="bg-red-600 text-white p-3 rounded-xl space-y-1 text-center flex flex-col justify-center">
              <span className="text-[10px] font-extrabold text-red-200 uppercase">Estimated Rescue Arrival</span>
              <div className="text-2xl font-black text-yellow-300">{mySOS.etaMinutes || 8} MINUTES</div>
              <span className="text-[10px] text-red-100 font-bold">Live GPS Telemetry Active</span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('OVERVIEW')}
          className={`px-4 py-2 font-bold text-xs rounded-lg transition-all ${
            activeTab === 'OVERVIEW' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Overview & Map
        </button>
        <button
          onClick={() => setActiveTab('SHELTERS')}
          className={`px-4 py-2 font-bold text-xs rounded-lg transition-all ${
            activeTab === 'SHELTERS' ? 'bg-green-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Relief Shelters ({shelters.length})
        </button>
        <button
          onClick={() => setActiveTab('HOSPITALS')}
          className={`px-4 py-2 font-bold text-xs rounded-lg transition-all ${
            activeTab === 'HOSPITALS' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Emergency Hospitals ({hospitals.length})
        </button>
        <button
          onClick={() => setActiveTab('MISSING')}
          className={`px-4 py-2 font-bold text-xs rounded-lg transition-all ${
            activeTab === 'MISSING' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Missing Persons Portal ({missingPersons.length})
        </button>
        <button
          onClick={() => setActiveTab('QR_CARD')}
          className={`px-4 py-2 font-bold text-xs rounded-lg transition-all ${
            activeTab === 'QR_CARD' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Offline Emergency Medical QR
        </button>
      </div>

      {/* Tab 1: Overview Map & Quick Shelters */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <EmergencyMap height="500px" />
          </div>

          <div className="space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 uppercase">Closest Open Relief Shelters</h3>
            <div className="space-y-3">
              {shelters.map(shelter => (
                <div key={shelter.id} className="card-emergency space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-slate-900 text-sm">{shelter.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] ${shelter.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {shelter.status}
                    </span>
                  </div>
                  <p className="text-slate-500">{shelter.address}</p>
                  <div className="bg-slate-50 p-2 rounded border border-slate-200 flex justify-between font-bold text-slate-700">
                    <span>Capacity: {shelter.capacityOccupied}/{shelter.capacityTotal} Beds</span>
                    <span>Contact: {shelter.contactPhone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Shelters Detailed List */}
      {activeTab === 'SHELTERS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {shelters.map(shelter => (
            <div key={shelter.id} className="card-emergency space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Relief Shelter</span>
                  <h3 className="font-extrabold text-base text-slate-900 mt-1">{shelter.name}</h3>
                </div>
                <span className={`font-black text-xs px-2 py-1 rounded ${shelter.status === 'OPEN' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                  {shelter.status}
                </span>
              </div>
              <p className="text-xs text-slate-500">{shelter.address}</p>

              {/* Capacity Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-600">Occupancy</span>
                  <span className="text-green-700">{shelter.capacityOccupied} / {shelter.capacityTotal} Persons</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-600 transition-all"
                    style={{ width: `${(shelter.capacityOccupied / shelter.capacityTotal) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Facilities tags */}
              <div className="flex flex-wrap gap-1">
                {shelter.facilities.map((f, i) => (
                  <span key={i} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded border">
                    ✓ {f}
                  </span>
                ))}
              </div>

              <a
                href={`tel:${shelter.contactPhone}`}
                className="w-full btn-secondary py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" /> Call In-Charge ({shelter.contactPhone})
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Hospitals Detailed List */}
      {activeTab === 'HOSPITALS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hospitals.map(hosp => (
            <div key={hosp.id} className="card-emergency space-y-3 border-2 border-blue-200">
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Trauma Hospital</span>
                  <h3 className="font-extrabold text-base text-slate-900 mt-1">{hosp.name}</h3>
                </div>
                <span className="bg-blue-600 text-white font-black text-xs px-2 py-1 rounded">
                  {hosp.status}
                </span>
              </div>
              <p className="text-xs text-slate-500">{hosp.address}</p>

              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-center">
                <div className="bg-blue-50 p-2 rounded border border-blue-200">
                  <div className="text-blue-900 text-lg font-black">{hosp.availableBeds} / {hosp.totalBeds}</div>
                  <div className="text-[10px] text-blue-700 uppercase">Available Beds</div>
                </div>
                <div className="bg-red-50 p-2 rounded border border-red-200">
                  <div className="text-red-900 text-lg font-black">{hosp.icuAvailable}</div>
                  <div className="text-[10px] text-red-700 uppercase">ICU Available</div>
                </div>
              </div>

              {/* Blood Inventory Pill */}
              <div className="bg-slate-50 p-2 rounded border text-[11px] font-semibold">
                <div className="text-slate-400 uppercase text-[9px] font-bold">Blood Bank Stock:</div>
                <div className="flex flex-wrap gap-1.5 mt-1 font-bold">
                  {Object.entries(hosp.bloodInventory).slice(0, 4).map(([type, count]) => (
                    <span key={type} className="bg-red-100 text-red-800 px-1.5 py-0.5 rounded">
                      {type}: {count} u
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`tel:${hosp.emergencyPhone}`}
                className="w-full btn-emergency py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" /> Call Emergency Room ({hosp.emergencyPhone})
              </a>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Missing Persons Portal */}
      {activeTab === 'MISSING' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-amber-50 p-4 rounded-xl border border-amber-200">
            <div>
              <h3 className="font-black text-base text-amber-900">National Missing Person Directory & Reunification</h3>
              <p className="text-xs text-amber-800">Report missing family members or check rescue camp registries.</p>
            </div>
            <button
              onClick={() => setShowMissingModal(true)}
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" /> Report Missing Person
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {missingPersons.map(mp => (
              <div key={mp.id} className="card-emergency flex gap-4 border-2 border-amber-200">
                <img src={mp.photoUrl} alt={mp.fullName} className="w-24 h-28 object-cover rounded-lg border shrink-0" />
                <div className="space-y-1 text-xs">
                  <span className="bg-red-100 text-red-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase">{mp.status}</span>
                  <h4 className="font-extrabold text-base text-slate-900">{mp.fullName}</h4>
                  <p className="text-slate-600 font-bold">Age: {mp.age} | {mp.gender}</p>
                  <p className="text-slate-500 font-medium">Last seen: {mp.lastSeenLocation} ({mp.lastSeenTime})</p>
                  <p className="text-amber-800 font-bold bg-amber-50 p-1.5 rounded">Contact: {mp.contactPhone}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Missing Person Report Modal */}
          {showMissingModal && (
            <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl p-6 max-w-md w-full space-y-4 border-4 border-amber-500 shadow-2xl">
                <h3 className="font-black text-lg text-slate-900">File Missing Person Report</h3>
                <form onSubmit={handleReportMissing} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Full Name of Missing Person</label>
                    <input
                      type="text"
                      required
                      value={mpName}
                      onChange={e => setMpName(e.target.value)}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full p-2.5 border rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Age</label>
                      <input
                        type="number"
                        value={mpAge}
                        onChange={e => setMpAge(e.target.value)}
                        className="w-full p-2.5 border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Last Seen Location</label>
                      <input
                        type="text"
                        value={mpLocation}
                        onChange={e => setMpLocation(e.target.value)}
                        placeholder="e.g. Yamuna Bank Metro"
                        className="w-full p-2.5 border rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Identifying Notes / Clothes</label>
                    <textarea
                      rows={2}
                      value={mpNotes}
                      onChange={e => setMpNotes(e.target.value)}
                      placeholder="e.g. Wearing yellow jacket, speaks Hindi"
                      className="w-full p-2.5 border rounded-lg"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowMissingModal(false)}
                      className="w-1/2 py-2.5 bg-slate-200 font-bold rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 py-2.5 bg-amber-600 text-white font-bold rounded-lg"
                    >
                      Submit Report
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Offline Emergency Medical QR Card */}
      {activeTab === 'QR_CARD' && (
        <div className="max-w-md mx-auto card-emergency border-4 border-slate-900 bg-white space-y-4 p-6 shadow-2xl">
          <div className="text-center space-y-1">
            <span className="bg-red-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              OFFLINE EMERGENCY MEDICAL CARD
            </span>
            <h3 className="font-black text-xl text-slate-900">RESQ-PASS ID #{currentUser.id}</h3>
            <p className="text-xs text-slate-500">Paramedic Instant Scan & Triage Code</p>
          </div>

          {/* QR Code SVG Visual */}
          <div className="bg-slate-900 p-6 rounded-2xl text-white text-center space-y-3">
            <div className="w-48 h-48 bg-white mx-auto p-3 rounded-xl flex items-center justify-center">
              <QrCode className="w-40 h-40 text-slate-900" />
            </div>
            <p className="text-[11px] font-mono text-slate-300">Encrypted AES-256 Medical Payload</p>
          </div>

          {/* Medical Profile Data */}
          <div className="space-y-2 text-xs border-t border-b border-slate-200 py-3">
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Citizen Name:</span>
              <span className="text-slate-900">{currentUser.name}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Blood Group:</span>
              <span className="text-red-600 text-sm font-black">{currentUser.bloodGroup}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Allergies & Conditions:</span>
              <span className="text-slate-900 text-right">{currentUser.medicalConditions?.join(', ')}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Primary Kin Contact:</span>
              <span className="text-blue-700">{currentUser.emergencyContacts?.[0]?.phone}</span>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            className="w-full btn-outline py-2.5 font-extrabold text-xs rounded-xl"
          >
            Print / Save Emergency Wallet Pass
          </button>
        </div>
      )}
    </div>
  );
};
