import React from 'react';
import { Package, Sparkles } from 'lucide-react';
import { ProductTypeInfo } from '../../../data/store';
import { Card } from '../../ui/Card/Card';

interface ProductTypeCardProps {
  product: ProductTypeInfo;
}

export const ProductTypeCard: React.FC<ProductTypeCardProps> = ({ product }) => {
  const isPhysical = product.id === 'fisicos';

  return (
    <Card
      style={{
        padding: 30,
        border: isPhysical ? '1.5px solid var(--border-color)' : '1.5px solid rgba(22, 200, 90, 0.4)',
        background: isPhysical ? 'var(--bg-card)' : 'linear-gradient(155deg, #FFFFFF 0%, #EFFAF2 100%)',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            background: 'var(--green-soft)',
            color: 'var(--green-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {isPhysical ? <Package size={26} /> : <Sparkles size={26} />}
        </div>
        <div>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--green-dark)' }}>
            {product.subtitle}
          </span>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)' }}>
            {product.title}
          </h3>
        </div>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
        {product.description}
      </p>

      <div>
        <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 8 }}>
          Exemplos:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {product.examples.map((ex) => (
            <span
              key={ex}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--text-main)',
              }}
            >
              {ex}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 'auto',
          padding: '12px 14px',
          borderRadius: 12,
          background: 'var(--green-soft)',
          color: 'var(--green-dark)',
          fontSize: '0.84rem',
          fontWeight: 600,
        }}
      >
        {product.highlightNote}
      </div>
    </Card>
  );
};
