"use client";

import { useRouter, usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import { encontros } from "@/data/encontros";

export function MobileBar() {
  const router = useRouter();
  const pathname = usePathname();

  const idAtual = pathname.startsWith("/encontro/")
    ? parseInt(pathname.split("/")[2], 10)
    : null;

  const idx = idAtual ? encontros.findIndex((e) => e.id === idAtual) : -1;
  const anterior = idx > 0 ? encontros[idx - 1] : null;
  const proximo  = idx >= 0 && idx < encontros.length - 1 ? encontros[idx + 1] : null;
  const atual    = idx >= 0 ? encontros[idx] : null;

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
          gap: "0.5rem",
          padding: "0.55rem 0.85rem",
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

        {/* Seletor / info do encontro atual */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {atual ? (
            <select
              value={idAtual ?? ""}
              onChange={(ev) => {
                const val = ev.target.value;
                if (val) router.push(`/encontro/${val}`);
                else router.push("/");
              }}
              aria-label="Selecionar encontro"
              style={{
                width: "100%",
                fontFamily: "system-ui, sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                color: "var(--text)",
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "var(--radius-sm)",
                padding: "0 0.6rem",
                height: "40px",
                cursor: "pointer",
                appearance: "auto",
              }}
            >
              {encontros.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.badge} — {e.titulo}
                </option>
              ))}
            </select>
          ) : (
            <select
              value=""
              onChange={(ev) => {
                const val = ev.target.value;
                if (val) router.push(`/encontro/${val}`);
              }}
              aria-label="Selecionar encontro"
              style={{
                width: "100%",
                fontFamily: "system-ui, sans-serif",
                fontSize: "13px",
                color: "var(--text)",
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "var(--radius-sm)",
                padding: "0 0.6rem",
                height: "40px",
                cursor: "pointer",
                appearance: "auto",
              }}
            >
              <option value="">Selecionar encontro</option>
              {encontros.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.badge} — {e.titulo}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Anterior */}
        <button
          onClick={() => anterior && router.push(`/encontro/${anterior.id}`)}
          disabled={!anterior}
          aria-label={anterior ? `Ir para: ${anterior.titulo}` : "Sem encontro anterior"}
          title={anterior ? anterior.titulo : undefined}
          style={{ ...iconBtn, opacity: anterior ? 1 : 0.3 }}
        >
          <ChevronLeft size={20} strokeWidth={2} />
        </button>

        {/* Próximo */}
        <button
          onClick={() => proximo && router.push(`/encontro/${proximo.id}`)}
          disabled={!proximo}
          aria-label={proximo ? `Ir para: ${proximo.titulo}` : "Sem próximo encontro"}
          title={proximo ? proximo.titulo : undefined}
          style={{ ...iconBtn, opacity: proximo ? 1 : 0.3 }}
        >
          <ChevronRight size={20} strokeWidth={2} />
        </button>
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
