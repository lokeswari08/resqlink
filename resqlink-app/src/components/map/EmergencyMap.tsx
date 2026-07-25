import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../../context/AppContext';
import {
  Layers,
  MapPin,
  Flame,
  Waves,
  Building,
  HeartPulse,
  Navigation,
  AlertTriangle,
  ShieldCheck,
  Zap,
  Users
} from 'lucide-react';

// Custom SVG Icons for Leaflet Map Pins
const createCustomIcon = (color: string, labelSymbol: string) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `<div style="
      background-color: ${color};
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 900;
      font-size: 14px;
    ">${labelSymbol}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
};

const iconSOS = createCustomIcon('#DC2626', '!');
const iconShelter = createCustomIcon('#16A34A', 'S');
const iconHospital = createCustomIcon('#2563EB', 'H');
const iconVolunteer = createCustomIcon('#D97706', 'V');
const iconUser = createCustomIcon('#7C3AED', 'YOU');

interface EmergencyMapProps {
  filterType?: 'ALL' | 'INCIDENTS' | 'SHELTERS' | 'HOSPITALS' | 'VOLUNTEERS';
  height?: string;
  selectedCoordinates?: { lat: number; lng: number };
}

export const EmergencyMap: React.FC<EmergencyMapProps> = ({
  filterType = 'ALL',
  height = '500px',
  selectedCoordinates
}) => {
  const { sosRequests, shelters, hospitals, volunteers } = useApp();

  const [activeLayers, setActiveLayers] = useState({
    incidents: true,
    shelters: true,
    hospitals: true,
    volunteers: true,
    safeRoutes: true,
    floodZones: true
  });

  const center: [number, number] = selectedCoordinates
    ? [selectedCoordinates.lat, selectedCoordinates.lng]
    : [28.6139, 77.2090]; // Default New Delhi GIS Center

  // Simulated Evacuation Safe Route Polyline Coordinates
  const safeRoutePolyline: [number, number][] = [
    [28.6310, 77.2480], // Yamuna Flood Zone Incident
    [28.6250, 77.2350],
    [28.6200, 77.2200],
    [28.6139, 77.2090]  // Central Shelter
  ];

  return (
    <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-white">
      {/* Map Header / Layer Control Overlay Bar */}
      <div className="bg-slate-900 text-white p-3 flex flex-wrap items-center justify-between gap-3 text-xs z-20">
        <div className="flex items-center gap-2 font-bold">
          <Layers className="w-4 h-4 text-red-500" />
          <span>REAL-TIME DISASTER GIS COMMAND MAP</span>
        </div>

        {/* Layer Toggles */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveLayers(p => ({ ...p, incidents: !p.incidents }))}
            className={`px-2.5 py-1 rounded-md font-extrabold flex items-center gap-1 transition-all ${
              activeLayers.incidents ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <AlertTriangle className="w-3 h-3" /> Incidents ({sosRequests.length})
          </button>

          <button
            onClick={() => setActiveLayers(p => ({ ...p, shelters: !p.shelters }))}
            className={`px-2.5 py-1 rounded-md font-extrabold flex items-center gap-1 transition-all ${
              activeLayers.shelters ? 'bg-green-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <Building className="w-3 h-3" /> Shelters ({shelters.length})
          </button>

          <button
            onClick={() => setActiveLayers(p => ({ ...p, hospitals: !p.hospitals }))}
            className={`px-2.5 py-1 rounded-md font-extrabold flex items-center gap-1 transition-all ${
              activeLayers.hospitals ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <HeartPulse className="w-3 h-3" /> Hospitals ({hospitals.length})
          </button>

          <button
            onClick={() => setActiveLayers(p => ({ ...p, volunteers: !p.volunteers }))}
            className={`px-2.5 py-1 rounded-md font-extrabold flex items-center gap-1 transition-all ${
              activeLayers.volunteers ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <Users className="w-3 h-3" /> Volunteers ({volunteers.length})
          </button>
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div style={{ height }}>
        <MapContainer
          center={center}
          zoom={13}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          {/* Tile Layer (CartoDB Light Theme style for clean emergency GIS contrast) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {/* Current User Marker */}
          <Marker position={[28.6139, 77.2090]} icon={iconUser}>
            <Popup>
              <div className="p-1 font-sans">
                <span className="bg-purple-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded">YOUR GPS LOCATION</span>
                <p className="font-bold text-xs mt-1 text-slate-900">Yamuna Bank Pushta, Delhi</p>
                <p className="text-[11px] text-slate-500">Accuracy: ±3 meters</p>
              </div>
            </Popup>
          </Marker>

          {/* Active SOS Incident Markers & Danger Heat Radiuses */}
          {activeLayers.incidents &&
            sosRequests.map(sos => (
              <React.Fragment key={sos.id}>
                <Marker position={[sos.location.lat, sos.location.lng]} icon={iconSOS}>
                  <Popup>
                    <div className="p-1 max-w-xs font-sans text-xs space-y-1">
                      <div className="flex items-center justify-between font-black text-red-600 uppercase">
                        <span>{sos.type} SOS</span>
                        <span className="bg-red-100 text-red-700 px-1 rounded">{sos.priority}</span>
                      </div>
                      <p className="font-bold text-slate-900">{sos.location.address}</p>
                      <p className="text-slate-600 text-[11px]">{sos.description}</p>
                      <div className="bg-red-50 p-1.5 rounded font-bold text-red-800 flex justify-between">
                        <span>Trapped: {sos.peopleTrapped} people</span>
                        <span>ETA: {sos.etaMinutes || 10}m</span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
                {/* Danger zone radius circle */}
                <Circle
                  center={[sos.location.lat, sos.location.lng]}
                  radius={500}
                  pathOptions={{ color: '#DC2626', fillColor: '#DC2626', fillOpacity: 0.15 }}
                />
              </React.Fragment>
            ))}

          {/* Shelter Markers */}
          {activeLayers.shelters &&
            shelters.map(shelter => (
              <Marker key={shelter.id} position={[shelter.location.lat, shelter.location.lng]} icon={iconShelter}>
                <Popup>
                  <div className="p-1 max-w-xs font-sans text-xs space-y-1">
                    <span className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">SHELTER ({shelter.status})</span>
                    <h4 className="font-bold text-slate-900">{shelter.name}</h4>
                    <p className="text-slate-500">{shelter.address}</p>
                    <div className="bg-green-50 p-1.5 rounded font-bold text-green-800 flex justify-between">
                      <span>Occupancy: {shelter.capacityOccupied}/{shelter.capacityTotal}</span>
                      <span>{Math.round((shelter.capacityOccupied / shelter.capacityTotal) * 100)}%</span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Hospital Markers */}
          {activeLayers.hospitals &&
            hospitals.map(hosp => (
              <Marker key={hosp.id} position={[hosp.location.lat, hosp.location.lng]} icon={iconHospital}>
                <Popup>
                  <div className="p-1 max-w-xs font-sans text-xs space-y-1">
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">HOSPITAL</span>
                    <h4 className="font-bold text-slate-900">{hosp.name}</h4>
                    <div className="bg-blue-50 p-1.5 rounded text-blue-900 font-bold space-y-0.5">
                      <div>Available Beds: {hosp.availableBeds} / {hosp.totalBeds}</div>
                      <div>ICU Available: {hosp.icuAvailable}</div>
                      <div>Ambulances: {hosp.ambulancesAvailable} units</div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Volunteer Markers */}
          {activeLayers.volunteers &&
            volunteers.map(vol => (
              <Marker key={vol.id} position={[vol.location.lat, vol.location.lng]} icon={iconVolunteer}>
                <Popup>
                  <div className="p-1 max-w-xs font-sans text-xs space-y-1">
                    <span className="bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">VOLUNTEER RESCUER</span>
                    <h4 className="font-bold text-slate-900">{vol.name}</h4>
                    <p className="text-slate-500">{vol.skills.join(', ')}</p>
                    <div className="text-[11px] font-semibold text-amber-800">Phone: {vol.phone}</div>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Evacuation Safe Route Polyline */}
          {activeLayers.safeRoutes && (
            <Polyline
              positions={safeRoutePolyline}
              pathOptions={{ color: '#16A34A', weight: 5, dashArray: '10, 10' }}
            />
          )}
        </MapContainer>
      </div>

      {/* Map Footer Info Legend */}
      <div className="bg-slate-50 border-t border-slate-200 p-2.5 text-[11px] font-bold text-slate-600 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-red-600"><span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block"></span> SOS Crisis</span>
          <span className="flex items-center gap-1 text-green-600"><span className="w-2.5 h-2.5 rounded-full bg-green-600 inline-block"></span> Relief Shelter</span>
          <span className="flex items-center gap-1 text-blue-600"><span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"></span> Trauma Hospital</span>
          <span className="flex items-center gap-1 text-amber-600"><span className="w-2.5 h-2.5 rounded-full bg-amber-600 inline-block"></span> Rescue Team</span>
        </div>
        <span className="text-slate-400 hidden sm:block">Live GPS Telemetry Connected</span>
      </div>
    </div>
  );
};
