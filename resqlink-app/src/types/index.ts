export type UserRole = 'citizen' | 'volunteer' | 'hospital' | 'ngo' | 'government' | 'superadmin';

export type PriorityLevel = 'P1_CRITICAL' | 'P2_HIGH' | 'P3_MEDIUM' | 'P4_LOW';

export type IncidentStatus = 'PENDING' | 'DISPATCHED' | 'IN_PROGRESS' | 'RESOLVED' | 'CANCELLED';

export type DisasterType = 'FLOOD' | 'EARTHQUAKE' | 'WILDFIRE' | 'CYCLONE' | 'BUILDING_COLLAPSE' | 'MEDICAL_EMERGENCY' | 'ROAD_ACCIDENT';

export interface LocationCoordinates {
  lat: number;
  lng: number;
  address: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  bloodGroup?: string;
  medicalConditions?: string[];
  emergencyContacts?: Array<{ name: string; relation: string; phone: string }>;
  verified: boolean;
}

export interface SOSRequest {
  id: string;
  citizenId: string;
  citizenName: string;
  citizenPhone: string;
  type: DisasterType;
  priority: PriorityLevel;
  status: IncidentStatus;
  location: LocationCoordinates;
  description: string;
  peopleTrapped: number;
  medicalAssistanceNeeded: boolean;
  images?: string[];
  assignedVolunteerId?: string;
  assignedVolunteerName?: string;
  assignedVehicleNumber?: string;
  etaMinutes?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Shelter {
  id: string;
  name: string;
  address: string;
  location: LocationCoordinates;
  capacityTotal: number;
  capacityOccupied: number;
  contactPerson: string;
  contactPhone: string;
  facilities: string[]; // e.g., ['Food', 'Water', 'Medical', 'Power', 'Wheelchair Accessible']
  status: 'OPEN' | 'FULL' | 'CLOSED';
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  location: LocationCoordinates;
  totalBeds: number;
  availableBeds: number;
  icuAvailable: number;
  bloodInventory: Record<string, number>; // e.g. { 'A+': 12, 'O-': 4 }
  ambulancesAvailable: number;
  emergencyPhone: string;
  doctorsOnDuty: number;
  status: 'NORMAL' | 'CRITICAL_CAPACITY' | 'FULL';
}

export interface Volunteer {
  id: string;
  name: string;
  phone: string;
  skills: string[]; // e.g. ['First Aid', 'Swimming', 'Heavy Vehicle', 'Firefighting']
  equipment: string[]; // e.g. ['Rope', 'Life Jacket', 'Boat', 'Defibrillator']
  location: LocationCoordinates;
  isAvailable: boolean;
  activeRescueId?: string;
  completedRescues: number;
  rating: number;
}

export interface NGOResource {
  id: string;
  ngoName: string;
  resourceType: 'FOOD' | 'WATER' | 'MEDICAL_KIT' | 'BLANKET' | 'HYGIENE_KIT' | 'TENT';
  quantityAvailable: number;
  unit: string;
  warehouseLocation: LocationCoordinates;
  contactPhone: string;
}

export interface MissingPersonReport {
  id: string;
  fullName: string;
  age: number;
  gender: string;
  lastSeenLocation: string;
  lastSeenTime: string;
  contactName: string;
  contactPhone: string;
  photoUrl: string;
  status: 'MISSING' | 'FOUND' | 'REUNITED';
  notes: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  channelId: string;
  message: string;
  timestamp: string;
  isEmergencyAlert?: boolean;
}

export interface EmergencyNotification {
  id: string;
  title: string;
  message: string;
  severity: 'INFO' | 'WARNING' | 'EMERGENCY_BROADCAST';
  timestamp: string;
  read: boolean;
  locationScope?: string;
}

export interface AIImageAnalysisResult {
  damageSeverity: 'CRITICAL_COLLAPSE' | 'HEAVY_FLOODING' | 'MODERATE_FIRE' | 'MINOR_DAMAGE';
  confidenceScore: number;
  detectedHazards: string[];
  suggestedPriority: PriorityLevel;
  recommendedResources: string[];
  estimatedPeopleInDanger: number;
}
