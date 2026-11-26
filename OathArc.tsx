import React from 'react';

interface OathArcProps {
  status: 'pending' | 'in_progress' | 'completed' | 'overdue' | 'captured' | 'waiting' | 'cancelled';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showGlow?: boolean;
}

export const OathArc: React.FC<OathArcProps> = ({
  status,
  size = 'md',
  className = '',
  showGlow = false
}) => {
  const sizeMap = {
    sm: { px: 18, stroke: 2.2, r: 6.5 },
    md: { px: 24, stroke: 2.5, r: 8.5 },
    lg: { px: 36, stroke: 3.0, r: 13.5 },
    xl: { px: 48, stroke: 3.5, r: 18.0 }
  };

  const { px, stroke, r } = sizeMap[size];
  const center = px / 2;
  const circumference = 2 * Math.PI * r;

  // Arc stroke dashoffset based on progress
  let offset = circumference;
  let strokeColor = '#888B7E'; // default muted warm gray
  let glowColor = 'transparent';

  if (status === 'pending' || status === 'captured' || status === 'waiting') {
    offset = circumference * 0.70; // open arc (30% filled)
    strokeColor = '#BFC0BC';
    glowColor = 'rgba(191, 192, 188, 0.2)';
  } else if (status === 'in_progress') {
    offset = circumference * 0.35; // evolving arc (65% filled)
    strokeColor = '#C5B08A'; // champagne
    glowColor = 'rgba(197, 176, 138, 0.35)';
  } else if (status === 'completed') {
    offset = 0; // complete closed circle (100% filled)
    strokeColor = '#91A18E'; // sage
    glowColor = 'rgba(145, 161, 142, 0.4)';
  } else if (status === 'overdue') {
    offset = circumference * 0.40;
    strokeColor = '#C77D72'; // terracotta
    glowColor = 'rgba(199, 125, 114, 0.4)';
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={{ width: px, height: px }}
      title={`OATH state: ${status}`}
    >
      <svg
        width={px}
        height={px}
        viewBox={`0 0 ${px} ${px}`}
        className="transform -rotate-90 transition-all duration-500 ease-out"
      >
        {/* Subtle track background */}
        <circle
          cx={center}
          cy={center}
          r={r}
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={stroke}
          fill="none"
        />

        {/* Dynamic active arc */}
        <circle
          cx={center}
          cy={center}
          r={r}
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-in-out"
          style={{
            filter: showGlow ? `drop-shadow(0 0 6px ${glowColor})` : undefined
          }}
        />

        {/* Center dot for completed promise */}
        {status === 'completed' && (
          <circle
            cx={center}
            cy={center}
            r={r * 0.35}
            fill="#91A18E"
            className="animate-pulse-subtle"
          />
        )}
      </svg>
    </div>
  );
};
