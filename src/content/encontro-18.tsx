import { ContentBlock } from "@/components/ContentBlock";
import { EnhancedImage } from "@/components/EnhancedImage";

export default function Encontro18() {
  return (
    <>
      <p>
        O Novo Testamento é composto por <strong>27 livros</strong> escritos originalmente em
        grego, entre aproximadamente 50 e 100 d.C. Narra a vida, morte e ressurreição de Jesus
        Cristo e os primórdios da Igreja cristã.
      </p>

      <EnhancedImage src="/imagens/encontro18/image1.jpg" alt="Sermão da Montanha" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto", margin: "1.5rem 0" }} />

      <h2>Os Quatro Evangelhos</h2>
      <p>
        Os Evangelhos são os quatro relatos da vida, ensinamentos, morte e ressurreição de Jesus
        Cristo. Cada evangelista destaca aspectos diferentes da pessoa de Jesus.
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
        <thead>
          <tr style={{ background: "var(--primary-bg)" }}>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Evangelho</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Autor</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Data aprox.</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Destinatários</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Jesus apresentado como</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}><strong>Mateus</strong></td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Apóstolo Mateus (ex-publicano)</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>~80 d.C.</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Judeus convertidos</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Rei Messias, filho de Davi</td>
          </tr>
          <tr style={{ background: "var(--primary-bg)" }}>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}><strong>Marcos</strong></td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>João Marcos (discípulo de Pedro)</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>~65 d.C.</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Romanos (pagãos)</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Servo poderoso e ágil</td>
          </tr>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}><strong>Lucas</strong></td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Lucas (médico, companheiro de Paulo)</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>~80–85 d.C.</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Gregos e gentios</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Salvador da humanidade, homem perfeito</td>
          </tr>
          <tr style={{ background: "var(--primary-bg)" }}>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}><strong>João</strong></td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Apóstolo João</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>~90–100 d.C.</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Cristãos avançados</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Verbo eterno de Deus</td>
          </tr>
        </tbody>
      </table>

      <h3>Versículos-chave de cada Evangelho</h3>
      <ContentBlock type="verse" label="Mateus 1,1">
        "Livro da genealogia de Jesus Cristo, filho de Davi, filho de Abraão."
      </ContentBlock>
      <ContentBlock type="verse" label="Marcos 10,45">
        "O Filho do Homem não veio para ser servido, mas para servir e dar a sua vida em
        resgate por muitos."
      </ContentBlock>
      <ContentBlock type="verse" label="Lucas 19,10">
        "O Filho do Homem veio para procurar e salvar o que estava perdido."
      </ContentBlock>
      <ContentBlock type="verse" label="João 1,14">
        "E o Verbo se fez carne e habitou entre nós, e nós vimos a sua glória."
      </ContentBlock>

      <EnhancedImage src="/imagens/encontro18/image2.jpg" alt="Pentecostes e os Apóstolos" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto", margin: "1.5rem 0" }} />

      <h2>Atos dos Apóstolos</h2>
      <p>
        Escrito por Lucas como continuação do seu Evangelho, narra a história da Igreja primitiva
        desde a Ascensão de Jesus até a chegada de Paulo a Roma.
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
        <thead>
          <tr style={{ background: "var(--primary-bg)" }}>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Capítulos</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Conteúdo principal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Caps. 1–2</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Ascensão de Jesus; eleição de Matias; Pentecostes e o derramamento do Espírito Santo; primeiro discurso de Pedro; batismo de 3.000 pessoas; vida da comunidade primitiva</td>
          </tr>
          <tr style={{ background: "var(--primary-bg)" }}>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Caps. 3–7</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Cura do paralítico; prisão dos apóstolos; Ananias e Safira; martírio de Estêvão (1º mártir cristão)</td>
          </tr>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Caps. 8–12</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Evangelização da Samaria (Filipe); conversão do eunuco etíope; conversão de Saulo (Paulo) no caminho de Damasco; Pedro e Cornélio (abertura aos gentios)</td>
          </tr>
          <tr style={{ background: "var(--primary-bg)" }}>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Caps. 13–21</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Três viagens missionárias de Paulo; Concílio de Jerusalém (50 d.C.); fundação de igrejas na Grécia, Ásia Menor e Macedônia</td>
          </tr>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Caps. 22–28</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Prisão de Paulo em Jerusalém; apelação a César; viagem marítima (naufrágio em Malta); chegada a Roma; Paulo prega livremente no cárcere</td>
          </tr>
        </tbody>
      </table>

      <ContentBlock type="verse" label="Atos 1,8">
        "Mas recebereis a força do Espírito Santo que descerá sobre vós; e sereis minhas
        testemunhas em Jerusalém, em toda a Judéia e Samaria, e até os confins da terra."
      </ContentBlock>

      <ContentBlock type="tip">
        Os Atos dos Apóstolos são às vezes chamados de "Evangelho do Espírito Santo", pois
        mostram como o Espírito guia e fortalece a Igreja nos seus primeiros anos.
      </ContentBlock>
    </>
  );
}
