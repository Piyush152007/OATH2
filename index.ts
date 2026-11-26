export type UserRole = 'customer' | 'business';
export type CustomerSubtype = 'student' | 'general';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: string;
  customerType?: CustomerSubtype;
  studentDetails?: {
    college: string;
    hostel: string;
    room?: string;
    city?: string;
  };
  city?: string;
  businessId?: string;
}

export interface BusinessService {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  requiresBooking: boolean;
  price?: string;
}

export interface WorkingHours {
  open: string;
  close: string;
  operatingDays: string[];
}

export interface AvailabilityConfig {
  slotDurationMinutes: number;
  bufferMinutes: number;
  capacityPerSlot: number;
  breaks: { start: string; end: string; label: string }[];
  blockedDates: string[];
  blockedSlots: { date: string; time: string; reason?: string }[];
}

export interface Business {
  id: string;
  oathId: string;
  name: string;
  category: string;
  owner: string;
  description: string;
  address: string;
  city: string;
  contact: string;
  email: string;
  services: BusinessService[];
  workingHours: WorkingHours;
  availability: AvailabilityConfig;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: CustomerSubtype;
  studentDetails?: {
    college: string;
    hostel: string;
    room?: string;
    city?: string;
  };
  city?: string;
  totalRequests: number;
  activeRequests: number;
  completedRequests: number;
  lastInteraction: string;
  notes?: string;
}

export interface RequestAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  url: string;
}

export type RequestStatus =
  | 'new'
  | 'accepted'
  | 'in_progress'
  | 'waiting'
  | 'appointment_scheduled'
  | 'overdue'
  | 'completed'
  | 'rejected'
  | 'cancelled';

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  actor: 'customer' | 'business' | 'system';
  status?: string;
}

export interface RequestItem {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerType: CustomerSubtype;
  businessId: string;
  businessName: string;
  businessOathId: string;
  type: 'general_issue' | 'scheduled_service';
  category: string;
  title: string;
  description: string;
  incidentDate?: string;
  referenceNumber?: string;
  attachments: RequestAttachment[];
  createdAt: string;
  status: RequestStatus;
  appointment?: {
    date: string;
    time: string;
    serviceId: string;
    serviceName: string;
    duration: number;
  };
  expectedCompletion?: string;
  completionOtp?: {
    code: string;
    requestedAt: string;
    verifiedAt?: string;
    attempts: number;
  };
  completedAt?: string;
  timeline: TimelineEvent[];
}

export type CommitmentStatus =
  | 'captured'
  | 'in_progress'
  | 'waiting'
  | 'completed'
  | 'overdue'
  | 'cancelled';

export interface Commitment {
  id: string;
  businessId: string;
  customerId: string;
  customerName: string;
  linkedRequestId?: string;
  linkedRequestTitle?: string;
  title: string;
  description?: string;
  createdAt: string;
  deadline: string; // ISO format or YYYY-MM-DDTHH:mm
  originalDeadline: string;
  status: CommitmentStatus;
  responsiblePerson: string;
  category: string;
  notes?: string;
  rescheduleCount: number;
  rescheduleHistory: {
    previousDeadline: string;
    newDeadline: string;
    reason: string;
    timestamp: string;
  }[];
  activityHistory: {
    action: string;
    timestamp: string;
    actor: string;
    note?: string;
  }[];
}

export type AppointmentStatus =
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'rescheduled';

export interface Appointment {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  businessId: string;
  businessName: string;
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  status: AppointmentStatus;
  bookingTimestamp: string;
  notes?: string;
}

export type NotificationType =
  | 'new_request'
  | 'appointment'
  | 'deadline'
  | 'overdue'
  | 'customer_update'
  | 'completion_verification'
  | 'completed';

export interface AppNotification {
  id: string;
  userId: string;
  role: UserRole;
  type: NotificationType;
  title: string;
  description: string;
  relatedEntity?: {
    type: 'request' | 'commitment' | 'appointment' | 'business';
    id: string;
  };
  createdAt: string;
  read: boolean;
}
