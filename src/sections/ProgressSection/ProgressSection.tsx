import React from 'react';
import { CheckCircle2, Clock, Calendar, Target } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { Card } from '../../components/ui/Card/Card';
import { calculateRoadmapStats, roadmapStages } from '../../data/roadmap';
import { projectInfo } from '../../data/project';

export const ProgressSection: React.FC = () => {
  const stats = calculateRoadmapStats(roadmapStages);

  const cards = [
    {
      label: 'Etapas concluídas',
      value: stats.completed,
      icon: <CheckCircle2 size={22} />,
      color: 'var(--status-done-color)',
      bg: 'var(--status-done-bg)',
    },
    {
      label: 'Em andamento',
      value: stats.inProgress,
      icon: <Clock size={22} />,
      color: 'var(--status-progress-color)',
      bg: 'var(--status-progress-bg)',
    },
    {
      label: 'Etapas planejadas',
      value: stats.planned,
      icon: <Calendar size={22} />,
      color: 'var(--status-future-color)',
      bg: 'var(--status-future-bg)',
    },
    {
      label: 'Prazo limite',
      value: projectInfo.deadlineLabel,
      icon: <Target size={22} />,
      color: 'var(--status-done-color)',
      bg: 'var(--status-done-bg)',
    },
  ];

  return (
    <section id="progresso" className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <SectionTitle
          badge="Nosso progresso"
          title="Estamos cada vez mais perto!"
          subtitle="Acompanhe os números reais das etapas e entregas cadastradas no roadmap."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 20,
            marginBottom: 24,
          }}
        >
          {cards.map((item) => (
            <Card key={item.label} style={{ textAlign: 'center', padding: 24 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: item.bg,
                  color: item.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px',
                }}
              >
                {item.icon}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {item.value}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                {item.label}
              </div>
            </Card>
          ))}
        </div>

        <Card style={{ maxWidth: 740, margin: '0 auto', padding: 22, textAlign: 'center' }}>
          <div style={{ fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: 700 }}>
            Total de {stats.totalStages} etapas e {stats.totalDeliverables} entregas previstas no roadmap atualizado.
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Os números são calculados automaticamente a partir do arquivo de dados do roadmap, sem porcentagens fictícias.
          </div>
        </Card>
      </div>
    </section>
  );
};
