import React, { useState } from 'react';
import { Bell, Check, Clock, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { storage } from '../../services/storage';
import { AppNotification } from '../../types';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  userId?: string;
  onNavigateToEntity?: (type: 'request' | 'commitment' | 'appointment' | 'business', id: string) => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  isOpen,
  onClose,
  userId,
  onNavigateToEntity
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const notifications = storage.getNotifications(userId);

  if (!isOpen) return null;

  const filtered = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'overdue':
        return <AlertTriangle className="w-4 h-4 text-terracotta" />;
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-sage" />;
      case 'deadline':
      case 'appointment':
        return <Clock className="w-4 h-4 text-champagne" />;
      default:
        return <Bell className="w-4 h-4 text-porcelain-muted" />;
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-transparent"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="absolute right-4 top-16 w-96 max-w-[calc(100vw-2rem)] bg-warm-black border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        style={{
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.8), 0 0 25px -5px rgba(197, 176, 138, 0.08)'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-warm-stone/40">
          <div className="flex items-center gap-2">
            <span className="font-serif text-lg tracking-wide text-porcelain">
              Notifications
            </span>
            {unreadCount > 0 && (
              <span className="bg-champagne/20 text-champagne text-[10px] font-mono font-medium px-2 py-0.5 rounded-full">
                {unreadCount} new
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={() => storage.markAllNotificationsAsRead(userId)}
              className="text-[11px] text-champagne hover:text-champagne-light flex items-center gap-1 font-medium tracking-wide transition-colors"
            >
              <Check className="w-3 h-3" />
              <span>Mark all read</span>
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 px-4 py-2 border-b border-white/5 bg-warm-black/50 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded text-xs transition-colors ${
              filter === 'all'
                ? 'bg-white/10 text-porcelain font-medium'
                : 'text-porcelain-dark hover:text-porcelain'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-2.5 py-1 rounded text-xs transition-colors ${
              filter === 'unread'
                ? 'bg-white/10 text-porcelain font-medium'
                : 'text-porcelain-dark hover:text-porcelain'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>

        {/* Notification List */}
        <div className="max-h-96 overflow-y-auto divide-y divide-white/5">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-porcelain-dark text-xs space-y-1">
              <p>No notifications found.</p>
              <p className="text-[11px] text-porcelain-dark/60 font-serif italic">
                All promises are accounted for.
              </p>
            </div>
          ) : (
            filtered.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  storage.markNotificationAsRead(n.id);
                  if (n.relatedEntity && onNavigateToEntity) {
                    onNavigateToEntity(n.relatedEntity.type, n.relatedEntity.id);
                    onClose();
                  }
                }}
                className={`p-3.5 hover:bg-white/[0.04] transition-colors cursor-pointer group flex items-start gap-3 ${
                  !n.read ? 'bg-champagne/[0.03]' : ''
                }`}
              >
                <div className="p-1.5 rounded-md bg-warm-stone/50 mt-0.5 flex-shrink-0">
                  {getIcon(n.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-xs font-medium truncate ${!n.read ? 'text-porcelain font-semibold' : 'text-porcelain-muted'}`}>
                      {n.title}
                    </p>
                    {!n.read && (
                      <span className="w-1.5 h-1.5 rounded-full bg-champagne flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-porcelain-dark mt-0.5 line-clamp-2 font-sans">
                    {n.description}
                  </p>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-porcelain-dark/60 font-mono">
                    <span>
                      {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {n.relatedEntity && (
                      <span className="text-champagne/80 group-hover:text-champagne flex items-center gap-0.5">
                        View item <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};
