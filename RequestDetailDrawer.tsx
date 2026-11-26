import React from 'react';
import { Drawer } from '../../components/ui/Drawer';
import { Badge } from '../../components/ui/Badge';
import { OathArc } from '../../components/ui/OathArc';
import { RequestItem } from '../../types';
import { KeyRound, Calendar, MapPin, Phone, Mail, FileText, CheckCircle2, Clock } from 'lucide-react';

interface RequestDetailDrawerProps {
  request: RequestItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RequestDetailDrawer: React.FC<RequestDetailDrawerProps> = ({
  request,
  isOpen,
  onClose
}) => {
  if (!request) return null;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <OathArc status={request.status === 'completed' ? 'completed' : 'in_progress'} size="md" />
          <span className="font-serif text-xl sm:text-2xl text-porcelain truncate">
            {request.title}
          </span>
        </div>
      }
      subtitle={`ID: ${request.id} • Lodged ${new Date(request.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}`}
      width="xl"
    >
      <div className="space-y-6">
        {/* Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-warm-stone/40 border border-white/10">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-porcelain-dark">
              Current Lifecycle State
            </div>
            <div className="mt-1">
              <Badge status={request.status} size="md" />
            </div>
          </div>
          {request.expectedCompletion && (
            <div className="text-right">
              <div className="text-[10px] font-mono uppercase tracking-wider text-champagne">
                Expected Completion
              </div>
              <div className="font-mono text-xs text-porcelain mt-1">
                {new Date(request.expectedCompletion).toLocaleString([], {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          )}
        </div>

        {/* COMPLETION OTP CARD (If initiated by Business) */}
        {request.completionOtp && (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-champagne/15 via-warm-stone/40 to-warm-black border border-champagne/40 shadow-luminous space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-champagne">
                <KeyRound className="w-4 h-4 text-champagne" />
                <span>Completion Handover OTP</span>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                request.completionOtp.verifiedAt
                  ? 'bg-sage/20 text-sage border border-sage/30'
                  : 'bg-champagne/20 text-champagne border border-champagne/30'
              }`}>
                {request.completionOtp.verifiedAt ? 'Verified' : 'Pending Technician Entry'}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-obsidian/80 border border-champagne/30 text-center">
              <div className="text-[11px] font-sans text-porcelain-muted mb-1">
                Your 6-Digit Handover Code:
              </div>
              <div className="font-mono text-3xl font-bold tracking-[0.3em] text-champagne-light select-all">
                {request.completionOtp.code}
              </div>
            </div>

            <p className="text-xs text-porcelain-dark font-sans leading-relaxed">
              {request.completionOtp.verifiedAt
                ? `Successfully verified on ${new Date(request.completionOtp.verifiedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Service signed off.`
                : 'Show or read this verification code to the technician upon receiving your equipment or service. The business terminal will validate it before closing the ticket.'}
            </p>
          </div>
        )}

        {/* Business Context */}
        <div className="p-4 rounded-xl bg-warm-stone/20 border border-white/5 space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-porcelain-dark">
            Assigned Service Provider
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-serif text-base text-porcelain">{request.businessName}</div>
              <div className="text-xs font-mono text-champagne/80">{request.businessOathId}</div>
            </div>
          </div>
        </div>

        {/* Appointment Information (if scheduled) */}
        {request.appointment && (
          <div className="p-4 rounded-xl bg-lavender/5 border border-lavender/20 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-lavender flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Confirmed Appointment</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div>
                <div className="font-medium text-porcelain">{request.appointment.serviceName}</div>
                <div className="text-porcelain-dark font-mono mt-0.5">
                  {request.appointment.date} at {request.appointment.time} ({request.appointment.duration} mins)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Description & Reference */}
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-porcelain-dark">
            Reported Issue &amp; Notes
          </div>
          <div className="p-4 rounded-xl bg-warm-stone/30 border border-white/5 text-sm text-porcelain font-sans leading-relaxed">
            {request.description}
          </div>
          {request.referenceNumber && (
            <div className="text-xs font-mono text-porcelain-dark">
              Reference: <span className="text-porcelain">{request.referenceNumber}</span>
            </div>
          )}
        </div>

        {/* Attachments */}
        {request.attachments.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-porcelain-dark">
              Attached Proof &amp; Documentation ({request.attachments.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {request.attachments.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-warm-stone/40 border border-white/10 text-xs font-mono text-porcelain"
                >
                  <FileText className="w-4 h-4 text-champagne flex-shrink-0" />
                  <span className="truncate flex-1">{att.name}</span>
                  <span className="text-[10px] text-porcelain-dark">{att.size}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step-by-Step Historical Timeline */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-mono uppercase tracking-wider text-porcelain-dark">
            Verification &amp; Activity Timeline
          </div>
          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/15">
            {request.timeline.map((event, idx) => (
              <div key={event.id || idx} className="relative group">
                <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-warm-stone border border-champagne flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-champagne" />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-porcelain font-sans">{event.title}</span>
                    <span className="font-mono text-[10px] text-porcelain-dark">
                      {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-porcelain-dark mt-0.5 font-sans leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Drawer>
  );
};
