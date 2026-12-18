import React from 'react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { Roadmap } from '../../components/roadmap/Roadmap/Roadmap';
import { roadmapStages } from '../../data/roadmap';

export const RoadmapSection: React.FC = () => {
  return (
    <section
      id="roadmap"
      className="section"
      style={{ background: 'var(--roadmap-gradient)' }}
    >
      <div className="container">
        <SectionTitle
          badge="Roadmap de funcionalidades"
          title="Estamos construindo. Você acompanha cada conquista!"
          subtitle="Confira as etapas que já estão em andamento e como a loja e as compras serão entregues até junho de 2027."
        />

        <Roadmap stages={roadmapStages} />
      </div>
    </section>
  );
};
