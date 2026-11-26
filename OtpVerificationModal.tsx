import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { RequestItem } from '../../types';
import { storage } from '../../services/storage';
import { KeyRound, CheckCircle2, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

interface OtpVerificationModalProps {
  request: RequestItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (updatedRequest: RequestItem) => void;
}

export const OtpVerificationModal: React.FC<OtpVerificationModalProps> = ({
  request,
  isOpen,
  onClose,
  onSuccess
}) => {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  if (!request) return null;

  const currentOtp = request.completionOtp?.code;

  const handleDigitChange = (index: number, val: string) => {
    if (val.length > 1) {
      // Pasting full 6-digit string
      const pasted = val.replace(/\D/g, '').slice(0, 6).split('');
      const newDigits = [...digits];
      pasted.forEach((d, i) => {
        newDigits[i] = d;
      });
      setDigits(newDigits);
      const nextInput = document.getElementById(`otp-input-${Math.min(pasted.length, 5)}`);
      nextInput?.focus();
      return;
    }

    const clean = val.replace(/\D/g, '');
    const newDigits = [...digits];
    newDigits[index] = clean;
    setDigits(newDigits);

    // Auto-advance
    if (clean && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const code = digits.join('');
    if (code.length < 6) {
      return setError('Please enter all 6 digits of the customer verification code.');
    }

    setIsVerifying(true);
    setTimeout(() => {
      const result = storage.verifyCompletionOtp(request.id, code);
      setIsVerifying(false);
      if (result.success) {
        const updated = storage.getRequestById(request.id);
        if (updated) {
          onSuccess(updated);
        }
        onClose();
      } else {
        setError(result.message);
      }
    }, 400);
  };

  const handleRegenerate = () => {
    try {
      const newCode = storage.requestCompletionOtp(request.id);
      setError(`Fresh code generated: ${newCode} (sent to customer view)`);
      setDigits(['', '', '', '', '', '']);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Verify Work Completion"
      subtitle={`Enter the 6-digit code provided by ${request.customerName} upon in-person handover.`}
      maxWidth="md"
    >
      <form onSubmit={handleVerify} className="space-y-6">
        {/* Context Card */}
        <div className="p-4 rounded-xl bg-warm-stone/40 border border-white/10 space-y-1">
          <div className="text-[10px] font-mono text-champagne uppercase">
            Service Handover
          </div>
          <div className="font-serif text-lg text-porcelain truncate">{request.title}</div>
          <div className="text-xs text-porcelain-dark font-mono flex items-center justify-between pt-1">
            <span>Customer: {request.customerName}</span>
            <span>ID: {request.id}</span>
          </div>
        </div>

        {/* 6-Digit OTP Inputs */}
        <div className="space-y-2">
          <label className="block text-center text-xs uppercase font-mono tracking-wider text-porcelain-muted">
            6-Digit Verification Code
          </label>
          <div className="flex justify-center items-center gap-2 sm:gap-3">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-input-${idx}`}
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-11 h-14 sm:w-12 sm:h-16 text-center text-2xl font-mono font-bold bg-warm-stone/60 border border-white/15 focus:border-champagne focus:ring-1 focus:ring-champagne/40 rounded-xl text-porcelain focus:outline-none transition-all shadow-inner"
              />
            ))}
          </div>
        </div>

        {/* Simulation / Prototype Hint */}
        <div className="p-3.5 rounded-xl bg-champagne/[0.06] border border-champagne/20 flex items-start gap-2.5 text-xs">
          <ShieldCheck className="w-4 h-4 text-champagne mt-0.5 flex-shrink-0" />
          <div className="text-porcelain-muted">
            <span className="font-mono text-champagne font-bold">Prototype Testing Aid:</span>{' '}
            The customer has this code on their screen:{' '}
            <button
              type="button"
              onClick={() => {
                if (currentOtp) {
                  setDigits(currentOtp.split(''));
                }
              }}
              className="font-mono text-champagne font-bold underline ml-1 hover:text-champagne-light"
            >
              [Fill Code: {currentOtp || 'Generating...'}]
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded bg-terracotta/15 border border-terracotta/30 text-terracotta text-xs font-sans flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleRegenerate}
            className="text-xs font-mono text-porcelain-dark hover:text-porcelain flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Generate New Code</span>
          </button>

          <div className="flex items-center gap-3">
            <Button variant="ghost" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="champagne"
              type="submit"
              loading={isVerifying}
              icon={<CheckCircle2 className="w-4 h-4" />}
            >
              Verify &amp; Complete Work
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
