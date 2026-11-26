import React, { useState } from 'react';
import { Business, Appointment } from '../../types';
import { storage } from '../../services/storage';
import { Button } from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import {
  Calendar as CalendarIcon,
  Clock,
  Ban,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShieldAlert,
  Users
} from 'lucide-react';

interface AppointmentsAvailabilityViewProps {
  business: Business;
  appointments: Appointment[];
  onSelectAppointment?: (apt: Appointment) => void;
}

export const AppointmentsAvailabilityView: React.FC<AppointmentsAvailabilityViewProps> = ({
  business,
  appointments
}) => {
  const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
  const [isConfiguringSchedule, setIsConfiguringSchedule] = useState(false);

  // Availability config edit states
  const [openTime, setOpenTime] = useState(business.workingHours.open);
  const [closeTime, setCloseTime] = useState(business.workingHours.close);
  const [slotDuration, setSlotDuration] = useState(business.availability.slotDurationMinutes.toString());
  const [bufferTime, setBufferTime] = useState(business.availability.bufferMinutes.toString());
  const [capacity, setCapacity] = useState(business.availability.capacityPerSlot.toString());

  // Date navigation
  const handlePrevDay = () => {
    const d = new Date(selectedDate + 'T00:00:00');
    d.setDate(d.getDate() - 1);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const d = new Date(selectedDate + 'T00:00:00');
    d.setDate(d.getDate() + 1);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const handleSaveConfig = () => {
    business.workingHours.open = openTime;
    business.workingHours.close = closeTime;
    business.availability.slotDurationMinutes = parseInt(slotDuration) || 60;
    business.availability.bufferMinutes = parseInt(bufferTime) || 15;
    business.availability.capacityPerSlot = parseInt(capacity) || 1;

    storage.saveBusiness(business);
    setIsConfiguringSchedule(false);
  };

  const handleToggleBlockSlot = (timeStr: string) => {
    const existingIdx = business.availability.blockedSlots.findIndex(
      (bs) => bs.date === selectedDate && bs.time === timeStr
    );

    if (existingIdx >= 0) {
      business.availability.blockedSlots.splice(existingIdx, 1);
    } else {
      business.availability.blockedSlots.push({
        date: selectedDate,
        time: timeStr,
        reason: 'Manually blocked by owner'
      });
    }

    storage.saveBusiness(business);
  };

  // Generate hourly visual grid for the day view
  const [startH] = openTime.split(':').map(Number);
  const [endH] = closeTime.split(':').map(Number);

  const hoursArray: string[] = [];
  for (let h = startH; h <= endH; h++) {
    hoursArray.push(`${h.toString().padStart(2, '0')}:00`);
    if (h < endH) {
      hoursArray.push(`${h.toString().padStart(2, '0')}:30`);
    }
  }

  const dayAppointments = appointments.filter(
    (a) => a.date === selectedDate && a.status !== 'cancelled'
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-champagne mb-1.5 flex items-center gap-2">
            <span>Operational Capacity</span>
            <span>•</span>
            <span className="font-mono text-porcelain-dark">Capacity: {business.availability.capacityPerSlot} per slot</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-porcelain">
            Appointments &amp; Schedule
          </h1>
          <p className="text-sm text-porcelain-muted mt-1 font-sans">
            Visual day schedule, booking occupancy, and capacity configuration.
          </p>
        </div>

        <Button
          variant="outline"
          size="md"
          onClick={() => setIsConfiguringSchedule(!isConfiguringSchedule)}
          icon={<Clock className="w-4 h-4" />}
        >
          {isConfiguringSchedule ? 'Close Settings' : 'Configure Availability'}
        </Button>
      </div>

      {/* Schedule Configuration Drawer / Panel */}
      {isConfiguringSchedule && (
        <div className="p-6 rounded-2xl bg-warm-stone/40 border border-champagne/40 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-serif text-xl text-porcelain">
              Studio Operating Rules &amp; Capacity
            </h3>
            <span className="text-xs font-mono text-champagne">Live synchronization</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <Input
              label="Opening Time"
              type="time"
              value={openTime}
              onChange={(e) => setOpenTime(e.target.value)}
            />
            <Input
              label="Closing Time"
              type="time"
              value={closeTime}
              onChange={(e) => setCloseTime(e.target.value)}
            />
            <Input
              label="Slot Duration (min)"
              type="number"
              value={slotDuration}
              onChange={(e) => setSlotDuration(e.target.value)}
            />
            <Input
              label="Buffer Time (min)"
              type="number"
              value={bufferTime}
              onChange={(e) => setBufferTime(e.target.value)}
            />
            <Input
              label="Capacity per Slot"
              type="number"
              min="1"
              max="10"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="ghost" onClick={() => setIsConfiguringSchedule(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="champagne" onClick={handleSaveConfig}>
              Save Rules
            </Button>
          </div>
        </div>
      )}

      {/* Date Navigator Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-warm-black border border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrevDay}
            className="p-1.5 rounded-lg bg-warm-stone/50 hover:bg-white/10 text-porcelain-muted hover:text-porcelain transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="text-center sm:text-left">
            <div className="font-serif text-xl text-porcelain">
              {new Date(selectedDate + 'T00:00:00').toLocaleDateString([], {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>
            <div className="text-xs font-mono text-champagne">
              {dayAppointments.length} bookings scheduled today
            </div>
          </div>
          <button
            onClick={handleNextDay}
            className="p-1.5 rounded-lg bg-warm-stone/50 hover:bg-white/10 text-porcelain-muted hover:text-porcelain transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedDate(new Date().toISOString().split('T')[0])}
            className="text-xs font-mono text-champagne px-3 py-1.5 rounded-lg bg-champagne/10 border border-champagne/20 hover:bg-champagne/20 transition-colors"
          >
            Jump to Today
          </button>
        </div>
      </div>

      {/* Visual Day Schedule Grid */}
      <div className="p-6 rounded-2xl bg-satin-card border border-white/10 shadow-card space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-porcelain-dark pb-3 border-b border-white/5">
          <span>Time Grid ({openTime} – {closeTime})</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-champagne" />
              <span>Booked Appointment</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-terracotta" />
              <span>Blocked Slot</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <span>Open Slot</span>
            </span>
          </div>
        </div>

        <div className="divide-y divide-white/5">
          {hoursArray.map((time) => {
            const bookedForTime = dayAppointments.filter((a) => a.startTime === time);
            const isBlocked = business.availability.blockedSlots.some(
              (bs) => bs.date === selectedDate && bs.time === time
            );

            // Midday intermission check
            const isInBreak = business.availability.breaks.some((brk) => {
              const [bsh, bsm] = brk.start.split(':').map(Number);
              const [beh, bem] = brk.end.split(':').map(Number);
              const [th, tm] = time.split(':').map(Number);
              const t = th * 60 + tm;
              return t >= bsh * 60 + bsm && t < beh * 60 + bem;
            });

            return (
              <div
                key={time}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-white/[0.02] px-2 rounded-lg transition-colors"
              >
                {/* Time Indicator */}
                <div className="w-24 font-mono text-xs text-porcelain-dark flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-champagne/60" />
                  <span>{time}</span>
                </div>

                {/* Slot Status / Bookings Container */}
                <div className="flex-1 min-w-0">
                  {isInBreak ? (
                    <div className="px-3 py-1.5 rounded-lg bg-warm-stone/20 border border-white/5 text-xs text-porcelain-dark font-mono italic">
                      Intermission / Studio Break
                    </div>
                  ) : isBlocked ? (
                    <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-terracotta/10 border border-terracotta/25 text-xs text-terracotta font-mono">
                      <span className="flex items-center gap-1.5">
                        <Ban className="w-3.5 h-3.5" />
                        <span>Slot Blocked by Owner</span>
                      </span>
                      <button
                        onClick={() => handleToggleBlockSlot(time)}
                        className="underline hover:text-terracotta-light"
                      >
                        Unblock
                      </button>
                    </div>
                  ) : bookedForTime.length > 0 ? (
                    <div className="space-y-1.5">
                      {bookedForTime.map((b) => (
                        <div
                          key={b.id}
                          className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-champagne/15 border border-champagne/30 text-xs"
                        >
                          <div>
                            <span className="font-semibold text-porcelain font-serif text-sm">
                              {b.serviceName}
                            </span>
                            <span className="text-champagne font-mono ml-2">
                              {b.customerName} ({b.customerPhone})
                            </span>
                          </div>
                          <Badge status={b.status} size="sm" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-xs text-porcelain-dark font-mono">
                      <span>Available for customer booking</span>
                      <button
                        onClick={() => handleToggleBlockSlot(time)}
                        className="opacity-0 group-hover:opacity-100 text-terracotta hover:underline transition-opacity"
                      >
                        Block Slot
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
