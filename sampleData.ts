import { Business, Customer, RequestItem, Commitment, Appointment, AppNotification, User } from '../types';

export const INITIAL_BUSINESS: Business = {
  id: 'biz_aster_01',
  oathId: 'OATH-AST-9021',
  name: 'Aster Repair Studio',
  category: 'Electronics & Precision Repair',
  owner: 'Marcus Vance',
  description: 'Specialized diagnostics, component-level micro-soldering, and certified hardware restoration for professional workstations and precision instruments.',
  address: '404 Stone Arch Pavilion, Central Promenade',
  city: 'Metropolis',
  contact: '+1 (555) 382-9011',
  email: 'marcus@asterstudio.io',
  workingHours: {
    open: '09:00',
    close: '18:00',
    operatingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  },
  availability: {
    slotDurationMinutes: 60,
    bufferMinutes: 15,
    capacityPerSlot: 1,
    breaks: [
      { start: '13:00', end: '14:00', label: 'Midday Studio Intermission' }
    ],
    blockedDates: [],
    blockedSlots: [
      { date: '2026-11-26', time: '16:00', reason: 'High-voltage laboratory audit' }
    ]
  },
  services: [
    {
      id: 'srv_diag',
      name: 'Diagnostic & Optical Inspection',
      description: 'Comprehensive microscopic circuit trace testing and multi-point voltage rail analysis.',
      durationMinutes: 45,
      requiresBooking: true,
      price: '$45'
    },
    {
      id: 'srv_display',
      name: 'Retina Display & Panel Calibration',
      description: 'Factory-grade colorimetric realignment, sub-pixel restoration, and polarizer replacement.',
      durationMinutes: 60,
      requiresBooking: true,
      price: '$140'
    },
    {
      id: 'srv_soldering',
      name: 'Logic Board Micro-Soldering',
      description: 'SMD capacitor replacement, trace reconstruction under microscope, and GPU re-balling.',
      durationMinutes: 120,
      requiresBooking: true,
      price: '$220'
    },
    {
      id: 'srv_thermal',
      name: 'Thermal Overhaul & Acoustic Tune',
      description: 'Liquid metal repaste, copper vapor chamber ultrasonic bath, and balanced fan replacement.',
      durationMinutes: 60,
      requiresBooking: true,
      price: '$85'
    },
    {
      id: 'srv_data',
      name: 'NAND Forensic Data Extraction',
      description: 'Direct NAND desoldering and emergency flash memory reading for water-damaged boards.',
      durationMinutes: 90,
      requiresBooking: true,
      price: '$190'
    }
  ],
  createdAt: '2026-01-15T08:00:00Z'
};

export const SECONDARY_BUSINESS: Business = {
  id: 'biz_verdant_02',
  oathId: 'OATH-VRD-1088',
  name: 'Verdant Hall Residences & Campus Services',
  category: 'Hostel & Campus Accommodation',
  owner: 'Dr. Elena Rostova',
  description: 'Resident hall administration, facilities maintenance, urgent room plumbing, HVAC climate repairs, and student study room equipment support.',
  address: 'North Quad, Bldg 4, University Enclave',
  city: 'Metropolis',
  contact: '+1 (555) 720-4100',
  email: 'facilities@verdanthall.edu',
  workingHours: {
    open: '08:30',
    close: '19:00',
    operatingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  availability: {
    slotDurationMinutes: 45,
    bufferMinutes: 10,
    capacityPerSlot: 2,
    breaks: [
      { start: '12:30', end: '13:30', label: 'Lunch Break' }
    ],
    blockedDates: [],
    blockedSlots: []
  },
  services: [
    {
      id: 'srv_hostel_elec',
      name: 'Room Electrical & Switchgear Repair',
      description: 'Troubleshooting tripped breakers, dead wall outlets, desk study lamps, and safety switches.',
      durationMinutes: 45,
      requiresBooking: true,
      price: 'Covered by Hall'
    },
    {
      id: 'srv_hostel_plumb',
      name: 'Plumbing & Hot Water Restoration',
      description: 'Faucet leaks, low water pressure, shower mixer valves, and drain clearing.',
      durationMinutes: 45,
      requiresBooking: true,
      price: 'Covered by Hall'
    },
    {
      id: 'srv_hostel_ac',
      name: 'Climate & Air Handler Inspection',
      description: 'Thermostat recalibration, filter replacement, and quiet acoustic dampening.',
      durationMinutes: 60,
      requiresBooking: true,
      price: 'Covered by Hall'
    }
  ],
  createdAt: '2026-02-01T09:00:00Z'
};

export const SAMPLE_CUSTOMERS: Customer[] = [
  {
    id: 'cust_01',
    name: 'Rahul Sharma',
    phone: '+1 (555) 491-0021',
    email: 'rahul.s@apextech.edu',
    type: 'student',
    studentDetails: {
      college: 'Institute of Advanced Computing',
      hostel: 'Verdant Hall North',
      room: 'B-304',
      city: 'Metropolis'
    },
    city: 'Metropolis',
    totalRequests: 3,
    activeRequests: 1,
    completedRequests: 2,
    lastInteraction: '2026-11-26T14:15:00Z',
    notes: 'Thesis student. Highly time-sensitive workstation dependency.'
  },
  {
    id: 'cust_02',
    name: 'Clara Sterling',
    phone: '+1 (555) 602-9988',
    email: 'clara.sterling@monolith.design',
    type: 'general',
    city: 'Metropolis',
    totalRequests: 2,
    activeRequests: 1,
    completedRequests: 1,
    lastInteraction: '2026-11-26T11:40:00Z',
    notes: 'Color grading monitor requires exact DCI-P3 spectral calibration.'
  },
  {
    id: 'cust_03',
    name: 'Julian Vance',
    phone: '+1 (555) 819-3320',
    email: 'julian.vance@soundcraft.org',
    type: 'general',
    city: 'Metropolis',
    totalRequests: 1,
    activeRequests: 1,
    completedRequests: 0,
    lastInteraction: '2026-11-25T16:20:00Z'
  },
  {
    id: 'cust_04',
    name: 'Maya Chen',
    phone: '+1 (555) 304-7711',
    email: 'mchen@architecture.org',
    type: 'student',
    studentDetails: {
      college: 'Faculty of Spatial Arts',
      hostel: 'Stone Gate Hall',
      room: 'Room 12',
      city: 'Metropolis'
    },
    city: 'Metropolis',
    totalRequests: 2,
    activeRequests: 1,
    completedRequests: 1,
    lastInteraction: '2026-11-25T10:00:00Z'
  },
  {
    id: 'cust_05',
    name: 'Ethan Cross',
    phone: '+1 (555) 991-4402',
    email: 'ethan.cross@solaris.io',
    type: 'general',
    city: 'Metropolis',
    totalRequests: 1,
    activeRequests: 1,
    completedRequests: 0,
    lastInteraction: '2026-11-24T18:00:00Z'
  },
  {
    id: 'cust_06',
    name: 'Sofia Thorne',
    phone: '+1 (555) 234-8899',
    email: 'sofia.t@meridian.media',
    type: 'general',
    city: 'Metropolis',
    totalRequests: 2,
    activeRequests: 0,
    completedRequests: 2,
    lastInteraction: '2026-11-23T15:30:00Z'
  },
  {
    id: 'cust_07',
    name: 'Lucas Meyer',
    phone: '+1 (555) 774-1234',
    email: 'lucas.m@polytechnic.edu',
    type: 'student',
    studentDetails: {
      college: 'Polytechnic Engineering College',
      hostel: 'Verdant Hall South',
      room: 'A-108',
      city: 'Metropolis'
    },
    city: 'Metropolis',
    totalRequests: 1,
    activeRequests: 0,
    completedRequests: 1,
    lastInteraction: '2026-11-22T09:15:00Z'
  },
  {
    id: 'cust_08',
    name: 'Devika Nair',
    phone: '+1 (555) 880-6644',
    email: 'devika.nair@biogen.labs',
    type: 'general',
    city: 'Metropolis',
    totalRequests: 2,
    activeRequests: 1,
    completedRequests: 1,
    lastInteraction: '2026-11-26T09:30:00Z'
  }
];

export const SAMPLE_REQUESTS: RequestItem[] = [
  {
    id: 'REQ-2026-4401',
    customerId: 'cust_01',
    customerName: 'Rahul Sharma',
    customerPhone: '+1 (555) 491-0021',
    customerEmail: 'rahul.s@apextech.edu',
    customerType: 'student',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'scheduled_service',
    category: 'Repair',
    title: 'Precision Micro-Soldering on M2 Logic Board',
    description: 'Workstation failed after power surge. Short-circuit detected across primary PMIC 3.3V power rail.',
    incidentDate: '2026-11-24',
    referenceNumber: 'SRG-9024',
    attachments: [
      { id: 'att_1', name: 'Board_Microscope_Trace.png', size: '2.4 MB', type: 'image/png', url: '#' },
      { id: 'att_2', name: 'Purchase_Receipt_2025.pdf', size: '340 KB', type: 'application/pdf', url: '#' }
    ],
    createdAt: '2026-11-24T10:15:00Z',
    status: 'in_progress',
    appointment: {
      date: '2026-11-26',
      time: '14:30',
      serviceId: 'srv_soldering',
      serviceName: 'Logic Board Micro-Soldering',
      duration: 120
    },
    expectedCompletion: '2026-11-26T17:00:00Z',
    completionOtp: {
      code: '849201',
      requestedAt: '2026-11-26T15:45:00Z',
      attempts: 0
    },
    timeline: [
      { id: 't_1', title: 'Request Submitted', description: 'Customer lodged urgent micro-soldering request with attached schematics.', timestamp: '2026-11-24T10:15:00Z', actor: 'customer' },
      { id: 't_2', title: 'Accepted by Aster Studio', description: 'Marcus Vance confirmed diagnostic intake and reserved clean bench #2.', timestamp: '2026-11-24T11:00:00Z', actor: 'business' },
      { id: 't_3', title: 'Component Inspection Begun', description: 'Faulty capacitor removed; isolating trace degradation.', timestamp: '2026-11-25T14:30:00Z', actor: 'business' },
      { id: 't_4', title: 'Completion Verification Initiated', description: 'Generated 6-digit handover OTP. Ready for customer verification.', timestamp: '2026-11-26T15:45:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4402',
    customerId: 'cust_02',
    customerName: 'Clara Sterling',
    customerPhone: '+1 (555) 602-9988',
    customerEmail: 'clara.sterling@monolith.design',
    customerType: 'general',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'scheduled_service',
    category: 'Repair',
    title: 'Colorimetric Display Calibration for Cinema Reference Monitor',
    description: 'Noticeable color delta shift around upper quadrants. Delta-E exceeds 3.2 on warm gradients.',
    createdAt: '2026-11-25T09:00:00Z',
    status: 'accepted',
    appointment: {
      date: '2026-11-27',
      time: '10:00',
      serviceId: 'srv_display',
      serviceName: 'Retina Display & Panel Calibration',
      duration: 60
    },
    expectedCompletion: '2026-11-27T12:00:00Z',
    attachments: [
      { id: 'att_3', name: 'Calibrite_Log_Spectra.csv', size: '120 KB', type: 'text/csv', url: '#' }
    ],
    timeline: [
      { id: 't_5', title: 'Appointment Booked', description: 'Customer booked panel calibration slot for Nov 27, 10:00 AM.', timestamp: '2026-11-25T09:00:00Z', actor: 'customer' },
      { id: 't_6', title: 'Confirmed by Studio', description: 'Marcus Vance allocated spectral photometer and darkroom.', timestamp: '2026-11-25T09:30:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4403',
    customerId: 'cust_03',
    customerName: 'Julian Vance',
    customerPhone: '+1 (555) 819-3320',
    customerEmail: 'julian.vance@soundcraft.org',
    customerType: 'general',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'general_issue',
    category: 'Product issue',
    title: 'Preamplifier Left Channel Ground Loop & Distortion',
    description: 'High-gain transformer hum at 60Hz. Intermittent popping when volume knob passes 12 o’clock position.',
    incidentDate: '2026-11-23',
    referenceNumber: 'AUDIO-229',
    createdAt: '2026-11-25T16:20:00Z',
    status: 'new',
    attachments: [
      { id: 'att_4', name: 'Oscilloscope_Waveform.png', size: '1.8 MB', type: 'image/png', url: '#' }
    ],
    timeline: [
      { id: 't_7', title: 'Issue Lodged', description: 'Customer submitted detailed diagnostic report with waveform attachment.', timestamp: '2026-11-25T16:20:00Z', actor: 'customer' }
    ]
  },
  {
    id: 'REQ-2026-4404',
    customerId: 'cust_04',
    customerName: 'Maya Chen',
    customerPhone: '+1 (555) 304-7711',
    customerEmail: 'mchen@architecture.org',
    customerType: 'student',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'scheduled_service',
    category: 'Repair',
    title: 'Thermal Throttling & Vapor Chamber Acoustic Tuning',
    description: 'Laptop throttles to 800MHz during Revit CAD rendering. Fan bearing making high-pitch resonance.',
    createdAt: '2026-11-24T14:00:00Z',
    status: 'overdue',
    appointment: {
      date: '2026-11-25',
      time: '11:00',
      serviceId: 'srv_thermal',
      serviceName: 'Thermal Overhaul & Acoustic Tune',
      duration: 60
    },
    expectedCompletion: '2026-11-25T16:00:00Z',
    attachments: [],
    timeline: [
      { id: 't_8', title: 'Intake Completed', description: 'Thermal overhaul begun.', timestamp: '2026-11-24T14:00:00Z', actor: 'customer' },
      { id: 't_9', title: 'Delayed for Part Sourcing', description: 'Replacement vapor chamber copper gasket shipment delayed.', timestamp: '2026-11-25T15:00:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4405',
    customerId: 'cust_05',
    customerName: 'Ethan Cross',
    customerPhone: '+1 (555) 991-4402',
    customerEmail: 'ethan.cross@solaris.io',
    customerType: 'general',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'general_issue',
    category: 'Warranty',
    title: 'Follow-up on Battery Replacement Cycle Degradation',
    description: 'Battery health dropped to 82% after 3 weeks of the initial warranty replacement.',
    createdAt: '2026-11-24T18:00:00Z',
    status: 'waiting',
    expectedCompletion: '2026-11-28T14:00:00Z',
    attachments: [
      { id: 'att_5', name: 'Battery_Report_Nov.html', size: '420 KB', type: 'text/html', url: '#' }
    ],
    timeline: [
      { id: 't_10', title: 'Warranty Inquiry Lodged', description: 'Customer requested supplier cell batch test.', timestamp: '2026-11-24T18:00:00Z', actor: 'customer' },
      { id: 't_11', title: 'Supplier RMA Initiated', description: 'Waiting for OEM battery batch clearance number.', timestamp: '2026-11-25T11:00:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4406',
    customerId: 'cust_06',
    customerName: 'Sofia Thorne',
    customerPhone: '+1 (555) 234-8899',
    customerEmail: 'sofia.t@meridian.media',
    customerType: 'general',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'scheduled_service',
    category: 'Scheduled service',
    title: 'Emergency Flash Memory Rescue from Sea-Water Damaged Camera',
    description: 'Submerged Sony FX3 memory card reader. Retrieved 100% of footage with zero bit rot.',
    createdAt: '2026-11-22T08:30:00Z',
    status: 'completed',
    completedAt: '2026-11-23T15:30:00Z',
    attachments: [
      { id: 'att_6', name: 'Checksum_MD5_Manifest.txt', size: '45 KB', type: 'text/plain', url: '#' }
    ],
    timeline: [
      { id: 't_12', title: 'Handover Completed', description: 'Delivered cloned NVMe drive with customer OTP confirmation.', timestamp: '2026-11-23T15:30:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4407',
    customerId: 'cust_07',
    customerName: 'Lucas Meyer',
    customerPhone: '+1 (555) 774-1234',
    customerEmail: 'lucas.m@polytechnic.edu',
    customerType: 'student',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'scheduled_service',
    category: 'Repair',
    title: 'Trackpad Haptic Actuator Realignment',
    description: 'Force touch sensor not clicking evenly across left edge.',
    createdAt: '2026-11-21T11:00:00Z',
    status: 'completed',
    completedAt: '2026-11-22T09:15:00Z',
    attachments: [],
    timeline: [
      { id: 't_13', title: 'Work Verified & Complete', description: 'Actuator recalibrated to 120mN force spec.', timestamp: '2026-11-22T09:15:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4408',
    customerId: 'cust_08',
    customerName: 'Devika Nair',
    customerPhone: '+1 (555) 880-6644',
    customerEmail: 'devika.nair@biogen.labs',
    customerType: 'general',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'general_issue',
    category: 'Repair',
    title: 'Laboratory Centrifuge Tachometer Sensor Calibration',
    description: 'RPM readout diverges from optical tachometer at speeds above 8,000 RPM.',
    createdAt: '2026-11-26T09:30:00Z',
    status: 'new',
    attachments: [
      { id: 'att_7', name: 'Centrifuge_Diagnostic_Error.jpg', size: '1.2 MB', type: 'image/jpeg', url: '#' }
    ],
    timeline: [
      { id: 't_14', title: 'New Request Received', description: 'Biogen Labs logged precision sensor request.', timestamp: '2026-11-26T09:30:00Z', actor: 'customer' }
    ]
  },
  {
    id: 'REQ-2026-4409',
    customerId: 'cust_01',
    customerName: 'Rahul Sharma',
    customerPhone: '+1 (555) 491-0021',
    customerEmail: 'rahul.s@apextech.edu',
    customerType: 'student',
    businessId: 'biz_verdant_02',
    businessName: 'Verdant Hall Residences & Campus Services',
    businessOathId: 'OATH-VRD-1088',
    type: 'general_issue',
    category: 'Hostel/facility',
    title: 'Room B-304 Study Desk Light Circuit Repair',
    description: 'Overhead tube flickers constantly and electrical socket on right wall causes sparks when laptop adapter is inserted.',
    createdAt: '2026-11-23T14:00:00Z',
    status: 'completed',
    completedAt: '2026-11-24T16:00:00Z',
    attachments: [],
    timeline: [
      { id: 't_15', title: 'Maintenance Visit Completed', description: 'Electrician installed new grounded GFI socket and LED ballast.', timestamp: '2026-11-24T16:00:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4410',
    customerId: 'cust_04',
    customerName: 'Maya Chen',
    customerPhone: '+1 (555) 304-7711',
    customerEmail: 'mchen@architecture.org',
    customerType: 'student',
    businessId: 'biz_verdant_02',
    businessName: 'Verdant Hall Residences & Campus Services',
    businessOathId: 'OATH-VRD-1088',
    type: 'general_issue',
    category: 'Hostel/facility',
    title: 'Stone Gate Hall Room 12 Radiator Valve Stuck Open',
    description: 'Heater running at maximum heat without thermostat response. Room temperature exceeding 28C.',
    createdAt: '2026-11-25T08:00:00Z',
    status: 'in_progress',
    attachments: [],
    timeline: [
      { id: 't_16', title: 'Plumbing Staff Dispatched', description: 'Technician on site inspecting thermostatic radiator valve.', timestamp: '2026-11-25T10:00:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4411',
    customerId: 'cust_02',
    customerName: 'Clara Sterling',
    customerPhone: '+1 (555) 602-9988',
    customerEmail: 'clara.sterling@monolith.design',
    customerType: 'general',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'scheduled_service',
    category: 'Repair',
    title: 'Thunderbolt 4 Port Micro-Soldering on Audio Interface',
    description: 'Loose connection caused intermittent dropouts during 96kHz recording sessions.',
    createdAt: '2026-11-18T10:00:00Z',
    status: 'completed',
    completedAt: '2026-11-20T17:00:00Z',
    attachments: [],
    timeline: [
      { id: 't_17', title: 'Verified and Handed Over', description: 'Port anchored with epoxy support bracket.', timestamp: '2026-11-20T17:00:00Z', actor: 'business' }
    ]
  },
  {
    id: 'REQ-2026-4412',
    customerId: 'cust_08',
    customerName: 'Devika Nair',
    customerPhone: '+1 (555) 880-6644',
    customerEmail: 'devika.nair@biogen.labs',
    customerType: 'general',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    businessOathId: 'OATH-AST-9021',
    type: 'scheduled_service',
    category: 'Diagnostic',
    title: 'Spectrometer Fiber-Optic Coupler Inspection',
    description: 'Signal loss of 4dB detected across 850nm wavelength band.',
    createdAt: '2026-11-19T14:30:00Z',
    status: 'completed',
    completedAt: '2026-11-21T16:00:00Z',
    attachments: [],
    timeline: [
      { id: 't_18', title: 'Inspection Signed Off', description: 'Connector polished and transmission restored to -0.2dB.', timestamp: '2026-11-21T16:00:00Z', actor: 'business' }
    ]
  }
];

export const SAMPLE_COMMITMENTS: Commitment[] = [
  {
    id: 'COM-8831',
    businessId: 'biz_aster_01',
    customerId: 'cust_01',
    customerName: 'Rahul Sharma',
    linkedRequestId: 'REQ-2026-4401',
    linkedRequestTitle: 'Precision Micro-Soldering on M2 Logic Board',
    title: 'Deliver repaired M2 logic board to Rahul and run boot diagnostic',
    description: 'Complete trace micro-soldering, thermal test, and handover board in anti-static packaging.',
    createdAt: '2026-11-24T11:00:00Z',
    deadline: '2026-11-26T17:30', // Today 5:30 PM!
    originalDeadline: '2026-11-26T17:30',
    status: 'in_progress',
    responsiblePerson: 'Marcus Vance',
    category: 'Repair equipment',
    notes: 'Thesis deadline approaching for Rahul. High priority.',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Commitment Created', timestamp: '2026-11-24T11:00:00Z', actor: 'Marcus Vance' },
      { action: 'Status changed to In Progress', timestamp: '2026-11-25T14:30:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8832',
    businessId: 'biz_aster_01',
    customerId: 'cust_04',
    customerName: 'Maya Chen',
    linkedRequestId: 'REQ-2026-4404',
    linkedRequestTitle: 'Thermal Throttling & Vapor Chamber Acoustic Tuning',
    title: 'Complete acoustic and vapor chamber benchmark report for Maya',
    description: 'Verify noise curve under full 100W GPU stress test and provide thermal log.',
    createdAt: '2026-11-24T14:15:00Z',
    deadline: '2026-11-25T18:00', // Past deadline! AUTOMATICALLY OVERDUE!
    originalDeadline: '2026-11-25T18:00',
    status: 'overdue',
    responsiblePerson: 'Marcus Vance',
    category: 'Complete service',
    notes: 'Copper gasket was backordered 18 hours.',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Commitment Created', timestamp: '2026-11-24T14:15:00Z', actor: 'Marcus Vance' },
      { action: 'Flagged Overdue by System', timestamp: '2026-11-25T18:00:00Z', actor: 'System' }
    ]
  },
  {
    id: 'COM-8833',
    businessId: 'biz_aster_01',
    customerId: 'cust_03',
    customerName: 'Julian Vance',
    linkedRequestId: 'REQ-2026-4403',
    linkedRequestTitle: 'Preamplifier Left Channel Ground Loop & Distortion',
    title: 'Send formal bench diagnostic quotation and parts estimate to Julian',
    description: 'Estimate replacement toroidal transformer and matched Nichicon capacitors.',
    createdAt: '2026-11-25T16:30:00Z',
    deadline: '2026-11-26T18:00', // Today 6:00 PM!
    originalDeadline: '2026-11-26T18:00',
    status: 'captured',
    responsiblePerson: 'Marcus Vance',
    category: 'Send quotation',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Commitment captured', timestamp: '2026-11-25T16:30:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8834',
    businessId: 'biz_aster_01',
    customerId: 'cust_02',
    customerName: 'Clara Sterling',
    linkedRequestId: 'REQ-2026-4402',
    linkedRequestTitle: 'Colorimetric Display Calibration for Cinema Reference Monitor',
    title: 'Pre-warm calibration darkroom and prepare spectral sensor for Clara',
    description: 'Allow monitor warm-up time of 45 minutes prior to 10:00 AM session.',
    createdAt: '2026-11-25T10:00:00Z',
    deadline: '2026-11-27T09:15',
    originalDeadline: '2026-11-27T09:15',
    status: 'captured',
    responsiblePerson: 'Marcus Vance',
    category: 'Complete service',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Commitment logged', timestamp: '2026-11-25T10:00:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8835',
    businessId: 'biz_aster_01',
    customerId: 'cust_05',
    customerName: 'Ethan Cross',
    linkedRequestId: 'REQ-2026-4405',
    linkedRequestTitle: 'Follow-up on Battery Replacement Cycle Degradation',
    title: 'Call OEM vendor rep regarding warranty battery batch #B44-90',
    description: 'Confirm if recall bulletin exists for current cycle degradation reports.',
    createdAt: '2026-11-24T18:30:00Z',
    deadline: '2026-11-25T12:00', // Past deadline! OVERDUE!
    originalDeadline: '2026-11-25T12:00',
    status: 'overdue',
    responsiblePerson: 'Marcus Vance',
    category: 'Call customer',
    notes: 'Vendor phone queue exceeded 45 mins yesterday.',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Commitment created', timestamp: '2026-11-24T18:30:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8836',
    businessId: 'biz_aster_01',
    customerId: 'cust_08',
    customerName: 'Devika Nair',
    linkedRequestId: 'REQ-2026-4408',
    linkedRequestTitle: 'Laboratory Centrifuge Tachometer Sensor Calibration',
    title: 'Call Devika to review calibration protocol specs before bench intake',
    description: 'Clarify maximum G-force and optical rotor reflector specs.',
    createdAt: '2026-11-26T09:45:00Z',
    deadline: '2026-11-26T16:30', // Due today!
    originalDeadline: '2026-11-26T16:30',
    status: 'captured',
    responsiblePerson: 'Marcus Vance',
    category: 'Call customer',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Commitment captured', timestamp: '2026-11-26T09:45:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8837',
    businessId: 'biz_aster_01',
    customerId: 'cust_06',
    customerName: 'Sofia Thorne',
    linkedRequestId: 'REQ-2026-4406',
    linkedRequestTitle: 'Emergency Flash Memory Rescue from Sea-Water Damaged Camera',
    title: 'Handover sealed recovered raw media drive to Sofia',
    description: 'Completed in clean room and validated checksum hashes.',
    createdAt: '2026-11-22T09:00:00Z',
    deadline: '2026-11-23T16:00',
    originalDeadline: '2026-11-23T16:00',
    status: 'completed',
    responsiblePerson: 'Marcus Vance',
    category: 'Deliver product',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Fulfilled on time', timestamp: '2026-11-23T15:30:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8838',
    businessId: 'biz_aster_01',
    customerId: 'cust_07',
    customerName: 'Lucas Meyer',
    linkedRequestId: 'REQ-2026-4407',
    linkedRequestTitle: 'Trackpad Haptic Actuator Realignment',
    title: 'Complete zero-deflection micro alignment and test with Lucas',
    description: 'Verified under digital dial indicator.',
    createdAt: '2026-11-21T12:00:00Z',
    deadline: '2026-11-22T10:00',
    originalDeadline: '2026-11-22T10:00',
    status: 'completed',
    responsiblePerson: 'Marcus Vance',
    category: 'Repair equipment',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Fulfilled on time', timestamp: '2026-11-22T09:15:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8839',
    businessId: 'biz_aster_01',
    customerId: 'cust_02',
    customerName: 'Clara Sterling',
    linkedRequestId: 'REQ-2026-4411',
    linkedRequestTitle: 'Thunderbolt 4 Port Micro-Soldering on Audio Interface',
    title: 'Reinforce chassis mount with aerospace epoxy',
    description: 'Provide 12-month structural integrity promise to Clara.',
    createdAt: '2026-11-18T11:00:00Z',
    deadline: '2026-11-20T18:00',
    originalDeadline: '2026-11-20T18:00',
    status: 'completed',
    responsiblePerson: 'Marcus Vance',
    category: 'Repair equipment',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Fulfilled and signed off', timestamp: '2026-11-20T17:00:00Z', actor: 'Marcus Vance' }
    ]
  },
  {
    id: 'COM-8840',
    businessId: 'biz_aster_01',
    customerId: 'cust_08',
    customerName: 'Devika Nair',
    title: 'Send certificate of NIST optical calibration alignment',
    description: 'Formal digital calibration certificate with traceability serials.',
    createdAt: '2026-11-20T10:00:00Z',
    deadline: '2026-11-28T17:00',
    originalDeadline: '2026-11-28T17:00',
    status: 'captured',
    responsiblePerson: 'Marcus Vance',
    category: 'Complete service',
    rescheduleCount: 0,
    rescheduleHistory: [],
    activityHistory: [
      { action: 'Created in advance', timestamp: '2026-11-20T10:00:00Z', actor: 'Marcus Vance' }
    ]
  }
];

export const SAMPLE_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt_101',
    customerId: 'cust_01',
    customerName: 'Rahul Sharma',
    customerPhone: '+1 (555) 491-0021',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    serviceId: 'srv_soldering',
    serviceName: 'Logic Board Micro-Soldering',
    date: '2026-11-26', // Today!
    startTime: '14:30',
    endTime: '16:30',
    status: 'in_progress',
    bookingTimestamp: '2026-11-24T10:15:00Z',
    notes: 'Final verification and bench testing.'
  },
  {
    id: 'apt_102',
    customerId: 'cust_02',
    customerName: 'Clara Sterling',
    customerPhone: '+1 (555) 602-9988',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    serviceId: 'srv_display',
    serviceName: 'Retina Display & Panel Calibration',
    date: '2026-11-27', // Tomorrow
    startTime: '10:00',
    endTime: '11:00',
    status: 'confirmed',
    bookingTimestamp: '2026-11-25T09:00:00Z',
    notes: 'Customer attending in person with reference files.'
  },
  {
    id: 'apt_103',
    customerId: 'cust_03',
    customerName: 'Julian Vance',
    customerPhone: '+1 (555) 819-3320',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    serviceId: 'srv_diag',
    serviceName: 'Diagnostic & Optical Inspection',
    date: '2026-11-27',
    startTime: '14:00',
    endTime: '14:45',
    status: 'confirmed',
    bookingTimestamp: '2026-11-25T16:25:00Z'
  },
  {
    id: 'apt_104',
    customerId: 'cust_08',
    customerName: 'Devika Nair',
    customerPhone: '+1 (555) 880-6644',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    serviceId: 'srv_diag',
    serviceName: 'Diagnostic & Optical Inspection',
    date: '2026-11-28',
    startTime: '11:30',
    endTime: '12:15',
    status: 'confirmed',
    bookingTimestamp: '2026-11-26T09:35:00Z'
  },
  {
    id: 'apt_105',
    customerId: 'cust_04',
    customerName: 'Maya Chen',
    customerPhone: '+1 (555) 304-7711',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    serviceId: 'srv_thermal',
    serviceName: 'Thermal Overhaul & Acoustic Tune',
    date: '2026-11-29',
    startTime: '15:00',
    endTime: '16:00',
    status: 'confirmed',
    bookingTimestamp: '2026-11-26T11:00:00Z'
  },
  {
    id: 'apt_106',
    customerId: 'cust_05',
    customerName: 'Ethan Cross',
    customerPhone: '+1 (555) 991-4402',
    businessId: 'biz_aster_01',
    businessName: 'Aster Repair Studio',
    serviceId: 'srv_diag',
    serviceName: 'Diagnostic & Optical Inspection',
    date: '2026-11-30',
    startTime: '16:30',
    endTime: '17:15',
    status: 'confirmed',
    bookingTimestamp: '2026-11-26T12:00:00Z'
  }
];

export const SAMPLE_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    userId: 'user_owner_01',
    role: 'business',
    type: 'new_request',
    title: 'New Service Request Lodged',
    description: 'Devika Nair (Biogen Labs) submitted a precision tachometer sensor diagnostic request.',
    relatedEntity: { type: 'request', id: 'REQ-2026-4408' },
    createdAt: '2026-11-26T09:30:00Z',
    read: false
  },
  {
    id: 'notif_2',
    userId: 'user_owner_01',
    role: 'business',
    type: 'overdue',
    title: 'Commitment Overdue: Maya Chen',
    description: 'Acoustic and vapor benchmark report passed deadline (Nov 25, 18:00). Action required.',
    relatedEntity: { type: 'commitment', id: 'COM-8832' },
    createdAt: '2026-11-25T18:05:00Z',
    read: false
  },
  {
    id: 'notif_3',
    userId: 'user_owner_01',
    role: 'business',
    type: 'deadline',
    title: 'Deadline Approaching: Rahul Sharma',
    description: 'Deliver repaired M2 logic board commitment is due today at 5:30 PM.',
    relatedEntity: { type: 'commitment', id: 'COM-8831' },
    createdAt: '2026-11-26T14:00:00Z',
    read: false
  },
  {
    id: 'notif_4',
    userId: 'user_cust_01',
    role: 'customer',
    type: 'completion_verification',
    title: 'Completion Verification Code Available',
    description: 'Aster Repair Studio has completed bench micro-soldering on your M2 board. Your 6-digit handover OTP is ready.',
    relatedEntity: { type: 'request', id: 'REQ-2026-4401' },
    createdAt: '2026-11-26T15:45:00Z',
    read: false
  },
  {
    id: 'notif_5',
    userId: 'user_owner_01',
    role: 'business',
    type: 'appointment',
    title: 'Upcoming Appointment Confirmed',
    description: 'Clara Sterling booked Retina Display & Panel Calibration for tomorrow at 10:00 AM.',
    relatedEntity: { type: 'appointment', id: 'apt_102' },
    createdAt: '2026-11-25T09:05:00Z',
    read: true
  }
];

export const DEMO_USERS: Record<string, User> = {
  business: {
    id: 'user_owner_01',
    name: 'Marcus Vance',
    email: 'marcus@asterstudio.io',
    phone: '+1 (555) 382-9011',
    role: 'business',
    businessId: 'biz_aster_01',
    createdAt: '2026-01-15T08:00:00Z'
  },
  customer_student: {
    id: 'user_cust_01',
    name: 'Rahul Sharma',
    email: 'rahul.s@apextech.edu',
    phone: '+1 (555) 491-0021',
    role: 'customer',
    customerType: 'student',
    studentDetails: {
      college: 'Institute of Advanced Computing',
      hostel: 'Verdant Hall North',
      room: 'B-304',
      city: 'Metropolis'
    },
    city: 'Metropolis',
    createdAt: '2026-02-10T11:00:00Z'
  },
  customer_general: {
    id: 'user_cust_02',
    name: 'Clara Sterling',
    email: 'clara.sterling@monolith.design',
    phone: '+1 (555) 602-9988',
    role: 'customer',
    customerType: 'general',
    city: 'Metropolis',
    createdAt: '2026-03-01T09:30:00Z'
  }
};
