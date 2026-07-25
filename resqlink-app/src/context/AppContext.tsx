import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  User,
  SOSRequest,
  Shelter,
  Hospital,
  Volunteer,
  NGOResource,
  MissingPersonReport,
  ChatMessage,
  EmergencyNotification,
  DisasterType,
  PriorityLevel
} from '../types';

interface AppContextType {
  currentUser: User;
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  sosRequests: SOSRequest[];
  shelters: Shelter[];
  hospitals: Hospital[];
  volunteers: Volunteer[];
  resources: NGOResource[];
  missingPersons: MissingPersonReport[];
  chatMessages: ChatMessage[];
  notifications: EmergencyNotification[];
  highContrast: boolean;
  toggleHighContrast: () => void;
  triggerSOS: (sosData: Partial<SOSRequest>) => Promise<SOSRequest>;
  acceptSOS: (sosId: string, volunteerId: string, volunteerName: string) => void;
  updateSOSStatus: (sosId: string, status: SOSRequest['status']) => void;
  updateHospitalBed: (hospitalId: string, bedsChange: number, icuChange: number) => void;
  addShelterOccupant: (shelterId: string, count: number) => void;
  addMissingPersonReport: (report: Omit<MissingPersonReport, 'id' | 'status'>) => void;
  sendChatMessage: (channelId: string, message: string) => void;
  broadcastEmergencyNotification: (title: string, message: string, severity: EmergencyNotification['severity']) => void;
  activeDisasterCount: number;
  totalLivesSaved: number;
}

const initialUser: User = {
  id: 'usr_001',
  name: 'Lokesh Sharma',
  email: 'lokesh.citizen@resqlink.gov.in',
  phone: '+91 98765 43210',
  role: 'citizen',
  bloodGroup: 'O+',
  verified: true,
  medicalConditions: ['Asthma (Requires Inhaler)', 'Penicillin Allergy'],
  emergencyContacts: [
    { name: 'Sunita Sharma', relation: 'Mother', phone: '+91 98111 22233' },
    { name: 'Rohan Sharma', relation: 'Brother', phone: '+91 98222 33344' }
  ]
};

const mockShelters: Shelter[] = [
  {
    id: 'sh_101',
    name: 'Central Government Relief Center & Stadium',
    address: 'Sector 14, Civil Lines, New Delhi',
    location: { lat: 28.6139, lng: 77.2090, address: 'Civil Lines' },
    capacityTotal: 1500,
    capacityOccupied: 940,
    contactPerson: 'Capt. R. K. Varma',
    contactPhone: '+91 98100 11223',
    facilities: ['Hot Meals', 'Clean Water', 'First Aid Post', 'Power Generator', 'Wheelchair Ramp', 'Child Care'],
    status: 'OPEN'
  },
  {
    id: 'sh_102',
    name: 'St. Xavier Community Emergency Shelter',
    address: 'Near Yamuna Bank, Ring Road, Delhi',
    location: { lat: 28.6280, lng: 77.2410, address: 'Yamuna Bank' },
    capacityTotal: 600,
    capacityOccupied: 580,
    contactPerson: 'Sister Mary',
    contactPhone: '+91 98200 44556',
    facilities: ['Medical Kits', 'Bedding', 'Blankets', 'Sanitation Kits'],
    status: 'OPEN'
  },
  {
    id: 'sh_103',
    name: 'Northern Railway Relief Pavilion',
    address: 'Station Road, Old Delhi',
    location: { lat: 28.6562, lng: 77.2300, address: 'Old Delhi Station' },
    capacityTotal: 800,
    capacityOccupied: 800,
    contactPerson: 'Officer M. P. Singh',
    contactPhone: '+91 98300 77889',
    facilities: ['Food Counter', 'Drinking Water', 'Security Guard'],
    status: 'FULL'
  }
];

const mockHospitals: Hospital[] = [
  {
    id: 'hosp_201',
    name: 'AIIMS National Trauma Center',
    address: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi',
    location: { lat: 28.5672, lng: 77.2100, address: 'Ansari Nagar' },
    totalBeds: 450,
    availableBeds: 62,
    icuAvailable: 8,
    bloodInventory: { 'A+': 45, 'A-': 10, 'B+': 50, 'B-': 8, 'O+': 80, 'O-': 6, 'AB+': 20, 'AB-': 4 },
    ambulancesAvailable: 9,
    emergencyPhone: '102 / +91 11 2658 8500',
    doctorsOnDuty: 48,
    status: 'NORMAL'
  },
  {
    id: 'hosp_202',
    name: 'Safdarjung Emergency Medical Center',
    address: 'Ring Road, Opposite AIIMS, New Delhi',
    location: { lat: 28.5695, lng: 77.2070, address: 'Ring Road' },
    totalBeds: 350,
    availableBeds: 14,
    icuAvailable: 2,
    bloodInventory: { 'A+': 18, 'A-': 4, 'B+': 22, 'B-': 2, 'O+': 35, 'O-': 1, 'AB+': 10, 'AB-': 2 },
    ambulancesAvailable: 3,
    emergencyPhone: '+91 11 2616 5060',
    doctorsOnDuty: 32,
    status: 'CRITICAL_CAPACITY'
  },
  {
    id: 'hosp_203',
    name: 'Max Super Speciality Hospital Relief Wing',
    address: 'Press Enclave Road, Saket, New Delhi',
    location: { lat: 28.5284, lng: 77.2185, address: 'Saket' },
    totalBeds: 200,
    availableBeds: 45,
    icuAvailable: 6,
    bloodInventory: { 'A+': 30, 'A-': 6, 'B+': 35, 'B-': 5, 'O+': 50, 'O-': 4, 'AB+': 15, 'AB-': 3 },
    ambulancesAvailable: 5,
    emergencyPhone: '+91 11 2651 5050',
    doctorsOnDuty: 25,
    status: 'NORMAL'
  }
];

const mockVolunteers: Volunteer[] = [
  {
    id: 'vol_301',
    name: 'Vikramjit Singh',
    phone: '+91 98990 12345',
    skills: ['First Aid Certified', 'Swift Water Rescue', 'HAM Radio Operator'],
    equipment: ['Motorized Inflatable Boat', 'Life Vests (x10)', 'Satellite Phone'],
    location: { lat: 28.6200, lng: 77.2200, address: 'Connaught Place Area' },
    isAvailable: true,
    completedRescues: 34,
    rating: 4.9
  },
  {
    id: 'vol_302',
    name: 'Dr. Anita Desai',
    phone: '+91 98770 98765',
    skills: ['Trauma Surgeon', 'Triage Management', 'Pediatric Emergency'],
    equipment: ['Mobile Surgery Emergency Kit', 'Portable Oxygen Unit'],
    location: { lat: 28.5900, lng: 77.2100, address: 'Lodi Colony' },
    isAvailable: true,
    completedRescues: 52,
    rating: 5.0
  },
  {
    id: 'vol_303',
    name: 'Rajesh Kumar',
    phone: '+91 98110 34567',
    skills: ['Heavy Machine Operator', 'Structural Debris Removal'],
    equipment: ['Hydraulic Cutter', 'Chainsaw', 'High-Beam Spotlights'],
    location: { lat: 28.6400, lng: 77.2500, address: 'Laxmi Nagar' },
    isAvailable: false,
    activeRescueId: 'sos_901',
    completedRescues: 18,
    rating: 4.8
  }
];

const mockResources: NGOResource[] = [
  {
    id: 'res_401',
    ngoName: 'Red Cross India Response Team',
    resourceType: 'FOOD',
    quantityAvailable: 4500,
    unit: 'Ration Packets',
    warehouseLocation: { lat: 28.6100, lng: 77.2300, address: 'Red Cross Depot, Central Delhi' },
    contactPhone: '+91 11 2371 6441'
  },
  {
    id: 'res_402',
    ngoName: 'Goonj Relief Organization',
    resourceType: 'WATER',
    quantityAvailable: 12000,
    unit: 'Liters Purified Water',
    warehouseLocation: { lat: 28.5500, lng: 77.2500, address: 'Okhla Industrial Hub' },
    contactPhone: '+91 11 2697 2351'
  },
  {
    id: 'res_403',
    ngoName: 'Doctors Without Borders (MSF)',
    resourceType: 'MEDICAL_KIT',
    quantityAvailable: 850,
    unit: 'Emergency Kits',
    warehouseLocation: { lat: 28.5800, lng: 77.2000, address: 'Chanakyapuri Logistics Unit' },
    contactPhone: '+91 11 4658 7700'
  }
];

const mockSOSRequests: SOSRequest[] = [
  {
    id: 'sos_901',
    citizenId: 'usr_881',
    citizenName: 'Priya Sharma',
    citizenPhone: '+91 98123 99911',
    type: 'FLOOD',
    priority: 'P1_CRITICAL',
    status: 'IN_PROGRESS',
    location: { lat: 28.6310, lng: 77.2480, address: 'House 42, Yamuna Pushta, Mayur Vihar Ph-1' },
    description: 'Water level reached 1st floor balcony. 4 family members trapped including 1 elderly person with asthma.',
    peopleTrapped: 4,
    medicalAssistanceNeeded: true,
    assignedVolunteerId: 'vol_303',
    assignedVolunteerName: 'Rajesh Kumar',
    assignedVehicleNumber: 'NDRF-BOAT-09',
    etaMinutes: 8,
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60000).toISOString()
  },
  {
    id: 'sos_902',
    citizenId: 'usr_882',
    citizenName: 'Amit Varma',
    citizenPhone: '+91 98456 12121',
    type: 'BUILDING_COLLAPSE',
    priority: 'P1_CRITICAL',
    status: 'PENDING',
    location: { lat: 28.6510, lng: 77.2210, address: 'Chandni Chowk Market Street 4' },
    description: 'Old 3-story brick building partially collapsed due to rain. People screaming under rubble.',
    peopleTrapped: 6,
    medicalAssistanceNeeded: true,
    createdAt: new Date(Date.now() - 6 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 60000).toISOString()
  },
  {
    id: 'sos_903',
    citizenId: 'usr_883',
    citizenName: 'Suresh Patel',
    citizenPhone: '+91 97111 88822',
    type: 'MEDICAL_EMERGENCY',
    priority: 'P2_HIGH',
    status: 'DISPATCHED',
    location: { lat: 28.5810, lng: 77.2310, address: 'Nizamuddin West, Gate 3' },
    description: 'Cardiac emergency. Severe chest pain, unconsciousness. Immediate oxygen needed.',
    peopleTrapped: 1,
    medicalAssistanceNeeded: true,
    assignedVolunteerId: 'vol_302',
    assignedVolunteerName: 'Dr. Anita Desai',
    assignedVehicleNumber: 'AMB-MAX-04',
    etaMinutes: 12,
    createdAt: new Date(Date.now() - 10 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60000).toISOString()
  }
];

const mockMissingPersons: MissingPersonReport[] = [
  {
    id: 'mp_501',
    fullName: 'Aarav Mehta',
    age: 9,
    gender: 'Male',
    lastSeenLocation: 'Yamuna Bank Metro Station Relief Point',
    lastSeenTime: '2 hours ago',
    contactName: 'Ramesh Mehta (Father)',
    contactPhone: '+91 98760 11111',
    photoUrl: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&w=300&q=80',
    status: 'MISSING',
    notes: 'Wearing blue rain jacket, black school bag with water bottle.'
  },
  {
    id: 'mp_502',
    fullName: 'Kamla Devi',
    age: 72,
    gender: 'Female',
    lastSeenLocation: 'Old Delhi Railway Station Shelter',
    lastSeenTime: 'Yesterday 6:00 PM',
    contactName: 'Sunil Kumar (Son)',
    contactPhone: '+91 98119 22222',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    status: 'MISSING',
    notes: 'Has mild dementia, speaks Hindi. Wearing green saree.'
  }
];

const mockNotifications: EmergencyNotification[] = [
  {
    id: 'notif_1',
    title: 'NATIONAL EMERGENCY ALERT: Flash Flood Warning',
    message: 'Yamuna river level crossed Danger Mark 205.53m. All residents in Low-Lying Pushta areas move immediately to Designated Relief Centers.',
    severity: 'EMERGENCY_BROADCAST',
    timestamp: '10 minutes ago',
    read: false
  },
  {
    id: 'notif_2',
    title: 'Hospital Capacity Warning',
    message: 'Safdarjung Hospital reached 96% occupancy. Diverting non-critical trauma to Max Saket.',
    severity: 'WARNING',
    timestamp: '25 minutes ago',
    read: false
  }
];

const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg_1',
    senderId: 'usr_881',
    senderName: 'Priya Sharma',
    senderRole: 'citizen',
    channelId: 'global_emergency',
    message: 'Is the boat reaching Mayur Vihar Phase 1 near Pushta school?',
    timestamp: '11:04 AM'
  },
  {
    id: 'msg_2',
    senderId: 'vol_301',
    senderName: 'Vikramjit Singh',
    senderRole: 'volunteer',
    channelId: 'global_emergency',
    message: 'NDRF Boat-09 is en route. Hold on tight, ETA 8 minutes!',
    timestamp: '11:05 AM',
    isEmergencyAlert: true
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(initialUser);
  const [currentRole, setCurrentRole] = useState<UserRole>('citizen');
  const [sosRequests, setSosRequests] = useState<SOSRequest[]>(mockSOSRequests);
  const [shelters, setShelters] = useState<Shelter[]>(mockShelters);
  const [hospitals, setHospitals] = useState<Hospital[]>(mockHospitals);
  const [volunteers, setVolunteers] = useState<Volunteer[]>(mockVolunteers);
  const [resources, setResources] = useState<NGOResource[]>(mockResources);
  const [missingPersons, setMissingPersons] = useState<MissingPersonReport[]>(mockMissingPersons);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [notifications, setNotifications] = useState<EmergencyNotification[]>(mockNotifications);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [totalLivesSaved, setTotalLivesSaved] = useState<number>(1420);

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    setCurrentUser(prev => ({ ...prev, role }));
  };

  const toggleHighContrast = () => {
    setHighContrast(prev => !prev);
  };

  const triggerSOS = async (sosData: Partial<SOSRequest>): Promise<SOSRequest> => {
    const newSOS: SOSRequest = {
      id: `sos_${Date.now()}`,
      citizenId: currentUser.id,
      citizenName: currentUser.name,
      citizenPhone: currentUser.phone,
      type: sosData.type || 'FLOOD',
      priority: sosData.priority || 'P1_CRITICAL',
      status: 'PENDING',
      location: sosData.location || { lat: 28.6139, lng: 77.2090, address: 'Current GPS Location' },
      description: sosData.description || 'Immediate Life Support Rescue Requested',
      peopleTrapped: sosData.peopleTrapped || 1,
      medicalAssistanceNeeded: sosData.medicalAssistanceNeeded ?? true,
      images: sosData.images || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setSosRequests(prev => [newSOS, ...prev]);

    // Add broadcast notification
    broadcastEmergencyNotification(
      `NEW P1 EMERGENCY SOS: ${newSOS.type}`,
      `Disaster SOS from ${newSOS.citizenName} at ${newSOS.location.address}. ${newSOS.peopleTrapped} people trapped.`,
      'EMERGENCY_BROADCAST'
    );

    return newSOS;
  };

  const acceptSOS = (sosId: string, volunteerId: string, volunteerName: string) => {
    setSosRequests(prev =>
      prev.map(sos => {
        if (sos.id === sosId) {
          return {
            ...sos,
            status: 'DISPATCHED',
            assignedVolunteerId: volunteerId,
            assignedVolunteerName: volunteerName,
            assignedVehicleNumber: 'RESQ-UNIT-109',
            etaMinutes: 10,
            updatedAt: new Date().toISOString()
          };
        }
        return sos;
      })
    );
  };

  const updateSOSStatus = (sosId: string, status: SOSRequest['status']) => {
    setSosRequests(prev =>
      prev.map(sos => {
        if (sos.id === sosId) {
          if (status === 'RESOLVED') {
            setTotalLivesSaved(count => count + sos.peopleTrapped);
          }
          return { ...sos, status, updatedAt: new Date().toISOString() };
        }
        return sos;
      })
    );
  };

  const updateHospitalBed = (hospitalId: string, bedsChange: number, icuChange: number) => {
    setHospitals(prev =>
      prev.map(h => {
        if (h.id === hospitalId) {
          return {
            ...h,
            availableBeds: Math.max(0, h.availableBeds + bedsChange),
            icuAvailable: Math.max(0, h.icuAvailable + icuChange)
          };
        }
        return h;
      })
    );
  };

  const addShelterOccupant = (shelterId: string, count: number) => {
    setShelters(prev =>
      prev.map(s => {
        if (s.id === shelterId) {
          const newOccupancy = Math.min(s.capacityTotal, s.capacityOccupied + count);
          return {
            ...s,
            capacityOccupied: newOccupancy,
            status: newOccupancy >= s.capacityTotal ? 'FULL' : 'OPEN'
          };
        }
        return s;
      })
    );
  };

  const addMissingPersonReport = (report: Omit<MissingPersonReport, 'id' | 'status'>) => {
    const newReport: MissingPersonReport = {
      ...report,
      id: `mp_${Date.now()}`,
      status: 'MISSING'
    };
    setMissingPersons(prev => [newReport, ...prev]);
  };

  const sendChatMessage = (channelId: string, message: string) => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentRole,
      channelId,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, newMsg]);
  };

  const broadcastEmergencyNotification = (title: string, message: string, severity: EmergencyNotification['severity']) => {
    const notif: EmergencyNotification = {
      id: `notif_${Date.now()}`,
      title,
      message,
      severity,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [notif, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        setRole,
        sosRequests,
        shelters,
        hospitals,
        volunteers,
        resources,
        missingPersons,
        chatMessages,
        notifications,
        highContrast,
        toggleHighContrast,
        triggerSOS,
        acceptSOS,
        updateSOSStatus,
        updateHospitalBed,
        addShelterOccupant,
        addMissingPersonReport,
        sendChatMessage,
        broadcastEmergencyNotification,
        activeDisasterCount: sosRequests.filter(s => s.status !== 'RESOLVED').length,
        totalLivesSaved
      }}
    >
      <div className={`${highContrast ? 'high-contrast' : ''} min-h-screen bg-slate-50 text-slate-900`}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
