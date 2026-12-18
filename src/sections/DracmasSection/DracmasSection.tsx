import React from 'react';
import { CheckCircle2, Coins, Trophy, Store } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { ScreenShowcase } from '../../components/mockups/ScreenShowcase/ScreenShowcase';
import { dracmasSteps } from '../../data/features';

const iconMap = {
  check: <CheckCircle2 size={22} />,
  coins: <Coins size={22} />,
  trophy: <Trophy size={22} />,
  store: <Store size={22} />,
};

export const DracmasSection: React.FC = () => {
  return (
    <section id="dracmas" className="section">
      <div className="container">
        <div
          className="dracmas-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            alignItems: 'center',
            gap: 48,
          }}
        >
          <div>
            <SectionTitle
              align="left"
              badge="Suas dracmas, suas conquistas"
              title="Cada participação conta!"
              subtitle="Suas atividades e conquistas são registradas para que você acompanhe suas dracmas e veja como está evoluindo."
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 16,
                marginBottom: 20,
              }}
            >
              {dracmasSteps.map((item) => (
                <div
                  key={item.step}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 16,
                    padding: 18,
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: 'var(--green-soft)',
                      color: 'var(--green-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 10,
                    }}
                  >
                    {iconMap[item.icon]}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: 'var(--green-soft)',
                color: 'var(--green-dark)',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              As dracmas são usadas na loja e têm seu próprio ranking, separado do ranking de desempenho.
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ScreenShowcase screen="dracmas" tilt="right" />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .dracmas-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
