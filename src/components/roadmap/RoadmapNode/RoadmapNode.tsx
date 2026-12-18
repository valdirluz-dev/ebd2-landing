import React from 'react';
import { RoadmapStage } from '../../../data/roadmap';

interface RoadmapNodeProps {
  stage: RoadmapStage;
}

export const RoadmapNode: React.FC<RoadmapNodeProps> = ({ stage }) => {
  const isCompleted = stage.status === 'concluido';
  const isInProgress = stage.status === 'em_andamento';
  const isHighlight = Boolean(stage.highlight);
  const circleSize = isHighlight ? 104 : 84;

  const circleBg = isCompleted
    ? 'linear-gradient(135deg, #16C85A 0%, #39E75F 100%)'
    : isInProgress
    ? 'linear-gradient(135deg, #16C85A 0%, #24D866 100%)'
    : isHighlight
    ? 'linear-gradient(135deg, #126B38 0%, #16C85A 55%, #39E75F 100%)'
    : 'var(--bg-card)';

  const circleColor = isCompleted || isInProgress || isHighlight ? '#FFFFFF' : 'var(--green-dark)';
  const circleBorder =
    isCompleted || isInProgress || isHighlight ? 'none' : '3px solid #16C85A';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 2 }}>
      <div
        className={isInProgress || isHighlight ? 'animate-pulse-soft' : undefined}
        style={{
          width: circleSize,
          height: circleSize,
          borderRadius: '50%',
          background: circleBg,
          color: circleColor,
          border: circleBorder,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: isHighlight ? '2rem' : '1.6rem',
          boxShadow: isHighlight
            ? '0 0 0 8px rgba(57, 231, 95, 0.22), 0 16px 40px rgba(22, 200, 90, 0.35)'
            : isCompleted || isInProgress
            ? '0 14px 32px rgba(22, 200, 90, 0.28)'
            : '0 10px 24px rgba(18, 107, 56, 0.1)',
        }}
      >
        {stage.number}
      </div>

      <div
        style={{
          marginTop: -12,
          padding: '6px 14px',
          borderRadius: 'var(--radius-full)',
          background: isHighlight ? '#126B38' : 'var(--pill-bg)',
          color: isHighlight ? '#FFFFFF' : 'var(--pill-color)',
          border: isHighlight ? '2px solid #39E75F' : '1px solid var(--pill-border)',
          fontSize: '0.78rem',
          fontWeight: 700,
          textAlign: 'center',
          maxWidth: 220,
          boxShadow: 'var(--shadow-sm)',
          zIndex: 3,
        }}
      >
        {stage.title}
      </div>
    </div>
  );
};
