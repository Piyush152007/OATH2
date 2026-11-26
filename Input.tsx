import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  isMono?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, isMono, className = '', id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs uppercase tracking-wider text-porcelain-muted font-medium"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full bg-warm-stone/50 text-porcelain placeholder-porcelain-dark/50 border ${
            error ? 'border-terracotta focus:ring-terracotta/40' : 'border-white/10 focus:border-champagne/60 focus:ring-champagne/30'
          } rounded px-3.5 py-2.5 text-sm transition-all focus:outline-none focus:ring-1 ${
            isMono ? 'font-mono' : 'font-sans'
          } disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
          {...props}
        />
        {helperText && !error && (
          <p className="text-[11px] text-porcelain-dark font-sans">{helperText}</p>
        )}
        {error && <p className="text-xs text-terracotta font-sans">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', id, rows = 3, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs uppercase tracking-wider text-porcelain-muted font-medium"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          className={`w-full bg-warm-stone/50 text-porcelain placeholder-porcelain-dark/50 border ${
            error ? 'border-terracotta focus:ring-terracotta/40' : 'border-white/10 focus:border-champagne/60 focus:ring-champagne/30'
          } rounded px-3.5 py-2.5 text-sm transition-all focus:outline-none focus:ring-1 resize-y font-sans disabled:opacity-50 ${className}`}
          {...props}
        />
        {helperText && !error && (
          <p className="text-[11px] text-porcelain-dark font-sans">{helperText}</p>
        )}
        {error && <p className="text-xs text-terracotta font-sans">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs uppercase tracking-wider text-porcelain-muted font-medium"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          className={`w-full bg-warm-stone/80 text-porcelain border ${
            error ? 'border-terracotta focus:ring-terracotta/40' : 'border-white/10 focus:border-champagne/60 focus:ring-champagne/30'
          } rounded px-3.5 py-2.5 text-sm transition-all focus:outline-none focus:ring-1 font-sans cursor-pointer ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-warm-black text-porcelain">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-terracotta font-sans">{error}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';
