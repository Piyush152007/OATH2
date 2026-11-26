import React, { useState } from 'react';
import { User, CustomerSubtype } from '../../types';
import { storage } from '../../services/storage';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { OathArc } from '../../components/ui/OathArc';
import { GraduationCap, UserCheck, ArrowRight, ArrowLeft, Check } from 'lucide-react';

interface CustomerOnboardingProps {
  currentUser: User;
  onComplete: (updatedUser: User) => void;
}

export const CustomerOnboarding: React.FC<CustomerOnboardingProps> = ({
  currentUser,
  onComplete
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [customerType, setCustomerType] = useState<CustomerSubtype>('student');

  // Student fields
  const [college, setCollege] = useState('Institute of Advanced Computing');
  const [hostel, setHostel] = useState('Verdant Hall North');
  const [room, setRoom] = useState('B-304');
  const [city, setCity] = useState('Metropolis');

  const handleFinish = () => {
    const updated: User = {
      ...currentUser,
      customerType,
      city,
      studentDetails:
        customerType === 'student'
          ? {
              college,
              hostel,
              room,
              city
            }
          : undefined
    };

    storage.setCurrentUser(updated);

    // Also register in business customers list so businesses can see this new customer
    storage.saveCustomer({
      id: updated.id,
      name: updated.name,
      email: updated.email,
      phone: updated.phone,
      type: customerType,
      studentDetails: updated.studentDetails,
      city,
      totalRequests: 0,
      activeRequests: 0,
      completedRequests: 0,
      lastInteraction: new Date().toISOString()
    });

    onComplete(updated);
  };

  return (
    <div className="min-h-screen bg-obsidian-pure flex flex-col justify-center items-center p-6 selection:bg-champagne/30">
      <div className="w-full max-w-xl bg-warm-black border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        {/* Top luminous accent */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-champagne/50 to-transparent" />

        {/* Header with Step Tracker */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <OathArc status="in_progress" size="md" />
            <div>
              <h2 className="font-serif text-2xl font-normal text-porcelain">
                Customer Setup
              </h2>
              <p className="text-xs text-porcelain-dark font-mono">
                Step {step} of 2 • Tailoring your service experience
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`w-6 h-1.5 rounded-full ${step >= 1 ? 'bg-champagne' : 'bg-white/10'}`} />
            <div className={`w-6 h-1.5 rounded-full ${step >= 2 ? 'bg-champagne' : 'bg-white/10'}`} />
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl text-porcelain mb-1">
                How will you be using OATH?
              </h3>
              <p className="text-xs text-porcelain-dark">
                Students can lodge campus &amp; hostel maintenance tickets alongside commercial repair services.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                onClick={() => setCustomerType('student')}
                className={`p-5 rounded-xl border cursor-pointer transition-all ${
                  customerType === 'student'
                    ? 'bg-champagne/10 border-champagne shadow-luminous'
                    : 'bg-warm-stone/40 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-warm-stone/80 border border-white/10 flex items-center justify-center text-champagne mb-4">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="font-serif text-lg text-porcelain">Student Account</div>
                <p className="text-xs text-porcelain-dark mt-1">
                  Enables hostel room maintenance, lab equipment support, and campus facilities.
                </p>
              </div>

              <div
                onClick={() => setCustomerType('general')}
                className={`p-5 rounded-xl border cursor-pointer transition-all ${
                  customerType === 'general'
                    ? 'bg-champagne/10 border-champagne shadow-luminous'
                    : 'bg-warm-stone/40 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-warm-stone/80 border border-white/10 flex items-center justify-center text-champagne mb-4">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div className="font-serif text-lg text-porcelain">General Customer</div>
                <p className="text-xs text-porcelain-dark mt-1">
                  Connect with independent studios, workshops, repair specialists, and retail providers.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button
                variant="champagne"
                onClick={() => setStep(2)}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl text-porcelain mb-1">
                {customerType === 'student' ? 'Academic & Accommodation Details' : 'Location Details'}
              </h3>
              <p className="text-xs text-porcelain-dark">
                {customerType === 'student'
                  ? 'Used to link maintenance requests directly to your room and campus facilities.'
                  : 'Helps find nearby verified studios and calculate service distance.'}
              </p>
            </div>

            {customerType === 'student' ? (
              <div className="space-y-4">
                <Input
                  label="College / University"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. Institute of Advanced Computing"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Hostel / Residence Hall"
                    value={hostel}
                    onChange={(e) => setHostel(e.target.value)}
                    placeholder="e.g. Verdant Hall North"
                    required
                  />
                  <Input
                    label="Room Identifier"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    placeholder="e.g. B-304"
                  />
                </div>
                <Input
                  label="Campus City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Metropolis"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <Input
                  label="City / Location"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Metropolis"
                />
                <div className="p-4 rounded-xl bg-warm-stone/30 border border-white/5 text-xs text-porcelain-dark leading-relaxed">
                  No unnecessary personal information is collected. Your phone and email remain private until you lodge a request with a business.
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
              <Button
                variant="champagne"
                onClick={handleFinish}
                icon={<Check className="w-4 h-4" />}
                iconPosition="right"
              >
                Enter Customer Workspace
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
