import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { DisasterType, PriorityLevel } from '../../types';
import {
  AlertTriangle,
  Flame,
  Waves,
  Building,
  HeartPulse,
  Car,
  Wind,
  CheckCircle2,
  X,
  MapPin,
  Phone,
  ShieldCheck,
  Zap,
  VolumeX
} from 'lucide-react';

interface PersistentSOSButtonProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PersistentSOSButton: React.FC<PersistentSOSButtonProps> = ({ isOpen, onClose }) => {
  const { triggerSOS, currentUser } = useApp();

  const [disasterType, setDisasterType] = useState<DisasterType>('FLOOD');
  const [peopleCount, setPeopleCount] = useState<number>(1);
  const [medicalAssistance, setMedicalAssistance] = useState<boolean>(true);
  const [description, setDescription] = useState<string>('');
  const [silentMode, setSilentMode] = useState<boolean>(false);

  // Countdown timer state
  const [isCountingDown, setIsCountingDown] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(5);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  useEffect(() => {
    let timer: any;
    if (isCountingDown && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (isCountingDown && countdown === 0) {
      handleFinalSubmit();
    }
    return () => clearInterval(timer);
  }, [isCountingDown, countdown]);

  const startCountdown = () => {
    setIsCountingDown(true);
    setCountdown(5);
  };

  const cancelCountdown = () => {
    setIsCountingDown(false);
    setCountdown(5);
  };

  const handleFinalSubmit = async () => {
    setIsCountingDown(false);
    await triggerSOS({
      type: disasterType,
      priority: 'P1_CRITICAL',
      peopleTrapped: peopleCount,
      medicalAssistanceNeeded: medicalAssistance,
      description: description || `EMERGENCY DISPATCH: ${disasterType} rescue required for ${peopleCount} trapped person(s).`,
      location: { lat: 28.6139, lng: 77.2090, address: 'Yamuna Bank Pushta, Delhi (GPS Lock: High Precision ±3m)' }
    });
    setIsSubmitted(true);
  };

  const resetAndClose = () => {
    setIsSubmitted(false);
    setIsCountingDown(false);
    setCountdown(5);
    onClose();
  };

  const disasterOptions: { type: DisasterType; label: string; icon: any }[] = [
    { type: 'FLOOD', label: 'Flood / Water', icon: Waves },
    { type: 'BUILDING_COLLAPSE', label: 'Structural Collapse', icon: Building },
    { type: 'MEDICAL_EMERGENCY', label: 'Medical Emergency', icon: HeartPulse },
    { type: 'WILDFIRE', label: 'Fire / Smoke', icon: Flame },
    { type: 'ROAD_ACCIDENT', label: 'Road / Vehicle', icon: Car },
    { type: 'CYCLONE', label: 'Storm / Storm', icon: Wind },
  ];

  return (
    <>
      {/* Floating Persistent SOS Action Bar pinned on bottom right for mobile & desktop */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={onClose}
          aria-label="Persistent SOS Button"
          className="sos-ring group bg-red-600 hover:bg-red-700 text-white p-4 sm:px-6 sm:py-4 rounded-full shadow-2xl flex items-center justify-center gap-3 border-4 border-white transition-all transform active:scale-95"
          style={{ cursor: 'pointer' }}
        >
          <AlertTriangle className="w-8 h-8 sm:w-9 sm:h-9 text-white animate-bounce" />
          <div className="text-left hidden sm:block">
            <div className="font-black text-lg tracking-wider leading-none uppercase">EMERGENCY SOS</div>
            <div className="text-[11px] font-bold opacity-90 leading-tight">1-Tap Live Rescue Signal</div>
          </div>
        </button>
      </div>

      {/* SOS Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border-4 border-red-600 overflow-hidden transform transition-all my-8">
            {/* Header */}
            <div className="bg-red-600 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Zap className="w-7 h-7 text-yellow-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tight uppercase">Emergency SOS Request</h2>
                  <p className="text-xs font-semibold text-red-100">Direct Command Signal to NDRF, Fire & Police</p>
                </div>
              </div>
              <button
                onClick={resetAndClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {isSubmitted ? (
                /* Success View */
                <div className="text-center py-8 space-y-4">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto border-4 border-green-200">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">RESCUE SIGNAL BROADCASTED!</h3>
                  <p className="text-sm font-bold text-slate-600 max-w-md mx-auto">
                    Your location coordinates and medical profile have been sent to nearby rescue teams and military command centers.
                  </p>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs space-y-2 max-w-md mx-auto">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-500">Signal ID:</span>
                      <span className="text-red-600">RESQ-SOS-{Date.now().toString().slice(-6)}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-500">Assigned Team:</span>
                      <span className="text-blue-600">NDRF Unit 09 (Boat Vector)</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-500">Estimated Rescue Arrival:</span>
                      <span className="text-green-600">8 to 12 Minutes</span>
                    </div>
                  </div>
                  <button
                    onClick={resetAndClose}
                    className="w-full btn-emergency py-3.5 text-base font-black rounded-xl"
                  >
                    Track Rescue Live on Map
                  </button>
                </div>
              ) : isCountingDown ? (
                /* Countdown Triggering View */
                <div className="text-center py-10 space-y-6">
                  <div className="w-28 h-28 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto font-black text-5xl shadow-2xl sos-ring border-4 border-white">
                    {countdown}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-red-600 uppercase">BROADCASTING DISASTER SIGNAL IN {countdown}S</h3>
                    <p className="text-sm text-slate-600 font-bold mt-1">
                      Press Cancel immediately if this was tapped accidentally.
                    </p>
                  </div>
                  <div className="flex justify-center gap-4 pt-4">
                    <button
                      onClick={cancelCountdown}
                      className="px-8 py-4 bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold rounded-xl text-lg transition-all"
                    >
                      ABORT / CANCEL
                    </button>
                    <button
                      onClick={handleFinalSubmit}
                      className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-xl text-lg shadow-lg"
                    >
                      SEND IMMEDIATELY NOW
                    </button>
                  </div>
                </div>
              ) : (
                /* Emergency Form */
                <>
                  {/* Emergency Type Selector */}
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-500 mb-2">1. Select Crisis Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {disasterOptions.map(item => {
                        const Icon = item.icon;
                        const selected = disasterType === item.type;
                        return (
                          <button
                            key={item.type}
                            type="button"
                            onClick={() => setDisasterType(item.type)}
                            className={`p-3 rounded-xl border-2 font-bold text-xs flex flex-col items-center gap-2 transition-all min-h-[72px] ${
                              selected
                                ? 'border-red-600 bg-red-50 text-red-700 shadow-sm'
                                : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                            }`}
                          >
                            <Icon className={`w-6 h-6 ${selected ? 'text-red-600' : 'text-slate-500'}`} />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* People Trapped Counter & Medical Toggle */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase text-slate-500 mb-1.5">2. Number of Trapped Victims</label>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setPeopleCount(Math.max(1, peopleCount - 1))}
                          className="w-12 h-12 bg-slate-100 border border-slate-300 font-extrabold text-xl rounded-xl hover:bg-slate-200"
                        >
                          -
                        </button>
                        <span className="font-black text-2xl text-slate-900 w-12 text-center">{peopleCount}</span>
                        <button
                          type="button"
                          onClick={() => setPeopleCount(peopleCount + 1)}
                          className="w-12 h-12 bg-slate-100 border border-slate-300 font-extrabold text-xl rounded-xl hover:bg-slate-200"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase text-slate-500 mb-1.5">3. Medical Support Needed?</label>
                      <button
                        type="button"
                        onClick={() => setMedicalAssistance(!medicalAssistance)}
                        className={`w-full h-12 rounded-xl font-bold text-xs border-2 transition-all flex items-center justify-center gap-2 ${
                          medicalAssistance
                            ? 'border-red-600 bg-red-50 text-red-700'
                            : 'border-slate-200 text-slate-500 bg-slate-50'
                        }`}
                      >
                        <HeartPulse className="w-5 h-5" />
                        <span>{medicalAssistance ? 'YES — Ambulance / Triage Needed' : 'No Critical Injuries'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Description / Additional Notes */}
                  <div>
                    <label className="block text-xs font-black uppercase text-slate-500 mb-1">4. Short Details (Optional)</label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      placeholder="e.g. 2 adults, 1 child trapped on roof. Water level rising fast."
                      className="w-full p-3 rounded-xl border-2 border-slate-200 text-sm focus:border-red-600 focus:outline-none"
                    />
                  </div>

                  {/* Auto Medical Attach Badge */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-slate-700">Medical Profile & Contacts Auto-Attached</span>
                    </div>
                    <span className="font-extrabold text-red-600">{currentUser.bloodGroup} | 2 Contacts</span>
                  </div>

                  {/* Trigger Action Button */}
                  <button
                    onClick={startCountdown}
                    className="w-full btn-emergency py-4 text-lg font-black tracking-wider uppercase rounded-xl shadow-xl flex items-center justify-center gap-2"
                  >
                    <AlertTriangle className="w-6 h-6" />
                    <span>ACTIVATE RESCUE SIGNAL (SOS)</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
