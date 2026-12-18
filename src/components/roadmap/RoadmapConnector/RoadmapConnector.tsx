import React from 'react';

interface RoadmapConnectorProps {
  direction: 'left-to-right' | 'right-to-left';
  active?: boolean;
}

export const RoadmapConnector: React.FC<RoadmapConnectorProps> = ({
  direction,
  active = false,
}) => {
  const path =
    direction === 'left-to-right'
      ? 'M 18 0 C 18 55, 82 35, 82 90'
      : 'M 82 0 C 82 55, 18 35, 18 90';

  return (
    <div
      className="roadmap-connector-desktop"
      aria-hidden="true"
      style={{
        width: '100%',
        height: 82,
        position: 'relative',
        zIndex: 1,
        margin: '-10px 0',
      }}
    >
      <svg
        viewBox="0 0 100 90"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <path
          d={path}
          fill="none"
          stroke={active ? 'var(--connector-active)' : 'var(--connector-inactive)'}
          strokeWidth={active ? '0.9' : '0.7'}
          strokeDasharray={active ? 'none' : '2 2'}
        />
      </svg>
    </div>
  );
};
