import { ContentBlock } from "@/components/ContentBlock";
import { EnhancedImage } from "@/components/EnhancedImage";

export default function Encontro17() {
  return (
    <>
      <p>
        Dando continuidade à história do Antigo Testamento, vemos como o povo de Deus se
        estabeleceu na Terra Prometida, formou um reino e foi guiado pelos profetas na 
        espera do Messias.
      </p>

      <EnhancedImage src="/imagens/encontro17/image1.jpg" alt="Rei Davi" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto", margin: "1.5rem 0" }} />

      <h2>A Terra Prometida</h2>

      <h3>Josué e os Juízes</h3>
      <p>
        Após 40 anos no deserto, Josué conduziu Israel à conquista de Canaã. Depois dele,
        líderes chamados <strong>Juízes</strong> governaram o povo em ciclos de fidelidade,
        pecado, punição e arrependimento (ciclo deuteronomístico). Os juízes mais conhecidos:
        Débora, Gideão, Sansão, Samuel.
      </p>

      <h2>Os Reis de Israel</h2>

      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
        <thead>
          <tr style={{ background: "var(--primary-bg)" }}>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Rei</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Período</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Destaque</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Saul</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>~1050–1010 a.C.</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Primeiro rei de Israel; desobedeceu a Deus e foi rejeitado</td>
          </tr>
          <tr style={{ background: "var(--primary-bg)" }}>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Davi</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>~1010–970 a.C.</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Unificou Israel; capturou Jerusalém; "homem segundo o coração de Deus" (At 13,22)</td>
          </tr>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Salomão</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>~970–931 a.C.</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Construiu o Templo de Jerusalém; famoso pela sabedoria</td>
          </tr>
        </tbody>
      </table>

      <h2>A Divisão do Reino e o Cativeiro</h2>
      <p>
        Após Salomão, o reino dividiu-se em <strong>Israel</strong> (norte, 10 tribos) e{" "}
        <strong>Judá</strong> (sul, 2 tribos). O reino do Norte foi destruído pela Assíria
        (722 a.C.); o do Sul, pela Babilônia de Nabucodonosor (586 a.C.), que destruiu o Templo
        e levou o povo para o cativeiro. Os Macabeus lideraram a revolta contra os gregos
        (séc. II a.C.) e purificaram o Templo — evento celebrado na Hanukkah.
      </p>

      <h2>Os Profetas</h2>

      <EnhancedImage src="/imagens/encontro17/image2.jpg" alt="Profeta do Antigo Testamento" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto", margin: "1.5rem 0 0.5rem" }} />

      <p>
        Os profetas eram enviados por Deus para chamar o povo ao arrependimento e anunciar a
        vinda do Messias. Principais profetas:
      </p>
      <ul>
        <li><strong>Isaías:</strong> anunciou a vinda do Servo Sofredor e a Virgem que conceberia Emanuel</li>
        <li><strong>Jeremias:</strong> profetizou a queda de Jerusalém; anunciou a Nova Aliança</li>
        <li><strong>Ezequiel:</strong> visão do vale dos ossos secos (ressurreição); profetizou no exílio</li>
        <li><strong>Daniel:</strong> viveu na Babilônia; visões proféticas sobre o fim dos tempos</li>
        <li><strong>Amós, Oseias, Miquéias, Zacarias, Malaquias...</strong> — profetas menores</li>
      </ul>

      <ContentBlock type="tip">
        O Antigo Testamento é lido à luz do Novo: tudo aponta para Cristo — a Páscoa prefigura
        a Eucaristia, o cordeiro imolado prefigura Jesus, o maná prefigura o pão da vida.
      </ContentBlock>
    </>
  );
}
