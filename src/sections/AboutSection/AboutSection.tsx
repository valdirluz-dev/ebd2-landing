import React from 'react';
import { Calendar, Trophy, Store } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { Card } from '../../components/ui/Card/Card';
import { aboutPillars } from '../../data/features';
import { projectInfo } from '../../data/project';

const icons = {
  calendar: <Calendar size={28} />,
  trophy: <Trophy size={28} />,
  store: <Store size={28} />,
};

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <SectionTitle
          badge="O que é o EBD 2.0?"
          title={projectInfo.aboutTitle}
          subtitle={projectInfo.aboutDescription}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
          }}
        >
          {aboutPillars.map((pillar) => (
            <Card key={pillar.id} style={{ textAlign: 'center', padding: 30 }}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 18,
                  background: 'var(--green-soft)',
                  color: 'var(--green-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                {icons[pillar.icon]}
              </div>
              <h3 style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: 8 }}>
                {pillar.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
