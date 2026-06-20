import React from "react";

export function Footer() {
  return (
    <footer
      style={{
        padding: "2.5rem 1.5rem",
        textAlign: "center",
        borderTop: "1px solid var(--border)",
        marginTop: "4rem",
        background: "var(--card)",
      }}
    >
      <div style={{ fontSize: "13px", color: "var(--text3)", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
        <div>Paróquia † {new Date().getFullYear()}</div>
        <div style={{ marginTop: "0.25rem" }}>Ministrado por Andressa Regattieri</div>
        <div style={{ marginTop: "0.25rem" }}>
          Desenvolvido por{" "}
          <a
            href="https://br.linkedin.com/in/isllantoso"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--primary-dim)", textDecoration: "none", fontWeight: 600 }}
          >
            Isllan Toso
          </a>
        </div>
      </div>
    </footer>
  );
}
