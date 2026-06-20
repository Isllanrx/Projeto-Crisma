import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Encontro, corMap } from "@/data/encontros";

interface LessonCardProps extends Encontro {}

export function LessonCard({ id, titulo, subtitulo, cor, badge, secao }: LessonCardProps) {
  const c = corMap[cor];

  return (
    <Link
      href={`/encontro/${id}`}
      style={{
        display: "flex",
        flexDirection: "column",
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        textDecoration: "none",
        color: "var(--text)",
        boxShadow: "var(--shadow-sm)",
        transition: "box-shadow 0.18s ease, transform 0.18s ease",
        cursor: "pointer",
      }}
      className="hover:shadow-md hover:-translate-y-0.5"
    >
      {/* Barra de cor superior */}
      <div
        style={{
          height: "4px",
          background: c.border,
          flexShrink: 0,
        }}
      />

      <div
        style={{
          padding: "1rem 1.1rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
        }}
      >
        {/* Badge + número */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: c.bg,
              color: c.text,
              borderRadius: "var(--radius-sm)",
              padding: "0.18rem 0.5rem",
              fontFamily: "system-ui, sans-serif",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              lineHeight: 1.4,
            }}
          >
            {badge}
          </span>
          <ArrowRight
            size={14}
            strokeWidth={2}
            style={{ color: "var(--text3)", flexShrink: 0, marginTop: "2px" }}
          />
        </div>

        {/* Título */}
        <h3
          style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "0.95rem",
            fontWeight: 700,
            margin: 0,
            color: "var(--text)",
            lineHeight: 1.35,
          }}
        >
          {titulo}
        </h3>

        {/* Subtítulo */}
        <p
          style={{
            fontFamily: "system-ui, sans-serif",
            fontSize: "12px",
            color: "var(--text3)",
            margin: 0,
            lineHeight: 1.5,
            flex: 1,
          }}
        >
          {subtitulo}
        </p>
      </div>
    </Link>
  );
}
