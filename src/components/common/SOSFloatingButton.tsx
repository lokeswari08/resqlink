import React, { useState, useEffect } from 'react';
import { AlertCircle, Volume2, VolumeX, Flame, Waves, HeartPulse, ShieldAlert, X, Check, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SOSRequest } from '../../types';

export const SOSFloatingButton: React.FC = () => {
  const { triggerSOS, playSiren, setPlaySiren, highContrast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState<SOSRequest['type']>('MEDICAL');
  const [peopleCount, setPeopleCount] = useState<number>(1);
  const [details, setDetails] = useState<string>('');
  const [dispatched, setDispatched] = useState<boolean>(false);

  // Audio Siren Synth
  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    let osc: OscillatorNode | null = null;
    let intervalId: any = null;

    if (playSiren) {
      try {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        gain.gain.value = 0.15;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();

        let high = true;
        intervalId = setInterval(() => {
          if (osc && audioCtx) {
            osc.frequency.setValueAtTime(high ? 800 : 500, audioCtx.currentTime);
            high = !high;
          }
        }, 400);
      } catch (err) {
        console.log('Audio Context Error:', err);
      }
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (osc) osc.stop();
      if (audioCtx) audioCtx.close();
    };
  }, [playSiren]);

  useEffect(() => {
    let timer: any = null;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      executeDispatch();
      setCountdown(null);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const startCountdown = () => {
    setCountdown(3);
  };

  const executeDispatch = () => {
    triggerSOS(selectedType, details, peopleCount);
    setDispatched(true);
    setTimeout(() => {
      setDispatched(false);
      setIsOpen(false);
    }, 2500);
  };

  const cancelCountdown = () => {
    setCountdown(null);
  };

  return (
    <>
      {/* Floating Emergency Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Siren Sound Toggle */}
        <button
          onClick={() => setPlaySiren(!playSiren)}
          className={`p-3 rounded-full shadow-lg border text-white transition flex items-center justify-center ${
            playSiren ? 'bg-amber-600 border-amber-400 animate-bounce' : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
          }`}
          title={playSiren ? "Silence Siren" : "Test Alarm Siren"}
        >
          {playSiren ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-gray-400" />}
        </button>

        {/* SOS Primary Button */}
        <button
          onClick={() => setIsOpen(true)}
          className={`group relative flex items-center justify-center gap-3 px-8 py-5 rounded-full font-black text-2xl tracking-widest text-white shadow-2xl transition-transform active:scale-95 uppercase ${
            highContrast
              ? 'bg-yellow-400 text-black border-4 border-black'
              : 'bg-gradient-to-r from-red-600 via-red-700 to-red-800 border-4 border-red-400/50 shadow-red-600/50'
          }`}
          aria-label="Trigger Emergency SOS"
        >
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
          </span>
          <ShieldAlert className="w-8 h-8 animate-pulse" />
          <span>SOS EMERGENCY</span>
        </button>
      </div>

      {/* SOS Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden p-6 ${
            highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 text-white border-slate-800'
          }`}>
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="bg-red-600 text-white p-2.5 rounded-xl">
                  <AlertCircle className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase text-red-500 tracking-wider">Emergency SOS Dispatch</h2>
                  <p className="text-xs text-gray-400">Instantly broadcasts your live GPS position to 911 & Rescue Teams</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white p-1">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Dispatched Confirmation */}
            {dispatched ? (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mb-4 animate-bounce">
                  <Check className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-400">SOS DISPATCHED SUCCESSFULLY!</h3>
                <p className="text-sm text-gray-300 mt-2 max-w-md">
                  Emergency responders and nearby volunteers have been notified. Stay calm, keep your phone line open, and stay on high ground.
                </p>
              </div>
            ) : countdown !== null ? (
              /* Countdown Cancel Screen */
              <div className="py-10 flex flex-col items-center justify-center text-center">
                <div className="relative flex items-center justify-center mb-6">
                  <div className="w-28 h-28 border-4 border-red-600 rounded-full animate-spin border-t-transparent absolute"></div>
                  <span className="text-6xl font-black text-red-500 font-mono">{countdown}</span>
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">Sending Emergency Signal</h3>
                <p className="text-xs text-gray-400 mt-1">Dispatching in {countdown} seconds...</p>
                
                <div className="mt-8 flex gap-4 w-full">
                  <button
                    onClick={cancelCountdown}
                    className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold rounded-xl transition"
                  >
                    CANCEL SOS
                  </button>
                  <button
                    onClick={() => { setCountdown(null); executeDispatch(); }}
                    className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl shadow-lg transition"
                  >
                    DISPATCH NOW
                  </button>
                </div>
              </div>
            ) : (
              /* Emergency Configuration */
              <div className="mt-4 space-y-5">
                
                {/* Emergency Type Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Select Emergency Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'MEDICAL', label: 'Medical Injury', icon: HeartPulse, color: 'text-red-400 border-red-500/40 bg-red-950/40' },
                      { id: 'TRAPPED', label: 'Trapped / Collapse', icon: ShieldAlert, color: 'text-amber-400 border-amber-500/40 bg-amber-950/40' },
                      { id: 'FLOOD', label: 'Flood / Rising Water', icon: Waves, color: 'text-blue-400 border-blue-500/40 bg-blue-950/40' },
                      { id: 'FIRE', label: 'Fire Hazard', icon: Flame, color: 'text-orange-400 border-orange-500/40 bg-orange-950/40' },
                    ].map(t => {
                      const Icon = t.icon;
                      const isSel = selectedType === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedType(t.id as SOSRequest['type'])}
                          className={`p-3 rounded-xl border text-left font-semibold text-xs flex items-center gap-2.5 transition ${
                            isSel ? `${t.color} border-2 ring-1 ring-white/20` : 'bg-slate-800/60 border-slate-700 text-gray-300 hover:bg-slate-800'
                          }`}
                        >
                          <Icon className="w-5 h-5 shrink-0" />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* People Count & Details */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>People</span>
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(parseInt(e.target.value) || 1)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold text-center text-sm focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Additional Notes</label>
                    <input
                      type="text"
                      placeholder="e.g. 2nd floor, elderly person present..."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                {/* Confirm Trigger */}
                <div className="pt-2">
                  <button
                    onClick={startCountdown}
                    className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black text-lg tracking-widest rounded-xl shadow-xl transition uppercase flex items-center justify-center gap-2"
                  >
                    <ShieldAlert className="w-6 h-6 animate-pulse" />
                    <span>CONFIRM & DISPATCH SOS</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
