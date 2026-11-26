import React, { useState, useEffect } from 'react';
import { User, RequestItem, Business, Appointment } from '../../types';
import { storage } from '../../services/storage';
import { TopBar } from '../../components/common/TopBar';
import { GlobalSearch } from '../../components/common/GlobalSearch';
import { CustomerHome } from './CustomerHome';
import { DiscoverBusinesses } from './DiscoverBusinesses';
import { MyRequests } from './MyRequests';
import { CustomerAppointments } from './CustomerAppointments';
import { CreateRequestModal } from './CreateRequestModal';
import { RequestDetailDrawer } from './RequestDetailDrawer';
import { BusinessProfileDrawer } from './BusinessProfileDrawer';
import {
  Home,
  Search,
  FileText,
  Calendar,
  CheckCircle2,
  Bell,
  User as UserIcon,
  Plus
} from 'lucide-react';
import { OathArc } from '../../components/ui/OathArc';

interface CustomerShellProps {
  currentUser: User;
  onLogout: () => void;
  onSwitchUser: (type: 'business' | 'customer_student' | 'customer_general') => void;
}

export const CustomerShell: React.FC<CustomerShellProps> = ({
  currentUser,
  onLogout,
  onSwitchUser
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'discover' | 'requests' | 'appointments' | 'completed' | 'notifications' | 'profile'>('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Modals & Drawers state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createModalPathway, setCreateModalPathway] = useState<'general_issue' | 'scheduled_service'>('general_issue');
  const [preselectedBizId, setPreselectedBizId] = useState<string | undefined>(undefined);

  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  // Live storage subscriptions
  const [, setTick] = useState(0);
  useEffect(() => {
    return storage.subscribe(() => setTick((t) => t + 1));
  }, []);

  // Keyboard shortcut Ctrl+K for search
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

  const allRequests = storage.getRequests().filter((r) => r.customerId === currentUser.id);
  const allAppointments = storage.getAppointments().filter((a) => a.customerId === currentUser.id);

  const handleOpenCreateModal = (pathway: 'general_issue' | 'scheduled_service' = 'general_issue', bizId?: string) => {
    setCreateModalPathway(pathway);
    setPreselectedBizId(bizId);
    setIsCreateModalOpen(true);
  };

  const handleGlobalSearchResult = (type: string, id: string) => {
    if (type === 'request') {
      const req = storage.getRequestById(id);
      if (req) setSelectedRequest(req);
    } else if (type === 'business') {
      const biz = storage.getBusinessById(id);
      if (biz) setSelectedBusiness(biz);
    } else if (type === 'appointment') {
      setActiveTab('appointments');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'discover', label: 'Find a Business', icon: Search },
    { id: 'requests', label: 'My Requests', icon: FileText, badge: allRequests.filter(r => r.status === 'in_progress').length },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: allAppointments.filter(a => a.status === 'confirmed').length },
    { id: 'completed', label: 'Resolved Archive', icon: CheckCircle2 }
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
        {/* Compact Navigation Rail (Desktop First) */}
        <aside className="w-16 md:w-60 border-r border-white/10 bg-warm-black/60 flex flex-col justify-between py-5 flex-shrink-0">
          <div className="space-y-6">
            {/* Quick Action button for desktop */}
            <div className="px-3 hidden md:block">
              <button
                onClick={() => handleOpenCreateModal('general_issue')}
                className="w-full py-2.5 px-3 rounded-xl bg-champagne text-obsidian font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-luminous hover:bg-champagne-light transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Start Request</span>
              </button>
            </div>

            {/* Navigation links */}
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
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="hidden md:inline-block ml-auto text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-champagne/20 text-champagne border border-champagne/40">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Customer Profile Card at bottom of rail */}
          <div className="px-3">
            <div className="p-3 rounded-xl bg-warm-stone/40 border border-white/5 hidden md:block">
              <div className="text-[11px] font-mono text-champagne uppercase">
                {currentUser.customerType === 'student' ? 'Student Account' : 'General Client'}
              </div>
              <div className="text-xs font-medium text-porcelain truncate mt-0.5">
                {currentUser.name}
              </div>
              {currentUser.studentDetails && (
                <div className="text-[10px] text-porcelain-dark truncate mt-0.5 font-mono">
                  {currentUser.studentDetails.hostel} • {currentUser.studentDetails.room}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Independent Active Workspace View (No page scroll navigation) */}
        <main className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 bg-architectural-radial">
          {activeTab === 'home' && (
            <CustomerHome
              currentUser={currentUser}
              requests={allRequests}
              appointments={allAppointments}
              onStartRequest={() => handleOpenCreateModal('general_issue')}
              onViewRequest={(req) => setSelectedRequest(req)}
              onNavigateTab={(tab) => setActiveTab(tab as any)}
            />
          )}

          {activeTab === 'discover' && (
            <DiscoverBusinesses
              onSelectBusiness={(biz) => setSelectedBusiness(biz)}
              onStartRequest={(bizId) => handleOpenCreateModal('general_issue', bizId)}
              onBookService={(bizId) => handleOpenCreateModal('scheduled_service', bizId)}
            />
          )}

          {activeTab === 'requests' && (
            <MyRequests
              requests={allRequests}
              onSelectRequest={(req) => setSelectedRequest(req)}
              onStartRequest={() => handleOpenCreateModal('general_issue')}
            />
          )}

          {activeTab === 'appointments' && (
            <CustomerAppointments
              appointments={allAppointments}
              onBookNew={() => handleOpenCreateModal('scheduled_service')}
            />
          )}

          {activeTab === 'completed' && (
            <MyRequests
              requests={allRequests.filter((r) => r.status === 'completed')}
              initialFilter="completed"
              onSelectRequest={(req) => setSelectedRequest(req)}
              onStartRequest={() => handleOpenCreateModal('general_issue')}
            />
          )}
        </main>
      </div>

      {/* Global Command Palette */}
      <GlobalSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleGlobalSearchResult}
      />

      {/* Create Request Modal */}
      <CreateRequestModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        currentUser={currentUser}
        defaultPathway={createModalPathway}
        preselectedBusinessId={preselectedBizId}
        onRequestCreated={(req) => {
          setSelectedRequest(req);
        }}
      />

      {/* Request Details Drawer with Timeline & OTP Handover Code */}
      <RequestDetailDrawer
        isOpen={!!selectedRequest}
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
      />

      {/* Business Public Profile Drawer */}
      <BusinessProfileDrawer
        isOpen={!!selectedBusiness}
        business={selectedBusiness}
        onClose={() => setSelectedBusiness(null)}
        onStartRequest={(bizId) => handleOpenCreateModal('general_issue', bizId)}
        onBookService={(bizId, srvId) => handleOpenCreateModal('scheduled_service', bizId)}
      />
    </div>
  );
};
