import React from 'react';
import { BrandLogo } from '../../ui/BrandLogo/BrandLogo';
import { projectInfo } from '../../../data/project';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-alt)',
        padding: '30px 0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          fontSize: '0.88rem',
          color: 'var(--text-secondary)',
        }}
      >
        <BrandLogo size="sm" />
        <div>
          Apresentação oficial • Prazo limite: {projectInfo.deadlineLabel}
        </div>
      </div>
    </footer>
  );
};
