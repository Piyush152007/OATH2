import React from 'react';
import { Appointment } from '../../types';
import { storage } from '../../services/storage';
import { Calendar, Clock, MapPin, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

interface CustomerAppointmentsProps {
  appointments: Appointment[];
  onBookNew: () => void;
}

export const CustomerAppointments: React.FC<CustomerAppointmentsProps> = ({
  appointments,
  onBookNew
}) => {
  const handleCancelAppointment = (aptId: string) => {
    const apt = appointments.find((a) => a.id === aptId);
    if (!apt) return;
    if (window.confirm(`Are you sure you want to cancel your appointment for ${apt.serviceName}?`)) {
      apt.status = 'cancelled';
      storage.saveAppointment(apt);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5">
            Service Timetable
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
            Appointments
          </h1>
          <p className="text-sm text-porcelain-muted mt-1 font-sans">
            Your reserved diagnostic slots and confirmed on-site service appointments.
          </p>
        </div>

        <Button
          variant="champagne"
          size="md"
          onClick={onBookNew}
          icon={<Calendar className="w-4 h-4" />}
        >
          Book New Slot
        </Button>
      </div>

      {appointments.length === 0 ? (
        <div className="py-16 text-center text-porcelain-dark text-sm rounded-2xl bg-warm-stone/20 border border-white/5 space-y-2">
          <Calendar className="w-8 h-8 text-champagne/60 mx-auto mb-2" />
          <p>No appointments scheduled.</p>
          <Button variant="outline" size="sm" onClick={onBookNew} className="mt-2">
            Browse Services &amp; Book
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="p-5 rounded-2xl bg-satin-card border border-white/10 hover:border-champagne/30 transition-all space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-xl text-porcelain">{apt.serviceName}</h3>
                  <div className="text-xs font-mono text-champagne mt-0.5">
                    {apt.businessName}
                  </div>
                </div>
                <Badge status={apt.status} size="sm" />
              </div>

              <div className="p-3 rounded-xl bg-warm-stone/40 border border-white/5 grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="flex items-center gap-2 text-porcelain">
                  <Calendar className="w-3.5 h-3.5 text-champagne" />
                  <span>{apt.date}</span>
                </div>
                <div className="flex items-center gap-2 text-porcelain">
                  <Clock className="w-3.5 h-3.5 text-sage" />
                  <span>{apt.startTime} - {apt.endTime}</span>
                </div>
              </div>

              {apt.notes && (
                <p className="text-xs text-porcelain-dark font-sans leading-relaxed">
                  {apt.notes}
                </p>
              )}

              {apt.status === 'confirmed' && (
                <div className="flex justify-end pt-2 border-t border-white/5">
                  <button
                    onClick={() => handleCancelAppointment(apt.id)}
                    className="text-xs font-mono text-terracotta hover:underline"
                  >
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
