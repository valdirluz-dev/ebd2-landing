import React from 'react';
import { Bell, Info } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { OrderTimeline } from '../../components/store/OrderTimeline/OrderTimeline';
import { Card } from '../../components/ui/Card/Card';
import { orderCancellationInfo, orderTimelineStates } from '../../data/shopping';

export const OrdersSection: React.FC = () => {
  return (
    <section id="pedidos" className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <SectionTitle
          badge="Acompanhe seus pedidos"
          title="Sua compra não fica sem acompanhamento!"
          subtitle="Acompanhe cada atualização até receber seu produto."
        />

        <OrderTimeline states={orderTimelineStates} />

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            margin: '22px auto 32px',
            padding: '10px 16px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--green-soft)',
            color: 'var(--green-dark)',
            fontSize: '0.88rem',
            fontWeight: 600,
          }}
        >
          <Bell size={16} />
          Você também recebe notificações quando seu pedido é atualizado.
        </div>

        <Card
          style={{
            maxWidth: 780,
            margin: '0 auto',
            padding: 24,
            background: '#FFFDF2',
            border: '1px solid rgba(166, 124, 0, 0.3)',
            display: 'flex',
            gap: 14,
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: '#FEF6E0',
              color: '#9A6B00',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Info size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginBottom: 4, color: 'var(--text-main)' }}>
              {orderCancellationInfo.title}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', marginBottom: 6 }}>
              {orderCancellationInfo.description}
            </p>
            <p style={{ fontSize: '0.86rem', fontWeight: 700, color: '#9A6B00' }}>
              {orderCancellationInfo.note}
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};
