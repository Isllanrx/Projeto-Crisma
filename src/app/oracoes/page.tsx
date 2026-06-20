import Link from "next/link";
import { ArrowLeft, BookHeart } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Footer } from "@/components/Footer";

const oracoes = [
  {
    titulo: "Sinal da Cruz",
    texto: "Em nome do Pai e do Filho e do Espírito Santo. Amém."
  },
  {
    titulo: "Glória ao Pai",
    texto: "Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém."
  },
  {
    titulo: "Pai Nosso",
    texto: "Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino, seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém."
  },
  {
    titulo: "Ave Maria",
    texto: "Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém."
  },
  {
    titulo: "Salve Rainha",
    texto: "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro nos mostrai Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria.\n\nV. Rogai por nós, santa Mãe de Deus.\nR. Para que sejamos dignos das promessas de Cristo. Amém."
  },
  {
    titulo: "Credo (Símbolo dos Apóstolos)",
    texto: "Creio em Deus Pai todo-poderoso, criador do céu e da terra. E em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dos pecados; na ressurreição da carne; na vida eterna. Amém."
  },
  {
    titulo: "Santo Anjo",
    texto: "Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarde, me governe me ilumine. Amém."
  },
  {
    titulo: "Ato de Contrição",
    texto: "Meu Deus, eu me arrependo de todo coração de vos ter ofendido, porque sois infinitamente bom e amável. Prometo, com a vossa graça, não mais pecar. Amém."
  }
];

export default function OracoesPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* ── Hero litúrgico ─────────────────────── */}
      <div
        style={{
          background: "var(--primary-deep)",
          padding: "2.5rem 1.5rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: "1.25rem", right: "1.5rem", zIndex: 50 }}>
          <ThemeToggle />
        </div>
        
        <div style={{ position: "absolute", top: "1.25rem", left: "1.5rem", zIndex: 50 }}>
          <Link 
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "rgba(255,255,255,0.7)",
              fontFamily: "system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              textDecoration: "none",
              padding: "0.5rem",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "8px",
              backdropFilter: "blur(4px)",
            }}
          >
            <ArrowLeft size={16} />
            <span className="hidden md:inline">Voltar</span>
          </Link>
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

        <div style={{ position: "relative", maxWidth: "600px", margin: "0 auto", marginTop: "1rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "1rem"
            }}
          >
            <div style={{ background: "rgba(255,255,255,0.1)", padding: "0.75rem", borderRadius: "50%" }}>
              <BookHeart size={32} color="var(--gold-bright)" />
            </div>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-cinzel), Georgia, serif",
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              fontWeight: 700,
              color: "#FFFFFF",
              margin: "0 0 0.5rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              lineHeight: 1.15,
              textAlign: "center",
            }}
          >
            Orações Comuns
          </h1>
          <p
            style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.75)",
              margin: "0",
              fontStyle: "italic",
              textAlign: "center",
            }}
          >
            Tesouro espiritual da Igreja Católica
          </p>
        </div>
      </div>

      {/* ── Conteúdo das Orações ─────────── */}
      <div
        style={{
          flex: 1,
          maxWidth: "800px",
          margin: "0 auto",
          width: "100%",
          padding: "2.5rem 1.25rem 5rem",
          display: "flex",
          flexDirection: "column",
          gap: "2rem"
        }}
      >
        {oracoes.map((oracao, index) => (
          <div 
            key={index}
            style={{
              background: "var(--card)",
              borderRadius: "var(--radius)",
              padding: "clamp(1.25rem, 4vw, 2rem)",
              boxShadow: "var(--shadow-sm)",
              border: "1px solid var(--border)"
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-cinzel), Georgia, serif",
                fontSize: "1.25rem",
                color: "var(--primary-dim)",
                margin: "0 0 1rem 0",
                padding: "0 0 0.5rem 0",
                borderLeft: "none",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {oracao.titulo}
            </h2>
            <div
              style={{
                fontFamily: "var(--font-lora), Georgia, serif",
                fontSize: "1.1rem",
                color: "var(--text)",
                lineHeight: 1.8,
                whiteSpace: "pre-wrap",
                textAlign: "left"
              }}
            >
              {oracao.texto}
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
