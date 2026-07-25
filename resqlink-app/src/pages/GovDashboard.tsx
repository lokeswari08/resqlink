import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EmergencyMap } from '../components/map/EmergencyMap';
import {
  Landmark,
  Radio,
  BarChart2,
  Download,
  AlertTriangle,
  Users,
  Building,
  HeartPulse,
  BrainCircuit,
  CheckCircle2,
  TrendingUp,
  FileSpreadsheet,
  Zap
} from 'lucide-react';

export const GovDashboard: React.FC = () => {
  const {
    activeDisasterCount,
    totalLivesSaved,
    sosRequests,
    shelters,
    hospitals,
    volunteers,
    broadcastEmergencyNotification
  } = useApp();

  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) return;
    broadcastEmergencyNotification(broadcastTitle, broadcastMessage, 'EMERGENCY_BROADCAST');
    setBroadcastSuccess(true);
    setTimeout(() => {
      setBroadcastSuccess(false);
      setBroadcastTitle('');
      setBroadcastMessage('');
    }, 3000);
  };

  const handleExportReport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('ResQLink National Incident Report exported successfully as CSV/PDF package.');
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl flex flex-wrap items-center justify-between gap-4 border-b-4 border-red-600">
        <div>
          <div className="inline-flex items-center gap-2 bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded uppercase">
            National Disaster Management Authority (NDMA) Command
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">Government Operations Command</h1>
          <p className="text-xs text-slate-400 font-semibold">Real-Time Multi-Agency Crisis Management & Predictive Analytics</p>
        </div>

        <button
          onClick={handleExportReport}
          className="btn-emergency py-3 px-5 text-xs font-black rounded-xl bg-red-600 hover:bg-red-700 flex items-center gap-2"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>{isExporting ? 'GENERATING REPORT...' : 'EXPORT DISASTER REPORT (CSV/PDF)'}</span>
        </button>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card-emergency border-2 border-red-200 bg-red-50/30">
          <span className="text-[10px] font-extrabold uppercase text-red-700">Active SOS Dispatches</span>
          <div className="text-3xl font-black text-red-600 mt-1">{activeDisasterCount}</div>
          <span className="text-[10px] text-slate-500 font-bold">P1 & P2 Critical</span>
        </div>

        <div className="card-emergency border-2 border-green-200 bg-green-50/30">
          <span className="text-[10px] font-extrabold uppercase text-green-700">Total Lives Saved</span>
          <div className="text-3xl font-black text-green-700 mt-1">{totalLivesSaved}</div>
          <span className="text-[10px] text-slate-500 font-bold">100% Evacuation Success Rate</span>
        </div>

        <div className="card-emergency border-2 border-blue-200 bg-blue-50/30">
          <span className="text-[10px] font-extrabold uppercase text-blue-700">Average Response Time</span>
          <div className="text-3xl font-black text-blue-700 mt-1">9.4 min</div>
          <span className="text-[10px] text-slate-500 font-bold">3.2m faster than target</span>
        </div>

        <div className="card-emergency border-2 border-purple-200 bg-purple-50/30">
          <span className="text-[10px] font-extrabold uppercase text-purple-700">Volunteers & NDRF</span>
          <div className="text-3xl font-black text-purple-700 mt-1">{volunteers.length + 142}</div>
          <span className="text-[10px] text-slate-500 font-bold">Units Deployed in Field</span>
        </div>
      </div>

      {/* Grid: GIS Incident Map + AI Disaster Predictor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-slate-900 uppercase">National Incident & Heatmap GIS</h2>
            <span className="text-xs font-mono font-bold text-red-600">PostGIS Coordinates Live</span>
          </div>

          <EmergencyMap height="460px" />
        </div>

        {/* AI Prediction & Early Warning Column */}
        <div className="space-y-6">
          <div className="card-emergency border-2 border-purple-300 bg-gradient-to-br from-white to-purple-50 space-y-4">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-purple-600" />
              <h3 className="font-extrabold text-sm text-purple-900 uppercase">AI Early Disaster Predictor</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-purple-100/60 rounded-xl border border-purple-200 space-y-1">
                <div className="flex justify-between font-extrabold text-purple-900">
                  <span>Yamuna River Surge Model</span>
                  <span className="text-red-600 font-mono">HIGH RISK</span>
                </div>
                <p className="text-purple-800 font-medium">Water level predicted to hit +1.8m above danger mark in 6 hours due to upstream dam release.</p>
              </div>

              <div className="p-3 bg-blue-100/60 rounded-xl border border-blue-200 space-y-1">
                <div className="flex justify-between font-extrabold text-blue-900">
                  <span>Urban Road Inundation AI</span>
                  <span className="text-amber-700 font-mono">MODERATE</span>
                </div>
                <p className="text-blue-800 font-medium">Ring Road section near Yamuna Bank predicted 80% blocked by 16:00. Safe routes rerouted.</p>
              </div>
            </div>
          </div>

          {/* Emergency Broadcast Controller */}
          <div className="card-emergency border-2 border-red-500 space-y-3">
            <div className="flex items-center gap-2 text-red-900 font-black text-sm uppercase">
              <Radio className="w-4 h-4 text-red-600 animate-pulse" />
              <span>Broadcast National Emergency Alert</span>
            </div>

            {broadcastSuccess && (
              <div className="p-2 bg-green-100 text-green-800 rounded font-bold text-xs flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Alert Broadcasted to 45,000 Phones via Cell Broadcast & Push</span>
              </div>
            )}

            <form onSubmit={handleSendBroadcast} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Alert Title</label>
                <input
                  type="text"
                  required
                  value={broadcastTitle}
                  onChange={e => setBroadcastTitle(e.target.value)}
                  placeholder="e.g. EVACUATION ORDER: Yamuna Pushta Zone"
                  className="w-full p-2.5 border rounded-lg"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Message Content</label>
                <textarea
                  rows={2}
                  required
                  value={broadcastMessage}
                  onChange={e => setBroadcastMessage(e.target.value)}
                  placeholder="e.g. Evacuate immediately to Central Stadium Shelter. Boats waiting at Gate 2."
                  className="w-full p-2.5 border rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-emergency py-3 text-xs font-black rounded-xl"
              >
                BROADCAST CELL ALERT NOW
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
