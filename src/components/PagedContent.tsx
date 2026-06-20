"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Award } from "lucide-react";
import { Quiz } from "./Quiz";

interface PagedContentProps {
  children: React.ReactNode;
  encontroId: number;
  proxEncontroId: number | null;
  proxEncontroTitulo: string | null;
}

export function PagedContent({
  children,
  encontroId,
  proxEncontroId,
  proxEncontroTitulo,
}: PagedContentProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [pagesComputed, setPagesComputed] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const childrenNodes = Array.from(contentRef.current.children);
    let currentGroup = 0;
    
    if (!pagesComputed) {
      childrenNodes.forEach((node, idx) => {
        if (node.tagName.toLowerCase() === "h2" && idx !== 0) {
           currentGroup++;
        }
        (node as HTMLElement).dataset.page = currentGroup.toString();
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTotalPages(currentGroup + 1);
      setPagesComputed(true);
    }

    childrenNodes.forEach((node) => {
      const pageStr = (node as HTMLElement).dataset.page;
      if (pageStr) {
        if (parseInt(pageStr, 10) === currentPageIndex) {
          (node as HTMLElement).style.display = "";
        } else {
          (node as HTMLElement).style.display = "none";
        }
      }
    });
  }, [currentPageIndex, pagesComputed]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPageIndex]);

  if (currentPageIndex === totalPages && pagesComputed) {
    return (
      <Quiz
        encontroId={encontroId}
        proxEncontroId={proxEncontroId}
        proxEncontroTitulo={proxEncontroTitulo}
      />
    );
  }

  return (
    <div>
      {/* Indicador de progresso do módulo */}
      <div style={{ display: pagesComputed ? "flex" : "none", flexDirection: "column", gap: "0.4rem", marginBottom: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Progresso da Leitura
          </span>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--primary-dim)", textTransform: "uppercase" }}>
            Parte {currentPageIndex + 1} de {totalPages}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          {Array.from({ length: totalPages }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: "5px",
                background: i <= currentPageIndex ? "var(--primary)" : "var(--bg3)",
                borderRadius: "2.5px",
                transition: "background-color 0.25s ease",
              }}
            />
          ))}
        </div>
      </div>

      {/* Conteúdo da página atual */}
      <div className="encontro-pagina-conteudo" ref={contentRef}>
        {children}
      </div>

      {/* Navegação interna */}
      <div
        style={{
          display: pagesComputed ? "flex" : "none",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "3rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        {currentPageIndex > 0 ? (
          <button
            onClick={() => setCurrentPageIndex(prev => prev - 1)}
            style={btnSecondary}
            className="hover:bg-[var(--bg2)]"
          >
            <ChevronLeft size={16} />
            Voltar
          </button>
        ) : (
          <div /> // Espaçador
        )}

        {currentPageIndex < totalPages - 1 ? (
          <button
            onClick={() => setCurrentPageIndex(prev => prev + 1)}
            style={btnPrimary}
            className="hover:opacity-90"
          >
            Avançar
            <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={() => setCurrentPageIndex(prev => prev + 1)}
            style={btnGold}
            className="hover:opacity-90"
          >
            Testar Conhecimentos
            <Award size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

const btnPrimary: React.CSSProperties = {
  background: "var(--primary)",
  color: "#FFFFFF",
  border: "none",
  padding: "0.65rem 1.25rem",
  borderRadius: "var(--radius-sm)",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "13px",
  display: "flex",
  alignItems: "center",
  gap: "0.4rem",
  fontFamily: "system-ui, sans-serif",
  boxShadow: "var(--shadow-sm)",
  transition: "opacity 0.15s ease",
};

const btnGold: React.CSSProperties = {
  background: "var(--gold)",
  color: "#FFFFFF",
  border: "none",
  padding: "0.65rem 1.25rem",
  borderRadius: "var(--radius-sm)",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "13px",
  display: "flex",
  alignItems: "center",
  gap: "0.4rem",
  fontFamily: "system-ui, sans-serif",
  boxShadow: "var(--shadow-sm)",
  transition: "opacity 0.15s ease",
};

const btnSecondary: React.CSSProperties = {
  background: "var(--bg)",
  border: "1px solid var(--border2)",
  color: "var(--text2)",
  padding: "0.65rem 1.25rem",
  borderRadius: "var(--radius-sm)",
  cursor: "pointer",
  fontWeight: 500,
  fontSize: "13px",
  display: "flex",
  alignItems: "center",
  gap: "0.4rem",
  fontFamily: "system-ui, sans-serif",
  transition: "background 0.12s ease",
};
