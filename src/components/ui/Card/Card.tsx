import React from 'react';

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, style }) => {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: 26,
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
