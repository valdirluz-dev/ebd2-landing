import React from 'react';
import { CheckCircle2, ShoppingBag, PackageCheck } from 'lucide-react';
import { OrderTimelineState } from '../../../data/shopping';

interface OrderTimelineProps {
  states: OrderTimelineState[];
}

const stateIcons = [
  <CheckCircle2 size={24} key="1" />,
  <ShoppingBag size={24} key="2" />,
  <PackageCheck size={24} key="3" />,
];

export const OrderTimeline: React.FC<OrderTimelineProps> = ({ states }) => {
  return (
    <div
      className="order-timeline-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 24,
        position: 'relative',
      }}
    >
      {states.map((st, idx) => (
        <div
          key={st.number}
          style={{
            background: 'var(--bg-card)',
            border: idx === 2 ? '2px solid #16C85A' : '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: 24,
            boxShadow: 'var(--shadow-sm)',
            position: 'relative',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background:
                idx === 2
                  ? 'linear-gradient(135deg, #126B38, #16C85A)'
                  : 'linear-gradient(135deg, #16C85A, #39E75F)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px',
              boxShadow: '0 10px 24px rgba(22, 200, 90, 0.24)',
            }}
          >
            {stateIcons[idx]}
          </div>

          <span
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--green-soft)',
              color: 'var(--green-dark)',
              fontSize: '0.72rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginBottom: 10,
            }}
          >
            Status: {st.status}
          </span>

          <h3 style={{ fontSize: '1.12rem', fontWeight: 800, marginBottom: 8 }}>
            {st.number} — {st.title}
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {st.description}
          </p>
        </div>
      ))}

      <style>{`
        @media (max-width: 820px) {
          .order-timeline-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
