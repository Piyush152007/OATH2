import React, { useState } from 'react';
import { RequestItem } from '../../types';
import { storage } from '../../services/storage';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { OathArc } from '../../components/ui/OathArc';
import {
  FileText,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  KeyRound,
  Play,
  ArrowRight,
  User,
  MapPin
} from 'lucide-react';

interface RequestsManagementProps {
  requests: RequestItem[];
  onOpenOtpModal: (req: RequestItem) => void;
  onSelectRequest: (req: RequestItem) => void;
}

export const RequestsManagement: React.FC<RequestsManagementProps> = ({
  requests,
  onOpenOtpModal,
  onSelectRequest
}) => {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = requests.filter((r) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'active'
        ? r.status === 'in_progress' || r.status === 'accepted' || r.status === 'waiting'
        : r.status === filter;

    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.customerName.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });

  const handleUpdateStatus = (
    reqId: string,
    newStatus: RequestItem['status'],
    logTitle: string,
    logDesc: string
  ) => {
    storage.updateRequestStatus(reqId, newStatus, logTitle, logDesc, 'business');
  };

  const handleInitiateOtp = (req: RequestItem) => {
    storage.requestCompletionOtp(req.id);
    onOpenOtpModal(req);
  };

  const filterTabs = [
    { id: 'all', label: 'All Requests', count: requests.length },
    {
      id: 'new',
      label: 'New Intake',
      count: requests.filter((r) => r.status === 'new').length
    },
    {
      id: 'in_progress',
      label: 'In Progress',
      count: requests.filter((r) => r.status === 'in_progress').length
    },
    {
      id: 'waiting',
      label: 'Waiting',
      count: requests.filter((r) => r.status === 'waiting').length
    },
    {
      id: 'overdue',
      label: 'Overdue',
      count: requests.filter((r) => r.status === 'overdue').length
    },
    {
      id: 'completed',
      label: 'Completed',
      count: requests.filter((r) => r.status === 'completed').length
    }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="pb-6 border-b border-white/10">
        <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5">
          Service Pipeline
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
          Requests Management
        </h1>
        <p className="text-sm text-porcelain-muted mt-1 font-sans">
          Accept intake tickets, allocate diagnostic slots, and execute verified OTP sign-offs.
        </p>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-mono flex items-center gap-1.5 transition-all whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-sage/15 text-sage border border-sage/40 font-semibold'
                  : 'bg-warm-stone/30 text-porcelain-dark hover:text-porcelain border border-white/5'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] opacity-75">({tab.count})</span>
            </button>
          ))}
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by customer, ID..."
          className="bg-warm-stone/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-porcelain placeholder-porcelain-dark focus:outline-none focus:ring-1 focus:ring-champagne/40 w-full sm:w-56 font-sans"
        />
      </div>

      {/* Requests List */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-porcelain-dark text-sm rounded-2xl bg-warm-stone/20 border border-white/5">
          No customer requests matching the criteria.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((req) => (
            <div
              key={req.id}
              className="p-5 rounded-2xl bg-satin-card border border-white/10 hover:border-white/20 transition-all space-y-4 shadow-card"
            >
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <OathArc status={req.status === 'completed' ? 'completed' : 'in_progress'} size="md" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-sage font-bold">{req.id}</span>
                      <span className="text-white/20 text-xs">•</span>
                      <span className="text-xs text-porcelain-dark font-sans">{req.category}</span>
                      <span className="text-white/20 text-xs">•</span>
                      <span className="text-xs text-porcelain-muted font-mono">{req.customerName}</span>
                    </div>
                    <h3
                      onClick={() => onSelectRequest(req)}
                      className="font-serif text-xl text-porcelain hover:text-champagne transition-colors cursor-pointer mt-0.5"
                    >
                      {req.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <Badge status={req.status} size="md" />
                  {req.completionOtp && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-champagne/15 text-champagne border border-champagne/30">
                      {req.completionOtp.verifiedAt ? 'OTP Verified' : 'OTP Active'}
                    </span>
                  )}
                </div>
              </div>

              {/* Description preview */}
              <p className="text-xs text-porcelain-dark font-sans line-clamp-2 leading-relaxed">
                {req.description}
              </p>

              {/* Status Actions Bar */}
              <div className="flex flex-wrap items-center justify-between pt-3 border-t border-white/5 gap-3">
                <div className="flex items-center gap-3 text-xs font-mono text-porcelain-dark">
                  <span>Customer: <strong className="text-porcelain font-normal">{req.customerPhone}</strong></span>
                  {req.appointment && (
                    <span className="text-lavender flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {req.appointment.date} @ {req.appointment.time}
                    </span>
                  )}
                  {req.attachments.length > 0 && (
                    <span className="text-porcelain-muted">
                      {req.attachments.length} attachments
                    </span>
                  )}
                </div>

                {/* Workflow Action Buttons */}
                <div className="flex items-center gap-2">
                  {req.status === 'new' && (
                    <>
                      <Button
                        size="sm"
                        variant="sage"
                        onClick={() =>
                          handleUpdateStatus(
                            req.id,
                            'accepted',
                            'Accepted by Business',
                            'Work scheduled for bench intake.'
                          )
                        }
                      >
                        Accept Request
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleUpdateStatus(
                            req.id,
                            'rejected',
                            'Declined',
                            'Capacity unavailable.'
                          )
                        }
                      >
                        Decline
                      </Button>
                    </>
                  )}

                  {req.status === 'accepted' && (
                    <Button
                      size="sm"
                      variant="champagne"
                      onClick={() =>
                        handleUpdateStatus(
                          req.id,
                          'in_progress',
                          'Bench Work Begun',
                          'Marcus Vance commenced diagnostic and micro-soldering.'
                        )
                      }
                      icon={<Play className="w-3.5 h-3.5" />}
                    >
                      Start Work
                    </Button>
                  )}

                  {req.status === 'in_progress' && (
                    <>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          handleUpdateStatus(
                            req.id,
                            'waiting',
                            'Waiting on Part / Approval',
                            'Awaiting replacement component delivery.'
                          )
                        }
                      >
                        Set Waiting
                      </Button>

                      {/* COMPLETION OTP VERIFICATION BUTTON */}
                      {!req.completionOtp ? (
                        <Button
                          size="sm"
                          variant="champagne"
                          onClick={() => handleInitiateOtp(req)}
                          icon={<KeyRound className="w-3.5 h-3.5" />}
                        >
                          Request Completion OTP
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="sage"
                          onClick={() => onOpenOtpModal(req)}
                          icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                        >
                          Verify Customer OTP
                        </Button>
                      )}
                    </>
                  )}

                  {req.status === 'waiting' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        handleUpdateStatus(
                          req.id,
                          'in_progress',
                          'Resumed Work',
                          'Components arrived; resuming bench testing.'
                        )
                      }
                    >
                      Resume Work
                    </Button>
                  )}

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onSelectRequest(req)}
                    className="text-porcelain-dark hover:text-porcelain text-xs"
                  >
                    Details →
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
