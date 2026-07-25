import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, SOSRequest, Hospital, Shelter, Volunteer, MissingPersonReport, EmergencyAlert, ChatMessage, AIAnalysisResult, NGORelief } from '../types';

interface AppContextType {
  currentUser: User;
  setCurrentUser: React.Dispatch<React.SetStateAction<User>>;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  highContrast: boolean;
  setHighContrast: React.Dispatch<React.SetStateAction<boolean>>;
  sosRequests: SOSRequest[];
  hospitals: Hospital[];
  shelters: Shelter[];
  volunteers: Volunteer[];
  missingPersons: MissingPersonReport[];
  alerts: EmergencyAlert[];
  chatMessages: ChatMessage[];
  ngoData: NGORelief[];
  activeSosCount: number;
  triggerSOS: (type: SOSRequest['type'], details: string, count: number) => void;
  cancelSOS: (id: string) => void;
  updateSOSStatus: (id: string, status: SOSRequest['status'], volunteerId?: string) => void;
  updateHospitalBeds: (id: string, availableBeds: number, availableIcu: number) => void;
  updateVolunteerStatus: (id: string, status: Volunteer['status']) => void;
  broadcastAlert: (title: string, message: string, severity: EmergencyAlert['severity'], region: string) => void;
  addMissingPerson: (report: Omit<MissingPersonReport, 'id' | 'status'>) => void;
  sendMessage: (text: string, attachmentUrl?: string) => void;
  playSiren: boolean;
  setPlaySiren: React.Dispatch<React.SetStateAction<boolean>>;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const initialUser: User = {
  id: 'usr-101',
  name: 'Alex Mercer',
  email: 'alex.mercer@resqlink.gov',
  role: 'citizen',
  phone: '+1 (555) 911-0421',
  bloodType: 'O-Positive',
  emergencyContactName: 'Sarah Mercer (Spouse)',
  emergencyContactPhone: '+1 (555) 882-9900',
  medicalConditions: ['Asthma (Requires Inhaler)'],
  allergies: ['Penicillin'],
  location: { lat: 37.7749, lng: -122.4194, address: 'Civic Center, San Francisco, CA' }
};

const initialHospitals: Hospital[] = [
  {
    id: 'hosp-1',
    name: 'Metropolitan General Hospital',
    lat: 37.7833,
    lng: -122.4167,
    address: '1001 Potrero Ave, San Francisco, CA',
    phone: '+1 (555) 321-7000',
    totalBeds: 450,
    availableBeds: 34,
    icuBeds: 80,
    availableIcuBeds: 6,
    bloodUnits: { 'O+': 24, 'O-': 8, 'A+': 18, 'AB+': 5 },
    ambulancesAvailable: 7,
    doctorsOnDuty: 42
  },
  {
    id: 'hosp-2',
    name: 'St. Jude Emergency Trauma Center',
    lat: 37.7650,
    lng: -122.4310,
    address: '450 Stanyan St, San Francisco, CA',
    phone: '+1 (555) 987-1234',
    totalBeds: 300,
    availableBeds: 12,
    icuBeds: 45,
    availableIcuBeds: 2,
    bloodUnits: { 'O+': 12, 'O-': 3, 'A+': 10, 'B+': 7 },
    ambulancesAvailable: 3,
    doctorsOnDuty: 28
  }
];

const initialShelters: Shelter[] = [
  {
    id: 'sh-1',
    name: 'Downtown Civic Relief Center',
    lat: 37.7790,
    lng: -122.4180,
    address: '99 Grove St, San Francisco, CA',
    contactPerson: 'Cmdr. Robert Vance',
    phone: '+1 (555) 443-8811',
    totalCapacity: 1200,
    currentOccupancy: 840,
    supplies: { foodPacks: 3500, waterLiters: 12000, blankets: 1800, firstAidKits: 450 },
    isOpen: true
  },
  {
    id: 'sh-2',
    name: 'Mission High Evacuation Hub',
    lat: 37.7600,
    lng: -122.4250,
    address: '3750 18th St, San Francisco, CA',
    contactPerson: 'Elena Rostova (Red Cross)',
    phone: '+1 (555) 229-3344',
    totalCapacity: 800,
    currentOccupancy: 310,
    supplies: { foodPacks: 2100, waterLiters: 8500, blankets: 950, firstAidKits: 200 },
    isOpen: true
  }
];

const initialVolunteers: Volunteer[] = [
  {
    id: 'vol-1',
    name: 'Marcus Vance (Paramedic)',
    phone: '+1 (555) 771-0022',
    skills: ['First Aid EMT', 'Search & Rescue', 'Flood Boat Operator'],
    status: 'AVAILABLE',
    equipment: ['AED Defibrillator', 'Inflatable Rescue Skiff', 'Sat-Phone'],
    lat: 37.7710,
    lng: -122.4220,
    rating: 4.9,
    completedRescues: 38
  },
  {
    id: 'vol-2',
    name: 'Sarah Chen (Firefighter Tech)',
    phone: '+1 (555) 662-8833',
    skills: ['Hazmat Rescue', 'Drone Operator', 'Structural Extrication'],
    status: 'ON_MISSION',
    equipment: ['Thermal Imaging Drone', 'Hydraulic Cutter'],
    lat: 37.7680,
    lng: -122.4150,
    rating: 5.0,
    completedRescues: 52
  }
];

const initialSOSRequests: SOSRequest[] = [
  {
    id: 'sos-901',
    userId: 'usr-442',
    userName: 'David Miller',
    userPhone: '+1 (555) 301-8844',
    location: { lat: 37.7725, lng: -122.4120, address: '6th & Folsom St, San Francisco' },
    type: 'TRAPPED',
    priority: 'CRITICAL',
    status: 'PENDING',
    details: 'Trapped under collapsed structural beam. 2 adults, 1 infant inside vehicle.',
    peopleCount: 3,
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 60000).toISOString()
  },
  {
    id: 'sos-902',
    userId: 'usr-810',
    userName: 'Clara Oswald',
    userPhone: '+1 (555) 881-2299',
    location: { lat: 37.7640, lng: -122.4210, address: 'Valencia St Flood Zone' },
    type: 'FLOOD',
    priority: 'HIGH',
    status: 'DISPATCHED',
    details: 'Rising flood waters reached 2nd floor balcony. Need boat evacuation.',
    peopleCount: 4,
    assignedVolunteerId: 'vol-1',
    assignedVolunteerName: 'Marcus Vance (Paramedic)',
    createdAt: new Date(Date.now() - 40 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60000).toISOString()
  }
];

const initialAlerts: EmergencyAlert[] = [
  {
    id: 'alt-1',
    title: 'FLASH FLOOD WARNING - IMMEDIATE EVACUATION',
    message: 'National Weather Service has issued a Flash Flood Alert for Bay Area Lowlands. Move to high ground immediately. Evacuation shelter open at Downtown Civic Relief Center.',
    severity: 'CRITICAL',
    affectedRegion: 'Greater San Francisco Coastal Zone',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    issuer: 'Federal Emergency Management Agency (FEMA)'
  }
];

const initialMessages: ChatMessage[] = [
  {
    id: 'm1',
    senderId: 'usr-gov-01',
    senderName: 'Gov Command HQ',
    senderRole: 'government',
    text: 'ALERT: Volunteer Taskforce B deployed to Sector 4. High water rescue skiffs required.',
    timestamp: '14:20'
  },
  {
    id: 'm2',
    senderId: 'vol-1',
    senderName: 'Marcus Vance',
    senderRole: 'volunteer',
    text: 'Understood HQ. En route to Valencia St with inflatable boat.',
    timestamp: '14:22'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(initialUser);
  const [activeRole, setActiveRole] = useState<UserRole>('citizen');
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [sosRequests, setSosRequests] = useState<SOSRequest[]>(initialSOSRequests);
  const [hospitals, setHospitals] = useState<Hospital[]>(initialHospitals);
  const [shelters, setShelters] = useState<Shelter[]>(initialShelters);
  const [volunteers, setVolunteers] = useState<Volunteer[]>(initialVolunteers);
  const [missingPersons, setMissingPersons] = useState<MissingPersonReport[]>([]);
  const [alerts, setAlerts] = useState<EmergencyAlert[]>(initialAlerts);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialMessages);
  const [playSiren, setPlaySiren] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const [ngoData] = useState<NGORelief[]>([
    {
      id: 'ngo-1',
      ngoName: 'Global Relief Corps',
      foodRationsCount: 15000,
      waterGallonsCount: 45000,
      medicalKitsCount: 1200,
      assignedShelterId: 'sh-1',
      donationsTotal: 285000
    }
  ]);

  const activeSosCount = sosRequests.filter(s => s.status === 'PENDING' || s.status === 'DISPATCHED').length;

  const triggerSOS = (type: SOSRequest['type'], details: string, count: number) => {
    const newSOS: SOSRequest = {
      id: `sos-${Math.floor(100 + Math.random() * 900)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      location: currentUser.location || { lat: 37.7749, lng: -122.4194, address: 'Current GPS Coordinates' },
      type,
      priority: type === 'MEDICAL' || type === 'TRAPPED' ? 'CRITICAL' : 'HIGH',
      status: 'PENDING',
      details: details || 'Emergency SOS dispatched via ResQLink one-tap button.',
      peopleCount: count || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setSosRequests(prev => [newSOS, ...prev]);
    setPlaySiren(true);
  };

  const cancelSOS = (id: string) => {
    setSosRequests(prev => prev.map(s => s.id === id ? { ...s, status: 'CANCELLED' } : s));
  };

  const updateSOSStatus = (id: string, status: SOSRequest['status'], volunteerId?: string) => {
    const vol = volunteers.find(v => v.id === volunteerId);
    setSosRequests(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          status,
          assignedVolunteerId: volunteerId || s.assignedVolunteerId,
          assignedVolunteerName: vol ? vol.name : s.assignedVolunteerName,
          updatedAt: new Date().toISOString()
        };
      }
      return s;
    }));
  };

  const updateHospitalBeds = (id: string, availableBeds: number, availableIcu: number) => {
    setHospitals(prev => prev.map(h => h.id === id ? { ...h, availableBeds, availableIcuBeds: availableIcu } : h));
  };

  const updateVolunteerStatus = (id: string, status: Volunteer['status']) => {
    setVolunteers(prev => prev.map(v => v.id === id ? { ...v, status } : v));
  };

  const broadcastAlert = (title: string, message: string, severity: EmergencyAlert['severity'], region: string) => {
    const newAlert: EmergencyAlert = {
      id: `alt-${Date.now()}`,
      title,
      message,
      severity,
      affectedRegion: region,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      issuer: `${activeRole.toUpperCase()} Authority`
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const addMissingPerson = (report: Omit<MissingPersonReport, 'id' | 'status'>) => {
    const newReport: MissingPersonReport = {
      ...report,
      id: `mp-${Math.floor(100 + Math.random() * 900)}`,
      status: 'MISSING'
    };
    setMissingPersons(prev => [newReport, ...prev]);
  };

  const sendMessage = (text: string, attachmentUrl?: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: activeRole,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachmentUrl
    };
    setChatMessages(prev => [...prev, newMsg]);
  };

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [highContrast]);

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      activeRole,
      setActiveRole,
      highContrast,
      setHighContrast,
      sosRequests,
      hospitals,
      shelters,
      volunteers,
      missingPersons,
      alerts,
      chatMessages,
      ngoData,
      activeSosCount,
      triggerSOS,
      cancelSOS,
      updateSOSStatus,
      updateHospitalBeds,
      updateVolunteerStatus,
      broadcastAlert,
      addMissingPerson,
      sendMessage,
      playSiren,
      setPlaySiren,
      isAuthModalOpen,
      setIsAuthModalOpen
    }}>
      {children}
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
