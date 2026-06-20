"use client";

import React, { useState } from "react";
import { Check, X, Award, ChevronRight, RefreshCw, Home, ArrowRight } from "lucide-react";
import { perguntasPorEncontro } from "@/data/perguntas";
import Link from "next/link";

interface QuizProps {
  encontroId: number;
  proxEncontroId: number | null;
  proxEncontroTitulo: string | null;
}

export function Quiz({ encontroId, proxEncontroId, proxEncontroTitulo }: QuizProps) {
  const questoes = perguntasPorEncontro[encontroId] || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [finished, setFinished] = useState(false);

  if (questoes.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem", border: "1px dashed var(--border)" }}>
        <p style={{ color: "var(--text3)" }}>Questionário não disponível para este encontro.</p>
      </div>
    );
  }

  const currentQuestion = questoes[currentIndex];

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
  };

  const handleConfirm = () => {
    if (selectedOption === null || isAnswered) return;

    const correct = selectedOption === currentQuestion.respostaCorreta;
    if (correct) {
      setHits(prev => prev + 1);
    } else {
      setMisses(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentIndex < questoes.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setHits(0);
    setMisses(0);
    setFinished(false);
  };

  const progressPercentage = ((currentIndex) / questoes.length) * 100;
  const finalPercentage = Math.round((hits / questoes.length) * 100);

  const getResultMsg = (pct: number) => {
    if (pct === 100) return "Perfeito! Você demonstrou conhecimento total dos mistérios da fé! †";
    if (pct >= 80) return "Excelente resultado! Você está muito bem preparado para a missão! †";
    if (pct >= 50) return "Muito bom! Continue firme estudando a doutrina e se preparando. †";
    return "Que tal ler o conteúdo novamente e tentar outra vez? A perseverança é uma virtude! †";
  };

  if (finished) {
    return (
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "2.5rem 1.5rem",
          boxShadow: "var(--shadow)",
          textAlign: "center",
          maxWidth: "600px",
          margin: "2rem auto",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: finalPercentage >= 50 ? "var(--green-bg)" : "var(--gold-bg)",
            color: finalPercentage >= 50 ? "var(--green)" : "var(--gold)",
            marginBottom: "1.25rem",
          }}
        >
          <Award size={32} />
        </div>

        <h2
          style={{
            fontFamily: "var(--font-cinzel), Georgia, serif",
            fontSize: "1.5rem",
            color: "var(--primary-dim)",
            margin: "0 0 0.5rem",
            border: "none",
            padding: 0,
            textAlign: "center"
          }}
        >
          Questionário Concluído
        </h2>

        <p
          style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "14.5px",
            color: "var(--text2)",
            lineHeight: 1.5,
            margin: "0 0 1.5rem",
          }}
        >
          {getResultMsg(finalPercentage)}
        </p>

        {/* Estatísticas */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "0.75rem",
            marginBottom: "2rem",
            background: "var(--bg)",
            padding: "1rem",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--border)",
          }}
        >
          <div>
            <div style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text3)", fontWeight: 600 }}>
              Acertos
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--green)" }}>
              {hits}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text3)", fontWeight: 600 }}>
              Erros
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--red)" }}>
              {misses}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text3)", fontWeight: 600 }}>
              Aproveitamento
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--primary-dim)" }}>
              {finalPercentage}%
            </div>
          </div>
        </div>

        {/* Ações */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {proxEncontroId && (
            <Link
              href={`/encontro/${proxEncontroId}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                background: "var(--primary)",
                color: "#FFFFFF",
                padding: "0.85rem 1.25rem",
                borderRadius: "var(--radius-sm)",
                fontWeight: 600,
                textDecoration: "none",
                fontSize: "14px",
                transition: "opacity 0.15s",
              }}
              className="hover:opacity-90"
            >
              Ir para Encontro {proxEncontroId}: {proxEncontroTitulo}
              <ArrowRight size={16} />
            </Link>
          )}

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              onClick={handleRestart}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.4rem",
                background: "var(--bg)",
                border: "1px solid var(--border2)",
                color: "var(--text2)",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-sm)",
                cursor: "pointer",
                fontWeight: 500,
                fontSize: "13px",
              }}
              className="hover:bg-[var(--bg2)]"
            >
              <RefreshCw size={14} />
              Refazer
            </button>

            <Link
              href="/"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.4rem",
                background: "var(--bg)",
                border: "1px solid var(--border2)",
                color: "var(--text2)",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-sm)",
                textDecoration: "none",
                fontWeight: 500,
                fontSize: "13px",
              }}
              className="hover:bg-[var(--bg2)]"
            >
              <Home size={14} />
              Ir para o Início
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "1.5rem",
        boxShadow: "var(--shadow-sm)",
        margin: "2rem auto",
        maxWidth: "650px",
      }}
    >
      {/* Progresso superior */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
        <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Questão {currentIndex + 1} de {questoes.length}
        </span>
        <span
          style={{
            fontSize: "10px",
            fontWeight: 700,
            textTransform: "uppercase",
            borderRadius: "var(--radius-sm)",
            padding: "0.15rem 0.4rem",
            background:
              currentQuestion.dificuldade === "facil"
                ? "var(--green-bg)"
                : currentQuestion.dificuldade === "media"
                ? "var(--gold-bg)"
                : "var(--red-bg)",
            color:
              currentQuestion.dificuldade === "facil"
                ? "var(--green)"
                : currentQuestion.dificuldade === "media"
                ? "var(--gold)"
                : "var(--red)",
          }}
        >
          {currentQuestion.dificuldade === "facil" ? "Fácil" : currentQuestion.dificuldade === "media" ? "Média" : "Difícil"}
        </span>
      </div>

      {/* Barra de progresso */}
      <div style={{ height: "4px", background: "var(--bg2)", borderRadius: "2px", marginBottom: "1.5rem", overflow: "hidden" }}>
        <div style={{ height: "100%", background: "var(--primary)", width: `${progressPercentage}%`, transition: "width 0.25s ease" }} />
      </div>

      {/* Pergunta */}
      <h3
        style={{
          fontFamily: "var(--font-lora), Georgia, serif",
          fontSize: "1.1rem",
          fontWeight: 700,
          color: "var(--text)",
          lineHeight: 1.4,
          margin: "0 0 1.25rem",
          border: "none",
          padding: 0,
        }}
      >
        {currentQuestion.pergunta}
      </h3>

      {/* Opções */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", marginBottom: "1.5rem" }}>
        {currentQuestion.opcoes.map((opcao, i) => {
          const style: React.CSSProperties = {
            padding: "0.85rem 1rem",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--border)",
            background: "var(--card)",
            cursor: isAnswered ? "default" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.5rem",
            fontSize: "13.5px",
            lineHeight: 1.4,
            color: "var(--text2)",
            transition: "all 0.15s ease",
            textAlign: "left",
            width: "100%",
          };

          let icon = null;

          if (isAnswered) {
            if (i === currentQuestion.respostaCorreta) {
              style.border = "1px solid var(--green)";
              style.background = "var(--green-bg)";
              style.color = "var(--green-text)";
              style.fontWeight = 600;
              icon = <Check size={16} color="var(--green)" strokeWidth={3} />;
            } else if (selectedOption === i) {
              style.border = "1px solid var(--red)";
              style.background = "var(--red-bg)";
              style.color = "var(--red-text)";
              icon = <X size={16} color="var(--red)" strokeWidth={3} />;
            }
          } else {
            if (selectedOption === i) {
              style.border = "1px solid var(--primary)";
              style.background = "var(--primary-bg)";
              style.color = "var(--primary-text)";
              style.fontWeight = 500;
            }
          }

          return (
            <button
              key={i}
              onClick={() => handleOptionClick(i)}
              disabled={isAnswered}
              style={style}
              className={!isAnswered ? "hover:border-[var(--primary)] hover:bg-[var(--bg2)]" : ""}
            >
              <span>{opcao}</span>
              {icon}
            </button>
          );
        })}
      </div>

      {/* Ações inferiores */}
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
        {!isAnswered ? (
          <button
            onClick={handleConfirm}
            disabled={selectedOption === null}
            style={{
              background: "var(--primary)",
              color: "#FFFFFF",
              border: "none",
              padding: "0.7rem 1.5rem",
              borderRadius: "var(--radius-sm)",
              cursor: selectedOption === null ? "default" : "pointer",
              fontWeight: 600,
              fontSize: "13px",
              opacity: selectedOption === null ? 0.4 : 1,
              transition: "opacity 0.15s",
            }}
          >
            Confirmar Resposta
          </button>
        ) : (
          <button
            onClick={handleNext}
            style={{
              background: "var(--primary)",
              color: "#FFFFFF",
              border: "none",
              padding: "0.7rem 1.5rem",
              borderRadius: "var(--radius-sm)",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "13px",
              display: "flex",
              alignItems: "center",
              gap: "0.3rem",
            }}
          >
            {currentIndex < questoes.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
