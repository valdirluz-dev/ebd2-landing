import React from "react";
import { CheckCircle2, Coins, Trophy, Store } from "lucide-react";
import { SectionTitle } from "../../components/ui/SectionTitle/SectionTitle";
import { dracmasSteps } from "../../data/features";

const iconMap = {
  check: <CheckCircle2 size={24} />,
  coins: <Coins size={24} />,
  trophy: <Trophy size={24} />,
  store: <Store size={24} />,
};

export const JourneySection: React.FC = () => {
  return (
    <section className="section" style={{ background: "var(--bg-alt)" }}>
      <div className="container">
        <SectionTitle
          badge="Sua jornada no EBD 2.0"
          title="Participar nunca foi tão interessante!"
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 24,
          }}>
          {dracmasSteps.map((item) => (
            <div
              key={item.step}
              style={{
                background: "var(--bg-main)",
                border: "1px solid var(--border-color)",
                borderRadius: "var(--radius-md)",
                padding: 26,
                textAlign: "center",
              }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #16C85A, #39E75F)",
                  color: "var(--bg-card)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 14px",
                  boxShadow: "0 10px 22px rgba(22, 200, 90, 0.25)",
                }}>
                {iconMap[item.icon]}
              </div>

              <div
                style={{
                  fontSize: "0.74rem",
                  fontWeight: 800,
                  color: "var(--green-dark)",
                  marginBottom: 4,
                }}>
                PASSO {item.step}
              </div>

              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  marginBottom: 6,
                }}>
                {item.title}
              </h3>

              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
