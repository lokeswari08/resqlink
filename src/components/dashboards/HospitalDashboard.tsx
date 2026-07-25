import React, { useState } from 'react';
import { Hospital as HospitalIcon, HeartPulse, Activity, Plus, Minus, Truck, Syringe, UserCheck, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HospitalDashboard: React.FC = () => {
  const { hospitals, updateHospitalBeds, highContrast } = useApp();
  const currentHospital = hospitals[0]; // Metropolitan General

  const [availableBeds, setAvailableBeds] = useState(currentHospital.availableBeds);
  const [availableIcu, setAvailableIcu] = useState(currentHospital.availableIcuBeds);

  const handleBedChange = (delta: number) => {
    const newVal = Math.max(0, availableBeds + delta);
    setAvailableBeds(newVal);
    updateHospitalBeds(currentHospital.id, newVal, availableIcu);
  };

  const handleIcuChange = (delta: number) => {
    const newVal = Math.max(0, availableIcu + delta);
    setAvailableIcu(newVal);
    updateHospitalBeds(currentHospital.id, availableBeds, newVal);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className={`p-6 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'
      }`}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-lg">
            <HospitalIcon className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-black">{currentHospital.name}</h2>
            <p className="text-xs text-gray-400">{currentHospital.address} • Hotline: {currentHospital.phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs bg-blue-950/60 border border-blue-500/40 text-blue-300 px-4 py-2 rounded-xl">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>Trauma Triage Desk: ONLINE</span>
        </div>
      </div>

      {/* Bed & ICU Real-time Capacity Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* General Beds Control */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-lg uppercase text-blue-400">Available Ward Beds</span>
            <span className="text-xs font-mono text-gray-400">Capacity: {currentHospital.totalBeds}</span>
          </div>

          <div className="flex items-center justify-between bg-slate-800 p-4 rounded-2xl border border-slate-700">
            <button
              onClick={() => handleBedChange(-1)}
              className="w-12 h-12 bg-slate-700 hover:bg-slate-600 rounded-xl text-white font-bold flex items-center justify-center text-xl"
            >
              <Minus className="w-6 h-6" />
            </button>
            <div className="text-center">
              <span className="text-5xl font-black font-mono text-white">{availableBeds}</span>
              <p className="text-[11px] text-gray-400 uppercase font-bold mt-1">Beds Unoccupied</p>
            </div>
            <button
              onClick={() => handleBedChange(1)}
              className="w-12 h-12 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-bold flex items-center justify-center text-xl"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* ICU Beds Control */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-lg uppercase text-red-400">Available ICU Beds</span>
            <span className="text-xs font-mono text-gray-400">Capacity: {currentHospital.icuBeds}</span>
          </div>

          <div className="flex items-center justify-between bg-slate-800 p-4 rounded-2xl border border-slate-700">
            <button
              onClick={() => handleIcuChange(-1)}
              className="w-12 h-12 bg-slate-700 hover:bg-slate-600 rounded-xl text-white font-bold flex items-center justify-center text-xl"
            >
              <Minus className="w-6 h-6" />
            </button>
            <div className="text-center">
              <span className="text-5xl font-black font-mono text-red-500">{availableIcu}</span>
              <p className="text-[11px] text-gray-400 uppercase font-bold mt-1">ICU Units Open</p>
            </div>
            <button
              onClick={() => handleIcuChange(1)}
              className="w-12 h-12 bg-red-600 hover:bg-red-500 rounded-xl text-white font-bold flex items-center justify-center text-xl"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>
        </div>

      </div>

      {/* Blood Inventory & Medical Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Blood Bank Reserves */}
        <div className={`p-6 rounded-2xl border space-y-4 md:col-span-2 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <h3 className="font-extrabold text-lg uppercase text-red-500 flex items-center gap-2">
            <Syringe className="w-5 h-5" />
            <span>Blood Bank Inventory (Units)</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {Object.entries(currentHospital.bloodUnits).map(([type, count]) => (
              <div key={type} className="p-4 bg-slate-800 border border-slate-700 rounded-xl space-y-1">
                <span className="text-xl font-black text-red-400">{type}</span>
                <p className="text-2xl font-bold font-mono text-white">{count}</p>
                <span className="text-[10px] text-gray-400 uppercase">Pints Available</span>
              </div>
            ))}
          </div>
        </div>

        {/* Incoming Ambulances Queue */}
        <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <h3 className="font-extrabold text-lg uppercase text-emerald-400 flex items-center gap-2">
            <Truck className="w-5 h-5" />
            <span>Incoming Ambulances</span>
          </h3>

          <div className="space-y-2 text-xs">
            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Unit #AMB-402 (Cardiac)</p>
                <p className="text-[11px] text-gray-400">ETA: 3 Mins • Driver: Mark</p>
              </div>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">CRITICAL</span>
            </div>

            <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Unit #AMB-109 (Trauma)</p>
                <p className="text-[11px] text-gray-400">ETA: 8 Mins • Driver: Sarah</p>
              </div>
              <span className="bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">HIGH</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
