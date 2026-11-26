import React, { useState } from 'react';
import { Search, Bell, Sparkles, User, ChevronDown, RefreshCw, LogOut } from 'lucide-react';
import { OathArc } from '../ui/OathArc';
import { NotificationPanel } from './NotificationPanel';
import { storage } from '../../services/storage';
import { User as UserType } from '../../types';

interface TopBarProps {
  currentUser: UserType | null;
  onOpenSearch: () => void;
  onNavigateToEntity?: (type: 'request' | 'commitment' | 'appointment' | 'business', id: string) => void;
  onLogout?: () => void;
  onSwitchUser?: (type: 'business' | 'customer_student' | 'customer_general') => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentUser,
  onOpenSearch,
  onNavigateToEntity,
  onLogout,
  onSwitchUser
}) => {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const notifications = storage.getNotifications(currentUser?.id);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="h-16 px-6 border-b border-white/10 bg-warm-black/90 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between">
      {/* Brand & Tagline */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5 group cursor-pointer">
          <OathArc status="in_progress" size="md" showGlow />
          <div>
            <span className="font-serif text-2xl font-normal tracking-wider text-porcelain group-hover:text-champagne transition-colors">
              OATH
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-serif italic text-champagne/80 tracking-wide">
              A promise, kept.
            </span>
          </div>
        </div>

        {/* Prototype & Sample Data Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-porcelain-dark">
          <Sparkles className="w-3 h-3 text-champagne" />
          <span>Demo: Aster Repair Studio</span>
        </div>
      </div>

      {/* Center Search trigger */}
      <div className="flex-1 max-w-md mx-6 hidden md:block">
        <button
          onClick={onOpenSearch}
          className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-lg bg-warm-stone/40 border border-white/10 text-porcelain-dark hover:border-champagne/40 hover:text-porcelain transition-all text-xs"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-champagne" />
            <span className="font-sans">Search promises, requests, customers...</span>
          </div>
          <kbd className="font-mono text-[10px] text-porcelain-dark/70 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Mobile Search Button */}
        <button
          onClick={onOpenSearch}
          className="p-2 rounded-lg text-porcelain-muted hover:text-porcelain hover:bg-white/5 md:hidden"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2 rounded-lg text-porcelain-muted hover:text-porcelain hover:bg-white/5 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-champagne animate-pulse-subtle" />
            )}
          </button>

          <NotificationPanel
            isOpen={isNotifOpen}
            onClose={() => setIsNotifOpen(false)}
            userId={currentUser?.id}
            onNavigateToEntity={onNavigateToEntity}
          />
        </div>

        {/* User Profile & Demo Switcher Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg bg-warm-stone/40 border border-white/10 hover:border-white/20 transition-all text-xs text-left"
          >
            <div className="w-6 h-6 rounded-full bg-champagne/20 border border-champagne/40 flex items-center justify-center text-[10px] font-mono text-champagne font-bold">
              {currentUser?.name.charAt(0) || 'U'}
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-medium text-porcelain leading-none">
                {currentUser?.name || 'Guest'}
              </div>
              <div className="text-[10px] font-mono text-champagne/80 mt-0.5 leading-none uppercase">
                {currentUser?.role === 'business'
                  ? 'Business Owner'
                  : currentUser?.customerType === 'student'
                  ? 'Student'
                  : 'Customer'}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-porcelain-dark" />
          </button>

          {isUserMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40 bg-transparent"
                onClick={() => setIsUserMenuOpen(false)}
              />
              <div
                className="absolute right-0 top-12 w-64 bg-warm-black border border-white/10 rounded-xl shadow-2xl z-50 p-2 space-y-1 animate-in fade-in zoom-in-95 duration-150"
                style={{
                  boxShadow: '0 20px 40px -10px rgba(0,0,0,0.8), 0 0 20px -5px rgba(197,176,138,0.1)'
                }}
              >
                <div className="px-3 py-2 border-b border-white/5">
                  <div className="text-xs font-medium text-porcelain">{currentUser?.name}</div>
                  <div className="text-[11px] font-mono text-porcelain-dark truncate">
                    {currentUser?.email}
                  </div>
                </div>

                {/* Persona Switchers */}
                <div className="py-1">
                  <div className="px-3 py-1 text-[10px] uppercase font-mono tracking-wider text-champagne">
                    Switch Demo Persona
                  </div>
                  <button
                    onClick={() => {
                      onSwitchUser?.('business');
                      setIsUserMenuOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 rounded-lg text-left text-xs flex items-center justify-between transition-colors ${
                      currentUser?.role === 'business'
                        ? 'bg-champagne/15 text-champagne font-medium'
                        : 'text-porcelain-muted hover:text-porcelain hover:bg-white/5'
                    }`}
                  >
                    <span>Marcus Vance (Owner)</span>
                    <span className="text-[10px] font-mono">Business</span>
                  </button>
                  <button
                    onClick={() => {
                      onSwitchUser?.('customer_student');
                      setIsUserMenuOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 rounded-lg text-left text-xs flex items-center justify-between transition-colors ${
                      currentUser?.role === 'customer' && currentUser?.customerType === 'student'
                        ? 'bg-champagne/15 text-champagne font-medium'
                        : 'text-porcelain-muted hover:text-porcelain hover:bg-white/5'
                    }`}
                  >
                    <span>Rahul Sharma (Hostel)</span>
                    <span className="text-[10px] font-mono">Student</span>
                  </button>
                  <button
                    onClick={() => {
                      onSwitchUser?.('customer_general');
                      setIsUserMenuOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 rounded-lg text-left text-xs flex items-center justify-between transition-colors ${
                      currentUser?.role === 'customer' && currentUser?.customerType === 'general'
                        ? 'bg-champagne/15 text-champagne font-medium'
                        : 'text-porcelain-muted hover:text-porcelain hover:bg-white/5'
                    }`}
                  >
                    <span>Clara Sterling</span>
                    <span className="text-[10px] font-mono">General</span>
                  </button>
                </div>

                <div className="border-t border-white/5 pt-1">
                  <button
                    onClick={() => {
                      storage.initIfEmpty(true);
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full px-3 py-1.5 rounded-lg text-left text-xs text-porcelain-dark hover:text-porcelain hover:bg-white/5 flex items-center gap-2 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Sample Data</span>
                  </button>
                  {onLogout && (
                    <button
                      onClick={() => {
                        onLogout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full px-3 py-1.5 rounded-lg text-left text-xs text-terracotta hover:bg-terracotta/10 flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
