import React from 'react';
import { CalendarCheck, FileText, CheckCircle2 } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { Card } from '../../components/ui/Card/Card';

const items = [
  {
    title: 'Frequência e faltas',
    description: 'Acompanhe sua presença nas aulas e consulte eventuais faltas registradas.',
    icon: <CalendarCheck size={24} />,
  },
  {
    title: 'Justificativas de faltas',
    description: 'Envie justificativas quando precisar e acompanhe o andamento da análise.',
    icon: <FileText size={24} />,
  },
  {
    title: 'Acompanhamento claro',
    description: 'Veja as decisões sobre suas justificativas direto na sua conta.',
    icon: <CheckCircle2 size={24} />,
  },
];

export const ParticipationSection: React.FC = () => {
  return (
    <section id="participacao" className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <SectionTitle
          badge="Minha participação"
          title="Sua frequência e justificativas em dia"
          subtitle="Acompanhe sua participação nas aulas de forma simples e transparente."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 22,
          }}
        >
          {items.map((item) => (
            <Card key={item.title} style={{ padding: 26 }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  background: 'var(--green-soft)',
                  color: 'var(--green-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 14,
                }}
              >
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.16rem', fontWeight: 700, marginBottom: 6 }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
