import React from 'react';
import { storage } from '../../services/storage';
import { Business } from '../../types';
import {
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertTriangle,
  RotateCcw,
  Calendar,
  Sparkles,
  BarChart3
} from 'lucide-react';

interface InsightsViewProps {
  business: Business;
}

export const InsightsView: React.FC<InsightsViewProps> = ({ business }) => {
  const metrics = storage.getInsightsMetrics(business.id);

  const categories = Object.entries(metrics.categoryCounts);
  const maxCategoryCount = Math.max(...categories.map(([, count]) => count), 1);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="pb-6 border-b border-white/10">
        <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5 flex items-center gap-2">
          <span>Operational Intelligence</span>
          <span>•</span>
          <span className="font-mono text-porcelain-dark">Live Metrics</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
          Insights &amp; Fulfillment
        </h1>
        <p className="text-sm text-porcelain-muted mt-1 font-sans">
          Accurate accountability metrics calculated directly from your real stored promises and service records.
        </p>
      </div>

      {/* KPI Cards Row (Architectural composition, non-generic) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* On-Time Fulfilment Rate */}
        <div className="p-5 rounded-2xl bg-satin-card border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-sage">
            <span>On-Time Rate</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div className="font-serif text-4xl text-porcelain font-light">
            {metrics.onTimeRate}%
          </div>
          <p className="text-[11px] text-porcelain-dark font-sans">
            Promises fulfilled on or before the first committed deadline.
          </p>
        </div>

        {/* Active Commitments */}
        <div className="p-5 rounded-2xl bg-satin-card border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-champagne">
            <span>Active Promises</span>
            <Clock className="w-4 h-4" />
          </div>
          <div className="font-serif text-4xl text-porcelain font-light">
            {metrics.activeCommitments}
          </div>
          <p className="text-[11px] text-porcelain-dark font-sans">
            Currently underway or captured on clean benches.
          </p>
        </div>

        {/* Overdue Commitments */}
        <div className="p-5 rounded-2xl bg-satin-card border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-terracotta">
            <span>Overdue Commitments</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className={`font-serif text-4xl font-light ${metrics.overdueCommitments > 0 ? 'text-terracotta' : 'text-porcelain'}`}>
            {metrics.overdueCommitments}
          </div>
          <p className="text-[11px] text-porcelain-dark font-sans">
            Past deadline and requiring accountable owner review.
          </p>
        </div>

        {/* Repeated Rescheduling Count */}
        <div className="p-5 rounded-2xl bg-satin-card border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-lavender">
            <span>Reschedules</span>
            <RotateCcw className="w-4 h-4" />
          </div>
          <div className="font-serif text-4xl text-porcelain font-light">
            {metrics.totalReschedules}
          </div>
          <p className="text-[11px] text-porcelain-dark font-sans">
            Total deadline adjustments audited with customer notice.
          </p>
        </div>
      </div>

      {/* Main Charts & Visualizations (Restrained editorial SVG design) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown (Clean horizontal bar chart) */}
        <div className="p-6 rounded-2xl bg-satin-card border border-white/10 space-y-5 shadow-card">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl text-porcelain font-normal">
              Request Category Distribution
            </h3>
            <span className="text-xs font-mono text-porcelain-dark">
              {metrics.totalRequests} Total
            </span>
          </div>

          <div className="space-y-3.5 pt-2">
            {categories.map(([cat, count]) => {
              const pct = Math.round((count / metrics.totalRequests) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-porcelain">{cat}</span>
                    <span className="text-champagne">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-warm-stone/60 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-champagne/60 to-champagne transition-all duration-700"
                      style={{ width: `${(count / maxCategoryCount) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Commitments State Distribution */}
        <div className="p-6 rounded-2xl bg-satin-card border border-white/10 space-y-5 shadow-card">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl text-porcelain font-normal">
              Commitment Fulfilment Health
            </h3>
            <span className="text-xs font-mono text-porcelain-dark">
              {metrics.totalCommitments} Tracked
            </span>
          </div>

          <div className="space-y-4 pt-2">
            {/* Fulfilled */}
            <div className="p-3.5 rounded-xl bg-warm-stone/30 border border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-sage flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage" />
                Fulfilled &amp; Signed Off
              </span>
              <span className="font-bold text-porcelain">{metrics.fulfilledCommitments}</span>
            </div>

            {/* Active */}
            <div className="p-3.5 rounded-xl bg-warm-stone/30 border border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-champagne flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-champagne" />
                Active / Captured
              </span>
              <span className="font-bold text-porcelain">{metrics.activeCommitments}</span>
            </div>

            {/* Overdue */}
            <div className="p-3.5 rounded-xl bg-warm-stone/30 border border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-terracotta flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-terracotta" />
                Overdue Action Required
              </span>
              <span className="font-bold text-terracotta">{metrics.overdueCommitments}</span>
            </div>

            {/* Appointment Occupancy */}
            <div className="p-3.5 rounded-xl bg-warm-stone/30 border border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-lavender flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lavender" />
                Scheduled Appointment Slots
              </span>
              <span className="font-bold text-porcelain">{metrics.appointmentVolume}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
