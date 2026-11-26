import React, { useState, useEffect } from 'react';
import { User, Business, RequestItem, Commitment } from '../../types';
import { storage } from '../../services/storage';
import { TopBar } from '../../components/common/TopBar';
import { GlobalSearch } from '../../components/common/GlobalSearch';
import { BusinessDashboard } from './BusinessDashboard';
import { RequestsManagement } from './RequestsManagement';
import { CommitmentsView } from './CommitmentsView';
import { NewCommitmentModal } from './NewCommitmentModal';
import { CommitmentDetailDrawer } from './CommitmentDetailDrawer';
import { AppointmentsAvailabilityView } from './AppointmentsAvailabilityView';
import { CustomerDirectory } from './CustomerDirectory';
import { InsightsView } from './InsightsView';
import { OtpVerificationModal } from '../../components/common/OtpVerificationModal';
import { RequestDetailDrawer } from '../customer/RequestDetailDrawer';
import {
  LayoutDashboard,
  FileText,
  CheckCircle2,
  Calendar,
  Users,
  Clock,
  BarChart3,
  Plus,
  AlertTriangle
} from 'lucide-react';
import { OathArc } from '../../components/ui/OathArc';

interface BusinessShellProps {
  currentUser: User;
  onLogout: () => void;
  onSwitchUser: (type: 'business' | 'customer_student' | 'customer_general') => void;
}

export const BusinessShell: React.FC<BusinessShellProps> = ({
  currentUser,
  onLogout,
  onSwitchUser
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'requests' | 'commitments' | 'appointments' | 'customers' | 'availability' | 'insights'
  >('overview');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Modals & Drawers
  const [isNewCommitmentOpen, setIsNewCommitmentOpen] = useState(false);
  const [selectedCommitment, setSelectedCommitment] = useState<Commitment | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
  const [otpRequest, setOtpRequest] = useState<RequestItem | null>(null);

  // Live storage subscription
  const [, setTick] = useState(0);
  useEffect(() => {
    return storage.subscribe(() => setTick((t) => t + 1));
  }, []);

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const business = storage.getBusinessById(currentUser.businessId || 'biz_aster_01') || storage.getBusinesses()[0];
  const allRequests = storage.getRequests().filter((r) => r.businessId === business.id);
  const allCommitments = storage.getCommitments().filter((c) => c.businessId === business.id);
  const allAppointments = storage.getAppointments().filter((a) => a.businessId === business.id);
  const allCustomers = storage.getCustomers();

  const overdueCount = allCommitments.filter((c) => c.status === 'overdue').length;
  const newRequestsCount = allRequests.filter((r) => r.status === 'new').length;

  const handleGlobalSearchResult = (type: string, id: string) => {
    if (type === 'commitment') {
      const comm = storage.getCommitmentById(id);
      if (comm) setSelectedCommitment(comm);
    } else if (type === 'request') {
      const req = storage.getRequestById(id);
      if (req) setSelectedRequest(req);
    } else if (type === 'customer') {
      setActiveTab('customers');
    } else if (type === 'appointment') {
      setActiveTab('appointments');
    }
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'requests',
      label: 'Requests',
      icon: FileText,
      badge: newRequestsCount > 0 ? newRequestsCount : undefined
    },
    {
      id: 'commitments',
      label: 'Commitments',
      icon: CheckCircle2,
      alertBadge: overdueCount > 0 ? overdueCount : undefined
    },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'availability', label: 'Availability', icon: Clock },
    { id: 'insights', label: 'Insights', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-obsidian-pure flex flex-col text-porcelain">
      {/* Top Application Bar */}
      <TopBar
        currentUser={currentUser}
        onOpenSearch={() => setIsSearchOpen(true)}
        onLogout={onLogout}
        onSwitchUser={onSwitchUser}
        onNavigateToEntity={(type, id) => handleGlobalSearchResult(type, id)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Compact Navigation Rail */}
        <aside className="w-16 md:w-60 border-r border-white/10 bg-warm-black/60 flex flex-col justify-between py-5 flex-shrink-0">
          <div className="space-y-6">
            {/* Quick Action Button */}
            <div className="px-3 hidden md:block">
              <button
                onClick={() => setIsNewCommitmentOpen(true)}
                className="w-full py-2.5 px-3 rounded-xl bg-champagne text-obsidian font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-luminous hover:bg-champagne-light transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>New Promise</span>
              </button>
            </div>

            {/* Nav list */}
            <nav className="space-y-1 px-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                      isActive
                        ? 'bg-champagne/15 text-champagne font-semibold border border-champagne/30'
                        : 'text-porcelain-muted hover:text-porcelain hover:bg-white/5 border border-transparent'
                    }`}
                    title={item.label}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-champagne' : 'text-porcelain-dark group-hover:text-porcelain'}`} />
                    <span className="hidden md:inline truncate">{item.label}</span>

                    {/* Alert badge for overdue */}
                    {item.alertBadge && (
                      <span className="hidden md:inline-block ml-auto text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-terracotta/20 text-terracotta border border-terracotta/40 font-bold">
                        {item.alertBadge} overdue
                      </span>
                    )}

                    {/* Standard count badge */}
                    {item.badge && !item.alertBadge && (
                      <span className="hidden md:inline-block ml-auto text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-champagne/20 text-champagne border border-champagne/40">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Business Studio Identity at bottom of rail */}
          <div className="px-3">
            <div className="p-3 rounded-xl bg-warm-stone/40 border border-white/5 hidden md:block">
              <div className="text-[10px] font-mono text-champagne uppercase">
                {business.oathId}
              </div>
              <div className="text-xs font-medium text-porcelain truncate mt-0.5">
                {business.name}
              </div>
              <div className="text-[10px] text-porcelain-dark truncate mt-0.5 font-mono">
                {business.category}
              </div>
            </div>
          </div>
        </aside>

        {/* Independent Active Workspace View (No page scroll navigation) */}
        <main className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 bg-architectural-radial">
          {activeTab === 'overview' && (
            <BusinessDashboard
              business={business}
              requests={allRequests}
              commitments={allCommitments}
              appointments={allAppointments}
              onOpenNewCommitment={() => setIsNewCommitmentOpen(true)}
              onSelectCommitment={(comm) => setSelectedCommitment(comm)}
              onSelectRequest={(req) => setSelectedRequest(req)}
              onOpenOtpModal={(req) => setOtpRequest(req)}
              onNavigateTab={(tab) => setActiveTab(tab as any)}
            />
          )}

          {activeTab === 'requests' && (
            <RequestsManagement
              requests={allRequests}
              onOpenOtpModal={(req) => setOtpRequest(req)}
              onSelectRequest={(req) => setSelectedRequest(req)}
            />
          )}

          {activeTab === 'commitments' && (
            <CommitmentsView
              commitments={allCommitments}
              customers={allCustomers}
              activeRequests={allRequests}
              onSelectCommitment={(comm) => setSelectedCommitment(comm)}
              onOpenNewCommitment={() => setIsNewCommitmentOpen(true)}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentsAvailabilityView
              business={business}
              appointments={allAppointments}
            />
          )}

          {activeTab === 'customers' && (
            <CustomerDirectory
              customers={allCustomers}
              requests={allRequests}
              commitments={allCommitments}
            />
          )}

          {activeTab === 'availability' && (
            <AppointmentsAvailabilityView
              business={business}
              appointments={allAppointments}
            />
          )}

          {activeTab === 'insights' && (
            <InsightsView business={business} />
          )}
        </main>
      </div>

      {/* Global Command Palette (Ctrl + K) */}
      <GlobalSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleGlobalSearchResult}
      />

      {/* New Commitment Modal */}
      <NewCommitmentModal
        isOpen={isNewCommitmentOpen}
        onClose={() => setIsNewCommitmentOpen(false)}
        businessId={business.id}
        customers={allCustomers}
        activeRequests={allRequests}
        onCommitmentCreated={(comm) => {
          setSelectedCommitment(comm);
        }}
      />

      {/* Commitment Detail Drawer with Overdue Decision Panel */}
      <CommitmentDetailDrawer
        isOpen={!!selectedCommitment}
        commitment={selectedCommitment}
        onClose={() => setSelectedCommitment(null)}
        onCommitmentUpdated={(updated) => setSelectedCommitment(updated)}
      />

      {/* Request Details Drawer */}
      <RequestDetailDrawer
        isOpen={!!selectedRequest}
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
      />

      {/* OTP Verification Modal */}
      <OtpVerificationModal
        isOpen={!!otpRequest}
        request={otpRequest}
        onClose={() => setOtpRequest(null)}
        onSuccess={() => {
          setOtpRequest(null);
        }}
      />
    </div>
  );
};
