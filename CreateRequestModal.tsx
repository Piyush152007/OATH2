import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Business, RequestItem, User, RequestAttachment } from '../../types';
import { storage } from '../../services/storage';
import { Calendar, Upload, File, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface CreateRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  preselectedBusinessId?: string;
  defaultPathway?: 'general_issue' | 'scheduled_service';
  onRequestCreated: (req: RequestItem) => void;
}

const CATEGORIES = [
  'Repair',
  'General complaint',
  'Product issue',
  'Warranty',
  'Hostel/facility',
  'Scheduled service',
  'Refund',
  'Other'
];

export const CreateRequestModal: React.FC<CreateRequestModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  preselectedBusinessId,
  defaultPathway = 'general_issue',
  onRequestCreated
}) => {
  const businesses = storage.getBusinesses();
  const [selectedBizId, setSelectedBizId] = useState(preselectedBusinessId || businesses[0]?.id || '');
  const [pathway, setPathway] = useState<'general_issue' | 'scheduled_service'>(defaultPathway);

  // Common Fields
  const [category, setCategory] = useState(
    currentUser.customerType === 'student' ? 'Hostel/facility' : 'Repair'
  );
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');

  // Path A: Attachments
  const [attachments, setAttachments] = useState<RequestAttachment[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Path B: Appointment Scheduling
  const selectedBusiness = storage.getBusinessById(selectedBizId);
  const [selectedServiceId, setSelectedServiceId] = useState(
    selectedBusiness?.services[0]?.id || ''
  );
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Calculate live available slots for the selected date and service
  const selectedService = selectedBusiness?.services.find((s) => s.id === selectedServiceId);
  const availableSlots = selectedBusiness
    ? storage.getAvailableSlots(
        selectedBusiness.id,
        selectedDate,
        selectedService?.durationMinutes || 60
      )
    : [];

  const handleSimulatedFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setTimeout(() => {
      const newAtts: RequestAttachment[] = Array.from(files).map((f, i) => ({
        id: 'att_' + Date.now() + '_' + i,
        name: f.name,
        size: (f.size / (1024 * 1024)).toFixed(2) + ' MB',
        type: f.type || 'document',
        url: '#'
      }));
      setAttachments([...attachments, ...newAtts]);
      setIsUploading(false);
    }, 400);
  };

  const removeAttachment = (id: string) => {
    setAttachments(attachments.filter((a) => a.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedBizId) return setError('Please select a business.');
    if (!title.trim()) return setError('Please enter a title for your request.');
    if (!description.trim()) return setError('Please describe the problem.');

    if (pathway === 'scheduled_service') {
      if (!selectedSlot) return setError('Please select an available time slot.');
    }

    const business = storage.getBusinessById(selectedBizId);
    if (!business) return;

    const requestId = 'REQ-2026-' + Math.floor(1000 + Math.random() * 9000);

    const newRequest: RequestItem = {
      id: requestId,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      customerEmail: currentUser.email,
      customerType: currentUser.customerType || 'general',
      businessId: business.id,
      businessName: business.name,
      businessOathId: business.oathId,
      type: pathway,
      category,
      title: title.trim(),
      description: description.trim(),
      incidentDate: incidentDate || undefined,
      referenceNumber: referenceNumber.trim() || undefined,
      attachments,
      createdAt: new Date().toISOString(),
      status: pathway === 'scheduled_service' ? 'accepted' : 'new',
      appointment:
        pathway === 'scheduled_service' && selectedService
          ? {
              date: selectedDate,
              time: selectedSlot,
              serviceId: selectedService.id,
              serviceName: selectedService.name,
              duration: selectedService.durationMinutes
            }
          : undefined,
      timeline: [
        {
          id: 'tl_' + Date.now(),
          title: pathway === 'scheduled_service' ? 'Appointment Scheduled' : 'Request Lodged',
          description:
            pathway === 'scheduled_service'
              ? `Slot booked for ${selectedDate} at ${selectedSlot}.`
              : 'Customer submitted issue report. Awaiting business review.',
          timestamp: new Date().toISOString(),
          actor: 'customer'
        }
      ]
    };

    // If scheduled service, also reserve the appointment in storage
    if (pathway === 'scheduled_service' && selectedService) {
      storage.saveAppointment({
        id: 'apt_' + Date.now(),
        customerId: currentUser.id,
        customerName: currentUser.name,
        customerPhone: currentUser.phone,
        businessId: business.id,
        businessName: business.name,
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        date: selectedDate,
        startTime: selectedSlot,
        endTime: calculateEndTime(selectedSlot, selectedService.durationMinutes),
        status: 'confirmed',
        bookingTimestamp: new Date().toISOString(),
        notes: `Linked to request ${requestId}: ${title}`
      });
    }

    storage.saveRequest(newRequest);

    // Notify business
    storage.addNotification({
      id: 'notif_' + Date.now(),
      userId: business.owner,
      role: 'business',
      type: pathway === 'scheduled_service' ? 'appointment' : 'new_request',
      title: pathway === 'scheduled_service' ? 'New Service Booking' : 'New Request Lodged',
      description: `${currentUser.name} submitted: "${title}".`,
      relatedEntity: { type: 'request', id: requestId },
      createdAt: new Date().toISOString(),
      read: false
    });

    onRequestCreated(newRequest);
    onClose();
  };

  const calculateEndTime = (start: string, durationMins: number) => {
    const [h, m] = start.split(':').map(Number);
    const total = h * 60 + m + durationMins;
    const endH = Math.floor(total / 60);
    const endM = total % 60;
    return `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Start a Request"
      subtitle="Select a pathway to submit an issue or reserve a dedicated service slot."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Pathway Tabs */}
        <div className="grid grid-cols-2 gap-3 p-1 rounded-xl bg-warm-stone/50 border border-white/10 text-xs">
          <button
            type="button"
            onClick={() => setPathway('general_issue')}
            className={`p-3 rounded-lg text-left transition-all ${
              pathway === 'general_issue'
                ? 'bg-champagne/15 border-champagne/50 text-champagne border font-medium'
                : 'text-porcelain-dark hover:text-porcelain border border-transparent'
            }`}
          >
            <div className="font-serif text-sm font-normal text-porcelain">
              Path A: General Issue / Complaint
            </div>
            <div className="text-[11px] text-porcelain-dark mt-0.5">
              Defects, refunds, hostel maintenance, warranty claims.
            </div>
          </button>
          <button
            type="button"
            onClick={() => setPathway('scheduled_service')}
            className={`p-3 rounded-lg text-left transition-all ${
              pathway === 'scheduled_service'
                ? 'bg-champagne/15 border-champagne/50 text-champagne border font-medium'
                : 'text-porcelain-dark hover:text-porcelain border border-transparent'
            }`}
          >
            <div className="font-serif text-sm font-normal text-porcelain">
              Path B: Scheduled Service / Appointment
            </div>
            <div className="text-[11px] text-porcelain-dark mt-0.5">
              Hardware repair, lab calibration, on-site inspection.
            </div>
          </button>
        </div>

        {/* Business Selector */}
        <Select
          label="Target Business or Facility"
          value={selectedBizId}
          onChange={(e) => setSelectedBizId(e.target.value)}
          options={businesses.map((b) => ({
            value: b.id,
            label: `${b.name} (${b.oathId}) — ${b.category}`
          }))}
        />

        {/* If Pathway B: Select Service & Visual Slot Picker */}
        {pathway === 'scheduled_service' && selectedBusiness && (
          <div className="p-4 rounded-xl bg-warm-stone/30 border border-white/10 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-champagne flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Service &amp; Time Slot Selection</span>
            </div>

            <Select
              label="Select Desired Service"
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              options={selectedBusiness.services.map((s) => ({
                value: s.id,
                label: `${s.name} (${s.durationMinutes} mins${s.price ? ` • ${s.price}` : ''})`
              }))}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Appointment Date"
                type="date"
                value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedSlot('');
                }}
              />
              <div>
                <label className="block text-xs uppercase tracking-wider text-porcelain-muted font-medium mb-1.5">
                  Available Slots ({availableSlots.filter((s) => s.available).length} Open)
                </label>
                {availableSlots.length === 0 ? (
                  <div className="text-xs text-terracotta p-2.5 rounded bg-terracotta/10 border border-terracotta/20 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Closed or no slots available on this date.</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 max-h-36 overflow-y-auto p-1 bg-warm-black rounded-lg border border-white/10">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`px-2 py-1.5 rounded text-xs font-mono transition-all ${
                          selectedSlot === slot.time
                            ? 'bg-champagne text-obsidian font-bold shadow-sm'
                            : slot.available
                            ? 'bg-warm-stone/60 text-porcelain hover:bg-white/10 border border-white/5'
                            : 'bg-white/[0.02] text-porcelain-dark/30 line-through cursor-not-allowed'
                        }`}
                        title={slot.reason || 'Available'}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={CATEGORIES.map((c) => ({ value: c, label: c }))}
          />
          <Input
            label="Order / Invoice / Room Ref (Optional)"
            placeholder="e.g. INV-9021 or Room B-304"
            value={referenceNumber}
            onChange={(e) => setReferenceNumber(e.target.value)}
          />
        </div>

        <Input
          label="Request Title"
          placeholder="e.g. M2 Logic Board Micro-Soldering or Faucet leak in B-304"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Textarea
          label="Detailed Description & Symptoms"
          placeholder="Describe exactly what happened, warning indicators, or specific timeline expectations..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          required
        />

        {/* Proof & Attachments Upload Section */}
        <div className="space-y-2">
          <label className="block text-xs uppercase tracking-wider text-porcelain-muted font-medium">
            Supporting Evidence &amp; Proof (Invoices, Photos, Receipts)
          </label>
          <div className="p-4 rounded-xl border border-dashed border-white/15 bg-warm-stone/20 hover:border-champagne/40 transition-colors text-center">
            <Upload className="w-5 h-5 text-champagne mx-auto mb-2" />
            <label className="cursor-pointer text-xs text-porcelain-muted hover:text-porcelain font-sans">
              <span className="text-champagne font-medium underline">Click to upload files</span> or drag &amp; drop
              <input
                type="file"
                multiple
                onChange={handleSimulatedFileUpload}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx,.txt"
              />
            </label>
            <p className="text-[11px] text-porcelain-dark mt-1 font-mono">
              PDF, JPG, PNG, DOC (Simulated secure client upload)
            </p>
          </div>

          {/* Attachment Chips */}
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {attachments.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-warm-stone/50 border border-white/10 text-xs font-mono text-porcelain"
                >
                  <File className="w-3.5 h-3.5 text-champagne" />
                  <span className="truncate max-w-[150px]">{att.name}</span>
                  <span className="text-[10px] text-porcelain-dark">({att.size})</span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(att.id)}
                    className="text-porcelain-dark hover:text-terracotta ml-1"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {error && (
          <div className="p-3 rounded bg-terracotta/10 border border-terracotta/30 text-terracotta text-xs font-sans">
            {error}
          </div>
        )}

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="champagne"
            type="submit"
            icon={<CheckCircle2 className="w-4 h-4" />}
            loading={isUploading}
          >
            {pathway === 'scheduled_service' ? 'Confirm Booking & Lodge' : 'Submit Request'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
