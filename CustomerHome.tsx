import React from 'react';
import { User, RequestItem, Appointment } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { OathArc } from '../../components/ui/OathArc';
import { Plus, ArrowRight, Calendar, Clock, CheckCircle2, AlertCircle, Building2 } from 'lucide-react';

interface CustomerHomeProps {
  currentUser: User;
  requests: RequestItem[];
  appointments: Appointment[];
  onStartRequest: () => void;
  onViewRequest: (req: RequestItem) => void;
  onNavigateTab: (tab: string) => void;
}

export const CustomerHome: React.FC<CustomerHomeProps> = ({
  currentUser,
  requests,
  appointments,
  onStartRequest,
  onViewRequest,
  onNavigateTab
}) => {
  const activeRequests = requests.filter(
    (r) => r.status !== 'completed' && r.status !== 'cancelled' && r.status !== 'rejected'
  );
  const completedRequests = requests.filter((r) => r.status === 'completed');
  const upcomingAppointments = appointments.filter(
    (a) => a.status === 'confirmed' || a.status === 'in_progress'
  );

  const getGreeting = () => {
    const h = new Date().getHours();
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
            <span>Customer Workspace</span>
            {currentUser.customerType === 'student' && (
              <span className="px-2 py-0.5 rounded-full bg-champagne/15 text-[10px] text-champagne border border-champagne/30">
                Student: {currentUser.studentDetails?.hostel || 'Campus'}
              </span>
            )}
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-porcelain tracking-tight">
            {getGreeting()},{' '}
            <span className="font-serif italic font-normal text-gradient-champagne">
              {currentUser.name.split(' ')[0]}.
            </span>
          </h1>
          <p className="text-sm text-porcelain-muted mt-2 font-sans max-w-xl">
            What can we help you resolve today? Every promise made by our registered providers is tracked to completion.
          </p>
        </div>

        <Button
          variant="champagne"
          size="lg"
          onClick={onStartRequest}
          icon={<Plus className="w-4 h-4" />}
          className="shadow-luminous"
        >
          Start a Request
        </Button>
      </div>

      {/* Asymmetric Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Requests Column (2 cols wide) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-xl text-porcelain font-normal">Active Requests</h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/5 text-porcelain-dark">
                {activeRequests.length}
              </span>
            </div>
            {activeRequests.length > 0 && (
              <button
                onClick={() => onNavigateTab('requests')}
                className="text-xs font-mono text-champagne hover:text-champagne-light flex items-center gap-1 transition-colors"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {activeRequests.length === 0 ? (
            <div className="p-8 rounded-2xl bg-warm-stone/20 border border-white/5 text-center space-y-3">
              <OathArc status="completed" size="lg" className="mx-auto" />
              <div className="font-serif text-lg text-porcelain">No pending requests</div>
              <p className="text-xs text-porcelain-dark max-w-sm mx-auto font-sans">
                You have no active maintenance or repair requests underway. Lodge an issue whenever you need service.
              </p>
              <Button variant="outline" size="sm" onClick={onStartRequest} className="mt-2">
                + Lodge Service Request
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {activeRequests.map((req) => (
                <div
                  key={req.id}
                  onClick={() => onViewRequest(req)}
                  className="p-5 rounded-2xl bg-satin-card border border-white/10 hover:border-champagne/40 transition-all cursor-pointer group space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <OathArc status={req.status === 'in_progress' ? 'in_progress' : 'pending'} size="md" />
                      <div>
                        <div className="font-serif text-lg text-porcelain group-hover:text-champagne transition-colors">
                          {req.title}
                        </div>
                        <div className="text-xs font-mono text-porcelain-dark flex items-center gap-2 mt-0.5">
                          <span className="text-champagne/70">{req.businessName}</span>
                          <span>•</span>
                          <span>{req.category}</span>
                        </div>
                      </div>
                    </div>
                    <Badge status={req.status} size="sm" />
                  </div>

                  {/* Expected update bar */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs font-mono">
                    <div className="text-porcelain-dark flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-champagne" />
                      <span>
                        Expected update:{' '}
                        {req.expectedCompletion
                          ? new Date(req.expectedCompletion).toLocaleString([], {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                          : 'Within 24 hours'}
                      </span>
                    </div>

                    <span className="text-champagne group-hover:translate-x-1 transition-transform flex items-center gap-1 font-sans text-xs">
                      View details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Upcoming Appointments & Quick Stats */}
        <div className="space-y-6">
          {/* Upcoming Appointments Card */}
          <div className="p-6 rounded-2xl bg-warm-black border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-champagne" />
                <h3 className="font-serif text-lg text-porcelain">Appointments</h3>
              </div>
              <span className="text-xs font-mono text-porcelain-dark">
                {upcomingAppointments.length} Booked
              </span>
            </div>

            {upcomingAppointments.length === 0 ? (
              <div className="py-6 text-center text-xs text-porcelain-dark space-y-1">
                <p>No upcoming appointments.</p>
                <p className="text-[11px] text-porcelain-dark/70 font-serif italic">
                  Book scheduled repair or inspection slots at your convenience.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {upcomingAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-3.5 rounded-xl bg-warm-stone/40 border border-white/5 text-xs space-y-1.5"
                  >
                    <div className="font-medium text-porcelain">{apt.serviceName}</div>
                    <div className="text-[11px] text-champagne font-mono">
                      {apt.businessName}
                    </div>
                    <div className="flex items-center justify-between text-porcelain-dark font-mono text-[11px] pt-1">
                      <span>{apt.date}</span>
                      <span>{apt.startTime} – {apt.endTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => onNavigateTab('appointments')}
              className="w-full py-2 rounded-lg bg-white/5 hover:bg-white/10 text-porcelain text-xs font-mono transition-colors text-center"
            >
              Manage Appointments
            </button>
          </div>

          {/* Service Commitment Promise Metric */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-warm-stone/40 to-warm-black border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-sage">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                <span>Verified Fulfilled</span>
              </span>
              <span>{completedRequests.length} Closed</span>
            </div>
            <div className="font-serif text-2xl text-porcelain">
              {completedRequests.length} Promises Kept
            </div>
            <p className="text-xs text-porcelain-dark font-sans leading-relaxed">
              Every completed item required your in-person OTP confirmation to sign off work.
            </p>
            {completedRequests.length > 0 && (
              <button
                onClick={() => onNavigateTab('completed')}
                className="text-xs font-mono text-sage hover:underline block pt-1"
              >
                View resolved archive →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
