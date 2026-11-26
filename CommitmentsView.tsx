import React, { useState } from 'react';
import { Commitment, Customer, RequestItem } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { OathArc } from '../../components/ui/OathArc';
import { Button } from '../../components/ui/Button';
import { Plus, Clock, Calendar, AlertTriangle, ArrowRight, User, CheckCircle2, RotateCcw } from 'lucide-react';

interface CommitmentsViewProps {
  commitments: Commitment[];
  customers: Customer[];
  activeRequests: RequestItem[];
  onSelectCommitment: (comm: Commitment) => void;
  onOpenNewCommitment: () => void;
  initialFilter?: string;
}

export const CommitmentsView: React.FC<CommitmentsViewProps> = ({
  commitments,
  onSelectCommitment,
  onOpenNewCommitment,
  initialFilter = 'all'
}) => {
  const [filter, setFilter] = useState(initialFilter);

  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];

  const getFilteredCommitments = () => {
    switch (filter) {
      case 'active':
        return commitments.filter((c) => c.status === 'in_progress' || c.status === 'captured');
      case 'due_today':
        return commitments.filter(
          (c) => c.status !== 'completed' && c.deadline.startsWith(todayStr)
        );
      case 'overdue':
        return commitments.filter((c) => c.status === 'overdue');
      case 'fulfilled':
        return commitments.filter((c) => c.status === 'completed');
      case 'upcoming':
        return commitments.filter(
          (c) => c.status !== 'completed' && c.deadline > todayStr + 'T23:59:59'
        );
      default:
        return commitments;
    }
  };

  const filtered = getFilteredCommitments();

  const filterTabs = [
    { id: 'all', label: 'All Promises', count: commitments.length },
    {
      id: 'active',
      label: 'Active',
      count: commitments.filter((c) => c.status === 'in_progress' || c.status === 'captured').length
    },
    {
      id: 'due_today',
      label: 'Due Today',
      count: commitments.filter((c) => c.status !== 'completed' && c.deadline.startsWith(todayStr)).length
    },
    {
      id: 'overdue',
      label: 'Overdue',
      count: commitments.filter((c) => c.status === 'overdue').length,
      isAlert: commitments.some((c) => c.status === 'overdue')
    },
    {
      id: 'fulfilled',
      label: 'Fulfilled',
      count: commitments.filter((c) => c.status === 'completed').length
    }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5 flex items-center gap-2">
            <span>Core Service Engine</span>
            <span>•</span>
            <span className="font-serif italic text-champagne-light">A promise, kept.</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
            Commitments &amp; Promises
          </h1>
          <p className="text-sm text-porcelain-muted mt-1 font-sans">
            Every customer promise is held to a verified deadline with automatic accountability and reschedule audits.
          </p>
        </div>

        <Button
          variant="champagne"
          size="md"
          onClick={onOpenNewCommitment}
          icon={<Plus className="w-4 h-4" />}
          className="shadow-luminous"
        >
          Capture Commitment
        </Button>
      </div>

      {/* Filter Tabs Bar */}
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
                tab.isAlert
                  ? 'bg-terracotta/20 text-terracotta border border-terracotta/40 font-bold'
                  : filter === tab.id
                  ? 'bg-champagne/30 text-champagne-light'
                  : 'bg-white/5'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Commitments Cards List */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-porcelain-dark text-sm rounded-2xl bg-warm-stone/20 border border-white/5 space-y-2">
          <p>No commitments found matching the selected filter.</p>
          <Button variant="outline" size="sm" onClick={onOpenNewCommitment} className="mt-2">
            + Capture New Promise
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((comm) => {
            const isOverdue = comm.status === 'overdue';
            const isFulfilled = comm.status === 'completed';

            return (
              <div
                key={comm.id}
                onClick={() => onSelectCommitment(comm)}
                className={`p-5 rounded-2xl bg-satin-card border transition-all cursor-pointer group space-y-3 shadow-card ${
                  isOverdue
                    ? 'border-terracotta/40 hover:border-terracotta/70 bg-gradient-to-r from-terracotta/5 to-transparent'
                    : isFulfilled
                    ? 'border-white/5 hover:border-sage/40'
                    : 'border-white/10 hover:border-champagne/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <OathArc status={comm.status} size="md" showGlow />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-champagne/80 font-bold">
                          {comm.id}
                        </span>
                        <span className="text-white/20 text-xs">•</span>
                        <span className="text-xs text-porcelain-muted font-sans">
                          {comm.customerName}
                        </span>
                        <span className="text-white/20 text-xs">•</span>
                        <span className="text-[11px] font-mono text-porcelain-dark">
                          {comm.category}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl text-porcelain group-hover:text-champagne transition-colors mt-0.5">
                        {comm.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {comm.rescheduleCount > 0 && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-terracotta/15 text-terracotta border border-terracotta/30 flex items-center gap-1">
                        <RotateCcw className="w-3 h-3" />
                        <span>Rescheduled {comm.rescheduleCount}x</span>
                      </span>
                    )}
                    <Badge status={comm.status} size="md" />
                  </div>
                </div>

                {/* Metadata strip */}
                <div className="flex flex-wrap items-center justify-between pt-3 border-t border-white/5 text-xs font-mono text-porcelain-dark gap-2">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-champagne/70" />
                      <span>Assigned: {comm.responsiblePerson}</span>
                    </span>

                    {comm.linkedRequestId && (
                      <span className="text-sage/80 hidden md:inline">
                        Request: {comm.linkedRequestId}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`flex items-center gap-1.5 ${isOverdue ? 'text-terracotta font-bold' : 'text-champagne'}`}>
                      {isOverdue ? (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isOverdue ? 'Overdue since' : 'Deadline'}: {comm.deadline.replace('T', ' ')}
                      </span>
                    </div>

                    <span className="text-champagne group-hover:translate-x-1 transition-transform flex items-center gap-1 font-sans text-xs">
                      View details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
