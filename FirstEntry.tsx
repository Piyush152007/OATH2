import React, { useState } from 'react';
import { OathArc } from '../../components/ui/OathArc';
import { ArrowRight, Sparkles, Building, UserCheck } from 'lucide-react';
import { UserRole } from '../../types';

interface FirstEntryProps {
  onSelectRole: (role: UserRole) => void;
  onQuickDemo: (persona: 'business' | 'customer_student' | 'customer_general') => void;
}

export const FirstEntry: React.FC<FirstEntryProps> = ({ onSelectRole, onQuickDemo }) => {
  const [hoveredRole, setHoveredRole] = useState<UserRole | null>(null);

  return (
    <div className="relative min-h-screen w-full bg-obsidian-pure flex flex-col justify-between overflow-hidden selection:bg-champagne/30">
      {/* Architectural Luminous Backdrop: Monumental Archways, Glass Reflections & Subtle Mist */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft atmospheric radial bloom */}
        <div
          className="absolute -top-[25%] left-1/2 -translate-x-1/2 w-[1200px] h-[750px] rounded-full opacity-35 blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(197, 176, 138, 0.18) 0%, rgba(145, 161, 142, 0.08) 45%, transparent 75%)'
          }}
        />

        {/* Abstract monumental architectural archway lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-15 stroke-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <defs>
            <linearGradient id="archGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C5B08A" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#888B7E" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#11110F" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Symmetrical monumental arches */}
          <path d="M 15% 100% V 35% Q 50% 12% 85% 35% V 100%" stroke="url(#archGrad)" strokeWidth="1.2" />
          <path d="M 28% 100% V 42% Q 50% 22% 72% 42% V 100%" stroke="url(#archGrad)" strokeWidth="1" />
          <path d="M 38% 100% V 50% Q 50% 32% 62% 50% V 100%" stroke="url(#archGrad)" strokeWidth="0.8" />
          {/* Subtle horizontal perspective grids */}
          <line x1="0" y1="88%" x2="100%" y2="88%" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <line x1="0" y1="94%" x2="100%" y2="94%" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
        </svg>

        {/* Subtle luminous architectural pillars and vertical light refraction */}
        <div className="absolute inset-0 bg-architectural-pillars opacity-20" />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-10 w-full px-8 py-8 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <OathArc status="in_progress" size="lg" showGlow />
          <div>
            <h1 className="font-serif text-3xl font-light tracking-widest text-porcelain leading-none">
              OATH
            </h1>
            <p className="font-serif italic text-xs text-champagne/90 tracking-wider mt-1">
              A promise, kept.
            </p>
          </div>
        </div>

        {/* Quick Demo Exploration pill */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block text-xs font-mono text-porcelain-dark uppercase tracking-wider">
            Explore live demo:
          </span>
          <div className="flex items-center gap-1.5 bg-warm-stone/60 border border-white/10 p-1 rounded-lg backdrop-blur-md">
            <button
              onClick={() => onQuickDemo('business')}
              className="px-2.5 py-1 rounded text-[11px] font-mono text-porcelain-muted hover:text-champagne hover:bg-white/5 transition-colors"
              title="Aster Repair Studio Owner Workspace"
            >
              Business Owner
            </button>
            <span className="text-white/20 text-xs">|</span>
            <button
              onClick={() => onQuickDemo('customer_student')}
              className="px-2.5 py-1 rounded text-[11px] font-mono text-porcelain-muted hover:text-champagne hover:bg-white/5 transition-colors"
              title="Student Customer with Hostel Profile"
            >
              Student
            </button>
            <span className="text-white/20 text-xs">|</span>
            <button
              onClick={() => onQuickDemo('customer_general')}
              className="px-2.5 py-1 rounded text-[11px] font-mono text-porcelain-muted hover:text-champagne hover:bg-white/5 transition-colors"
              title="General Customer Profile"
            >
              General
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section & Role Portals */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-6 w-full flex-1 flex flex-col justify-center items-center text-center">
        {/* Subtle badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-champagne/20 text-champagne text-xs font-mono mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Trust &amp; Service Management Architecture</span>
        </div>

        {/* Main Headline */}
        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-porcelain tracking-tight max-w-3xl leading-[1.08] mb-5">
          Every promise <br className="hidden sm:inline" />
          <span className="font-serif italic font-normal text-gradient-champagne">
            deserves a place.
          </span>
        </h2>

        {/* Subtitle */}
        <p className="font-sans text-porcelain-muted text-sm sm:text-base max-w-xl mb-12 font-light leading-relaxed">
          One quiet, architectural space to lodge requests, coordinate services, keep deadlines accountable, and verify completion with absolute certainty.
        </p>

        {/* Role Selection Question */}
        <div className="w-full max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-champagne/80 mb-6">
            How will you use OATH?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {/* Customer Portal Card */}
            <div
              onMouseEnter={() => setHoveredRole('customer')}
              onMouseLeave={() => setHoveredRole(null)}
              onClick={() => onSelectRole('customer')}
              className={`group relative p-8 rounded-2xl bg-satin-card cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${
                hoveredRole === 'customer'
                  ? 'border-champagne/50 shadow-luminous ring-1 ring-champagne/30'
                  : 'hover:border-white/20'
              }`}
            >
              {/* Inner luminous corner glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-champagne/10 to-transparent rounded-tr-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-warm-stone/80 border border-white/10 flex items-center justify-center text-champagne group-hover:bg-champagne group-hover:text-obsidian transition-all duration-300">
                  <UserCheck className="w-6 h-6" />
                </div>
                <OathArc status="captured" size="md" />
              </div>

              <h3 className="font-serif text-2xl font-normal text-porcelain group-hover:text-champagne transition-colors">
                I&apos;m here as a Customer
              </h3>

              <p className="font-sans text-xs sm:text-sm text-porcelain-dark mt-2 leading-relaxed">
                Find registered businesses, lodge service or hostel maintenance requests, book time slots, and verify verified completion with secure handover codes.
              </p>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-champagne">
                <span>Enter as Customer</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>

            {/* Business Portal Card */}
            <div
              onMouseEnter={() => setHoveredRole('business')}
              onMouseLeave={() => setHoveredRole(null)}
              onClick={() => onSelectRole('business')}
              className={`group relative p-8 rounded-2xl bg-satin-card cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${
                hoveredRole === 'business'
                  ? 'border-champagne/50 shadow-luminous ring-1 ring-champagne/30'
                  : 'hover:border-white/20'
              }`}
            >
              {/* Inner luminous corner glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-sage/10 to-transparent rounded-tr-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-warm-stone/80 border border-white/10 flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-obsidian transition-all duration-300">
                  <Building className="w-6 h-6" />
                </div>
                <OathArc status="in_progress" size="md" />
              </div>

              <h3 className="font-serif text-2xl font-normal text-porcelain group-hover:text-sage transition-colors">
                I manage a Business
              </h3>

              <p className="font-sans text-xs sm:text-sm text-porcelain-dark mt-2 leading-relaxed">
                Manage incoming customer requests, schedule availability with capacity limits, capture binding commitments, and complete work via verified OTP handover.
              </p>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-sage">
                <span>Enter as Business</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Architectural Grounded Footer */}
      <footer className="relative z-10 w-full px-8 py-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-porcelain-dark/70 font-mono border-t border-white/5 gap-3">
        <div className="flex items-center gap-4">
          <span>OATH v1.0 • Desktop-First Architecture</span>
          <span>•</span>
          <span className="text-champagne/80 font-serif italic">Serenity. Trust. Accountability.</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-sans">
          <span>Windows Desktop Optimized</span>
          <span>•</span>
          <span>No external dependencies required</span>
        </div>
      </footer>
    </div>
  );
};
