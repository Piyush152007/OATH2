import React, { useState } from 'react';
import { Drawer } from '../../components/ui/Drawer';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { OathArc } from '../../components/ui/OathArc';
import { Commitment } from '../../types';
import { storage } from '../../services/storage';
import {
  Clock,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  User,
  FileText,
  RotateCcw,
  Send,
  XCircle,
  Play
} from 'lucide-react';
import { Input, Textarea } from '../../components/ui/Input';

interface CommitmentDetailDrawerProps {
  commitment: Commitment | null;
  isOpen: boolean;
  onClose: () => void;
  onCommitmentUpdated: (updated: Commitment) => void;
}

export const CommitmentDetailDrawer: React.FC<CommitmentDetailDrawerProps> = ({
  commitment,
  isOpen,
  onClose,
  onCommitmentUpdated
}) => {
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [newDeadline, setNewDeadline] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [isSendingUpdate, setIsSendingUpdate] = useState(false);
  const [customerUpdateMessage, setCustomerUpdateMessage] = useState('');

  if (!commitment) return null;

  const isOverdue = commitment.status === 'overdue';
  const deadlineDate = new Date(commitment.deadline);
  const now = new Date();
  const diffHours = Math.round((now.getTime() - deadlineDate.getTime()) / (1000 * 60 * 60));

  const handleStatusChange = (newStatus: Commitment['status']) => {
    commitment.status = newStatus;
    commitment.activityHistory.push({
      action: `Status changed to ${newStatus.replace('_', ' ')}`,
      timestamp: new Date().toISOString(),
      actor: commitment.responsiblePerson
    });
    storage.saveCommitment(commitment);
    onCommitmentUpdated(commitment);
  };

  const handleConfirmReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeadline) return;

    storage.rescheduleCommitment(
      commitment.id,
      newDeadline,
      rescheduleReason.trim(),
      commitment.responsiblePerson
    );

    const updated = storage.getCommitmentById(commitment.id);
    if (updated) {
      onCommitmentUpdated(updated);
    }
    setIsRescheduling(false);
    setRescheduleReason('');
  };

  const handleSendCustomerUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerUpdateMessage.trim()) return;

    commitment.activityHistory.push({
      action: `Customer Update: "${customerUpdateMessage.trim()}"`,
      timestamp: new Date().toISOString(),
      actor: commitment.responsiblePerson
    });

    storage.saveCommitment(commitment);

    // Add customer notification
    storage.addNotification({
      id: 'notif_' + Date.now(),
      userId: commitment.customerId,
      role: 'customer',
      type: 'customer_update',
      title: 'Update on Your Service Promise',
      description: customerUpdateMessage.trim(),
      relatedEntity: { type: 'commitment', id: commitment.id },
      createdAt: new Date().toISOString(),
      read: false
    });

    setIsSendingUpdate(false);
    setCustomerUpdateMessage('');
    onCommitmentUpdated(commitment);
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <OathArc status={commitment.status} size="md" showGlow />
          <span className="font-serif text-2xl text-porcelain truncate">
            {commitment.title}
          </span>
        </div>
      }
      subtitle={`ID: ${commitment.id} • Customer: ${commitment.customerName}`}
      width="xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3 w-full">
          <div className="flex items-center gap-2">
            {commitment.status !== 'completed' && commitment.status !== 'cancelled' && (
              <>
                {commitment.status !== 'in_progress' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusChange('in_progress')}
                    icon={<Play className="w-3.5 h-3.5" />}
                  >
                    Start Work
                  </Button>
                )}
                {commitment.status !== 'waiting' && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleStatusChange('waiting')}
                  >
                    Set Waiting
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setIsRescheduling(true)}
                  icon={<RotateCcw className="w-3.5 h-3.5" />}
                >
                  Reschedule
                </Button>
              </>
            )}
          </div>

          {commitment.status !== 'completed' && (
            <Button
              size="sm"
              variant="sage"
              onClick={() => handleStatusChange('completed')}
              icon={<CheckCircle2 className="w-3.5 h-3.5" />}
            >
              Mark Fulfilled
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* OVERDUE DECISION PANEL */}
        {isOverdue && (
          <div className="p-5 rounded-2xl bg-terracotta/15 border border-terracotta/40 shadow-luminous space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-terracotta font-bold">
                <AlertTriangle className="w-4 h-4 text-terracotta" />
                <span>Overdue Decision Required</span>
              </div>
              <span className="text-[11px] font-mono text-terracotta bg-terracotta/20 px-2.5 py-0.5 rounded-full">
                {diffHours > 0 ? `${diffHours} hours past deadline` : 'Passed deadline'}
              </span>
            </div>

            <p className="text-xs text-porcelain-muted font-sans leading-relaxed">
              This commitment has passed its binding deadline without completion. OATH requires transparent action: either set an accountable new deadline with a reason, or update the client immediately.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setIsRescheduling(true)}
                className="w-full text-[11px]"
              >
                1. Set New Deadline
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsSendingUpdate(true)}
                className="w-full text-[11px]"
              >
                2. Update Customer
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleStatusChange('waiting')}
                className="w-full text-[11px]"
              >
                3. Unable (Waiting)
              </Button>
              <Button
                size="sm"
                variant="sage"
                onClick={() => handleStatusChange('completed')}
                className="w-full text-[11px]"
              >
                4. Mark Finished
              </Button>
            </div>
          </div>
        )}

        {/* Reschedule Form (Conditional) */}
        {isRescheduling && (
          <form
            onSubmit={handleConfirmReschedule}
            className="p-5 rounded-2xl bg-warm-stone/50 border border-champagne/40 space-y-4 animate-in fade-in duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono uppercase tracking-wider text-champagne">
                Accountable Rescheduling
              </div>
              <button
                type="button"
                onClick={() => setIsRescheduling(false)}
                className="text-porcelain-dark hover:text-porcelain text-xs"
              >
                Cancel
              </button>
            </div>

            <Input
              label="New Binding Deadline"
              type="datetime-local"
              value={newDeadline}
              onChange={(e) => setNewDeadline(e.target.value)}
              required
              isMono
            />

            <Textarea
              label="Accountable Reason (Shared with Customer)"
              placeholder="e.g. Ultrasonic bath cycle completed; awaiting 12-hour thermal stress test."
              value={rescheduleReason}
              onChange={(e) => setRescheduleReason(e.target.value)}
              required
              rows={2}
            />

            <div className="flex justify-end gap-2">
              <Button
                size="sm"
                variant="ghost"
                type="button"
                onClick={() => setIsRescheduling(false)}
              >
                Dismiss
              </Button>
              <Button
                size="sm"
                variant="champagne"
                type="submit"
                icon={<CheckCircle2 className="w-3.5 h-3.5" />}
              >
                Confirm &amp; Notify Customer
              </Button>
            </div>
          </form>
        )}

        {/* Send Customer Update Form (Conditional) */}
        {isSendingUpdate && (
          <form
            onSubmit={handleSendCustomerUpdate}
            className="p-5 rounded-2xl bg-warm-stone/50 border border-sage/40 space-y-4 animate-in fade-in duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono uppercase tracking-wider text-sage">
                Send Status Update to {commitment.customerName}
              </div>
              <button
                type="button"
                onClick={() => setIsSendingUpdate(false)}
                className="text-porcelain-dark hover:text-porcelain text-xs"
              >
                Cancel
              </button>
            </div>

            <Textarea
              label="Update Message"
              placeholder="e.g. Work is proceeding on clean bench #2. Board passes power rails."
              value={customerUpdateMessage}
              onChange={(e) => setCustomerUpdateMessage(e.target.value)}
              required
              rows={3}
            />

            <div className="flex justify-end gap-2">
              <Button
                size="sm"
                variant="ghost"
                type="button"
                onClick={() => setIsSendingUpdate(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                variant="sage"
                type="submit"
                icon={<Send className="w-3.5 h-3.5" />}
              >
                Send Update
              </Button>
            </div>
          </form>
        )}

        {/* Core Metadata Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-warm-stone/30 border border-white/5 space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-wider text-porcelain-dark">
              Status &amp; Category
            </div>
            <div className="flex items-center gap-2 pt-0.5">
              <Badge status={commitment.status} size="sm" />
              <span className="font-mono text-porcelain-dark">{commitment.category}</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-warm-stone/30 border border-white/5 space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-wider text-porcelain-dark">
              Assigned Principal
            </div>
            <div className="font-medium text-porcelain pt-0.5">
              {commitment.responsiblePerson}
            </div>
          </div>
        </div>

        {/* Deadline & Reschedule History */}
        <div className="p-4 rounded-xl bg-warm-stone/20 border border-white/5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-porcelain-dark uppercase">Current Deadline</span>
            <span className="text-champagne font-bold">{commitment.deadline.replace('T', ' ')}</span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-porcelain-dark pt-1 border-t border-white/5">
            <span>Original Promised Deadline:</span>
            <span>{commitment.originalDeadline.replace('T', ' ')}</span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-porcelain-dark">
            <span>Reschedule Count:</span>
            <span className={`px-2 py-0.5 rounded ${commitment.rescheduleCount > 0 ? 'bg-terracotta/20 text-terracotta' : 'text-porcelain'}`}>
              {commitment.rescheduleCount} times
            </span>
          </div>

          {/* Reschedule Log */}
          {commitment.rescheduleHistory.length > 0 && (
            <div className="pt-2 border-t border-white/5 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-champagne">
                Reschedule Audit Log
              </div>
              {commitment.rescheduleHistory.map((rh, idx) => (
                <div key={idx} className="p-2.5 rounded bg-warm-black text-xs font-mono space-y-1">
                  <div className="flex justify-between text-[11px] text-porcelain-dark">
                    <span>From {rh.previousDeadline.replace('T', ' ')} → {rh.newDeadline.replace('T', ' ')}</span>
                    <span>{new Date(rh.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  {rh.reason && (
                    <p className="text-[11px] text-porcelain font-sans italic">
                      &quot;{rh.reason}&quot;
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Linked Request info */}
        {commitment.linkedRequestId && (
          <div className="p-4 rounded-xl bg-warm-stone/30 border border-white/5 space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-wider text-porcelain-dark flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-sage" />
              <span>Linked Customer Request</span>
            </div>
            <div className="text-xs font-mono text-sage font-bold">
              {commitment.linkedRequestId}
            </div>
            {commitment.linkedRequestTitle && (
              <div className="text-xs text-porcelain font-serif">
                {commitment.linkedRequestTitle}
              </div>
            )}
          </div>
        )}

        {/* Notes */}
        {commitment.notes && (
          <div className="space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider text-porcelain-dark">
              Internal Commitment Notes
            </div>
            <div className="p-3.5 rounded-xl bg-warm-stone/20 border border-white/5 text-xs text-porcelain font-sans leading-relaxed">
              {commitment.notes}
            </div>
          </div>
        )}

        {/* Historical Timeline */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-mono uppercase tracking-wider text-porcelain-dark">
            Promise Lifecycle &amp; Activity
          </div>
          <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
            {commitment.activityHistory.map((act, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-warm-stone border border-champagne" />
                <div className="text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-porcelain">{act.action}</span>
                    <span className="font-mono text-[10px] text-porcelain-dark">
                      {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-[11px] text-porcelain-dark font-mono mt-0.5">
                    By {act.actor}
                  </div>
                  {act.note && (
                    <p className="text-xs text-porcelain-dark font-sans italic mt-1">
                      {act.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Drawer>
  );
};
