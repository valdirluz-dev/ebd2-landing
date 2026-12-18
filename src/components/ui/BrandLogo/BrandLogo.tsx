import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  subtitle = 'IEADALPE',
}) => {
  const px = size === 'sm' ? 28 : size === 'lg' ? 56 : 40;
  const gradId = `ieadalpe-ring-${size}`;

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size === 'sm' ? 6 : 10, userSelect: 'none' }}>
      <span
        style={{
          width: px,
          height: px,
          flexShrink: 0,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 64 64" width={px} height={px} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#003366" />
              <stop offset="100%" stopColor="#006633" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="28" fill="#F5F5F0" stroke={`url(#${gradId})`} strokeWidth="4.5" />
          <path d="M14 40 A20 20 0 0 1 50 40" fill="none" stroke="#003366" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 13 C36 18 37 22 32 27 C27 22 28 18 32 13 Z" fill="#006633" />
          <circle cx="32" cy="33" r="6" fill="none" stroke="#003366" strokeWidth="1.8" />
          <path d="M26 33 H38 M32 27 V39" stroke="#003366" strokeWidth="1.3" />
          <path d="M17 42 Q24.5 39 32 43 Q39.5 39 47 42 L47 49 Q39.5 46 32 50 Q24.5 46 17 49 Z" fill="#003366" />
          <path d="M32 43 V50" stroke="#F5F5F0" strokeWidth="1.4" />
        </svg>
      </span>
      {showText && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05, textAlign: 'left' }}>
          <span
            style={{
              fontFamily: 'var(--font-app)',
              fontWeight: 800,
              fontSize: size === 'sm' ? '0.72rem' : '1.02rem',
              color: 'var(--ebd-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            EBD 2.0
          </span>
          <span
            style={{
              fontSize: size === 'sm' ? '0.52rem' : '0.68rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              letterSpacing: '0.04em',
            }}
          >
            {subtitle}
          </span>
        </span>
      )}
    </span>
  );
};
