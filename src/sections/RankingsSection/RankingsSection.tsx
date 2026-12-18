import React from 'react';
import { Trophy, Award, TrendingUp } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { Card } from '../../components/ui/Card/Card';
import { ScreenShowcase } from '../../components/mockups/ScreenShowcase/ScreenShowcase';
import { rankingTypes, rankingsSectionInfo } from '../../data/rankings';

// Para usar o print real, salve em src/assets/images/screens/ranking-dracmas.png
// e importe: import rankingRealImg from '../../assets/images/screens/ranking-dracmas.png';

export const RankingsSection: React.FC = () => {
  return (
    <section id="rankings" className="section">
      <div className="container">
        <SectionTitle
          badge={rankingsSectionInfo.badge}
          title={rankingsSectionInfo.title}
          subtitle={rankingsSectionInfo.subtitle}
        />

        <div
          className="rankings-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            alignItems: 'center',
            gap: 44,
          }}
        >
          {/* Cards separados: Dracmas vs Desempenho */}
          <div style={{ display: 'grid', gap: 20 }}>
            {rankingTypes.map((rk) => {
              const isDracmas = rk.id === 'dracmas';
              return (
                <Card
                  key={rk.id}
                  style={{
                    padding: 26,
                    border: isDracmas
                      ? '2px solid #16C85A'
                      : '1.5px solid var(--border-color)',
                    background: isDracmas
                      ? 'var(--highlight-card-bg)'
                      : 'var(--bg-card)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 14,
                        background: isDracmas
                          ? 'linear-gradient(135deg, #16C85A, #39E75F)'
                          : 'var(--green-soft)',
                        color: isDracmas ? '#FFFFFF' : 'var(--green-dark)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isDracmas ? <Trophy size={22} /> : <TrendingUp size={22} />}
                    </div>
                    <div>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                          color: 'var(--green-dark)',
                        }}
                      >
                        {rk.badge}
                      </span>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                        {rk.title}
                      </h3>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                    {rk.description}
                  </p>

                  <ul style={{ listStyle: 'none', display: 'grid', gap: 6 }}>
                    {rk.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                          fontSize: '0.88rem',
                          color: 'var(--text-main)',
                        }}
                      >
                        <Award size={15} color="#16C85A" style={{ marginTop: 3, flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}

            <div
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                background: 'var(--green-soft)',
                color: 'var(--green-dark)',
                fontSize: '0.9rem',
                fontWeight: 700,
              }}
            >
              {rankingsSectionInfo.complementaryText}
              <div style={{ fontSize: '0.8rem', fontWeight: 500, marginTop: 4 }}>
                {rankingsSectionInfo.note}
              </div>
            </div>
          </div>

          {/* Composição 3D com dois mockups sobrepostos */}
          <div
            className="rankings-mockups"
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 540,
            }}
          >
            <div style={{ position: 'relative', zIndex: 2 }}>
              <ScreenShowcase screen="ranking" tilt="left" scale={1} />
            </div>
            <div
              className="rankings-mockup-secondary"
              style={{
                position: 'absolute',
                right: -12,
                bottom: -18,
                zIndex: 3,
              }}
            >
              <ScreenShowcase screen="desempenho" tilt="right" scale={0.68} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .rankings-layout {
            grid-template-columns: 1fr !important;
          }
          .rankings-mockup-secondary {
            position: static !important;
            margin-top: 20px;
          }
          .rankings-mockups {
            flex-direction: column;
            min-height: auto !important;
          }
        }
      `}</style>
    </section>
  );
};
