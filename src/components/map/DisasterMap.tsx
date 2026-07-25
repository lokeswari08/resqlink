import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { ShieldAlert, Hospital as HospitalIcon, Home, UserCheck, AlertOctagon, Navigation, Layers, Flame, Waves, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

// Custom Marker Icons using SVG Data URIs for reliability without asset loading issues
const createSvgIcon = (color: string, label: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
    <circle cx="18" cy="18" r="14" fill="${color}" stroke="#FFFFFF" stroke-width="3"/>
    <text x="18" y="22" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${label}</text>
  </svg>`;
  return L.icon({
    iconUrl: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });
};

const sosIcon = createSvgIcon('#D32F2F', '🆘');
const hospIcon = createSvgIcon('#1E3A8A', '🏥');
const shelterIcon = createSvgIcon('#15803D', '🏠');
const volIcon = createSvgIcon('#D97706', '🤝');
const userIcon = createSvgIcon('#0284C7', '📍');

export const DisasterMap: React.FC = () => {
  const { sosRequests, hospitals, shelters, volunteers, currentUser, highContrast, updateSOSStatus } = useApp();

  const [filterType, setFilterType] = useState<'ALL' | 'SOS' | 'HOSPITALS' | 'SHELTERS' | 'VOLUNTEERS'>('ALL');
  const [showSafeRoute, setShowSafeRoute] = useState<boolean>(true);

  // Safe evacuation route path simulation (Civic Center -> Safe Shelter)
  const evacuationPolyline: [number, number][] = [
    [37.7749, -122.4194], // User current loc
    [37.7765, -122.4185],
    [37.7790, -122.4180]  // Downtown Civic Shelter
  ];

  // Flood zone hazard circle center
  const hazardCenter: [number, number] = [37.7650, -122.4200];

  const mapCenter: [number, number] = currentUser.location
    ? [currentUser.location.lat, currentUser.location.lng]
    : [37.7749, -122.4194];

  return (
    <div className="relative w-full h-[550px] rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
      
      {/* Map Control Bar Overlay */}
      <div className="absolute top-4 left-4 z-[1000] flex flex-wrap items-center gap-2 bg-slate-900/90 backdrop-blur-md p-2 rounded-xl border border-slate-700 shadow-xl">
        <span className="text-xs font-bold text-gray-300 px-2 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-red-400" /> Map Filters:
        </span>
        
        {[
          { id: 'ALL', label: 'All Layers' },
          { id: 'SOS', label: `🆘 SOS (${sosRequests.length})` },
          { id: 'HOSPITALS', label: `🏥 Hospitals (${hospitals.length})` },
          { id: 'SHELTERS', label: `🏠 Shelters (${shelters.length})` },
          { id: 'VOLUNTEERS', label: `🤝 Volunteers (${volunteers.length})` }
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterType(f.id as any)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
              filterType === f.id
                ? 'bg-red-600 text-white shadow'
                : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
            }`}
          >
            {f.label}
          </button>
        ))}

        <button
          onClick={() => setShowSafeRoute(!showSafeRoute)}
          className={`ml-2 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
            showSafeRoute ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-gray-400'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>{showSafeRoute ? 'Safe Route Active' : 'Show Route'}</span>
        </button>
      </div>

      {/* Map Legend Floating Box */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-700 text-xs space-y-1.5 hidden sm:block text-gray-200 shadow-xl">
        <div className="font-extrabold uppercase text-[10px] tracking-wider text-red-400 mb-1">Live Map Legend</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-600"></span> Active SOS Beacon</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-800"></span> Trauma Center / Hospital</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-700"></span> Evacuation Shelter</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-amber-600"></span> Rescue Volunteer</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500 border border-white"></span> Your Location</div>
      </div>

      {/* Leaflet Map */}
      <MapContainer
        center={mapCenter}
        zoom={13}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '100%', backgroundColor: '#0F172A' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={highContrast
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
          }
        />

        {/* Hazard Zone Circles */}
        <Circle
          center={hazardCenter}
          radius={1200}
          pathOptions={{ color: '#EF4444', fillColor: '#EF4444', fillOpacity: 0.25, weight: 2 }}
        >
          <Popup>
            <div className="p-1 font-sans">
              <span className="font-bold text-red-600 flex items-center gap-1">
                <Waves className="w-4 h-4" /> Flash Flood Hazard Zone
              </span>
              <p className="text-xs text-gray-700 mt-1">Water levels 4ft+. Evacuate immediately north to Downtown Civic Center.</p>
            </div>
          </Popup>
        </Circle>

        {/* Safe Evacuation Route Polyline */}
        {showSafeRoute && (
          <Polyline
            positions={evacuationPolyline}
            pathOptions={{ color: '#10B981', weight: 5, dashArray: '8, 8' }}
          >
            <Popup>
              <div className="p-1 text-xs font-bold text-emerald-700">
                <span>AI Optimized Evacuation Route (Safe from Road Blocks)</span>
              </div>
            </Popup>
          </Polyline>
        )}

        {/* Current User Marker */}
        {currentUser.location && (
          <Marker position={[currentUser.location.lat, currentUser.location.lng]} icon={userIcon}>
            <Popup>
              <div className="p-1">
                <div className="font-bold text-blue-700">You Are Here</div>
                <div className="text-xs text-gray-600">{currentUser.location.address}</div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* SOS Request Markers */}
        {(filterType === 'ALL' || filterType === 'SOS') && sosRequests.map((sos) => (
          <Marker key={sos.id} position={[sos.location.lat, sos.location.lng]} icon={sosIcon}>
            <Popup>
              <div className="p-2 min-w-[220px]">
                <div className="flex items-center justify-between border-b pb-1 mb-2">
                  <span className="font-bold text-red-600 text-sm">SOS: {sos.type}</span>
                  <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">{sos.priority}</span>
                </div>
                <p className="text-xs font-semibold text-gray-800">{sos.userName} ({sos.userPhone})</p>
                <p className="text-xs text-gray-600 mt-1">{sos.details}</p>
                <div className="text-[11px] text-gray-500 mt-1 font-mono">People: {sos.peopleCount} | Status: {sos.status}</div>
                {sos.status === 'PENDING' && (
                  <button
                    onClick={() => updateSOSStatus(sos.id, 'DISPATCHED', 'vol-1')}
                    className="mt-2 w-full bg-red-600 text-white text-xs font-bold py-1 px-2 rounded hover:bg-red-700 transition"
                  >
                    Accept Rescue Mission
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Hospital Markers */}
        {(filterType === 'ALL' || filterType === 'HOSPITALS') && hospitals.map((hosp) => (
          <Marker key={hosp.id} position={[hosp.lat, hosp.lng]} icon={hospIcon}>
            <Popup>
              <div className="p-2 min-w-[200px]">
                <div className="font-bold text-blue-800 text-sm">{hosp.name}</div>
                <p className="text-xs text-gray-600">{hosp.address}</p>
                <div className="mt-2 grid grid-cols-2 gap-1 text-xs font-semibold bg-blue-50 p-2 rounded">
                  <div className="text-emerald-700">Beds: {hosp.availableBeds}/{hosp.totalBeds}</div>
                  <div className="text-red-700">ICU: {hosp.availableIcuBeds}/{hosp.icuBeds}</div>
                  <div className="text-blue-700">Ambulances: {hosp.ambulancesAvailable}</div>
                  <div className="text-purple-700">Doctors: {hosp.doctorsOnDuty}</div>
                </div>
                <a href={`tel:${hosp.phone}`} className="mt-2 block text-center bg-blue-700 text-white text-xs py-1 rounded font-bold">
                  Call Trauma Desk
                </a>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Shelter Markers */}
        {(filterType === 'ALL' || filterType === 'SHELTERS') && shelters.map((sh) => (
          <Marker key={sh.id} position={[sh.lat, sh.lng]} icon={shelterIcon}>
            <Popup>
              <div className="p-2 min-w-[200px]">
                <div className="font-bold text-green-800 text-sm">{sh.name}</div>
                <p className="text-xs text-gray-600">{sh.address}</p>
                <div className="mt-2 bg-green-50 p-2 rounded text-xs space-y-1">
                  <div className="font-bold text-green-700">Capacity: {sh.currentOccupancy} / {sh.totalCapacity} people</div>
                  <div className="text-gray-700">Rations: {sh.supplies.foodPacks} packs | Water: {sh.supplies.waterLiters}L</div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Volunteer Markers */}
        {(filterType === 'ALL' || filterType === 'VOLUNTEERS') && volunteers.map((vol) => (
          <Marker key={vol.id} position={[vol.lat, vol.lng]} icon={volIcon}>
            <Popup>
              <div className="p-2 min-w-[180px]">
                <div className="font-bold text-amber-800 text-sm">{vol.name}</div>
                <div className="text-xs text-amber-700 font-semibold">{vol.skills.join(', ')}</div>
                <div className="mt-1 text-[11px] text-gray-600">Equipped: {vol.equipment.join(', ')}</div>
                <span className="mt-2 inline-block bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                  {vol.status}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
