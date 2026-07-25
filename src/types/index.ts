export type UserRole = 'citizen' | 'volunteer' | 'hospital' | 'ngo' | 'government' | 'superadmin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  bloodType?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  medicalConditions?: string[];
  allergies?: string[];
  avatar?: string;
  location?: { lat: number; lng: number; address: string };
  mfaEnabled?: boolean;
}

export type SOSPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type SOSStatus = 'PENDING' | 'DISPATCHED' | 'RESCUED' | 'RESOLVED' | 'CANCELLED';

export interface SOSRequest {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  location: { lat: number; lng: number; address: string };
  type: 'MEDICAL' | 'TRAPPED' | 'FLOOD' | 'FIRE' | 'FOOD_WATER' | 'OTHER';
  priority: SOSPriority;
  status: SOSStatus;
  details: string;
  peopleCount: number;
  assignedVolunteerId?: string;
  assignedVolunteerName?: string;
  createdAt: string;
  updatedAt: string;
  mediaUrl?: string;
}

export interface Hospital {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address: string;
  phone: string;
  totalBeds: number;
  availableBeds: number;
  icuBeds: number;
  availableIcuBeds: number;
  bloodUnits: { [key: string]: number };
  ambulancesAvailable: number;
  doctorsOnDuty: number;
}

export interface Shelter {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address: string;
  contactPerson: string;
  phone: string;
  totalCapacity: number;
  currentOccupancy: number;
  supplies: {
    foodPacks: number;
    waterLiters: number;
    blankets: number;
    firstAidKits: number;
  };
  isOpen: boolean;
}

export interface Volunteer {
  id: string;
  name: string;
  phone: string;
  skills: string[];
  status: 'AVAILABLE' | 'ON_MISSION' | 'OFFLINE';
  equipment: string[];
  lat: number;
  lng: number;
  rating: number;
  completedRescues: number;
}

export interface NGORelief {
  id: string;
  ngoName: string;
  foodRationsCount: number;
  waterGallonsCount: number;
  medicalKitsCount: number;
  assignedShelterId: string;
  donationsTotal: number;
}

export interface AIAnalysisResult {
  id: string;
  imageUrl: string;
  damageType: 'STRUCTURAL' | 'FLOOD' | 'WILDFIRE' | 'ROAD_BLOCK' | 'CROWD_STAMPEDE';
  confidence: number;
  severityScore: number; // 1 - 10
  priorityRecommendation: SOSPriority;
  detectedHazards: string[];
  aiSummary: string;
  duplicateIncidentDetected: boolean;
}

export interface MissingPersonReport {
  id: string;
  name: string;
  age: number;
  lastSeenLocation: string;
  lastSeenDate: string;
  reporterName: string;
  reporterPhone: string;
  photoUrl: string;
  status: 'MISSING' | 'FOUND';
  description: string;
}

export interface EmergencyAlert {
  id: string;
  title: string;
  message: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  affectedRegion: string;
  timestamp: string;
  issuer: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
  attachmentUrl?: string;
  isVoice?: boolean;
}
