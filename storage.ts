import {
  Business,
  Customer,
  RequestItem,
  Commitment,
  Appointment,
  AppNotification,
  User,
  AvailabilityConfig
} from '../types';
import {
  INITIAL_BUSINESS,
  SECONDARY_BUSINESS,
  SAMPLE_CUSTOMERS,
  SAMPLE_REQUESTS,
  SAMPLE_COMMITMENTS,
  SAMPLE_APPOINTMENTS,
  SAMPLE_NOTIFICATIONS,
  DEMO_USERS
} from './sampleData';

const STORAGE_KEYS = {
  CURRENT_USER: 'oath_current_user',
  BUSINESSES: 'oath_businesses',
  CUSTOMERS: 'oath_customers',
  REQUESTS: 'oath_requests',
  COMMITMENTS: 'oath_commitments',
  APPOINTMENTS: 'oath_appointments',
  NOTIFICATIONS: 'oath_notifications',
  DEMO_MODE: 'oath_is_demo_mode'
};

type Listener = () => void;

class StorageService {
  private listeners: Set<Listener> = new Set();

  constructor() {
    this.initIfEmpty();
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => {
      try {
        l();
      } catch (err) {
        console.error('Storage listener error:', err);
      }
    });
  }

  public initIfEmpty(forceReset = false) {
    if (forceReset || !localStorage.getItem(STORAGE_KEYS.BUSINESSES)) {
      localStorage.setItem(STORAGE_KEYS.BUSINESSES, JSON.stringify([INITIAL_BUSINESS, SECONDARY_BUSINESS]));
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(SAMPLE_CUSTOMERS));
      localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(SAMPLE_REQUESTS));
      localStorage.setItem(STORAGE_KEYS.COMMITMENTS, JSON.stringify(SAMPLE_COMMITMENTS));
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(SAMPLE_APPOINTMENTS));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(SAMPLE_NOTIFICATIONS));
      localStorage.setItem(STORAGE_KEYS.DEMO_MODE, 'true');
      if (!this.getCurrentUser()) {
        this.setCurrentUser(DEMO_USERS.business);
      }
      this.notify();
    }
  }

  // --- Current User & Session ---
  public getCurrentUser(): User | null {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  }

  public setCurrentUser(user: User | null) {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
    this.notify();
  }

  public switchDemoUser(type: 'business' | 'customer_student' | 'customer_general') {
    const user = DEMO_USERS[type];
    if (user) {
      this.setCurrentUser(user);
    }
  }

  // --- Businesses ---
  public getBusinesses(): Business[] {
    const raw = localStorage.getItem(STORAGE_KEYS.BUSINESSES);
    return raw ? JSON.parse(raw) : [INITIAL_BUSINESS];
  }

  public getBusinessById(id: string): Business | undefined {
    return this.getBusinesses().find((b) => b.id === id || b.oathId === id);
  }

  public saveBusiness(biz: Business) {
    const businesses = this.getBusinesses();
    const index = businesses.findIndex((b) => b.id === biz.id);
    if (index >= 0) {
      businesses[index] = biz;
    } else {
      businesses.push(biz);
    }
    localStorage.setItem(STORAGE_KEYS.BUSINESSES, JSON.stringify(businesses));
    this.notify();
  }

  // --- Customers ---
  public getCustomers(): Customer[] {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
    return raw ? JSON.parse(raw) : [];
  }

  public getCustomerById(id: string): Customer | undefined {
    return this.getCustomers().find((c) => c.id === id);
  }

  public saveCustomer(cust: Customer) {
    const customers = this.getCustomers();
    const index = customers.findIndex((c) => c.id === cust.id);
    if (index >= 0) {
      customers[index] = cust;
    } else {
      customers.push(cust);
    }
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
    this.notify();
  }

  // --- Requests ---
  public getRequests(): RequestItem[] {
    const raw = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    return raw ? JSON.parse(raw) : [];
  }

  public getRequestById(id: string): RequestItem | undefined {
    return this.getRequests().find((r) => r.id === id);
  }

  public saveRequest(req: RequestItem) {
    const requests = this.getRequests();
    const index = requests.findIndex((r) => r.id === req.id);
    if (index >= 0) {
      requests[index] = req;
    } else {
      requests.unshift(req);
    }
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
    this.notify();
  }

  public updateRequestStatus(
    requestId: string,
    newStatus: RequestItem['status'],
    logTitle: string,
    logDesc: string,
    actor: 'business' | 'customer' | 'system' = 'business'
  ) {
    const req = this.getRequestById(requestId);
    if (!req) return;

    req.status = newStatus;
    if (newStatus === 'completed') {
      req.completedAt = new Date().toISOString();
    }
    req.timeline.push({
      id: 'tl_' + Date.now(),
      title: logTitle,
      description: logDesc,
      timestamp: new Date().toISOString(),
      actor,
      status: newStatus
    });

    this.saveRequest(req);
  }

  // --- OTP Verification Flow ---
  public requestCompletionOtp(requestId: string): string {
    const req = this.getRequestById(requestId);
    if (!req) throw new Error('Request not found');

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    req.completionOtp = {
      code: otp,
      requestedAt: new Date().toISOString(),
      attempts: 0
    };

    req.timeline.push({
      id: 'tl_' + Date.now(),
      title: 'Completion Verification Initiated',
      description: 'A 6-digit secure handover code was generated for customer verification.',
      timestamp: new Date().toISOString(),
      actor: 'business'
    });

    this.saveRequest(req);

    // Notify customer
    this.addNotification({
      id: 'notif_' + Date.now(),
      userId: req.customerId,
      role: 'customer',
      type: 'completion_verification',
      title: 'Handover Code Available',
      description: `${req.businessName} has finished work on "${req.title}". Share your 6-digit code with the technician to verify completion.`,
      relatedEntity: { type: 'request', id: req.id },
      createdAt: new Date().toISOString(),
      read: false
    });

    return otp;
  }

  public verifyCompletionOtp(requestId: string, inputOtp: string): { success: boolean; message: string } {
    const req = this.getRequestById(requestId);
    if (!req || !req.completionOtp) {
      return { success: false, message: 'No OTP verification requested for this item.' };
    }

    if (req.completionOtp.attempts >= 5) {
      return { success: false, message: 'Too many incorrect attempts. Please generate a fresh verification code.' };
    }

    if (req.completionOtp.code !== inputOtp.trim()) {
      req.completionOtp.attempts += 1;
      this.saveRequest(req);
      return { success: false, message: `Invalid code. ${5 - req.completionOtp.attempts} attempts remaining.` };
    }

    // OTP Verified!
    req.completionOtp.verifiedAt = new Date().toISOString();
    req.status = 'completed';
    req.completedAt = new Date().toISOString();
    req.timeline.push({
      id: 'tl_' + Date.now(),
      title: 'Work Verified & Completed',
      description: 'Handover code validated in person. Request successfully signed off.',
      timestamp: new Date().toISOString(),
      actor: 'system',
      status: 'completed'
    });

    // Also update any linked commitment if exists
    const commitments = this.getCommitments();
    const linkedComm = commitments.find((c) => c.linkedRequestId === requestId && c.status !== 'completed');
    if (linkedComm) {
      linkedComm.status = 'completed';
      linkedComm.activityHistory.push({
        action: 'Completed via OTP Handover',
        timestamp: new Date().toISOString(),
        actor: 'System'
      });
      this.saveCommitment(linkedComm);
    }

    this.saveRequest(req);

    // Add completion notifications
    this.addNotification({
      id: 'notif_' + Date.now() + '_c',
      userId: req.customerId,
      role: 'customer',
      type: 'completed',
      title: 'Service Completed & Verified',
      description: `Your request "${req.title}" has been successfully completed.`,
      relatedEntity: { type: 'request', id: req.id },
      createdAt: new Date().toISOString(),
      read: false
    });

    return { success: true, message: 'Verification successful. Work marked complete.' };
  }

  // --- Commitments ---
  public getCommitments(): Commitment[] {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMITMENTS);
    const commitments: Commitment[] = raw ? JSON.parse(raw) : [];

    // Automatically evaluate overdue commitments based on current time
    const now = new Date();
    let updated = false;

    commitments.forEach((comm) => {
      if (comm.status !== 'completed' && comm.status !== 'cancelled') {
        const deadlineDate = new Date(comm.deadline);
        if (now > deadlineDate && comm.status !== 'overdue') {
          comm.status = 'overdue';
          comm.activityHistory.push({
            action: 'Automatically marked overdue by System',
            timestamp: now.toISOString(),
            actor: 'System'
          });
          updated = true;
        }
      }
    });

    if (updated) {
      localStorage.setItem(STORAGE_KEYS.COMMITMENTS, JSON.stringify(commitments));
    }

    return commitments;
  }

  public getCommitmentById(id: string): Commitment | undefined {
    return this.getCommitments().find((c) => c.id === id);
  }

  public saveCommitment(comm: Commitment) {
    const commitments = this.getCommitments();
    const index = commitments.findIndex((c) => c.id === comm.id);
    if (index >= 0) {
      commitments[index] = comm;
    } else {
      commitments.unshift(comm);
    }
    localStorage.setItem(STORAGE_KEYS.COMMITMENTS, JSON.stringify(commitments));
    this.notify();
  }

  public rescheduleCommitment(
    commitmentId: string,
    newDeadline: string,
    reason: string,
    actorName: string
  ) {
    const comm = this.getCommitmentById(commitmentId);
    if (!comm) return;

    const prev = comm.deadline;
    comm.deadline = newDeadline;
    comm.status = 'in_progress'; // cleared overdue state upon proactive reschedule
    comm.rescheduleCount += 1;
    comm.rescheduleHistory.push({
      previousDeadline: prev,
      newDeadline,
      reason,
      timestamp: new Date().toISOString()
    });
    comm.activityHistory.push({
      action: `Rescheduled to ${newDeadline.replace('T', ' ')}`,
      timestamp: new Date().toISOString(),
      actor: actorName,
      note: reason ? `Reason: ${reason}` : undefined
    });

    this.saveCommitment(comm);

    // Notify customer
    this.addNotification({
      id: 'notif_' + Date.now(),
      userId: comm.customerId,
      role: 'customer',
      type: 'customer_update',
      title: 'Commitment Deadline Updated',
      description: `The promise "${comm.title}" has been rescheduled to ${newDeadline.replace('T', ' ')}. ${reason ? `Note: ${reason}` : ''}`,
      relatedEntity: { type: 'commitment', id: comm.id },
      createdAt: new Date().toISOString(),
      read: false
    });
  }

  // --- Appointments ---
  public getAppointments(): Appointment[] {
    const raw = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
    return raw ? JSON.parse(raw) : [];
  }

  public saveAppointment(apt: Appointment) {
    const appointments = this.getAppointments();
    const index = appointments.findIndex((a) => a.id === apt.id);
    if (index >= 0) {
      appointments[index] = apt;
    } else {
      appointments.push(apt);
    }
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
    this.notify();
  }

  // --- Live Visual Availability Slot Calculator ---
  public getAvailableSlots(businessId: string, dateStr: string, serviceDurationMinutes: number): {
    time: string;
    available: boolean;
    reason?: string;
  }[] {
    const biz = this.getBusinessById(businessId);
    if (!biz) return [];

    const date = new Date(dateStr + 'T00:00:00');
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDayName = dayNames[date.getDay()];

    // Check operating day
    if (!biz.workingHours.operatingDays.includes(currentDayName)) {
      return [];
    }

    // Check blocked dates
    if (biz.availability.blockedDates.includes(dateStr)) {
      return [];
    }

    const [openH, openM] = biz.workingHours.open.split(':').map(Number);
    const [closeH, closeM] = biz.workingHours.close.split(':').map(Number);

    const startMinutes = openH * 60 + openM;
    const endMinutes = closeH * 60 + closeM;
    const slotDuration = biz.availability.slotDurationMinutes || 60;
    const buffer = biz.availability.bufferMinutes || 0;
    const step = slotDuration + buffer;

    // Get all existing appointments for this business on this date
    const existing = this.getAppointments().filter(
      (a) => a.businessId === businessId && a.date === dateStr && a.status !== 'cancelled'
    );

    const results: { time: string; available: boolean; reason?: string }[] = [];

    for (let m = startMinutes; m + slotDuration <= endMinutes; m += step) {
      const h = Math.floor(m / 60);
      const min = m % 60;
      const timeStr = `${h.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;

      // Check breaks
      const isInBreak = biz.availability.breaks.some((brk) => {
        const [bsh, bsm] = brk.start.split(':').map(Number);
        const [beh, bem] = brk.end.split(':').map(Number);
        const bStart = bsh * 60 + bsm;
        const bEnd = beh * 60 + bem;
        return (m >= bStart && m < bEnd) || (m + slotDuration > bStart && m < bEnd);
      });

      if (isInBreak) {
        continue; // Do not show break slots
      }

      // Check blocked slots
      const isBlocked = biz.availability.blockedSlots.some(
        (bs) => bs.date === dateStr && bs.time === timeStr
      );
      if (isBlocked) {
        results.push({ time: timeStr, available: false, reason: 'Reserved / Blocked' });
        continue;
      }

      // Check booking capacity
      const bookedCount = existing.filter((a) => a.startTime === timeStr).length;
      if (bookedCount >= biz.availability.capacityPerSlot) {
        results.push({ time: timeStr, available: false, reason: 'Fully Booked' });
      } else {
        results.push({ time: timeStr, available: true });
      }
    }

    return results;
  }

  // --- Notifications ---
  public getNotifications(userId?: string): AppNotification[] {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const all: AppNotification[] = raw ? JSON.parse(raw) : [];
    if (userId) {
      return all.filter((n) => n.userId === userId);
    }
    return all;
  }

  public addNotification(notif: AppNotification) {
    const list = this.getNotifications();
    list.unshift(notif);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
    this.notify();
  }

  public markNotificationAsRead(id: string) {
    const list = this.getNotifications();
    const item = list.find((n) => n.id === id);
    if (item) {
      item.read = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
      this.notify();
    }
  }

  public markAllNotificationsAsRead(userId?: string) {
    const list = this.getNotifications();
    list.forEach((n) => {
      if (!userId || n.userId === userId) {
        n.read = true;
      }
    });
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(list));
    this.notify();
  }

  // --- Insights & Analytics Calculation ---
  public getInsightsMetrics(businessId: string) {
    const requests = this.getRequests().filter((r) => r.businessId === businessId);
    const commitments = this.getCommitments().filter((c) => c.businessId === businessId);
    const appointments = this.getAppointments().filter((a) => a.businessId === businessId);

    const totalRequests = requests.length;
    const activeRequests = requests.filter(
      (r) => r.status === 'in_progress' || r.status === 'accepted' || r.status === 'waiting'
    ).length;
    const completedRequests = requests.filter((r) => r.status === 'completed').length;
    const overdueRequests = requests.filter((r) => r.status === 'overdue').length;

    const totalCommitments = commitments.length;
    const fulfilledCommitments = commitments.filter((c) => c.status === 'completed').length;
    const overdueCommitments = commitments.filter((c) => c.status === 'overdue').length;
    const activeCommitments = commitments.filter(
      (c) => c.status === 'in_progress' || c.status === 'captured'
    ).length;

    // On-time fulfilment rate (%)
    const onTimeFulfilled = commitments.filter(
      (c) => c.status === 'completed' && c.rescheduleCount === 0
    ).length;
    const onTimeRate = totalCommitments > 0 ? Math.round((onTimeFulfilled / totalCommitments) * 100) : 100;

    // Reschedule frequency
    const totalReschedules = commitments.reduce((acc, c) => acc + c.rescheduleCount, 0);

    // Category distribution
    const categoryCounts: Record<string, number> = {};
    requests.forEach((r) => {
      categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
    });

    return {
      totalRequests,
      activeRequests,
      completedRequests,
      overdueRequests,
      totalCommitments,
      fulfilledCommitments,
      overdueCommitments,
      activeCommitments,
      onTimeRate,
      totalReschedules,
      appointmentVolume: appointments.length,
      categoryCounts
    };
  }
}

export const storage = new StorageService();
