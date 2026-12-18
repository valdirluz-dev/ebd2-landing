import React from 'react';
import { Calendar, ShoppingBag, CheckCircle2, Package } from 'lucide-react';
import { ShoppingStepItem } from '../../../data/shopping';

const iconMap = {
  calendar: <Calendar size={24} />,
  shopping: <ShoppingBag size={24} />,
  check: <CheckCircle2 size={24} />,
  package: <Package size={24} />,
};

interface ShoppingStepProps {
  step: ShoppingStepItem;
}

export const ShoppingStep: React.FC<ShoppingStepProps> = ({ step }) => {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: 24,
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 16,
            background: 'linear-gradient(135deg, #16C85A, #39E75F)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(22, 200, 90, 0.25)',
          }}
        >
          {iconMap[step.icon]}
        </div>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.6rem',
            fontWeight: 800,
            color: 'rgba(22, 200, 90, 0.35)',
          }}
        >
          {step.number}
        </span>
      </div>

      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
        PASSO {step.number} — {step.title}
      </h3>
      <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
        {step.description}
      </p>

      <ul style={{ listStyle: 'none', display: 'grid', gap: 7, marginTop: 2 }}>
        {step.details.map((d, idx) => (
          <li
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
              fontSize: '0.84rem',
              color: 'var(--text-main)',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--green-primary)',
                marginTop: 7,
                flexShrink: 0,
              }}
            />
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
