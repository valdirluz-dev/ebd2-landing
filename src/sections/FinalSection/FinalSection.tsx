import React from "react";
import { ArrowUp, Calendar } from "lucide-react";
import { Button } from "../../components/ui/Button/Button";
import { Badge } from "../../components/ui/Badge/Badge";
import { projectInfo } from "../../data/project";

export const FinalSection: React.FC = () => {
  return (
    <section
      className="section"
      style={{
        background: "var(--final-gradient)",
        textAlign: "center",
      }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <div style={{ marginBottom: 18 }}>
          <Badge variant="vibrant">
            <Calendar size={14} />
            {projectInfo.deadlineLabel}
          </Badge>
        </div>

        <h2
          style={{
            fontSize: "clamp(2rem, 4.2vw, 3rem)",
            fontWeight: 800,
            color: "var(--text-main)",
            marginBottom: 16,
          }}>
          {projectInfo.finalTitle}
        </h2>

        <p
          style={{
            fontSize: "1.1rem",
            color: "var(--text-secondary)",
            marginBottom: 30,
          }}>
          {projectInfo.finalSubtitle}
        </p>

        <Button
          variant="primary"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp size={18} />
          Voltar ao início
        </Button>
      </div>
    </section>
  );
};
