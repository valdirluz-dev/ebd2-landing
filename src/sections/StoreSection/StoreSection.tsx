import React from 'react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { ProductTypeCard } from '../../components/store/ProductTypeCard/ProductTypeCard';
import { ScreenShowcase } from '../../components/mockups/ScreenShowcase/ScreenShowcase';
import { productTypes, storeSectionInfo } from '../../data/store';

export const StoreSection: React.FC = () => {
  return (
    <section id="loja" className="section" style={{ background: 'var(--store-gradient)' }}>
      <div className="container">
        <SectionTitle
          badge={storeSectionInfo.badge}
          title={storeSectionInfo.title}
          subtitle={storeSectionInfo.subtitle}
        />

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 28,
            marginBottom: 44,
          }}
        >
          <ScreenShowcase screen="loja" tilt="left" scale={0.96} />
          <ScreenShowcase screen="perfil" tilt="right" scale={0.96} />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
            marginBottom: 24,
          }}
        >
          {productTypes.map((prod) => (
            <ProductTypeCard key={prod.id} product={prod} />
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 14,
          }}
        >
          {storeSectionInfo.notes.map((note, idx) => (
            <div
              key={idx}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 14,
                padding: '14px 16px',
                fontSize: '0.86rem',
                color: 'var(--text-secondary)',
                textAlign: 'center',
              }}
            >
              {note}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
