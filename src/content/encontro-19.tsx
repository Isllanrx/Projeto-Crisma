import { ContentBlock } from "@/components/ContentBlock";
import { EnhancedImage } from "@/components/EnhancedImage";

export default function Encontro19() {
  return (
    <>
      <p>
        Além dos Evangelhos e dos Atos, o Novo Testamento contém <strong>21 cartas</strong> e o
        livro do Apocalipse — textos que ensinaram, consolaram e orientaram as primeiras
        comunidades cristãs.
      </p>

      <EnhancedImage src="/imagens/encontro19/image1.jpg" alt="São Paulo escrevendo" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto", margin: "1.5rem 0" }} />

      <h2>As Cartas de Paulo</h2>
      <p>
        São 13 cartas atribuídas ao Apóstolo Paulo, escritas entre ~50 e 67 d.C. — as mais
        antigas escritas do Novo Testamento.
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
        <thead>
          <tr style={{ background: "var(--primary-bg)" }}>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Carta</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Destinatário</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Tema central</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Romanos", "Igreja em Roma", "Justificação pela fé em Cristo"],
            ["1 Coríntios", "Igreja em Corinto", "Divisões, imoralidade, dons do Espírito, ressurreição"],
            ["2 Coríntios", "Igreja em Corinto", "Defesa do apostolado de Paulo"],
            ["Gálatas", "Igrejas da Galácia", "Liberdade em Cristo; lei vs. graça"],
            ["Efésios", "Igreja em Éfeso", "A Igreja como Corpo de Cristo; unidade"],
            ["Filipenses", "Igreja em Filipos", "Alegria e humildade de Cristo"],
            ["Colossenses", "Igreja em Colossos", "Cristo como primazia de toda a criação"],
            ["1 Tessalonicenses", "Igreja em Tessalônica", "Esperança na volta de Cristo"],
            ["2 Tessalonicenses", "Igreja em Tessalônica", "A vinda do Senhor e a apostasia"],
            ["1 Timóteo", "Timóteo (bispo)", "Organização da Igreja; função pastoral"],
            ["2 Timóteo", "Timóteo", "Perseverança na fé; testamento de Paulo"],
            ["Tito", "Tito (bispo em Creta)", "Nomeação de presbíteros; vida cristã"],
            ["Filêmon", "Filêmon", "Perdão ao escravo Onésimo"],
          ].map(([carta, dest, tema], i) => (
            <tr key={carta} style={{ background: i % 2 === 1 ? "var(--primary-bg)" : undefined }}>
              <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}><strong>{carta}</strong></td>
              <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>{dest}</td>
              <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>{tema}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ContentBlock type="verse" label="Filipenses 4,13">
        "Tudo posso naquele que me fortalece."
      </ContentBlock>
      <ContentBlock type="verse" label="Romanos 8,28">
        "Sabemos que tudo concorre para o bem daqueles que amam a Deus."
      </ContentBlock>

      <h2>Carta aos Hebreus</h2>
      <p>
        Autor desconhecido (tradição associava a Paulo), destinada a cristãos de origem judaica
        tentados a voltar ao judaísmo. Apresenta Jesus como <strong>Sumo Sacerdote eterno</strong>{" "}
        segundo a ordem de Melquisedeque, e o sacrifício da cruz como cumprimento definitivo dos
        sacrifícios do AT.
      </p>

      <h2>Carta de Tiago</h2>
      <p>
        Escrita por Tiago, "irmão do Senhor" e bispo de Jerusalém, é eminentemente prática:
        a fé verdadeira se manifesta em obras de misericórdia.
      </p>
      <ContentBlock type="verse" label="Tiago 2,17">
        "Assim também a fé, se não tiver obras, é morta por si mesma."
      </ContentBlock>

      <h2>Cartas de Pedro</h2>
      <ul>
        <li>
          <strong>1 Pedro:</strong> endereçada a cristãos perseguidos no Império Romano —
          encorajamento para suportar o sofrimento a exemplo de Cristo
        </li>
        <li>
          <strong>2 Pedro:</strong> alerta contra falsos profetas; certeza da volta de Cristo;
          "para o Senhor, um dia é como mil anos" (2Pe 3,8)
        </li>
      </ul>

      <h2>Cartas de João</h2>
      <ul>
        <li><strong>1 João:</strong> "Deus é amor" (1Jo 4,8); combate o docetismo (heresia)</li>
        <li><strong>2 João:</strong> breve carta à "Senhora eleita" — não receber quem nega a encarnação</li>
        <li><strong>3 João:</strong> elogio à hospitalidade cristã</li>
      </ul>

      <h2>Carta de Judas</h2>
      <p>
        Combate os falsos mestres que distorciam a graça de Deus em libertinagem. Cita o livro
        apócrifo de Enoque.
      </p>

      <EnhancedImage src="/imagens/encontro19/image2.jpg" alt="A Jerusalém Celeste no Apocalipse" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto", margin: "1.5rem 0" }} />

      <h2>O Apocalipse</h2>
      <ContentBlock type="definition" label="O que é o Apocalipse?">
        Do grego <em>apokalypsis</em> = "revelação". O livro do Apocalipse não é um texto de
        terror ou previsão de catástrofes. É uma <strong>carta de esperança</strong> para cristãos
        perseguidos pelo Império Romano. O número 666 representaria o Imperador Nero.
      </ContentBlock>

      <ul>
        <li><strong>Autor:</strong> João (no exílio na ilha de Patmos)</li>
        <li><strong>Data:</strong> ~95 d.C. (reinado de Domiciano)</li>
        <li><strong>Destinatários:</strong> sete igrejas da Ásia Menor</li>
        <li><strong>Gênero:</strong> literatura apocalíptica — linguagem simbólica (números, cores, animais)</li>
      </ul>

      <ContentBlock type="verse" label="Apocalipse 21,4">
        "Ele enxugará toda lágrima dos seus olhos. A morte não existirá mais, nem luto, nem
        choro, nem dor, porque as primeiras coisas passaram."
      </ContentBlock>

      <ContentBlock type="verse" label="Apocalipse 21,2">
        "Vi a cidade santa, a nova Jerusalém, descer do céu, de junto de Deus, adornada como
        uma noiva que se enfeitou para o seu esposo."
      </ContentBlock>

      <ContentBlock type="tip">
        O Apocalipse termina com um convite: "Ven, Senhor Jesus!" (Ap 22,20). A mensagem central
        é que, apesar das perseguições, Cristo é o Senhor da história e a vitória final pertence
        a Ele.
      </ContentBlock>
    </>
  );
}
