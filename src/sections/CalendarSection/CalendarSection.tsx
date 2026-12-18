import React from 'react';
import { BookOpen, Sparkles, Calendar } from 'lucide-react';
import { SectionTitle } from '../../components/ui/SectionTitle/SectionTitle';
import { Card } from '../../components/ui/Card/Card';
import { ScreenShowcase } from '../../components/mockups/ScreenShowcase/ScreenShowcase';
import { calendarCards, calendarSectionInfo } from '../../data/calendar';

// Para usar o print real, salve em src/assets/images/screens/calendario.png
// e importe: import calendarioRealImg from '../../assets/images/screens/calendario.png';

const iconMap = {
  book: <BookOpen size={22} />,
  sparkles: <Sparkles size={22} />,
  calendar: <Calendar size={22} />,
};

export const CalendarSection: React.FC = () => {
  return (
    <section id="calendario" className="section" style={{ background: 'var(--store-gradient)' }}>
      <div className="container">
        <SectionTitle
          badge={calendarSectionInfo.badge}
          title={calendarSectionInfo.title}
          subtitle={calendarSectionInfo.subtitle}
        />

        <div
          className="calendar-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.95fr 1.05fr',
            alignItems: 'center',
            gap: 48,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ScreenShowcase screen="calendario" tilt="left" scale={1.04} />
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            {calendarCards.map((item) => (
              <Card
                key={item.id}
                style={{
                  padding: 22,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    background: 'var(--green-soft)',
                    color: 'var(--green-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {iconMap[item.icon]}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.14rem', fontWeight: 800, marginBottom: 4 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              </Card>
            ))}

            <div
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                background: 'var(--green-soft)',
                color: 'var(--green-dark)',
                fontSize: '0.92rem',
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              {calendarSectionInfo.complementaryText}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .calendar-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
