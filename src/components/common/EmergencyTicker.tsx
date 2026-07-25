import React from 'react';
import { AlertTriangle, Radio } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const EmergencyTicker: React.FC = () => {
  const { alerts } = useApp();
  if (alerts.length === 0) return null;

  const topAlert = alerts[0];

  return (
    <div className="bg-red-700 text-white px-4 py-2 text-sm font-semibold flex items-center shadow-inner overflow-hidden border-b border-red-800">
      <div className="flex items-center gap-2 bg-red-900 px-3 py-1 rounded text-xs tracking-wider uppercase shrink-0 animate-pulse">
        <Radio className="w-4 h-4 text-amber-300" />
        <span>EMERGENCY BROADCAST</span>
      </div>
      <div className="ml-4 overflow-hidden whitespace-nowrap flex-1">
        <div className="inline-block animate-marquee pl-4">
          <span className="text-yellow-200 font-bold uppercase tracking-wider">[{topAlert.severity}] {topAlert.title}:</span>{' '}
          <span className="text-white">{topAlert.message}</span>{' '}
          <span className="text-red-200 text-xs pl-4 font-mono">[{topAlert.issuer} - {topAlert.timestamp}]</span>
        </div>
      </div>
    </div>
  );
};
