import React from 'react';
import {
  Calendar,
  Bell,
  Moon,
  BarChart3,
  LineChart,
  BookOpen,
  Home,
  Settings,
  Award,
  ShoppingBag,
  Camera,
  ChevronLeft,
  ChevronRight,
  Coins,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { BrandLogo } from '../../ui/BrandLogo/BrandLogo';
import { DeviceMockup } from '../DeviceMockup/DeviceMockup';

export type ScreenType =
  | 'ranking'
  | 'desempenho'
  | 'dracmas'
  | 'loja'
  | 'perfil'
  | 'calendario';

const AppTopBar: React.FC = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 12px',
      background: 'var(--ebd-surface)',
      borderBottom: '1px solid var(--ebd-border)',
    }}
  >
    <BrandLogo size="sm" />
    <div style={{ display: 'flex', gap: 9, color: 'var(--ebd-text)', alignItems: 'center' }}>
      <Calendar size={14} />
      <Bell size={14} />
      <Moon size={14} />
    </div>
  </div>
);

const AppBottomNav: React.FC<{ active: ScreenType }> = ({ active }) => {
  const items: { id: ScreenType; label: string; icon: React.ReactNode }[] = [
    { id: 'ranking', label: 'Ranking', icon: <BarChart3 size={14} /> },
    { id: 'desempenho', label: 'Desemp.', icon: <LineChart size={14} /> },
    { id: 'dracmas', label: 'Materiais', icon: <BookOpen size={14} /> },
    { id: 'loja', label: 'Loja', icon: <Home size={14} /> },
    { id: 'perfil', label: 'Perfil', icon: <Settings size={14} /> },
  ];

  return (
    <div
      style={{
        marginTop: 'auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        background: 'var(--ebd-surface)',
        borderTop: '1px solid var(--ebd-border)',
        padding: '8px 4px',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <div
            key={item.id}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              color: isActive ? 'var(--ebd-primary)' : 'var(--ebd-text-muted)',
              fontWeight: isActive ? 700 : 500,
              fontSize: '0.56rem',
            }}
          >
            {isActive && (
              <span
                style={{
                  position: 'absolute',
                  top: -8,
                  left: 8,
                  right: 8,
                  height: 3,
                  borderRadius: '0 0 4px 4px',
                  background: 'var(--ebd-primary)',
                }}
              />
            )}
            {item.icon}
            <span>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
};

interface ScreenShowcaseProps {
  screen: ScreenType;
  tilt?: 'left' | 'right' | 'center';
  scale?: number;
  imageSrc?: string;
  imageAlt?: string;
}

export const ScreenShowcase: React.FC<ScreenShowcaseProps> = ({
  screen,
  tilt = 'center',
  scale = 1,
  imageSrc,
  imageAlt = 'Tela real do EBD 2.0',
}) => {
  if (imageSrc) {
    return (
      <DeviceMockup tilt={tilt} scale={scale}>
        <img
          src={imageSrc}
          alt={imageAlt}
          style={{
            width: '100%',
            height: '100%',
            minHeight: 500,
            objectFit: 'contain',
            objectPosition: 'top center',
            background: '#F5F5F0',
            display: 'block',
          }}
        />
      </DeviceMockup>
    );
  }

  return (
    <DeviceMockup tilt={tilt} scale={scale}>
      <AppTopBar />

      <div style={{ padding: 12, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {screen === 'ranking' && (
          <>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span style={{ background: 'var(--ebd-primary)', color: '#fff', padding: '4px 10px', borderRadius: 999, fontWeight: 700, fontSize: '0.62rem' }}>
                ✓ Dracmas
              </span>
              <span style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', padding: '4px 10px', borderRadius: 999, fontSize: '0.62rem' }}>
                Desempenho
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span style={{ background: 'var(--ebd-primary)', color: '#fff', padding: '3px 9px', borderRadius: 999, fontWeight: 700, fontSize: '0.58rem' }}>
                ✓ Geral
              </span>
              <span style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', padding: '3px 9px', borderRadius: 999, fontSize: '0.58rem' }}>
                Trimestre atual
              </span>
            </div>

            {[
              { pos: 1, init: 'FA', name: 'Aluno A (exemplo)', pts: '638', border: '#A67C00', bg: 'var(--ebd-soft-gold)' },
              { pos: 2, init: 'SO', name: 'Aluno B (exemplo)', pts: '426', border: '#6B7280', bg: 'var(--ebd-surface)' },
              { pos: 3, init: 'VI', name: 'Aluno C (exemplo)', pts: '398', border: '#B45309', bg: 'var(--ebd-surface)' },
              { pos: 4, init: 'GU', name: 'Aluno D (exemplo)', pts: '328', border: '#CFCFC8', bg: 'var(--ebd-surface)' },
            ].map((row) => (
              <div
                key={row.pos}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: row.bg,
                  border: `1.5px solid ${row.border}`,
                  borderRadius: 12,
                  padding: '9px 10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontWeight: 800, color: row.pos === 1 ? 'var(--ebd-gold)' : 'var(--ebd-text-muted)', width: 14, display: 'flex', alignItems: 'center' }}>
                    {row.pos <= 3 ? <Award size={13} /> : row.pos}
                  </span>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--ebd-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.62rem' }}>
                    {row.init}
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.68rem' }}>{row.name}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong style={{ color: 'var(--ebd-primary)', fontSize: '0.76rem' }}>{row.pts}</strong>{' '}
                  <span style={{ fontSize: '0.54rem', color: 'var(--ebd-text-muted)' }}>Dracmas</span>
                </div>
              </div>
            ))}
            <div style={{ fontSize: '0.58rem', color: 'var(--ebd-text-muted)', textAlign: 'center' }}>
              Visualização ilustrativa
            </div>
          </>
        )}

        {screen === 'desempenho' && (
          <>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', padding: '4px 10px', borderRadius: 999, fontSize: '0.62rem' }}>
                Dracmas
              </span>
              <span style={{ background: 'var(--ebd-primary)', color: '#fff', padding: '4px 10px', borderRadius: 999, fontWeight: 700, fontSize: '0.62rem' }}>
                ✓ Desempenho
              </span>
            </div>

            <div>
              <strong style={{ color: 'var(--ebd-primary)', fontSize: '0.88rem' }}>Ranking de desempenho</strong>
              <div style={{ fontSize: '0.58rem', color: 'var(--ebd-text-muted)' }}>
                Classificação separada do ranking de dracmas
              </div>
            </div>

            <div style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', borderRadius: 14, padding: 12, textAlign: 'center' }}>
              <svg viewBox="0 0 180 120" width="100%" height="110" aria-hidden="true">
                <polygon points="90,10 140,40 130,98 50,98 40,40" fill="rgba(0,51,102,0.08)" stroke="var(--ebd-border)" strokeWidth="1" />
                <polygon points="90,22 128,46 120,88 60,88 52,46" fill="rgba(0,102,51,0.2)" stroke="#006633" strokeWidth="2" />
                <text x="90" y="8" textAnchor="middle" fontSize="8" fill="var(--ebd-text-muted)">Presença</text>
                <text x="150" y="42" textAnchor="start" fontSize="8" fill="var(--ebd-text-muted)">Lição</text>
                <text x="135" y="108" textAnchor="start" fontSize="8" fill="var(--ebd-text-muted)">Bíblia</text>
                <text x="45" y="108" textAnchor="end" fontSize="8" fill="var(--ebd-text-muted)">Quiz</text>
                <text x="30" y="42" textAnchor="end" fontSize="8" fill="var(--ebd-text-muted)">Participação</text>
              </svg>
              <div style={{ fontSize: '0.58rem', color: 'var(--ebd-text-muted)' }}>Dados ilustrativos</div>
            </div>
          </>
        )}

        {screen === 'dracmas' && (
          <>
            <div
              style={{
                background: 'linear-gradient(135deg, #003366 0%, #006633 100%)',
                color: '#FFFFFF',
                borderRadius: 16,
                padding: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.62rem', opacity: 0.85 }}>SALDO ILUSTRATIVO</span>
                <Coins size={16} />
              </div>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: 4 }}>$ 120</div>
              <div style={{ fontSize: '0.6rem', opacity: 0.85 }}>dracmas disponíveis</div>
            </div>

            <div style={{ fontWeight: 700, fontSize: '0.72rem', color: 'var(--ebd-primary)' }}>
              Extrato recente (demonstração)
            </div>

            {[
              { label: 'Presença e participação', val: '+30', up: true },
              { label: 'Desafio da lição', val: '+20', up: true },
              { label: 'Pedido na loja', val: '-15', up: false },
            ].map((tx, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--ebd-surface)',
                  border: '1px solid var(--ebd-border)',
                  borderRadius: 12,
                  padding: '9px 10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {tx.up ? (
                    <ArrowUpRight size={14} color="#006633" />
                  ) : (
                    <ArrowDownRight size={14} color="#B3261E" />
                  )}
                  <span style={{ fontSize: '0.68rem', fontWeight: 600 }}>{tx.label}</span>
                </div>
                <strong style={{ fontSize: '0.74rem', color: tx.up ? '#006633' : '#B3261E' }}>
                  {tx.val}
                </strong>
              </div>
            ))}
          </>
        )}

        {screen === 'loja' && (
          <>
            <div style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', borderRadius: 14, padding: 11, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--ebd-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.68rem' }}>
                  MA
                </div>
                <div>
                  <div style={{ fontSize: '0.54rem', color: 'var(--ebd-text-muted)' }}>SEU SALDO</div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--ebd-primary)' }}>$ 0</div>
                  <div style={{ fontSize: '0.56rem', color: 'var(--ebd-secondary)', fontWeight: 700 }}>Meus pedidos &gt;</div>
                </div>
              </div>
              <div style={{ border: '1px solid var(--ebd-border)', borderRadius: 10, padding: '5px 8px', fontSize: '0.6rem', fontWeight: 700, color: 'var(--ebd-primary)' }}>
                Carrinho (0)
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              <span style={{ background: 'var(--ebd-primary)', color: '#fff', padding: '4px 10px', borderRadius: 999, fontSize: '0.6rem', fontWeight: 700 }}>✓ Todos</span>
              <span style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', padding: '4px 10px', borderRadius: 999, fontSize: '0.6rem' }}>Físicos</span>
              <span style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', padding: '4px 10px', borderRadius: 999, fontSize: '0.6rem' }}>Digitais</span>
            </div>

            <div style={{ background: 'var(--ebd-surface)', border: '1.5px dashed var(--ebd-border)', borderRadius: 16, padding: '26px 14px', textAlign: 'center' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--ebd-bg)', margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ebd-primary)' }}>
                <ShoppingBag size={18} />
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.76rem', color: 'var(--ebd-text)' }}>
                A loja ainda está sendo preparada.
              </div>
              <div style={{ fontSize: '0.62rem', color: 'var(--ebd-text-muted)', marginTop: 2 }}>
                Produtos sem preço definido aparecem como &ldquo;Em breve&rdquo;.
              </div>
            </div>
          </>
        )}

        {screen === 'perfil' && (
          <>
            <div style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', borderRadius: 16, overflow: 'hidden', textAlign: 'center', paddingBottom: 14 }}>
              <div style={{ height: 64, background: 'linear-gradient(135deg, #003366 0%, #16C85A 100%)' }} />
              <div style={{ position: 'relative', width: 56, height: 56, margin: '-28px auto 8px' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--ebd-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.05rem', border: '3px solid var(--ebd-avatar-border)' }}>
                  MA
                </div>
                <div style={{ position: 'absolute', bottom: 0, right: 0, width: 20, height: 20, borderRadius: '50%', background: 'var(--ebd-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--ebd-avatar-border)' }}>
                  <Camera size={10} />
                </div>
              </div>
              <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>Marina</div>
              <div style={{ fontSize: '0.58rem', color: 'var(--ebd-text-muted)', marginBottom: 8 }}>
                Perfil com fundo personalizado
              </div>
              <span style={{ display: 'inline-block', border: '1px solid var(--ebd-primary)', color: 'var(--ebd-primary)', borderRadius: 10, padding: '5px 12px', fontSize: '0.62rem', fontWeight: 700 }}>
                Editar perfil
              </span>
            </div>

            <div style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', borderRadius: 14, padding: 11, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '0.74rem' }}>Badges e conquistas</strong>
              <span style={{ fontSize: '0.54rem', background: 'var(--ebd-soft-blue)', color: 'var(--ebd-primary)', padding: '2px 7px', borderRadius: 999, fontWeight: 700 }}>
                Demonstração
              </span>
            </div>
          </>
        )}

        {screen === 'calendario' && (
          <>
            <div>
              <strong style={{ color: 'var(--ebd-primary)', fontSize: '0.95rem' }}>Calendário</strong>
              <div style={{ fontSize: '0.58rem', color: 'var(--ebd-text-muted)' }}>
                Aulas de EBD, Doutrina e eventos da juventude
              </div>
            </div>

            <div style={{ background: 'var(--ebd-surface)', border: '1px solid var(--ebd-border)', borderRadius: 14, padding: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <ChevronLeft size={14} />
                <strong style={{ fontSize: '0.74rem' }}>Dezembro 2026</strong>
                <ChevronRight size={14} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center', fontSize: '0.56rem', color: 'var(--ebd-text-muted)', fontWeight: 700, marginBottom: 4 }}>
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
                  <div key={i}>{d}</div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center', fontSize: '0.6rem' }}>
                {Array.from({ length: 31 }, (_, i) => {
                  const day = i + 1;
                  const isToday = day === 17;
                  const isEbd = [6, 13, 20, 27].includes(day);
                  const isDoutrina = [1, 8, 15, 22, 29].includes(day);
                  return (
                    <div
                      key={day}
                      style={{
                        padding: '4px 0',
                        borderRadius: 6,
                        background: isToday ? 'rgba(0, 51, 102, 0.1)' : 'transparent',
                        border: isToday ? '1.5px solid #003366' : '1px solid transparent',
                        fontWeight: isToday ? 800 : 500,
                      }}
                    >
                      <div>{day}</div>
                      <div style={{ fontSize: '0.46rem', lineHeight: 1, marginTop: 1 }}>
                        {isEbd && <span style={{ color: '#003366' }}>●</span>}
                        {isDoutrina && <span style={{ color: '#006633' }}>▲</span>}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 10,
                  paddingTop: 8,
                  borderTop: '1px solid var(--ebd-border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  justifyContent: 'center',
                  fontSize: '0.54rem',
                  color: 'var(--ebd-text-muted)',
                }}
              >
                <span><strong style={{ color: '#003366' }}>●</strong> EBD</span>
                <span><strong style={{ color: '#006633' }}>▲</strong> Doutrina</span>
                <span><strong style={{ color: '#A67C00' }}>◆</strong> Evento</span>
                <span><strong style={{ color: '#B3261E' }}>×</strong> Cancelada</span>
              </div>
            </div>
          </>
        )}
      </div>

      <AppBottomNav active={screen} />
    </DeviceMockup>
  );
};
