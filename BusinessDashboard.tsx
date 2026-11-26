import React from 'react';
import { Business, RequestItem, Commitment, Appointment } from '../../types';
import { OathArc } from '../../components/ui/OathArc';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import {
  AlertTriangle,
  Clock,
  Calendar,
  CheckCircle2,
  Plus,
  ArrowRight,
  User,
  Activity,
  KeyRound
} from 'lucide-react';

interface BusinessDashboardProps {
  business: Business;
  requests: RequestItem[];
  commitments: Commitment[];
  appointments: Appointment[];
  onOpenNewCommitment: () => void;
  onSelectCommitment: (comm: Commitment) => void;
  onSelectRequest: (req: RequestItem) => void;
  onOpenOtpModal: (req: RequestItem) => void;
  onNavigateTab: (tab: string) => void;
}

export const BusinessDashboard: React.FC<BusinessDashboardProps> = ({
  business,
  requests,
  commitments,
  appointments,
  onOpenNewCommitment,
  onSelectCommitment,
  onSelectRequest,
  onOpenOtpModal,
  onNavigateTab
}) => {
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];

  // Needs Attention
  const overdueCommitments = commitments.filter((c) => c.status === 'overdue');
  const awaitingRequests = requests.filter((r) => r.status === 'new');
  const pendingOtpRequests = requests.filter(
    (r) => r.status === 'in_progress' && r.completionOtp && !r.completionOtp.verifiedAt
  );

  // Today
  const todayAppointments = appointments.filter((a) => a.date === todayStr);
  const todayDeadlines = commitments.filter(
    (c) => c.status !== 'completed' && c.deadline.startsWith(todayStr)
  );

  const getGreeting = () => {
    const h = now.getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5 flex items-center gap-2">
            <span>Operational Command Center</span>
            <span>•</span>
            <span className="font-mono text-porcelain-dark">{business.oathId}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-porcelain tracking-tight">
            {getGreeting()},{' '}
            <span className="font-serif italic font-normal text-gradient-champagne">
              {business.owner.split(' ')[0]}.
            </span>
          </h1>
          <p className="text-sm text-porcelain-muted mt-2 font-sans max-w-xl">
            Here&apos;s what needs your attention today across appointments, deadlines, and customer commitments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="champagne"
            size="lg"
            onClick={onOpenNewCommitment}
            icon={<Plus className="w-4 h-4" />}
            className="shadow-luminous"
          >
            Capture Commitment
          </Button>
        </div>
      </div>

      {/* NEEDS ATTENTION BANNER (If items overdue or intake pending) */}
      {(overdueCommitments.length > 0 || awaitingRequests.length > 0 || pendingOtpRequests.length > 0) && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-terracotta/15 via-warm-stone/40 to-warm-black border border-terracotta/30 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-terracotta font-bold">
              <AlertTriangle className="w-4 h-4 text-terracotta animate-pulse-subtle" />
              <span>Needs Immediate Attention</span>
            </div>
            <span className="text-xs font-mono text-terracotta bg-terracotta/20 px-2 py-0.5 rounded-full">
              {overdueCommitments.length + awaitingRequests.length + pendingOtpRequests.length} Action Items
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Overdue commitments alert */}
            {overdueCommitments.length > 0 && (
              <div
                onClick={() => onNavigateTab('commitments')}
                className="p-3.5 rounded-xl bg-warm-black/80 border border-terracotta/40 hover:border-terracotta cursor-pointer transition-colors space-y-1"
              >
                <div className="flex items-center justify-between text-xs font-mono text-terracotta">
                  <span>Overdue Promises</span>
                  <span className="font-bold">{overdueCommitments.length}</span>
                </div>
                <div className="text-xs text-porcelain font-serif truncate">
                  {overdueCommitments[0]?.title}
                </div>
                <div className="text-[10px] text-porcelain-dark font-mono">
                  {overdueCommitments[0]?.customerName} • Set new deadline →
                </div>
              </div>
            )}

            {/* Requests awaiting response */}
            {awaitingRequests.length > 0 && (
              <div
                onClick={() => onNavigateTab('requests')}
                className="p-3.5 rounded-xl bg-warm-black/80 border border-champagne/30 hover:border-champagne cursor-pointer transition-colors space-y-1"
              >
                <div className="flex items-center justify-between text-xs font-mono text-champagne">
                  <span>New Customer Intake</span>
                  <span className="font-bold">{awaitingRequests.length}</span>
                </div>
                <div className="text-xs text-porcelain font-serif truncate">
                  {awaitingRequests[0]?.title}
                </div>
                <div className="text-[10px] text-porcelain-dark font-mono">
                  {awaitingRequests[0]?.customerName} • Review &amp; Accept →
                </div>
              </div>
            )}

            {/* Handover OTP ready to verify */}
            {pendingOtpRequests.length > 0 && (
              <div
                onClick={() => onOpenOtpModal(pendingOtpRequests[0])}
                className="p-3.5 rounded-xl bg-warm-black/80 border border-sage/30 hover:border-sage cursor-pointer transition-colors space-y-1"
              >
                <div className="flex items-center justify-between text-xs font-mono text-sage">
                  <span>Handover Verification Ready</span>
                  <span className="font-bold">{pendingOtpRequests.length}</span>
                </div>
                <div className="text-xs text-porcelain font-serif truncate">
                  {pendingOtpRequests[0]?.title}
                </div>
                <div className="text-[10px] text-porcelain-dark font-mono">
                  Enter customer OTP to sign off →
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Bespoke Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Today's Agenda (2 cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Appointments & Deadlines */}
          <div className="p-6 rounded-2xl bg-satin-card border border-white/10 space-y-4 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-champagne" />
                <h2 className="font-serif text-xl text-porcelain font-normal">
                  Today&apos;s Work &amp; Deadlines
                </h2>
              </div>
              <span className="text-xs font-mono text-porcelain-dark">
                {todayAppointments.length} Bookings • {todayDeadlines.length} Deadlines
              </span>
            </div>

            {todayAppointments.length === 0 && todayDeadlines.length === 0 ? (
              <div className="py-8 text-center text-xs text-porcelain-dark space-y-1">
                <p>No commitments or appointments scheduled for today.</p>
                <p className="text-[11px] text-porcelain-dark/70 font-serif italic">
                  Studio capacity is available for incoming tickets.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Appointments */}
                {todayAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-3.5 rounded-xl bg-warm-stone/40 border border-white/5 flex items-center justify-between text-xs font-sans"
                  >
                    <div>
                      <div className="font-medium text-porcelain">{apt.serviceName}</div>
                      <div className="text-[11px] text-porcelain-dark font-mono mt-0.5">
                        Client: {apt.customerName} ({apt.customerPhone})
                      </div>
                    </div>
                    <div className="text-right font-mono text-champagne">
                      <div>{apt.startTime} – {apt.endTime}</div>
                      <Badge status={apt.status} size="sm" className="mt-1" />
                    </div>
                  </div>
                ))}

                {/* Deadlines */}
                {todayDeadlines.map((comm) => (
                  <div
                    key={comm.id}
                    onClick={() => onSelectCommitment(comm)}
                    className="p-3.5 rounded-xl bg-champagne/[0.06] border border-champagne/30 flex items-center justify-between text-xs cursor-pointer hover:border-champagne/60 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <OathArc status={comm.status} size="sm" />
                      <div>
                        <div className="font-medium text-porcelain">{comm.title}</div>
                        <div className="text-[11px] text-porcelain-dark font-mono mt-0.5">
                          Promise to {comm.customerName}
                        </div>
                      </div>
                    </div>
                    <div className="text-right font-mono text-champagne">
                      <div>Due: {comm.deadline.split('T')[1]}</div>
                      <span className="text-[10px] text-champagne-light underline">Manage →</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* New Intake Requests */}
          <div className="p-6 rounded-2xl bg-satin-card border border-white/10 space-y-4 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-porcelain font-normal">
                Recent Customer Requests
              </h2>
              <button
                onClick={() => onNavigateTab('requests')}
                className="text-xs font-mono text-champagne hover:underline flex items-center gap-1"
              >
                <span>View all ({requests.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {requests.slice(0, 4).map((req) => (
                <div
                  key={req.id}
                  onClick={() => onSelectRequest(req)}
                  className="p-3.5 rounded-xl bg-warm-stone/30 border border-white/5 hover:border-white/15 flex items-center justify-between text-xs cursor-pointer transition-colors"
                >
                  <div>
                    <div className="font-medium text-porcelain font-serif text-base">{req.title}</div>
                    <div className="text-porcelain-dark font-mono text-[11px] mt-0.5">
                      {req.id} • {req.customerName} • {req.category}
                    </div>
                  </div>
                  <Badge status={req.status} size="sm" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Schedule & Commitments Pulse */}
        <div className="space-y-6">
          {/* Commitments Pulse */}
          <div className="p-6 rounded-2xl bg-warm-black border border-white/10 space-y-4 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg text-porcelain font-normal">
                Commitment Health
              </h3>
              <button
                onClick={() => onNavigateTab('commitments')}
                className="text-xs font-mono text-champagne hover:underline"
              >
                Manage →
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 rounded-xl bg-warm-stone/40 border border-white/5">
                <div className="text-xl font-serif text-champagne font-light">
                  {commitments.filter((c) => c.status === 'in_progress' || c.status === 'captured').length}
                </div>
                <div className="text-[10px] font-mono text-porcelain-dark uppercase">Active</div>
              </div>
              <div className="p-3 rounded-xl bg-warm-stone/40 border border-white/5">
                <div className="text-xl font-serif text-terracotta font-light">
                  {commitments.filter((c) => c.status === 'overdue').length}
                </div>
                <div className="text-[10px] font-mono text-porcelain-dark uppercase">Overdue</div>
              </div>
              <div className="p-3 rounded-xl bg-warm-stone/40 border border-white/5">
                <div className="text-xl font-serif text-sage font-light">
                  {commitments.filter((c) => c.status === 'completed').length}
                </div>
                <div className="text-[10px] font-mono text-porcelain-dark uppercase">Fulfilled</div>
              </div>
              <div className="p-3 rounded-xl bg-warm-stone/40 border border-white/5">
                <div className="text-xl font-serif text-porcelain font-light">
                  {commitments.length}
                </div>
                <div className="text-[10px] font-mono text-porcelain-dark uppercase">Total</div>
              </div>
            </div>
          </div>

          {/* Visual Day Schedule Mini-Timeline */}
          <div className="p-6 rounded-2xl bg-warm-black border border-white/10 space-y-4 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-champagne" />
                <h3 className="font-serif text-lg text-porcelain font-normal">
                  Today&apos;s Schedule
                </h3>
              </div>
              <button
                onClick={() => onNavigateTab('availability')}
                className="text-xs font-mono text-champagne hover:underline"
              >
                Grid →
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between text-porcelain-dark text-[11px]">
                <span>{business.workingHours.open} Open</span>
                <span>{business.workingHours.close} Close</span>
              </div>

              {/* Visual mini bar */}
              <div className="h-4 w-full rounded-md bg-warm-stone/60 overflow-hidden flex border border-white/10">
                <div className="bg-sage/40 flex-1 border-r border-white/10" title="Morning slots" />
                <div className="bg-terracotta/40 w-12 border-r border-white/10" title="Intermission" />
                <div className="bg-sage/40 flex-1" title="Afternoon slots" />
              </div>

              <p className="text-[11px] text-porcelain-dark font-sans pt-1">
                {business.workingHours.operatingDays.join(', ')} • Capacity {business.availability.capacityPerSlot} per {business.availability.slotDurationMinutes}m slot
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
