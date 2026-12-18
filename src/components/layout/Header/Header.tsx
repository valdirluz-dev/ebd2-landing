import React from "react";
import { BrandLogo } from "../../ui/BrandLogo/BrandLogo";

export const Header: React.FC = () => {
  return (
    <header
      id="inicio"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(14px)",
        background: "var(--header-bg)",
        borderBottom: "1px solid var(--header-border)",
      }}>
      <div
        className="container"
        style={{
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}>
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}>
          <BrandLogo size="md" />
        </a>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: "0.92rem",
            fontWeight: 600,
          }}>
          <a href="#funcionalidades" className="hide-mobile">
            Funcionalidades
          </a>
          <a href="#rankings">Rankings</a>
          <a href="#calendario" className="hide-mobile">
            Calendário
          </a>
          <a href="#loja">Loja</a>
          <a href="#roadmap" className="hide-mobile">
            Roadmap
          </a>
          <a
            href="#progresso"
            style={{
              padding: "8px 16px",
              borderRadius: "var(--radius-full)",
              background: "var(--green-soft)",
              color: "var(--green-dark)",
              fontWeight: 700,
            }}>
            Progresso
          </a>
        </nav>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .hide-mobile { display: none; }
        }
      `}</style>
    </header>
  );
};
