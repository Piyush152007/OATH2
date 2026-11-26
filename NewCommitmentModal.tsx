import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Commitment, Customer, RequestItem } from '../../types';
import { storage } from '../../services/storage';
import { Sparkles, Check, Clock, User, FileText } from 'lucide-react';

interface NewCommitmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  businessId: string;
  customers: Customer[];
  activeRequests: RequestItem[];
  onCommitmentCreated: (commitment: Commitment) => void;
}

const COMMITMENT_CATEGORIES = [
  'Deliver product',
  'Repair equipment',
  'Refund',
  'Call customer',
  'Send quotation',
  'Replace item',
  'Complete service',
  'Diagnostic inspection',
  'Other custom promise'
];

export const NewCommitmentModal: React.FC<NewCommitmentModalProps> = ({
  isOpen,
  onClose,
  businessId,
  customers,
  activeRequests,
  onCommitmentCreated
}) => {
  // Quick capture natural language prompt
  const [quickCapture, setQuickCapture] = useState('');

  // Structured fields
  const [title, setTitle] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [linkedRequestId, setLinkedRequestId] = useState('');
  const [deadline, setDeadline] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(17, 0, 0, 0);
    return tomorrow.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
  });
  const [category, setCategory] = useState(COMMITMENT_CATEGORIES[0]);
  const [responsiblePerson, setResponsiblePerson] = useState('Marcus Vance');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Quick NLP parser helper (local regex pattern matching, no external AI requirement)
  const handleParseQuickCapture = () => {
    if (!quickCapture.trim()) return;

    setTitle(quickCapture.trim());

    // Try detecting customer name
    const lower = quickCapture.toLowerCase();
    const matchedCustomer = customers.find((c) => lower.includes(c.name.toLowerCase().split(' ')[0]));
    if (matchedCustomer) {
      setSelectedCustomerId(matchedCustomer.id);
    }

    // Try detecting category
    if (lower.includes('deliver')) setCategory('Deliver product');
    else if (lower.includes('repair') || lower.includes('solder')) setCategory('Repair equipment');
    else if (lower.includes('call') || lower.includes('phone')) setCategory('Call customer');
    else if (lower.includes('quote') || lower.includes('estimate')) setCategory('Send quotation');
    else if (lower.includes('refund')) setCategory('Refund');

    // Try detecting time/day
    if (lower.includes('tomorrow')) {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      if (lower.includes('5 pm') || lower.includes('17:00')) d.setHours(17, 0);
      else if (lower.includes('12 pm') || lower.includes('noon')) d.setHours(12, 0);
      else d.setHours(18, 0);
      setDeadline(d.toISOString().slice(0, 16));
    } else if (lower.includes('today')) {
      const d = new Date();
      d.setHours(18, 0);
      setDeadline(d.toISOString().slice(0, 16));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) return setError('Please enter a commitment title.');
    if (!selectedCustomerId) return setError('Please select a customer.');
    if (!deadline) return setError('Please specify a binding deadline.');

    const customer = storage.getCustomerById(selectedCustomerId);
    if (!customer) return setError('Customer not found.');

    const linkedRequest = linkedRequestId ? storage.getRequestById(linkedRequestId) : undefined;
    const commId = 'COM-' + Math.floor(1000 + Math.random() * 9000);

    const newComm: Commitment = {
      id: commId,
      businessId,
      customerId: customer.id,
      customerName: customer.name,
      linkedRequestId: linkedRequest?.id,
      linkedRequestTitle: linkedRequest?.title,
      title: title.trim(),
      deadline,
      originalDeadline: deadline,
      status: 'captured',
      responsiblePerson: responsiblePerson.trim() || 'Marcus Vance',
      category,
      notes: notes.trim() || undefined,
      rescheduleCount: 0,
      rescheduleHistory: [],
      createdAt: new Date().toISOString(),
      activityHistory: [
        {
          action: 'Commitment Captured',
          timestamp: new Date().toISOString(),
          actor: responsiblePerson
        }
      ]
    };

    storage.saveCommitment(newComm);

    // Notify customer
    storage.addNotification({
      id: 'notif_' + Date.now(),
      userId: customer.id,
      role: 'customer',
      type: 'customer_update',
      title: 'New Service Promise Captured',
      description: `Marcus Vance committed: "${title.trim()}" by ${deadline.replace('T', ' ')}.`,
      relatedEntity: { type: 'commitment', id: commId },
      createdAt: new Date().toISOString(),
      read: false
    });

    onCommitmentCreated(newComm);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Capture a Commitment"
      subtitle="When you make a promise to a customer, OATH records it and tracks accountability."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Quick Capture Input */}
        <div className="p-4 rounded-xl bg-warm-stone/40 border border-white/10 space-y-2">
          <label className="block text-xs uppercase font-mono tracking-wider text-champagne">
            What did you promise? (Quick Entry)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={quickCapture}
              onChange={(e) => setQuickCapture(e.target.value)}
              placeholder="e.g. Deliver repaired laptop to Rahul tomorrow by 5 PM"
              className="flex-1 bg-warm-black text-sm text-porcelain placeholder-porcelain-dark border border-white/10 rounded-lg px-3.5 py-2 focus:outline-none focus:ring-1 focus:ring-champagne/40 font-sans"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleParseQuickCapture}
              icon={<Sparkles className="w-3.5 h-3.5 text-champagne" />}
            >
              Parse
            </Button>
          </div>
          <p className="text-[11px] text-porcelain-dark font-sans">
            You can type natural language or fill out the confirmed details below.
          </p>
        </div>

        {/* Commitment Title */}
        <Input
          label="Commitment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Deliver repaired M2 logic board to Rahul and run boot diagnostic"
          required
        />

        {/* Customer & Linked Request Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Customer"
            value={selectedCustomerId}
            onChange={(e) => setSelectedCustomerId(e.target.value)}
            options={customers.map((c) => ({
              value: c.id,
              label: `${c.name} (${c.type})`
            }))}
          />

          <Select
            label="Linked Request (Optional)"
            value={linkedRequestId}
            onChange={(e) => setLinkedRequestId(e.target.value)}
            options={[
              { value: '', label: 'None (Standalone commitment)' },
              ...activeRequests.map((r) => ({
                value: r.id,
                label: `${r.id}: ${r.title.slice(0, 30)}...`
              }))
            ]}
          />
        </div>

        {/* Deadline & Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Binding Deadline (Date & Time)"
            type="datetime-local"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
            isMono
          />

          <Select
            label="Promise Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={COMMITMENT_CATEGORIES.map((c) => ({ value: c, label: c }))}
          />
        </div>

        {/* Responsible Person */}
        <Input
          label="Responsible Person"
          value={responsiblePerson}
          onChange={(e) => setResponsiblePerson(e.target.value)}
          placeholder="e.g. Marcus Vance"
          required
        />

        {/* Notes */}
        <Textarea
          label="Internal Notes & Conditions (Optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Customer has high workstation dependency; replacement vapor chamber already confirmed."
          rows={2}
        />

        {error && (
          <div className="p-3 rounded bg-terracotta/10 border border-terracotta/30 text-terracotta text-xs font-sans">
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="champagne"
            type="submit"
            icon={<Check className="w-4 h-4" />}
          >
            Record Commitment
          </Button>
        </div>
      </form>
    </Modal>
  );
};
