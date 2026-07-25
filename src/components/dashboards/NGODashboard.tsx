import React, { useState } from 'react';
import { Home, Package, DollarSign, Droplets, Utensils, Heart, Plus, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NGODashboard: React.FC = () => {
  const { ngoData, shelters, highContrast } = useApp();
  const ngo = ngoData[0]; // Global Relief Corps

  const [foodCount, setFoodCount] = useState(ngo.foodRationsCount);
  const [waterCount, setWaterCount] = useState(ngo.waterGallonsCount);
  const [requestSent, setRequestSent] = useState(false);

  const handleRequestResource = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSent(true);
    setTimeout(() => setRequestSent(false), 3000);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className={`p-6 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'
      }`}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-lg">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-black">{ngo.ngoName}</h2>
            <p className="text-xs text-gray-400">Assigned Evacuation Center: Downtown Civic Relief Center</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 px-4 py-2 rounded-xl text-xs font-mono font-bold">
          <DollarSign className="w-4 h-4" />
          <span>Relief Donations Raised: ${ngo.donationsTotal.toLocaleString()}</span>
        </div>
      </div>

      {/* Inventory & Supplies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Food Rations Card */}
        <div className={`p-6 rounded-2xl border space-y-3 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400 flex items-center gap-2">
              <Utensils className="w-5 h-5" /> Emergency Meal Packs
            </span>
            <span className="text-xs text-gray-400">Packs Ready</span>
          </div>

          <div className="flex items-center justify-between bg-slate-800 p-4 rounded-xl">
            <span className="text-4xl font-black font-mono text-white">{foodCount.toLocaleString()}</span>
            <button
              onClick={() => setFoodCount(foodCount + 500)}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg text-xs"
            >
              + 500 Packs
            </button>
          </div>
        </div>

        {/* Clean Water Card */}
        <div className={`p-6 rounded-2xl border space-y-3 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <span className="font-bold text-blue-400 flex items-center gap-2">
              <Droplets className="w-5 h-5" /> Clean Water Reserves
            </span>
            <span className="text-xs text-gray-400">Gallons</span>
          </div>

          <div className="flex items-center justify-between bg-slate-800 p-4 rounded-xl">
            <span className="text-4xl font-black font-mono text-white">{waterCount.toLocaleString()}</span>
            <button
              onClick={() => setWaterCount(waterCount + 1000)}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs"
            >
              + 1000 Gal
            </button>
          </div>
        </div>

        {/* Shelter Occupancy Overview */}
        <div className={`p-6 rounded-2xl border space-y-3 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
          <div className="flex items-center justify-between">
            <span className="font-bold text-emerald-400 flex items-center gap-2">
              <Home className="w-5 h-5" /> Shelter Distribution
            </span>
            <span className="text-xs text-gray-400">Capacity</span>
          </div>

          <div className="bg-slate-800 p-4 rounded-xl space-y-1 text-xs">
            <div className="flex items-center justify-between font-bold">
              <span>Civic Relief Center</span>
              <span className="text-emerald-400">840 / 1200 Occupied</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[70%]"></div>
            </div>
          </div>
        </div>

      </div>

      {/* Request Supplies Form */}
      <div className={`p-6 rounded-2xl border space-y-4 ${highContrast ? 'bg-black text-yellow-300 border-yellow-400' : 'bg-slate-900 border-slate-800 text-white'}`}>
        <h3 className="font-extrabold text-lg uppercase tracking-wider text-emerald-400 flex items-center gap-2">
          <Send className="w-5 h-5" />
          <span>Request National Logistics Dispatch</span>
        </h3>

        {requestSent && (
          <div className="p-3 bg-emerald-950 border border-emerald-500 text-emerald-400 rounded-xl text-xs font-bold">
            Logistics Request submitted to Government Command Depot!
          </div>
        )}

        <form onSubmit={handleRequestResource} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <input
            type="text"
            required
            placeholder="Item needed (e.g. 500 Blankets, 100 Hygiene Kits)"
            className="bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white"
          />
          <select className="bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white">
            <option>Priority: HIGH</option>
            <option>Priority: CRITICAL</option>
            <option>Priority: NORMAL</option>
          </select>
          <button
            type="submit"
            className="py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow transition"
          >
            Submit Logistics Ticket
          </button>
        </form>
      </div>

    </div>
  );
};
