import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "../../components/ui/Badge/Badge";
import { Button } from "../../components/ui/Button/Button";
import { ScreenShowcase } from "../../components/mockups/ScreenShowcase/ScreenShowcase";
import { projectInfo } from "../../data/project";

export const HeroSection: React.FC = () => {
  return (
    <section
      id="inicio"
      className="section"
      style={{
        paddingTop: 64,
        paddingBottom: 90,
        background: "var(--hero-gradient)",
      }}>
      <div
        className="container hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          alignItems: "center",
          gap: 48,
        }}>
        <div>
          <div style={{ marginBottom: 18 }}>
            <Badge>
              <Sparkles size={14} />
              {projectInfo.badge}
            </Badge>
          </div>

          <h1
            style={{
              fontSize: "clamp(2.35rem, 5vw, 3.7rem)",
              fontWeight: 800,
              color: "var(--text-main)",
              marginBottom: 18,
            }}>
            {projectInfo.heroTitle}
          </h1>

          <p
            style={{
              fontSize: "1.15rem",
              color: "var(--text-secondary)",
              maxWidth: 540,
              marginBottom: 30,
            }}>
            {projectInfo.heroSubtitle}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Button href="#loja" variant="primary">
              Conhecer a loja
              <ArrowRight size={18} />
            </Button>
            <Button href="#funcionalidades" variant="secondary">
              Ver funcionalidades
            </Button>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}>
          <div
            style={{
              position: "absolute",
              width: 310,
              height: 310,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(22, 200, 90, 0.22), transparent 70%)",
              filter: "blur(18px)",
            }}
          />
          <div
            className="animate-float"
            style={{ position: "relative", zIndex: 2 }}>
            <ScreenShowcase screen="loja" tilt="center" />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-grid div:last-child > div {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};
