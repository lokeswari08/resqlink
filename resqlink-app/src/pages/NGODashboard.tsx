import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldAlert,
  Package,
  Plus,
  Send,
  CheckCircle,
  Truck,
  Heart,
  Droplet,
  Utensils
} from 'lucide-react';

export const NGODashboard: React.FC = () => {
  const { resources } = useApp();
  const [requestSent, setRequestSent] = useState<boolean>(false);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase border border-emerald-300">
            NGO Humanitarian Relief Operations
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-1">Red Cross India & NGO Alliance Command</h1>
          <p className="text-xs text-slate-500 font-bold">Logistics Hub: Okhla Central Depot | Active Warehouses: 4 Centers</p>
        </div>

        <button
          onClick={() => setRequestSent(true)}
          className={`px-4 py-2.5 rounded-xl font-black text-xs transition-all border-2 flex items-center gap-2 ${
            requestSent
              ? 'bg-green-100 text-green-800 border-green-300'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700 shadow-md'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>{requestSent ? 'AIRDROP DISPATCH CONFIRMED ✓' : 'Dispatch Emergency Rations to Shelters'}</span>
        </button>
      </div>

      {/* Inventory Stock Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resources.map(res => (
          <div key={res.id} className="card-emergency space-y-3 border-2 border-emerald-200 bg-emerald-50/20">
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  {res.resourceType}
                </span>
                <h3 className="font-extrabold text-base text-slate-900 mt-1">{res.ngoName}</h3>
              </div>
              <Package className="w-6 h-6 text-emerald-600" />
            </div>

            <div className="text-center py-2 bg-white rounded-xl border border-emerald-200">
              <div className="text-4xl font-black text-emerald-700">{res.quantityAvailable.toLocaleString()}</div>
              <div className="text-xs font-extrabold text-slate-500 uppercase mt-0.5">{res.unit}</div>
            </div>

            <div className="text-xs space-y-1 text-slate-600">
              <p className="font-semibold">Warehouse: {res.warehouseLocation.address}</p>
              <p className="font-bold text-emerald-800">Helpline: {res.contactPhone}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
