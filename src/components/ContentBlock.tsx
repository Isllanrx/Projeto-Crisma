import React from "react";

type BlockType = "definition" | "tip" | "warn" | "verse" | "info" | "steps-item";

interface ContentBlockProps {
  type: BlockType;
  label?: string;
  children: React.ReactNode;
}

const config: Record<
  BlockType,
  { borderColor: string; bg: string; textColor: string; labelColor: string; defaultLabel: string }
> = {
  definition: {
    borderColor: "var(--primary)",
    bg:          "var(--primary-bg)",
    textColor:   "var(--primary-text)",
    labelColor:  "var(--primary-dim)",
    defaultLabel: "Definição",
  },
  tip: {
    borderColor: "var(--green)",
    bg:          "var(--green-bg)",
    textColor:   "var(--green-text)",
    labelColor:  "var(--green)",
    defaultLabel: "Dica",
  },
  warn: {
    borderColor: "var(--gold)",
    bg:          "var(--gold-bg)",
    textColor:   "var(--gold-text)",
    labelColor:  "var(--gold)",
    defaultLabel: "Atenção",
  },
  verse: {
    borderColor: "var(--primary-dim)",
    bg:          "var(--primary-bg)",
    textColor:   "var(--primary-text)",
    labelColor:  "var(--primary-dim)",
    defaultLabel: "Versículo",
  },
  info: {
    borderColor: "var(--teal)",
    bg:          "var(--teal-bg)",
    textColor:   "var(--teal-text)",
    labelColor:  "var(--teal)",
    defaultLabel: "Saiba mais",
  },
  "steps-item": {
    borderColor: "var(--blue)",
    bg:          "var(--blue-bg)",
    textColor:   "var(--blue-text)",
    labelColor:  "var(--blue)",
    defaultLabel: "",
  },
};

export function ContentBlock({ type, label, children }: ContentBlockProps) {
  const c = config[type];
  const lbl = label ?? c.defaultLabel;

  return (
    <div
      style={{
        borderLeft: `4px solid ${c.borderColor}`,
        background: c.bg,
        borderRadius: "0 var(--radius) var(--radius) 0",
        padding: "0.9rem 1.1rem",
        margin: "1.1rem 0",
        fontFamily: "system-ui, sans-serif",
        fontSize: "14px",
        lineHeight: 1.65,
        color: c.textColor,
      }}
    >
      {lbl && (
        <div
          style={{
            fontWeight: 700,
            color: c.labelColor,
            marginBottom: "0.4rem",
            fontSize: "11px",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {lbl}
        </div>
      )}
      <div style={{ color: c.textColor }}>{children}</div>
    </div>
  );
}

interface StepsProps {
  children: React.ReactNode;
}

export function Steps({ children }: StepsProps) {
  const items = React.Children.toArray(children);
  return (
    <div style={{ margin: "1.1rem 0" }}>
      {items.map((child, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: "0.85rem",
            alignItems: "flex-start",
            marginBottom: "0.7rem",
          }}
        >
          <span
            style={{
              minWidth: "26px",
              height: "26px",
              borderRadius: "50%",
              background: "var(--primary)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "12px",
              flexShrink: 0,
              marginTop: "1px",
            }}
          >
            {i + 1}
          </span>
          <div
            style={{
              flex: 1,
              fontFamily: "system-ui, sans-serif",
              fontSize: "14px",
              lineHeight: 1.65,
              color: "var(--text2)",
            }}
          >
            {child}
          </div>
        </div>
      ))}
    </div>
  );
}

export function TwoCol({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "1rem",
        margin: "1rem 0",
      }}
    >
      {children}
    </div>
  );
}
