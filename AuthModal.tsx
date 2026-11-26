import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { UserRole, User } from '../../types';
import { storage } from '../../services/storage';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import { DEMO_USERS } from '../../services/sampleData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole: UserRole;
  onAuthSuccess: (user: User, isNewSignup: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialRole,
  onAuthSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('signup');
  const [role, setRole] = useState<UserRole>(initialRole);
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Sync initial role when opened
  React.useEffect(() => {
    setRole(initialRole);
  }, [initialRole, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'signup') {
      if (!name.trim()) return setError('Please enter your full name.');
      if (!email.trim() || !email.includes('@')) return setError('Please enter a valid email.');
      if (!password || password.length < 6) return setError('Password must be at least 6 characters.');
      if (password !== confirmPassword) return setError('Passwords do not match.');

      const newUser: User = {
        id: 'usr_' + Date.now(),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || '+1 (555) 000-0000',
        role,
        createdAt: new Date().toISOString()
      };

      storage.setCurrentUser(newUser);
      onAuthSuccess(newUser, true);
    } else if (mode === 'login') {
      if (!email.trim()) return setError('Please enter your email.');
      if (!password) return setError('Please enter your password.');

      // Check if matches demo or local
      const isOwner = role === 'business';
      const user = isOwner ? DEMO_USERS.business : DEMO_USERS.customer_student;
      storage.setCurrentUser(user);
      onAuthSuccess(user, false);
    } else {
      setError('Password reset link sent to ' + email + ' (simulated prototype).');
      setTimeout(() => setMode('login'), 2000);
    }
  };

  const handleDemoSignIn = (persona: 'business' | 'customer_student' | 'customer_general') => {
    const user = DEMO_USERS[persona];
    storage.setCurrentUser(user);
    onAuthSuccess(user, false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        mode === 'signup'
          ? `Join OATH as a ${role === 'business' ? 'Business' : 'Customer'}`
          : mode === 'login'
          ? 'Sign in to OATH'
          : 'Reset Password'
      }
      subtitle={
        mode === 'signup'
          ? 'Create your workspace session. A promise, kept.'
          : mode === 'login'
          ? 'Access your promises, requests, and active schedule.'
          : 'Enter your email to receive recovery instructions.'
      }
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role toggle for signup */}
        {mode === 'signup' && (
          <div className="flex rounded-lg bg-warm-stone/50 p-1 border border-white/10 text-xs mb-4">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`flex-1 py-1.5 rounded text-center transition-colors ${
                role === 'customer'
                  ? 'bg-champagne text-obsidian font-semibold'
                  : 'text-porcelain-muted hover:text-porcelain'
              }`}
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => setRole('business')}
              className={`flex-1 py-1.5 rounded text-center transition-colors ${
                role === 'business'
                  ? 'bg-sage text-obsidian font-semibold'
                  : 'text-porcelain-muted hover:text-porcelain'
              }`}
            >
              Business
            </button>
          </div>
        )}

        {mode === 'signup' && (
          <Input
            label="Full Name"
            placeholder={role === 'business' ? 'Marcus Vance' : 'Rahul Sharma'}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <Input
          label="Email Address"
          type="email"
          placeholder="name@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {mode === 'signup' && (
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        )}

        {mode !== 'forgot' && (
          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-8 text-porcelain-dark hover:text-porcelain"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        )}

        {mode === 'signup' && (
          <Input
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        )}

        {error && (
          <div className="p-2.5 rounded bg-terracotta/10 border border-terracotta/30 text-terracotta text-xs font-sans">
            {error}
          </div>
        )}

        {mode === 'login' && (
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-porcelain-muted">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded bg-warm-stone border-white/20 text-champagne focus:ring-champagne/40"
              />
              <span>Remember this session</span>
            </label>
            <button
              type="button"
              onClick={() => setMode('forgot')}
              className="text-champagne hover:underline"
            >
              Forgot password?
            </button>
          </div>
        )}

        <Button
          type="submit"
          variant={role === 'business' ? 'sage' : 'champagne'}
          size="lg"
          className="w-full mt-4"
        >
          {mode === 'signup'
            ? 'Continue to Onboarding'
            : mode === 'login'
            ? 'Sign In to Workspace'
            : 'Send Reset Link'}
        </Button>

        {/* Mode switcher links */}
        <div className="pt-3 text-center text-xs text-porcelain-dark space-y-2">
          {mode === 'login' ? (
            <p>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError(null);
                }}
                className="text-champagne font-medium hover:underline"
              >
                Create one now
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className="text-champagne font-medium hover:underline"
              >
                Sign in
              </button>
            </p>
          )}
        </div>

        {/* Quick Demo Logins Bar */}
        <div className="pt-4 border-t border-white/10 text-center">
          <p className="text-[11px] font-mono text-porcelain-dark uppercase tracking-wider mb-2 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-champagne" />
            <span>Prototype Instant Access:</span>
          </p>
          <div className="flex items-center justify-center gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => handleDemoSignIn('business')}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-porcelain-muted hover:text-porcelain border border-white/5 transition-colors"
            >
              Owner (Aster)
            </button>
            <button
              type="button"
              onClick={() => handleDemoSignIn('customer_student')}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-porcelain-muted hover:text-porcelain border border-white/5 transition-colors"
            >
              Student (Rahul)
            </button>
            <button
              type="button"
              onClick={() => handleDemoSignIn('customer_general')}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-porcelain-muted hover:text-porcelain border border-white/5 transition-colors"
            >
              General (Clara)
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
