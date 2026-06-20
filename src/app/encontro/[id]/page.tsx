import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { encontros, corMap } from "@/data/encontros";
import { Sidebar } from "@/components/Sidebar";
import { MobileBar } from "@/components/MobileBar";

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

  let Conteudo: React.ComponentType | null = null;
  try {
    const mod = await import(`@/content/encontro-${String(encontro.id).padStart(2, "0")}`);
    Conteudo = mod.default;
  } catch {
    // conteúdo ainda não gerado
  }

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

        <main style={{ maxWidth: "760px", margin: "0 auto", padding: "0 1.25rem 5rem" }}>

          {/* ── Header do encontro ──────────────── */}
          <div style={{ padding: "2rem 0 1.75rem", borderBottom: "1px solid var(--border)" }}>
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
              <span
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "12px",
                  color: "var(--text3)",
                }}
              >
                {encontro.id} de {encontros.length}
              </span>
            </div>

            {/* Título */}
            <h1
              style={{
                fontFamily: "var(--font-lora), Georgia, serif",
                fontSize: "clamp(1.5rem, 4.5vw, 2.1rem)",
                fontWeight: 700,
                margin: "0 0 0.45rem",
                color: "var(--primary-dim)",
                lineHeight: 1.2,
              }}
            >
              {encontro.titulo}
            </h1>

            {/* Subtítulo */}
            <p
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "14.5px",
                color: "var(--text3)",
                margin: 0,
                fontStyle: "italic",
                lineHeight: 1.5,
              }}
            >
              {encontro.subtitulo}
            </p>
          </div>

          {/* ── Conteúdo ───────────────────────── */}
          <div style={{ paddingTop: "1.75rem" }}>
            {Conteudo ? (
              <Conteudo />
            ) : (
              <div
                style={{
                  background: "var(--card)",
                  border: "1px dashed var(--border2)",
                  borderRadius: "var(--radius)",
                  padding: "2.5rem 2rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-cinzel), Georgia, serif",
                    fontSize: "1.5rem",
                    color: "var(--border2)",
                    marginBottom: "0.75rem",
                  }}
                >
                  †
                </div>
                <p
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "14px",
                    color: "var(--text3)",
                    margin: "0 0 0.5rem",
                  }}
                >
                  Conteúdo em preparação.
                </p>
                <p style={{ fontFamily: "system-ui, sans-serif", fontSize: "12px", color: "var(--text3)", margin: 0 }}>
                  <code>python conversor/convert_docs.py {encontro.id}</code>
                </p>
              </div>
            )}
          </div>

          {/* ── Navegação prev / next ─────────── */}
          <nav
            aria-label="Navegação entre encontros"
            style={{
              display: "grid",
              gridTemplateColumns: ant && prox ? "1fr 1fr" : "1fr",
              gap: "0.75rem",
              marginTop: "3rem",
              paddingTop: "1.75rem",
              borderTop: "1px solid var(--border)",
            }}
          >
            {ant && (
              <Link
                href={`/encontro/${ant.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "0.9rem 1rem",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  color: "var(--text)",
                  transition: "border-color 0.15s, box-shadow 0.15s",
                  boxShadow: "var(--shadow-sm)",
                }}
                className="hover:border-[var(--border2)] hover:shadow-md"
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "var(--bg2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ChevronLeft size={16} color="var(--text3)" strokeWidth={2.5} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "system-ui, sans-serif",
                      fontSize: "10px",
                      color: "var(--text3)",
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      fontWeight: 600,
                      marginBottom: "2px",
                    }}
                  >
                    Anterior
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-lora), Georgia, serif",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      color: "var(--text)",
                      lineHeight: 1.3,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {ant.titulo}
                  </div>
                </div>
              </Link>
            )}

            {prox && (
              <Link
                href={`/encontro/${prox.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: "0.6rem",
                  padding: "0.9rem 1rem",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  color: "var(--text)",
                  textAlign: "right",
                  transition: "border-color 0.15s, box-shadow 0.15s",
                  boxShadow: "var(--shadow-sm)",
                }}
                className="hover:border-[var(--border2)] hover:shadow-md"
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "system-ui, sans-serif",
                      fontSize: "10px",
                      color: "var(--text3)",
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      fontWeight: 600,
                      marginBottom: "2px",
                    }}
                  >
                    Próximo
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-lora), Georgia, serif",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      color: "var(--text)",
                      lineHeight: 1.3,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {prox.titulo}
                  </div>
                </div>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "var(--primary-bg)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ChevronRight size={16} color="var(--primary-dim)" strokeWidth={2.5} />
                </div>
              </Link>
            )}
          </nav>
        </main>
      </div>
    </div>
  );
}
