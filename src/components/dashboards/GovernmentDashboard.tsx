import React, { useState } from 'react';
import { Radio, ShieldAlert, Activity, FileSpreadsheet, Download, Send, Brain, Map, Layers, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const GovernmentDashboard: React.FC = () => {
  const { broadcastAlert, sosRequests, volunteers, hospitals, shelters, highContrast } = useApp();

  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState<'CRITICAL' | 'WARNING' | 'INFO'>('CRITICAL');
  const [alertRegion, setAlertRegion] = useState('Greater Bay Area Metropolitan Zone');
  const [broadcastSent, setBroadcastSent] = useState(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertTitle || !alertMessage) return;
    broadcastAlert(alertTitle, alertMessage, alertSeverity, alertRegion);
    setBroadcastSent(true);
    setAlertTitle('');
    setAlertMessage('');
    setTimeout(() => setBroadcastSent(false), 3000);
  };

  const handleExportReport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      activeIncidents: sosRequests,
      hospitalsStatus: hospitals,
      sheltersStatus: shelters,
      volunteersCount: volunteers.length
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ResQLink_National_Disaster_Report_${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="space-y-8">
      
      {/* Executive Command Header */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
        highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'
      }`}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-purple-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-lg">
            <Radio className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black">National Emergency Management Command</h2>
              <span className="bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded font-mono">GOV ADMIN</span>
            </div>
            <p className="text-xs text-gray-400">Inter-agency Incident Command System (FEMA / State Level)</p>
          </div>
        </div>

        <button
          onClick={handleExportReport}
          className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Export Disaster Report (JSON)</span>
        </button>
      </div>

      {/* City-Wide Emergency Alert Broadcast Tool */}
      <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-xl uppercase tracking-wider text-red-500 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
            <span>Broadcast Emergency Public Alert</span>
          </h3>
          <span className="text-xs text-gray-400 font-mono">PWA Push & Banner Ticker</span>
        </div>

        {broadcastSent && (
          <div className="p-3 bg-emerald-950 border border-emerald-500 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Emergency Broadcast Alert Transmitted to All Citizens & Responders!</span>
          </div>
        )}

        <form onSubmit={handleBroadcast} className="space-y-3 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <label className="block text-gray-400 font-bold uppercase mb-1">Alert Headline Title</label>
              <input
                type="text"
                required
                placeholder="e.g. FLASH FLOOD WARNING - MANDATORY EVACUATION"
                value={alertTitle}
                onChange={e => setAlertTitle(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white font-bold"
              />
            </div>
            <div>
              <label className="block text-gray-400 font-bold uppercase mb-1">Severity Level</label>
              <select
                value={alertSeverity}
                onChange={e => setAlertSeverity(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white font-bold"
              >
                <option value="CRITICAL">🔴 CRITICAL (Immediate Life Hazard)</option>
                <option value="WARNING">🟠 WARNING (Elevated Caution)</option>
                <option value="INFO">🔵 INFO (Public Announcement)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-400 font-bold uppercase mb-1">Detailed Message Instructions</label>
            <textarea
              rows={2}
              required
              placeholder="All residents along Valencia St move immediately to 2nd floor or Civic Shelter. Water level rising fast."
              value={alertMessage}
              onChange={e => setAlertMessage(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-gray-400">Target Region: {alertRegion}</span>
            <button
              type="submit"
              className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>TRANSMIT BROADCAST ALERT</span>
            </button>
          </div>
        </form>
      </div>

      {/* AI Disaster Predictions & Heatmap Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* AI Predictive Risk Engine */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <h3 className="font-extrabold text-lg uppercase text-indigo-400 flex items-center gap-2">
            <Brain className="w-5 h-5" />
            <span>AI Predictive Disaster Models</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl space-y-1">
              <div className="flex items-center justify-between font-bold text-amber-300">
                <span>Flood Crest Risk (2-Hour Window)</span>
                <span className="text-red-400">88% Probability</span>
              </div>
              <p className="text-gray-300 text-[11px]">Water rise expected +1.8m near Mission District due to storm surge.</p>
            </div>

            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl space-y-1">
              <div className="flex items-center justify-between font-bold text-indigo-300">
                <span>Structural Collapse Risk Score</span>
                <span className="text-amber-400">Moderate (64%)</span>
              </div>
              <p className="text-gray-300 text-[11px]">Commercial sector 4 requires heavy hydraulic extrication units.</p>
            </div>
          </div>
        </div>

        {/* National Resource Allocation Matrix */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <h3 className="font-extrabold text-lg uppercase text-purple-400 flex items-center gap-2">
            <Layers className="w-5 h-5" />
            <span>Resource Allocation Matrix</span>
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl">
              <span className="text-gray-400 font-bold">Rescuer Deployment Rate</span>
              <p className="text-2xl font-bold text-white font-mono mt-1">94%</p>
            </div>
            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl">
              <span className="text-gray-400 font-bold">Avg Rescue Time</span>
              <p className="text-2xl font-bold text-emerald-400 font-mono mt-1">11 Mins</p>
            </div>
            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl">
              <span className="text-gray-400 font-bold">Evacuation Capacity</span>
              <p className="text-2xl font-bold text-blue-400 font-mono mt-1">2,000 Ppl</p>
            </div>
            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl">
              <span className="text-gray-400 font-bold">Active Road Blocks</span>
              <p className="text-2xl font-bold text-red-400 font-mono mt-1">3 Identified</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
