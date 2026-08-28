export type ServiceCategory = 
  | 'all'
  | 'root-canal'
  | 'implants'
  | 'cosmetic'
  | 'orthodontics'
  | 'pediatric'
  | 'general'
  | 'emergency';

export interface DentalService {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  priceRange: string;
  isPopular?: boolean;
  isEmergency?: boolean;
  icon: string;
  image: string;
  benefits: string[];
  procedureSteps: string[];
  recoveryTime: string;
  recommendedFor: string;
  anesthesiaLevel: 'None' | 'Local Painless' | 'Gentle Sedation';
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  date: string;
  treatment: string;
  quote: string;
  fullReview: string;
  verifiedGoogle: boolean;
  doctorMention?: string;
  avatarBg?: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  timeframe: string;
  details: string[];
}

export interface Appointment {
  id: string;
  referenceCode: string;
  serviceId: string;
  serviceName: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  timeSlotCategory: 'morning' | 'afternoon' | 'evening';
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  gender?: string;
  age?: string;
  isFirstVisit: boolean;
  symptoms?: string[];
  notes?: string;
  preferredReminder: 'whatsapp' | 'sms' | 'call';
  status: 'confirmed' | 'pending' | 'rescheduled' | 'cancelled';
  createdAt: string;
}

export interface DentalFAQ {
  id: string;
  category: 'general' | 'rct' | 'implants' | 'pricing' | 'emergency';
  question: string;
  answer: string;
}

export interface TreatmentEstimateItem {
  id: string;
  category: string;
  name: string;
  minCost: number;
  maxCost: number;
  units: string;
  description: string;
  emiAvailable: boolean;
  monthlyEmiFrom?: number;
}
