import React from 'react';
import { User, Calendar, Trophy, Store, Bell, ArrowRight } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { Card } from '../../components/ui/Card/Card';
import { Button } from '../../components/ui/Button/Button';
import { featureCategories, FeatureCategory } from '../../data/features';

const iconMap: Record<FeatureCategory['icon'], React.ReactNode> = {
  user: <User size={22} />,
  calendar: <Calendar size={22} />,
  trophy: <Trophy size={22} />,
  store: <Store size={24} />,
  bell: <Bell size={22} />,
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="funcionalidades" className="section">
      <div className="container">
        <SectionTitle
          badge="Experiência completa do aluno"
          title="Tudo o que você poderá acompanhar"
          subtitle="Confira as funcionalidades reais e previstas organizadas por área. Recursos planejados serão liberados conforme o roadmap."
        />

        <div
          className="features-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 22,
          }}
        >
          {featureCategories.map((cat) => {
            const isFeatured = Boolean(cat.featured);
            return (
              <Card
                key={cat.id}
                style={{
                  gridColumn: isFeatured ? 'span 2' : 'span 1',
                  padding: isFeatured ? 32 : 24,
                  background: isFeatured ? 'var(--highlight-card-bg)' : 'var(--bg-card)',
                  border: isFeatured ? '2px solid #16C85A' : '1px solid var(--border-color)',
                  boxShadow: isFeatured ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div
                    style={{
                      width: isFeatured ? 52 : 46,
                      height: isFeatured ? 52 : 46,
                      borderRadius: 14,
                      background: isFeatured
                        ? 'linear-gradient(135deg, #16C85A, #39E75F)'
                        : 'var(--green-soft)',
                      color: isFeatured ? '#FFFFFF' : 'var(--green-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {iconMap[cat.icon]}
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      background:
                        cat.badge === 'Em andamento'
                          ? 'var(--status-progress-bg)'
                          : 'var(--status-future-bg)',
                      color:
                        cat.badge === 'Em andamento'
                          ? 'var(--status-progress-color)'
                          : 'var(--status-future-color)',
                    }}
                  >
                    {cat.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: isFeatured ? '1.45rem' : '1.16rem', fontWeight: 800 }}>
                  {cat.title}
                </h3>

                {cat.description && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                    {cat.description}
                  </p>
                )}

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns: isFeatured ? 'repeat(auto-fit, minmax(180px, 1fr))' : '1fr',
                    gap: 8,
                  }}
                >
                  {cat.items.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: '0.9rem',
                        color: 'var(--text-main)',
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: 'var(--green-primary)',
                          marginTop: 7,
                          flexShrink: 0,
                        }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {cat.ctaLabel && cat.ctaHref && (
                  <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                    <Button href={cat.ctaHref} variant="primary">
                      {cat.ctaLabel}
                      <ArrowRight size={17} />
                    </Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .features-grid > div {
            grid-column: span 1 !important;
          }
        }
        @media (max-width: 680px) {
          .features-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
