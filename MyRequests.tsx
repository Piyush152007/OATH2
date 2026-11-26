import React, { useState } from 'react';
import { RequestItem } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { OathArc } from '../../components/ui/OathArc';
import { Button } from '../../components/ui/Button';
import { Clock, Calendar, ArrowRight, Plus, FileText, CheckCircle2 } from 'lucide-react';

interface MyRequestsProps {
  requests: RequestItem[];
  onSelectRequest: (req: RequestItem) => void;
  onStartRequest: () => void;
  initialFilter?: string;
}

export const MyRequests: React.FC<MyRequestsProps> = ({
  requests,
  onSelectRequest,
  onStartRequest,
  initialFilter = 'all'
}) => {
  const [filter, setFilter] = useState(initialFilter);

  const getFilteredRequests = () => {
    switch (filter) {
      case 'active':
        return requests.filter(
          (r) => r.status === 'in_progress' || r.status === 'accepted' || r.status === 'waiting'
        );
      case 'in_progress':
        return requests.filter((r) => r.status === 'in_progress');
      case 'waiting':
        return requests.filter((r) => r.status === 'waiting');
      case 'overdue':
        return requests.filter((r) => r.status === 'overdue');
      case 'completed':
        return requests.filter((r) => r.status === 'completed');
      case 'new':
        return requests.filter((r) => r.status === 'new');
      default:
        return requests;
    }
  };

  const filtered = getFilteredRequests();

  const filterTabs = [
    { id: 'all', label: 'All Requests', count: requests.length },
    {
      id: 'active',
      label: 'Active',
      count: requests.filter((r) => r.status === 'in_progress' || r.status === 'accepted' || r.status === 'waiting').length
    },
    { id: 'in_progress', label: 'In Progress', count: requests.filter((r) => r.status === 'in_progress').length },
    { id: 'overdue', label: 'Overdue', count: requests.filter((r) => r.status === 'overdue').length },
    { id: 'completed', label: 'Completed', count: requests.filter((r) => r.status === 'completed').length }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5">
            Commitment Tracking
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
            My Requests
          </h1>
          <p className="text-sm text-porcelain-muted mt-1 font-sans">
            Track real-time progress, scheduled appointments, and verified completion states.
          </p>
        </div>

        <Button
          variant="champagne"
          size="md"
          onClick={onStartRequest}
          icon={<Plus className="w-4 h-4" />}
        >
          New Request
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-2 rounded-lg font-mono flex items-center gap-2 transition-all whitespace-nowrap ${
              filter === tab.id
                ? 'bg-champagne/15 text-champagne border border-champagne/40 font-semibold'
                : 'bg-warm-stone/30 text-porcelain-dark hover:text-porcelain border border-white/5'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                filter === tab.id ? 'bg-champagne/30 text-champagne-light' : 'bg-white/5'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Request Cards List */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-porcelain-dark text-sm rounded-2xl bg-warm-stone/20 border border-white/5 space-y-2">
          <p>No requests matching the selected filter.</p>
          <Button variant="outline" size="sm" onClick={onStartRequest} className="mt-2">
            + Start a Request
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((req) => (
            <div
              key={req.id}
              onClick={() => onSelectRequest(req)}
              className="p-5 rounded-2xl bg-satin-card border border-white/10 hover:border-champagne/40 transition-all cursor-pointer group space-y-3 shadow-card"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <OathArc status={req.status === 'completed' ? 'completed' : req.status === 'overdue' ? 'overdue' : 'in_progress'} size="md" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-champagne/80">{req.id}</span>
                      <span className="text-white/20 text-xs">•</span>
                      <span className="text-xs text-porcelain-dark font-sans">{req.businessName}</span>
                    </div>
                    <h3 className="font-serif text-xl text-porcelain group-hover:text-champagne transition-colors mt-0.5">
                      {req.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <Badge status={req.status} size="md" />
                  {req.completionOtp && !req.completionOtp.verifiedAt && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-champagne/20 text-champagne border border-champagne/40 animate-pulse-subtle">
                      OTP Ready
                    </span>
                  )}
                </div>
              </div>

              {/* Metadata strip */}
              <div className="flex flex-wrap items-center justify-between pt-3 border-t border-white/5 text-xs font-mono text-porcelain-dark gap-2">
                <div className="flex items-center gap-4">
                  <span>Category: <strong className="text-porcelain font-normal">{req.category}</strong></span>
                  {req.appointment && (
                    <span className="flex items-center gap-1 text-lavender">
                      <Calendar className="w-3 h-3" />
                      {req.appointment.date} @ {req.appointment.time}
                    </span>
                  )}
                  {req.attachments.length > 0 && (
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {req.attachments.length} files
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {req.expectedCompletion && (
                    <div className="flex items-center gap-1 text-champagne/80">
                      <Clock className="w-3 h-3" />
                      <span>Due: {new Date(req.expectedCompletion).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                    </div>
                  )}
                  <span className="text-champagne group-hover:translate-x-1 transition-transform flex items-center gap-1 font-sans">
                    View timeline <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
