import React from 'react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { ShoppingStep } from '../../components/store/ShoppingStep/ShoppingStep';
import { shoppingSteps } from '../../data/shopping';

export const ShoppingJourneySection: React.FC = () => {
  return (
    <section id="como-comprar" className="section">
      <div className="container">
        <SectionTitle
          badge="Como funcionam as compras?"
          title="Comprar na loja é simples!"
          subtitle="Siga quatro passos para participar, escolher suas recompensas e acompanhar suas conquistas."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 20,
          }}
        >
          {shoppingSteps.map((step) => (
            <ShoppingStep key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
};
