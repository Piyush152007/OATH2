import React from 'react';
import { Drawer } from '../../components/ui/Drawer';
import { Button } from '../../components/ui/Button';
import { Business } from '../../types';
import { Building2, Clock, MapPin, Phone, Mail, Calendar, Check, Plus } from 'lucide-react';

interface BusinessProfileDrawerProps {
  business: Business | null;
  isOpen: boolean;
  onClose: () => void;
  onStartRequest: (bizId: string) => void;
  onBookService: (bizId: string, serviceId?: string) => void;
}

export const BusinessProfileDrawer: React.FC<BusinessProfileDrawerProps> = ({
  business,
  isOpen,
  onClose,
  onStartRequest,
  onBookService
}) => {
  if (!business) return null;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warm-stone/80 border border-white/10 flex items-center justify-center text-champagne">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-serif text-2xl text-porcelain">{business.name}</div>
            <div className="font-mono text-xs text-champagne/80 tracking-wider">
              {business.oathId}
            </div>
          </div>
        </div>
      }
      subtitle={business.category}
      width="xl"
      footer={
        <div className="flex items-center gap-3 w-full justify-between">
          <Button
            variant="outline"
            onClick={() => {
              onClose();
              onStartRequest(business.id);
            }}
            icon={<Plus className="w-4 h-4" />}
          >
            Lodge General Issue
          </Button>
          <Button
            variant="champagne"
            onClick={() => {
              onClose();
              onBookService(business.id);
            }}
            icon={<Calendar className="w-4 h-4" />}
          >
            Book Appointment Slot
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* About & Overview */}
        <div className="p-4 rounded-xl bg-warm-stone/30 border border-white/5 space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-porcelain-dark">
            Studio Overview
          </div>
          <p className="text-sm text-porcelain font-sans leading-relaxed">
            {business.description}
          </p>
        </div>

        {/* Location & Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-warm-stone/20 border border-white/5 flex items-start gap-3">
            <MapPin className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
            <div>
              <div className="font-medium text-porcelain">Location</div>
              <div className="text-porcelain-dark mt-0.5">{business.address}</div>
              <div className="text-champagne/80 font-mono mt-0.5">{business.city}</div>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-warm-stone/20 border border-white/5 flex items-start gap-3">
            <Clock className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
            <div>
              <div className="font-medium text-porcelain">Working Hours</div>
              <div className="text-porcelain-dark mt-0.5">
                {business.workingHours.open} — {business.workingHours.close}
              </div>
              <div className="text-sage font-mono mt-0.5">
                {business.workingHours.operatingDays.join(', ')}
              </div>
            </div>
          </div>
        </div>

        {/* Available Services */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs font-mono uppercase tracking-wider text-champagne">
              Service Offerings ({business.services.length})
            </div>
            <span className="text-[11px] text-porcelain-dark font-sans">
              Slot duration calibrated to task
            </span>
          </div>

          <div className="space-y-2.5">
            {business.services.map((srv) => (
              <div
                key={srv.id}
                className="p-4 rounded-xl bg-warm-stone/40 border border-white/10 hover:border-champagne/30 transition-all flex items-start justify-between gap-4 group"
              >
                <div>
                  <div className="text-sm font-medium text-porcelain group-hover:text-champagne transition-colors">
                    {srv.name}
                  </div>
                  <p className="text-xs text-porcelain-dark mt-1 font-sans leading-relaxed">
                    {srv.description}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] font-mono text-porcelain-dark">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-champagne" />
                      {srv.durationMinutes} mins
                    </span>
                    <span>•</span>
                    <span className="text-champagne font-bold">{srv.price || 'Free / Covered'}</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    onClose();
                    onBookService(business.id, srv.id);
                  }}
                  className="flex-shrink-0 mt-1"
                >
                  Book Slot
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Drawer>
  );
};
