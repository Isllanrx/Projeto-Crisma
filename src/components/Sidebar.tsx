"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Flame, BookOpen, Droplets, Heart, Landmark, Globe, Send,
  BookHeart, Home
} from "lucide-react";
import { encontros, secoes, corMap } from "@/data/encontros";
import { ThemeToggle } from "./ThemeToggle";

const secaoIcons: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>> = {
  "Iniciação Cristã":     Flame,
  "Liturgia e Fé":        BookHeart,
  "Sacramentos":          Droplets,
  "Sagrada Escritura":    BookOpen,
  "Vida Cristã":          Heart,
  "História e Teologia":  Landmark,
  "Escatologia e Missão": Globe,
};

export function Sidebar() {
  const pathname = usePathname();
  const idAtual = pathname.startsWith("/encontro/")
    ? parseInt(pathname.split("/")[2], 10)
    : null;

  return (
    <nav
      aria-label="Navegação dos encontros"
      style={{
        width: "var(--sidebar-w)",
        minWidth: "var(--sidebar-w)",
        height: "100vh",
        position: "sticky",
        top: 0,
        overflowY: "hidden",
        background: "var(--card)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      {/* ── Marca ──────────────────────────────── */}
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "1.1rem 1.1rem",
          textDecoration: "none",
          background: "var(--primary-deep)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Home size={16} color="rgba(255,255,255,0.9)" strokeWidth={2} />
        </div>
        <div>
          <div
            style={{
              fontFamily: "var(--font-cinzel), Georgia, serif",
              fontSize: "13px",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.06em",
              lineHeight: 1.2,
            }}
          >
            Formação Crisma
          </div>
          <div
            style={{
              fontFamily: "system-ui, sans-serif",
              fontSize: "11px",
              color: "rgba(255,255,255,0.5)",
              marginTop: "2px",
              lineHeight: 1,
            }}
          >
            21 encontros
          </div>
        </div>
      </Link>

      {/* ── Seções ─────────────────────────────── */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0.5rem 0 2rem" }}>
        {secoes.map((secao) => {
          const itens = encontros.filter((e) => e.secao === secao);
          const Icon = secaoIcons[secao] ?? Send;

          return (
            <div key={secao} style={{ marginTop: "0.25rem" }}>
              {/* Rótulo da seção */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.6rem 1rem 0.3rem",
                }}
              >
                <Icon size={12} color="var(--gold)" strokeWidth={2.5} />
                <span
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  {secao}
                </span>
              </div>

              {/* Itens */}
              {itens.map((e) => {
                const ativo = idAtual === e.id;
                const c = corMap[e.cor];
                return (
                  <Link
                    key={e.id}
                    href={`/encontro/${e.id}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      padding: "0.42rem 1rem",
                      textDecoration: "none",
                      fontFamily: "system-ui, sans-serif",
                      fontSize: "13px",
                      color: ativo ? c.text : "var(--text2)",
                      background: ativo ? c.bg : "transparent",
                      borderLeft: `3px solid ${ativo ? c.border : "transparent"}`,
                      fontWeight: ativo ? 600 : 400,
                      transition: "background 0.12s, border-color 0.12s",
                      borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
                      marginRight: "0.5rem",
                    }}
                    className="hover:bg-[var(--bg2)]"
                  >
                    <span
                      style={{
                        minWidth: "22px",
                        height: "22px",
                        borderRadius: "6px",
                        background: ativo ? c.border : "var(--bg2)",
                        color: ativo ? "#FFFFFF" : "var(--text3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "10px",
                        fontWeight: 700,
                        flexShrink: 0,
                        letterSpacing: 0,
                      }}
                    >
                      {e.id}
                    </span>
                    <span style={{ lineHeight: 1.3, flex: 1 }}>{e.titulo}</span>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "1.25rem 1rem",
          borderTop: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "var(--card)",
          flexShrink: 0,
          textAlign: "center",
          gap: "0.25rem",
        }}
      >
        <span style={{ fontSize: "11px", color: "var(--text3)", fontFamily: "system-ui, sans-serif" }}>
          Paróquia † {new Date().getFullYear()}
        </span>
        <span style={{ fontSize: "11px", color: "var(--text3)", fontFamily: "system-ui, sans-serif" }}>
          Desenvolvido por <a href="https://br.linkedin.com/in/isllantoso" target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary-dim)", textDecoration: "none", fontWeight: 600 }}>Isllan Toso</a>
        </span>
      </div>
    </nav>
  );
}
