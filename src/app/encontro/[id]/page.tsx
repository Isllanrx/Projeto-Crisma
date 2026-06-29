import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Home } from "lucide-react";
import { encontros, corMap } from "@/data/encontros";
import { Sidebar } from "@/components/Sidebar";
import { MobileBar } from "@/components/MobileBar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Footer } from "@/components/Footer";
import { PagedContent } from "@/components/PagedContent";

import Encontro01 from "@/content/encontro-01";
import Encontro02 from "@/content/encontro-02";
import Encontro03 from "@/content/encontro-03";
import Encontro04 from "@/content/encontro-04";
import Encontro05 from "@/content/encontro-05";
import Encontro06 from "@/content/encontro-06";
import Encontro07 from "@/content/encontro-07";
import Encontro08 from "@/content/encontro-08";
import Encontro09 from "@/content/encontro-09";
import Encontro10 from "@/content/encontro-10";
import Encontro11 from "@/content/encontro-11";
import Encontro12 from "@/content/encontro-12";
import Encontro13 from "@/content/encontro-13";
import Encontro14 from "@/content/encontro-14";
import Encontro15 from "@/content/encontro-15";
import Encontro16 from "@/content/encontro-16";
import Encontro17 from "@/content/encontro-17";
import Encontro18 from "@/content/encontro-18";
import Encontro19 from "@/content/encontro-19";
import Encontro20 from "@/content/encontro-20";
import Encontro21 from "@/content/encontro-21";
import Encontro22 from "@/content/encontro-22";

const encontroComponents: Record<number, React.ComponentType> = {
  1: Encontro01,
  2: Encontro02,
  3: Encontro03,
  4: Encontro04,
  5: Encontro05,
  6: Encontro06,
  7: Encontro07,
  8: Encontro08,
  9: Encontro09,
  10: Encontro10,
  11: Encontro11,
  12: Encontro12,
  13: Encontro13,
  14: Encontro14,
  15: Encontro15,
  16: Encontro16,
  17: Encontro17,
  18: Encontro18,
  19: Encontro19,
  20: Encontro20,
  21: Encontro21,
  22: Encontro22,
};

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return encontros.map((e) => ({ id: String(e.id) }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const e = encontros.find((e) => e.id === parseInt(id, 10));
  if (!e) return {};
  return {
    title: `${e.badge} — ${e.titulo} | Crisma`,
    description: e.subtitulo,
  };
}

export default async function EncontroPage({ params }: Props) {
  const { id } = await params;
  const encontro = encontros.find((e) => e.id === parseInt(id, 10));
  if (!encontro) notFound();

  const c = corMap[encontro.cor];
  const idx = encontros.findIndex((e) => e.id === encontro.id);
  const ant  = idx > 0 ? encontros[idx - 1] : null;
  const prox = idx < encontros.length - 1 ? encontros[idx + 1] : null;

  const Conteudo: React.ComponentType | null = encontroComponents[encontro.id] ?? null;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Sidebar — desktop */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Conteúdo principal */}
      <div style={{ flex: 1, minWidth: 0, overflowX: "hidden" }}>
        {/* MobileBar — mobile */}
        <div className="block md:hidden">
          <MobileBar />
        </div>

        <main style={{ maxWidth: "760px", margin: "0 auto", padding: "0 1.25rem 5rem", position: "relative" }}>

          {/* ── Header do encontro ──────────────── */}
          <div style={{ padding: "2rem 0 1.75rem", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              {/* Breadcrumb */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  marginBottom: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: c.bg,
                    color: c.text,
                    border: `1px solid ${c.border}`,
                    borderRadius: "var(--radius-sm)",
                    padding: "0.22rem 0.6rem",
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "10.5px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {encontro.badge}
                </span>
                <span
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "12px",
                    color: "var(--text3)",
                  }}
                >
                  {encontro.secao}
                </span>
                <span style={{ color: "var(--border2)", fontSize: "12px" }}>·</span>
                <Link
                  href="/"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.25rem",
                    color: "var(--primary)",
                    textDecoration: "none",
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "12px",
                  }}
                  className="hover:underline"
                >
                  <Home size={12} strokeWidth={2.5} />
                  Início
                </Link>
              </div>

              <h1
                style={{
                  fontFamily: "var(--font-cinzel), Georgia, serif",
                  fontSize: "clamp(1.75rem, 5vw, 2.5rem)",
                  fontWeight: 700,
                  color: "var(--text)",
                  lineHeight: 1.15,
                  margin: "0 0 0.5rem",
                }}
              >
                {encontro.titulo}
              </h1>

              <p
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "14px",
                  color: "var(--text3)",
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {encontro.subtitulo}
              </p>
            </div>

            {/* Topbar Action (Desktop) */}
            <div className="hidden md:flex" style={{ paddingTop: "0.5rem" }}>
              <ThemeToggle />
            </div>
          </div>

          {/* ── Conteúdo / Paginação ────────────── */}
          <div className="encontro-conteudo" style={{ marginTop: "2.5rem" }}>
            {Conteudo ? (
              <PagedContent
                encontroId={encontro.id}
                proxEncontroId={prox?.id || null}
                proxEncontroTitulo={prox?.titulo || null}
              >
                <Conteudo />
              </PagedContent>
            ) : (
              <div style={{ padding: "3rem", textAlign: "center", background: "var(--bg2)", borderRadius: "var(--radius)", color: "var(--text3)" }}>
                Este encontro ainda será publicado.
              </div>
            )}
          </div>

          {/* ── Navegação inferior (Anterior) ── */}
          {ant && (
            <div
              style={{
                marginTop: "4rem",
                paddingTop: "2rem",
                borderTop: "1px solid var(--border)",
              }}
            >
              <Link
                href={`/encontro/${ant.id}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "0.25rem",
                  padding: "1rem",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border)",
                  background: "var(--card)",
                  textDecoration: "none",
                  transition: "background 0.15s",
                  maxWidth: "50%",
                }}
                className="hover:bg-[var(--bg2)]"
              >
                <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "11px", color: "var(--text3)", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>
                  <ChevronLeft size={14} strokeWidth={2.5} />
                  Anterior
                </span>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text2)", lineHeight: 1.3 }}>
                  {ant.titulo}
                </span>
              </Link>
            </div>
          )}
        </main>
        
        {/* Footer no final do conteúdo scrollável na versão Desktop/Mobile */}
        <Footer />
      </div>
    </div>
  );
}
