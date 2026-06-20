import { Flame, BookOpen, Droplets, Heart, Landmark, Globe, BookHeart } from "lucide-react";
import { encontros, secoes } from "@/data/encontros";
import { LessonCard } from "@/components/LessonCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Footer } from "@/components/Footer";

const secaoIcons: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>> = {
  "Iniciação Cristã":     Flame,
  "Liturgia e Fé":        BookHeart,
  "Sacramentos":          Droplets,
  "Sagrada Escritura":    BookOpen,
  "Vida Cristã":          Heart,
  "História e Teologia":  Landmark,
  "Escatologia e Missão": Globe,
};

export default function Home() {
  const total = encontros.length;

  return (
    <>
      {/* ── Hero litúrgico ─────────────────────── */}
      <div
        style={{
          background: "var(--primary-deep)",
          padding: "3.5rem 1.5rem 3rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Topbar Actions (Desktop & Mobile) */}
        <div style={{ position: "absolute", top: "1.25rem", right: "1.5rem", zIndex: 50, display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <a 
            href="/oracoes"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              padding: "0.4rem 0.8rem",
              borderRadius: "8px",
              fontFamily: "system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              textDecoration: "none",
              backdropFilter: "blur(4px)"
            }}
          >
            <BookHeart size={16} color="var(--gold-bright)" />
            <span>Orações</span>
          </a>
          <ThemeToggle />
        </div>
        {/* Gradiente de profundidade */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(91,33,182,0.5) 0%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", maxWidth: "600px", margin: "0 auto" }}>
          {/* Cruz — caractere tipográfico, não emoji */}
          <div
            aria-hidden
            style={{
              fontFamily: "var(--font-cinzel), Georgia, serif",
              fontSize: "2.25rem",
              color: "var(--gold-bright)",
              lineHeight: 1,
              marginBottom: "0.75rem",
              opacity: 0.9,
            }}
          >
            †
          </div>

          <h1
            style={{
              fontFamily: "var(--font-cinzel), Georgia, serif",
              fontSize: "clamp(1.5rem, 5.5vw, 2.4rem)",
              fontWeight: 700,
              color: "#FFFFFF",
              margin: "0 0 0.6rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              lineHeight: 1.15,
              textAlign: "center",
            }}
          >
            Formação para a Crisma
          </h1>

          <p
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.75)",
              margin: "0 0 1.5rem",
              fontStyle: "italic",
              lineHeight: 1.5,
              textAlign: "center",
            }}
          >
            Sacramento da Confirmação<br />
            <span style={{ display: "block", marginTop: "0.5rem", fontSize: "0.95rem", opacity: 0.9 }}>
              Ministrado por Andressa Regattieri
            </span>
          </p>

          {/* Divisor ornamental */}
          <div
            aria-hidden
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.6rem",
              marginBottom: "0",
            }}
          >
            <div style={{ width: "48px", height: "1px", background: "rgba(255,255,255,0.2)" }} />
            <span
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "11px",
                color: "rgba(255,255,255,0.45)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Encontros
            </span>
            <div style={{ width: "48px", height: "1px", background: "rgba(255,255,255,0.2)" }} />
          </div>
        </div>
      </div>

      {/* ── Grade de encontros por seção ─────────── */}
      <div
        style={{
          maxWidth: "1020px",
          margin: "0 auto",
          padding: "2.5rem 1.25rem 5rem",
        }}
      >
        {secoes.map((secao) => {
          const itens = encontros.filter((e) => e.secao === secao);
          const Icon = secaoIcons[secao] ?? Flame;

          return (
            <section key={secao} style={{ marginBottom: "2.75rem" }}>
              {/* Cabeçalho da seção */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    background: "var(--primary-bg)",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={14} color="var(--primary-dim)" strokeWidth={2} />
                </div>
                <h2
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--text2)",
                    margin: 0,
                    padding: 0,
                    border: "none",
                    lineHeight: 1,
                  }}
                >
                  {secao}
                </h2>
                <div
                  style={{
                    flex: 1,
                    height: "1px",
                    background: "var(--border)",
                    marginLeft: "0.25rem",
                  }}
                />
                <span
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "11px",
                    color: "var(--text3)",
                    flexShrink: 0,
                  }}
                >
                  {itens.length} encontro{itens.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Cards */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
                  gap: "0.85rem",
                }}
              >
                {itens.map((e) => (
                  <LessonCard key={e.id} {...e} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <Footer />
    </>
  );
}
