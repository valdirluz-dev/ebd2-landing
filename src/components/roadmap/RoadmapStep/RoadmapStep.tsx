import React from 'react';
import { Calendar, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { RoadmapStage } from '../../../data/roadmap';
import { RoadmapNode } from '../RoadmapNode/RoadmapNode';

interface RoadmapStepProps {
  stage: RoadmapStage;
  align: 'left' | 'right';
}

export const RoadmapStep: React.FC<RoadmapStepProps> = ({ stage, align }) => {
  const statusConfig = {
    concluido: {
      label: 'Concluído',
      bg: 'var(--status-done-bg)',
      color: 'var(--status-done-color)',
      icon: <CheckCircle2 size={14} />,
    },
    em_andamento: {
      label: 'Em andamento',
      bg: 'var(--status-progress-bg)',
      color: 'var(--status-progress-color)',
      icon: <Clock size={14} />,
    },
    futuro: {
      label: stage.highlight ? 'Grande lançamento' : 'Planejado',
      bg: stage.highlight ? '#126B38' : 'var(--status-future-bg)',
      color: stage.highlight ? '#FFFFFF' : 'var(--status-future-color)',
      icon: stage.highlight ? <Sparkles size={14} /> : <Calendar size={14} />,
    },
  }[stage.status];

  const dateText =
    stage.status === 'concluido' && stage.completionDate
      ? `Concluído em: ${stage.completionDate}`
      : stage.estimatedPeriod;

  return (
    <div
      className={`roadmap-step roadmap-step--${align}`}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 24,
        position: 'relative',
        zIndex: 2,
        maxWidth: 700,
        marginLeft: align === 'right' ? 'auto' : 0,
        marginRight: align === 'left' ? 'auto' : 0,
      }}
    >
      <div style={{ flexShrink: 0, width: 175, display: 'flex', justifyContent: 'center' }}>
        <RoadmapNode stage={stage} />
      </div>

      <div
        style={{
          flex: 1,
          background: stage.highlight ? 'var(--highlight-card-bg)' : 'var(--bg-card)',
          border: stage.highlight ? '2px solid #16C85A' : '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: 22,
          boxShadow: stage.highlight ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        }}
      >
        <div style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.72rem',
              fontWeight: 700,
              background: statusConfig.bg,
              color: statusConfig.color,
            }}
          >
            {statusConfig.icon}
            {statusConfig.label}
          </span>
        </div>

        <ul style={{ listStyle: 'none', display: 'grid', gap: 7, marginBottom: 14 }}>
          {stage.items.map((item, idx) => (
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

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.8rem',
            fontWeight: 700,
            color: 'var(--green-dark)',
          }}
        >
          <Calendar size={14} />
          {dateText}
        </div>

        {stage.highlightNote && (
          <div
            style={{
              marginTop: 12,
              padding: '10px 14px',
              borderRadius: 12,
              background: '#126B38',
              color: '#FFFFFF',
              fontSize: '0.86rem',
              fontWeight: 700,
            }}
          >
            {stage.highlightNote}
          </div>
        )}
      </div>
    </div>
  );
};
