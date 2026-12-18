import React from "react";

interface BaseButtonProps {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  style?: React.CSSProperties;
}

type ButtonProps =
  | (BaseButtonProps &
      React.ButtonHTMLAttributes<HTMLButtonElement> & {
        href?: undefined;
      })
  | (BaseButtonProps &
      React.AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
      });

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  href,
  style,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: "13px 24px",
    borderRadius: "var(--radius-full)",
    fontSize: "0.94rem",
    fontWeight: 700,
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    textDecoration: "none",
    cursor: "pointer",
    ...(variant === "primary"
      ? {
          background: "linear-gradient(135deg, #16C85A 0%, #27DD62 100%)",
          color: "#FFFFFF",
          boxShadow: "0 10px 24px rgba(22, 200, 90, 0.28)",
        }
      : {
          background: "var(--bg-card)",
          color: "var(--text-main)",
          border: "1.5px solid var(--border-color)",
          boxShadow: "var(--shadow-sm)",
        }),
    ...style,
  };

  if (href !== undefined) {
    return (
      <a
        href={href}
        style={baseStyle}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      style={baseStyle}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
};
