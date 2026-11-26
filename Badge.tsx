import React from 'react';

export type StatusType =
  | 'new'
  | 'accepted'
  | 'in_progress'
  | 'waiting'
  | 'appointment_scheduled'
  | 'overdue'
  | 'completed'
  | 'rejected'
  | 'cancelled'
  | 'captured'
  | 'confirmed'
  | 'rescheduled';

interface BadgeProps {
  status: StatusType | string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
  showDot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  status,
  label,
  size = 'md',
  className = '',
  showDot = true
}) => {
  const normalized = status.toLowerCase();

  const getStyle = (s: string) => {
    switch (s) {
      case 'completed':
        return {
          bg: 'bg-sage/10 text-sage-light border-sage/30',
          dot: 'bg-sage',
          text: label || 'Completed'
        };
      case 'in_progress':
        return {
          bg: 'bg-champagne/10 text-champagne-light border-champagne/30',
          dot: 'bg-champagne animate-pulse-subtle',
          text: label || 'In Progress'
        };
      case 'overdue':
        return {
          bg: 'bg-terracotta/15 text-terracotta-light border-terracotta/40',
          dot: 'bg-terracotta animate-pulse-subtle',
          text: label || 'Overdue'
        };
      case 'waiting':
        return {
          bg: 'bg-lavender/10 text-lavender-light border-lavender/25',
          dot: 'bg-lavender',
          text: label || 'Waiting'
        };
      case 'new':
      case 'captured':
        return {
          bg: 'bg-white/[0.06] text-porcelain-muted border-white/10',
          dot: 'bg-porcelain-dark',
          text: label || (s === 'captured' ? 'Captured' : 'New')
        };
      case 'accepted':
      case 'confirmed':
        return {
          bg: 'bg-champagne/10 text-champagne border-champagne/20',
          dot: 'bg-champagne',
          text: label || (s === 'confirmed' ? 'Confirmed' : 'Accepted')
        };
      case 'appointment_scheduled':
        return {
          bg: 'bg-lavender/15 text-lavender border-lavender/30',
          dot: 'bg-lavender',
          text: label || 'Scheduled'
        };
      case 'rejected':
      case 'cancelled':
        return {
          bg: 'bg-white/[0.04] text-porcelain-dark border-white/10 line-through opacity-75',
          dot: 'bg-porcelain-dark',
          text: label || (s === 'rejected' ? 'Rejected' : 'Cancelled')
        };
      default:
        return {
          bg: 'bg-white/[0.05] text-porcelain border-white/10',
          dot: 'bg-champagne',
          text: label || s
        };
    }
  };

  const style = getStyle(normalized);
  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border uppercase tracking-wider font-sans select-none ${sizeClass} ${style.bg} ${className}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${style.dot}`} />}
      <span>{style.text}</span>
    </span>
  );
};
