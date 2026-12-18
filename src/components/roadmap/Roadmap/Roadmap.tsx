import React from 'react';
import { RoadmapStage } from '../../../data/roadmap';
import { RoadmapStep } from '../RoadmapStep/RoadmapStep';
import { RoadmapConnector } from '../RoadmapConnector/RoadmapConnector';

interface RoadmapProps {
  stages: RoadmapStage[];
}

export const Roadmap: React.FC<RoadmapProps> = ({ stages }) => {
  return (
    <div style={{ position: 'relative', maxWidth: 1020, margin: '0 auto' }}>
      {stages.map((stage, index) => {
        const align: 'left' | 'right' = index % 2 === 0 ? 'left' : 'right';
        const isLast = index === stages.length - 1;
        const direction = align === 'left' ? 'left-to-right' : 'right-to-left';

        return (
          <React.Fragment key={stage.id}>
            <RoadmapStep stage={stage} align={align} />
            {!isLast && (
              <RoadmapConnector
                direction={direction}
                active={stage.status === 'concluido' || stage.status === 'em_andamento'}
              />
            )}
          </React.Fragment>
        );
      })}

      <style>{`
        @media (max-width: 820px) {
          .roadmap-step {
            flex-direction: column !important;
            align-items: center !important;
            margin-left: auto !important;
            margin-right: auto !important;
            text-align: left;
            max-width: 100% !important;
            margin-bottom: 16px;
          }
          .roadmap-connector-desktop {
            height: 36px !important;
            margin: 0 !important;
          }
          .roadmap-connector-desktop svg {
            width: 4px !important;
            margin: 0 auto;
            display: block;
          }
        }
      `}</style>
    </div>
  );
};
