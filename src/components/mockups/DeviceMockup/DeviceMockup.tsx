import React from 'react';

interface DeviceMockupProps {
  children: React.ReactNode;
  tilt?: 'left' | 'right' | 'center';
  scale?: number;
}

export const DeviceMockup: React.FC<DeviceMockupProps> = ({
  children,
  tilt = 'center',
  scale = 1,
}) => {
  const transforms = {
    left: `perspective(1200px) rotateY(12deg) rotateX(3deg) scale(${scale})`,
    right: `perspective(1200px) rotateY(-12deg) rotateX(3deg) scale(${scale})`,
    center: `perspective(1200px) rotateY(-4deg) rotateX(2deg) scale(${scale})`,
  };

  return (
    <div
      style={{
        width: 284,
        borderRadius: 36,
        padding: 10,
        background: 'linear-gradient(145deg, #1d2b22, #0f1712)',
        boxShadow:
          '0 28px 60px rgba(18, 107, 56, 0.2), 0 0 0 1px rgba(255,255,255,0.12) inset',
        transform: transforms[tilt],
        transition: 'transform 0.4s ease',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-app)',
          background: 'var(--ebd-bg)',
          borderRadius: 28,
          overflow: 'hidden',
          border: '1px solid var(--ebd-border)',
          minHeight: 500,
          display: 'flex',
          flexDirection: 'column',
          fontSize: '0.78rem',
          color: 'var(--ebd-text)',
        }}
      >
        {children}
      </div>
    </div>
  );
};
