"use client";

import { useRouter, usePathname } from "next/navigation";
import { Home } from "lucide-react";
import { encontros } from "@/data/encontros";
import { ThemeToggle } from "./ThemeToggle";

export function MobileBar() {
  const router = useRouter();
  const pathname = usePathname();

  const idAtual = pathname.startsWith("/encontro/")
    ? parseInt(pathname.split("/")[2], 10)
    : null;

  const idx = idAtual ? encontros.findIndex((e) => e.id === idAtual) : -1;
  const atual = idx >= 0 ? encontros[idx] : null;

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "var(--card)",
        borderBottom: "1px solid var(--border)",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {/* Barra roxa de identidade */}
      <div style={{ height: "3px", background: "var(--primary-deep)" }} />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          padding: "0.55rem 0.85rem",
          height: "52px",
        }}
      >
        {/* Botão home */}
        <button
          onClick={() => router.push("/")}
          aria-label="Início"
          style={iconBtn}
        >
          <Home size={18} strokeWidth={2} />
        </button>

        {/* Título do módulo */}
        <div style={{ flex: 1, minWidth: 0, textAlign: "center" }}>
          <span
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--primary-dim)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "block",
            }}
          >
            {atual ? `${atual.badge}. ${atual.titulo}` : "Formação Crisma"}
          </span>
        </div>

        {/* Alternar tema */}
        <ThemeToggle />
      </div>
    </div>
  );
}

const iconBtn: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px",
  flexShrink: 0,
  border: "1px solid var(--border2)",
  borderRadius: "var(--radius-sm)",
  background: "var(--bg2)",
  color: "var(--text2)",
  cursor: "pointer",
  transition: "background 0.12s, color 0.12s",
};
