import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'soft' | 'vibrant' | 'outline';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'soft' }) => {
  const styles: Record<string, React.CSSProperties> = {
    soft: {
      background: 'var(--green-soft)',
      color: 'var(--green-dark)',
      border: '1px solid rgba(22, 200, 90, 0.25)',
    },
    vibrant: {
      background: 'linear-gradient(135deg, var(--green-primary), var(--green-vibrant))',
      color: '#FFFFFF',
      border: 'none',
    },
    outline: {
      background: 'var(--bg-card)',
      color: 'var(--green-dark)',
      border: '1px solid var(--border-color)',
    },
  };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '7px 15px',
        borderRadius: 'var(--radius-full)',
        fontSize: '0.76rem',
        fontWeight: 700,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        ...styles[variant],
      }}
    >
      {children}
    </span>
  );
};
