import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  HeartPulse,
  Plus,
  Minus,
  Activity,
  Phone,
  AlertCircle,
  Truck,
  Stethoscope,
  Droplet,
  CheckCircle
} from 'lucide-react';

export const HospitalDashboard: React.FC = () => {
  const { hospitals, updateHospitalBed, broadcastEmergencyNotification } = useApp();

  // Selected hospital view (AIIMS Trauma Center default)
  const myHospital = hospitals[0];

  const [supplyRequestSent, setSupplyRequestSent] = useState<boolean>(false);

  const handleBedAdjust = (bedsDelta: number, icuDelta: number) => {
    updateHospitalBed(myHospital.id, bedsDelta, icuDelta);
  };

  const handleBroadcastCapacityWarning = () => {
    broadcastEmergencyNotification(
      `HOSPITAL ALERT: ${myHospital.name} at Capacity`,
      `${myHospital.name} available ICU beds reached critical threshold (${myHospital.icuAvailable} left). Diverting incoming non-trauma ambulances.`,
      'WARNING'
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase border border-blue-200">
            Emergency Hospital Command & Triage
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-1">{myHospital.name}</h1>
          <p className="text-xs text-slate-500 font-bold">
            Emergency Desk: {myHospital.emergencyPhone} | Doctors On Duty: <strong className="text-slate-900 font-extrabold">{myHospital.doctorsOnDuty} Specialists</strong>
          </p>
        </div>

        <button
          onClick={handleBroadcastCapacityWarning}
          className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl flex items-center gap-2 shadow-md"
        >
          <AlertCircle className="w-4 h-4" /> Broadcast Divert Warning to NDRF
        </button>
      </div>

      {/* Primary Capacity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bed Availability Control Card */}
        <div className="card-emergency space-y-4 border-2 border-blue-200 bg-blue-50/20">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-blue-900 uppercase flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600" /> Standard Emergency Beds
            </h3>
            <span className="text-xs font-bold text-blue-700">Total: {myHospital.totalBeds}</span>
          </div>

          <div className="text-center py-2">
            <div className="text-5xl font-black text-slate-900">{myHospital.availableBeds}</div>
            <div className="text-xs font-extrabold text-blue-700 uppercase mt-1">Beds Currently Vacant</div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleBedAdjust(-1, 0)}
              className="w-1/2 py-3 bg-red-100 hover:bg-red-200 text-red-800 font-extrabold text-xs rounded-xl border border-red-300 flex items-center justify-center gap-1"
            >
              <Minus className="w-4 h-4" /> Admit Patient (-1 Bed)
            </button>
            <button
              onClick={() => handleBedAdjust(1, 0)}
              className="w-1/2 py-3 bg-green-100 hover:bg-green-200 text-green-800 font-extrabold text-xs rounded-xl border border-green-300 flex items-center justify-center gap-1"
            >
              <Plus className="w-4 h-4" /> Discharge (+1 Bed)
            </button>
          </div>
        </div>

        {/* ICU Bed Control Card */}
        <div className="card-emergency space-y-4 border-2 border-red-200 bg-red-50/20">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-red-900 uppercase flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-red-600" /> Critical Care ICU Beds
            </h3>
            <span className="text-xs font-bold text-red-700">High Risk Priority</span>
          </div>

          <div className="text-center py-2">
            <div className="text-5xl font-black text-red-600">{myHospital.icuAvailable}</div>
            <div className="text-xs font-extrabold text-red-700 uppercase mt-1">ICU Ventilators Open</div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleBedAdjust(0, -1)}
              className="w-1/2 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1 shadow-md"
            >
              <Minus className="w-4 h-4" /> Occupy ICU (-1 Bed)
            </button>
            <button
              onClick={() => handleBedAdjust(0, 1)}
              className="w-1/2 py-3 bg-white hover:bg-slate-100 text-slate-800 border-2 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1"
            >
              <Plus className="w-4 h-4" /> Free ICU (+1 Bed)
            </button>
          </div>
        </div>

        {/* Ambulances & Doctors Status */}
        <div className="card-emergency space-y-3 border-2 border-slate-200">
          <h3 className="font-extrabold text-sm text-slate-900 uppercase flex items-center gap-2">
            <Truck className="w-4 h-4 text-slate-700" /> Active Ambulance Fleet
          </h3>

          <div className="bg-slate-50 p-3 rounded-xl border space-y-2 text-xs">
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Ambulances Ready:</span>
              <span className="text-green-700 font-extrabold">{myHospital.ambulancesAvailable} Fleet Units</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Incoming En-Route:</span>
              <span className="text-red-600 font-extrabold">3 Critical Trauma Cases</span>
            </div>
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Surgeons Available:</span>
              <span className="text-blue-700 font-extrabold">12 Trauma Doctors</span>
            </div>
          </div>

          <button
            onClick={() => setSupplyRequestSent(true)}
            className={`w-full py-2.5 rounded-xl font-bold text-xs border-2 transition-all ${
              supplyRequestSent
                ? 'bg-green-100 text-green-800 border-green-300'
                : 'bg-slate-900 text-white border-slate-900'
            }`}
          >
            {supplyRequestSent ? 'MEDICAL OXYGEN & BLOOD REQUEST SENT ✓' : 'Request Oxygen & Blood Supplies'}
          </button>
        </div>
      </div>

      {/* Blood Inventory Tracker Matrix */}
      <div className="card-emergency space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 uppercase flex items-center gap-2">
          <Droplet className="w-4 h-4 text-red-600" /> Emergency Blood Reserve Stocks
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3 text-center">
          {Object.entries(myHospital.bloodInventory).map(([type, count]) => {
            const isLow = count < 10;
            return (
              <div
                key={type}
                className={`p-3 rounded-xl border-2 font-bold ${
                  isLow ? 'bg-red-50 border-red-500 text-red-900' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="text-xl font-black">{type}</div>
                <div className="text-xs text-slate-600 mt-1">{count} Units</div>
                {isLow && <span className="text-[9px] font-extrabold text-red-600 block uppercase mt-0.5">LOW STOCK</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
