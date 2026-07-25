import React from 'react';
import { QrCode, X, Printer, HeartPulse, Shield, UserCheck, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface QRCardModalProps {
  onClose: () => void;
}

export const QRCardModal: React.FC<QRCardModalProps> = ({ onClose }) => {
  const { currentUser, highContrast } = useApp();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl text-white space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-500" />
            <h3 className="text-lg font-black uppercase text-white">Emergency Medical QR Card</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* High-Visibility Physical Card View */}
        <div className="bg-white text-black p-6 rounded-2xl border-4 border-red-600 shadow-2xl space-y-4 font-sans">
          
          <div className="flex items-center justify-between border-b-2 border-red-600 pb-3">
            <div>
              <span className="font-black text-xl tracking-wider text-red-700">ResQLink</span>
              <p className="text-[10px] font-bold uppercase text-gray-600">National Medical ID Card</p>
            </div>
            <div className="bg-red-600 text-white px-3 py-1 rounded text-xs font-black uppercase">
              {currentUser.bloodType || 'O+ POS'}
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-500 block">Citizen Holder Name</span>
              <strong className="text-base text-gray-900">{currentUser.name}</strong>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-gray-500 block">Primary Emergency Contact</span>
              <p className="font-bold text-red-700">{currentUser.emergencyContactName}</p>
              <p className="font-mono text-gray-800">{currentUser.emergencyContactPhone}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-gray-200">
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Medical Conditions</span>
                <p className="font-semibold text-gray-800">{currentUser.medicalConditions?.join(', ') || 'None Reported'}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Severe Allergies</span>
                <p className="font-semibold text-red-600">{currentUser.allergies?.join(', ') || 'None'}</p>
              </div>
            </div>
          </div>

          {/* Simulated High-Res QR Graphic */}
          <div className="pt-2 flex flex-col items-center justify-center border-t border-gray-200">
            <div className="w-36 h-36 bg-slate-950 p-2 rounded-xl flex items-center justify-center border-2 border-gray-300 shadow-inner">
              {/* QR Code SVG Pattern */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full fill-white">
                <rect x="0" y="0" width="30" height="30" />
                <rect x="5" y="5" width="20" height="20" fill="#000" />
                <rect x="70" y="0" width="30" height="30" />
                <rect x="75" y="5" width="20" height="20" fill="#000" />
                <rect x="0" y="70" width="30" height="30" />
                <rect x="5" y="75" width="20" height="20" fill="#000" />
                <rect x="40" y="10" width="10" height="10" />
                <rect x="50" y="40" width="20" height="20" />
                <rect x="80" y="70" width="15" height="15" />
              </svg>
            </div>
            <p className="text-[9px] font-mono text-gray-500 mt-1 uppercase font-bold">ID: {currentUser.id} • Scan for First Responders</p>
          </div>

        </div>

        {/* Print / Download Button */}
        <button
          onClick={handlePrint}
          className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save Medical QR Card</span>
        </button>

      </div>
    </div>
  );
};
