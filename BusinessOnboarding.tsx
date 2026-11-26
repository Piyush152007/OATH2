import React, { useState } from 'react';
import { User, Business, BusinessService, WorkingHours, AvailabilityConfig } from '../../types';
import { storage } from '../../services/storage';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { OathArc } from '../../components/ui/OathArc';
import { ArrowRight, ArrowLeft, Check, Plus, Trash2, Calendar, Clock } from 'lucide-react';

interface BusinessOnboardingProps {
  currentUser: User;
  onComplete: (business: Business) => void;
}

const CATEGORIES = [
  'Electronics & Precision Repair',
  'Hostel & Campus Accommodation',
  'Retail & Specialty Goods',
  'Home & Architecture Services',
  'Education & Training',
  'Healthcare & Diagnostics',
  'Hospitality & Dining',
  'Automotive & Fleet',
  'Maintenance & Facilities',
  'Other Professional Service'
];

export const BusinessOnboarding: React.FC<BusinessOnboardingProps> = ({
  currentUser,
  onComplete
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Identity
  const [businessName, setBusinessName] = useState('Aster Repair Studio');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [ownerName, setOwnerName] = useState(currentUser.name || 'Marcus Vance');
  const [phone, setPhone] = useState(currentUser.phone || '+1 (555) 382-9011');
  const [email, setEmail] = useState(currentUser.email || 'marcus@asterstudio.io');
  const [oathId] = useState(() => 'OATH-' + Math.random().toString(36).substring(2, 5).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000));

  // Step 2: Details
  const [description, setDescription] = useState(
    'Specialized diagnostics, component-level micro-soldering, and certified hardware restoration.'
  );
  const [address, setAddress] = useState('404 Stone Arch Pavilion, Central Promenade');
  const [city, setCity] = useState('Metropolis');
  const [openTime, setOpenTime] = useState('09:00');
  const [closeTime, setCloseTime] = useState('18:00');
  const [operatingDays, setOperatingDays] = useState<string[]>([
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat'
  ]);

  // Step 3: Services
  const [services, setServices] = useState<BusinessService[]>([
    {
      id: 'srv_1',
      name: 'Diagnostic & Optical Inspection',
      description: 'Microscopic circuit trace inspection and power rail analysis.',
      durationMinutes: 45,
      requiresBooking: true,
      price: '$45'
    },
    {
      id: 'srv_2',
      name: 'Logic Board Micro-Soldering',
      description: 'Component-level trace reconstruction and capacitor replacement.',
      durationMinutes: 120,
      requiresBooking: true,
      price: '$220'
    }
  ]);
  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceDesc, setNewServiceDesc] = useState('');
  const [newServiceDuration, setNewServiceDuration] = useState('60');
  const [newServicePrice, setNewServicePrice] = useState('$100');

  // Step 4: Availability
  const [slotDuration, setSlotDuration] = useState('60');
  const [bufferTime, setBufferTime] = useState('15');
  const [capacityPerSlot, setCapacityPerSlot] = useState('1');
  const [breakStart, setBreakStart] = useState('13:00');
  const [breakEnd, setBreakEnd] = useState('14:00');

  const toggleDay = (day: string) => {
    if (operatingDays.includes(day)) {
      if (operatingDays.length > 1) {
        setOperatingDays(operatingDays.filter((d) => d !== day));
      }
    } else {
      setOperatingDays([...operatingDays, day]);
    }
  };

  const handleAddService = () => {
    if (!newServiceName.trim()) return;
    setServices([
      ...services,
      {
        id: 'srv_' + Date.now(),
        name: newServiceName.trim(),
        description: newServiceDesc.trim() || 'Custom professional service.',
        durationMinutes: parseInt(newServiceDuration) || 60,
        requiresBooking: true,
        price: newServicePrice.trim() || 'Quote upon inspection'
      }
    ]);
    setNewServiceName('');
    setNewServiceDesc('');
  };

  const handleRemoveService = (id: string) => {
    setServices(services.filter((s) => s.id !== id));
  };

  const handleFinish = () => {
    const workingHours: WorkingHours = {
      open: openTime,
      close: closeTime,
      operatingDays
    };

    const availability: AvailabilityConfig = {
      slotDurationMinutes: parseInt(slotDuration) || 60,
      bufferMinutes: parseInt(bufferTime) || 15,
      capacityPerSlot: parseInt(capacityPerSlot) || 1,
      breaks: [{ start: breakStart, end: breakEnd, label: 'Midday Intermission' }],
      blockedDates: [],
      blockedSlots: []
    };

    const newBusiness: Business = {
      id: 'biz_' + Date.now(),
      oathId,
      name: businessName,
      category,
      owner: ownerName,
      description,
      address,
      city,
      contact: phone,
      email,
      services,
      workingHours,
      availability,
      createdAt: new Date().toISOString()
    };

    storage.saveBusiness(newBusiness);

    // Link user to business
    const updatedUser: User = {
      ...currentUser,
      businessId: newBusiness.id
    };
    storage.setCurrentUser(updatedUser);

    onComplete(newBusiness);
  };

  return (
    <div className="min-h-screen bg-obsidian-pure flex flex-col justify-center items-center p-6 selection:bg-champagne/30">
      <div className="w-full max-w-2xl bg-warm-black border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        {/* Top luminous accent */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-sage/50 to-transparent" />

        {/* Header with Step Tracker */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <OathArc status="in_progress" size="md" />
            <div>
              <h2 className="font-serif text-2xl font-normal text-porcelain">
                Business Onboarding
              </h2>
              <p className="text-xs text-porcelain-dark font-mono">
                Step {step} of 4 • {step === 1 ? 'Identity & OATH ID' : step === 2 ? 'Studio Details' : step === 3 ? 'Services Catalog' : 'Availability Scheduler'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-5 h-1.5 rounded-full transition-colors ${
                  step >= s ? 'bg-sage' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: IDENTITY */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-warm-stone/40 border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase font-mono tracking-wider text-sage">
                  Generated OATH Business ID
                </div>
                <div className="font-mono text-lg font-bold text-porcelain tracking-wider mt-0.5">
                  {oathId}
                </div>
              </div>
              <span className="text-xs text-porcelain-dark font-serif italic">
                Customers discover you using this ID
              </span>
            </div>

            <Input
              label="Business / Studio Name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
            />

            <Select
              label="Primary Business Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={CATEGORIES.map((c) => ({ value: c, label: c }))}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Owner / Managing Principal"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                required
              />
              <Input
                label="Contact Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <Input
              label="Official Contact Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="flex justify-end pt-4">
              <Button
                variant="sage"
                onClick={() => setStep(2)}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Continue to Details
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: DETAILS */}
        {step === 2 && (
          <div className="space-y-4">
            <Textarea
              label="Business Overview & Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <Input
                  label="Physical Address / Suite"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 404 Stone Arch Pavilion"
                  required
                />
              </div>
              <div>
                <Input
                  label="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-porcelain-muted font-medium mb-2">
                Operating Days
              </label>
              <div className="flex flex-wrap gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      operatingDays.includes(day)
                        ? 'bg-sage/20 border-sage text-sage font-bold border'
                        : 'bg-warm-stone/40 border-white/10 text-porcelain-dark border hover:border-white/20'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Opening Time"
                type="time"
                value={openTime}
                onChange={(e) => setOpenTime(e.target.value)}
              />
              <Input
                label="Closing Time"
                type="time"
                value={closeTime}
                onChange={(e) => setCloseTime(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <Button
                variant="sage"
                onClick={() => setStep(3)}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Configure Services
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: SERVICES */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl text-porcelain mb-1">Service Catalog</h3>
              <p className="text-xs text-porcelain-dark">
                Services can be booked as appointments or selected for repair requests.
              </p>
            </div>

            {/* Existing Services List */}
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="p-3 rounded-lg bg-warm-stone/40 border border-white/10 flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-medium text-porcelain">{srv.name}</div>
                    <div className="text-[11px] text-porcelain-dark flex items-center gap-2 mt-0.5">
                      <span>{srv.durationMinutes} mins</span>
                      <span>•</span>
                      <span className="font-mono text-champagne">{srv.price || 'Free'}</span>
                    </div>
                  </div>
                  {services.length > 1 && (
                    <button
                      onClick={() => handleRemoveService(srv.id)}
                      className="text-porcelain-dark hover:text-terracotta p-1"
                      aria-label="Remove service"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Add Service */}
            <div className="p-4 rounded-xl bg-warm-stone/30 border border-white/10 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-sage flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                <span>Add another service</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="Service Name (e.g. Panel Calibration)"
                  value={newServiceName}
                  onChange={(e) => setNewServiceName(e.target.value)}
                />
                <Input
                  placeholder="Price (e.g. $140 or Free)"
                  value={newServicePrice}
                  onChange={(e) => setNewServicePrice(e.target.value)}
                />
              </div>
              <div className="flex gap-3">
                <div className="w-36">
                  <Input
                    placeholder="Duration (mins)"
                    type="number"
                    value={newServiceDuration}
                    onChange={(e) => setNewServiceDuration(e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <Input
                    placeholder="Brief description..."
                    value={newServiceDesc}
                    onChange={(e) => setNewServiceDesc(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="sm" onClick={handleAddService} className="mt-auto">
                  Add
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <Button
                variant="outline"
                onClick={() => setStep(2)}
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <Button
                variant="sage"
                onClick={() => setStep(4)}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Set Availability
              </Button>
            </div>
          </div>
        )}

        {/* STEP 4: AVAILABILITY */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl text-porcelain mb-1">
                Visual Availability &amp; Capacity
              </h3>
              <p className="text-xs text-porcelain-dark">
                Control slot duration, booking capacity, and midday intermissions to prevent overbooking.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Input
                label="Slot Duration (mins)"
                type="number"
                value={slotDuration}
                onChange={(e) => setSlotDuration(e.target.value)}
              />
              <Input
                label="Buffer Time (mins)"
                type="number"
                value={bufferTime}
                onChange={(e) => setBufferTime(e.target.value)}
              />
              <Input
                label="Capacity per Slot"
                type="number"
                min="1"
                max="5"
                value={capacityPerSlot}
                onChange={(e) => setCapacityPerSlot(e.target.value)}
              />
            </div>

            <div className="p-4 rounded-xl bg-warm-stone/40 border border-white/10 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-champagne flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Intermission / Lunch Break (No bookings allowed)</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Break Start"
                  type="time"
                  value={breakStart}
                  onChange={(e) => setBreakStart(e.target.value)}
                />
                <Input
                  label="Break End"
                  type="time"
                  value={breakEnd}
                  onChange={(e) => setBreakEnd(e.target.value)}
                />
              </div>
            </div>

            {/* Visual Schedule Preview */}
            <div className="p-4 rounded-xl bg-warm-stone/20 border border-white/5 space-y-2">
              <div className="text-[11px] font-mono text-porcelain-dark flex items-center justify-between">
                <span>Visual Daily Schedule Preview</span>
                <span className="text-sage">{operatingDays.join(', ')}</span>
              </div>
              <div className="h-6 w-full rounded-md bg-warm-stone/60 overflow-hidden flex border border-white/10 text-[10px] font-mono">
                <div className="bg-sage/20 border-r border-sage/40 flex items-center justify-center text-sage" style={{ width: '40%' }}>
                  Morning ({openTime} - {breakStart})
                </div>
                <div className="bg-terracotta/20 border-r border-terracotta/40 flex items-center justify-center text-terracotta" style={{ width: '15%' }}>
                  Break
                </div>
                <div className="bg-sage/20 flex items-center justify-center text-sage" style={{ width: '45%' }}>
                  Afternoon ({breakEnd} - {closeTime})
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <Button
                variant="outline"
                onClick={() => setStep(3)}
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <Button
                variant="sage"
                onClick={handleFinish}
                icon={<Check className="w-4 h-4" />}
                iconPosition="right"
              >
                Launch Business Studio
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
