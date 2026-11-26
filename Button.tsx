import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'champagne' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'sage';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'secondary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium transition-all duration-200 ease-out select-none focus:outline-none focus-visible:ring-1 focus-visible:ring-champagne/60 disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.985]';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 rounded gap-1.5 tracking-wide',
    md: 'text-xs uppercase tracking-wider px-4 py-2.5 rounded gap-2',
    lg: 'text-sm tracking-wider px-6 py-3 rounded-md gap-2.5'
  };

  const variantStyles = {
    champagne:
      'bg-champagne text-obsidian font-semibold hover:bg-champagne-light shadow-luminous hover:shadow-luminous-lg border border-champagne/80',
    secondary:
      'bg-warm-stone/80 text-porcelain hover:bg-warm-elevated border border-white/10 hover:border-white/20 shadow-sm',
    outline:
      'bg-transparent text-porcelain border border-white/15 hover:border-champagne/50 hover:bg-white/[0.03]',
    ghost:
      'bg-transparent text-porcelain-muted hover:text-porcelain hover:bg-white/[0.04] border border-transparent',
    danger:
      'bg-terracotta/20 text-terracotta border border-terracotta/40 hover:bg-terracotta/30 hover:border-terracotta/60',
    sage:
      'bg-sage/20 text-sage border border-sage/40 hover:bg-sage/30 hover:border-sage/60'
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg
          className="animate-spin h-3.5 w-3.5 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
          <span>{children}</span>
          {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
        </>
      )}
    </button>
  );
};
