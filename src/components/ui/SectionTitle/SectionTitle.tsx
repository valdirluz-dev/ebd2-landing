import React from 'react';
import { Badge } from '../Badge/Badge';

interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
}) => {
  return (
    <div
      style={{
        textAlign: align,
        maxWidth: 740,
        margin: align === 'center' ? '0 auto 46px' : '0 0 38px',
      }}
    >
      {badge && (
        <div style={{ marginBottom: 14 }}>
          <Badge>{badge}</Badge>
        </div>
      )}
      <h2
        style={{
          fontSize: 'clamp(1.85rem, 3.6vw, 2.65rem)',
          fontWeight: 800,
          color: 'var(--text-main)',
          marginBottom: subtitle ? 12 : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: '1.06rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
