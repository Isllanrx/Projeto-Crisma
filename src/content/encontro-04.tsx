import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro04() {
  return (
    <>
      <p>
        A liturgia é a maneira pela qual os cristãos celebram o mistério da morte e ressurreição de
        Cristo e renovam constantemente a sua fé e o seu culto a Deus. Engloba todo o conjunto de
        ritos, celebrações e símbolos que expressam a fé e a comunhão com Deus.
      </p>

      <ContentBlock type="definition" label="A principal celebração">
        A principal celebração litúrgica é a <strong>MISSA</strong>, ou Eucaristia, que celebra o
        mistério pascal de Jesus e é o centro da vida litúrgica.
      </ContentBlock>

      <h2>História da Liturgia</h2>
      <p>
        A história da liturgia se inicia no Antigo Testamento, antes da vinda de Jesus Cristo. A
        liturgia cristã é uma <strong>continuidade da liturgia hebraica (judaica)</strong>.
      </p>

      <h3>Adaptações à Liturgia Hebraica</h3>
      <table>
        <thead>
          <tr>
            <th>Elemento</th>
            <th>Judaísmo</th>
            <th>Cristianismo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Páscoa</strong></td>
            <td>Rememoração da libertação do povo hebreu da escravidão</td>
            <td>Celebração da ressurreição de Jesus Cristo</td>
          </tr>
          <tr>
            <td><strong>Celebrações</strong></td>
            <td>Sábados na sinagoga; leitura da Torá</td>
            <td>Todos os dias, especialmente no domingo; leituras bíblicas, salmos, homilias</td>
          </tr>
          <tr>
            <td><strong>Semana</strong></td>
            <td>Sábado — dia de descanso e reunião litúrgica</td>
            <td>Domingo — em memória da Ressurreição</td>
          </tr>
          <tr>
            <td><strong>Oração dos Fiéis</strong></td>
            <td>Dezoito bênçãos com que se iniciava a liturgia sinagogal</td>
            <td>Pedidos após a profissão de fé na missa</td>
          </tr>
          <tr>
            <td><strong>Doxologia</strong></td>
            <td>Glória ao Pai; Santo, santo, santo</td>
            <td>Mantido</td>
          </tr>
          <tr>
            <td><strong>Aclamações</strong></td>
            <td>Amém, Aleluia, Hosana, Pelos séculos dos séculos</td>
            <td>Mantido</td>
          </tr>
        </tbody>
      </table>

      <h2>Ano Litúrgico</h2>
      <p>
        Enquanto o ano civil começa em 1º de janeiro, o ano litúrgico inicia-se no <strong>1º Domingo
        do Advento</strong>, quatro semanas antes do Natal. Seu término coincide com a Solenidade de
        Cristo Rei.
      </p>

      <div style={{ margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro4/image1.webp" alt="Ano litúrgico" width={560} height={320} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto" }} />
      </div>

      <h3>Ciclo do Natal</h3>
      <table>
        <thead><tr><th>Tempo</th><th>Período</th><th>Espiritualidade</th><th>Cor</th></tr></thead>
        <tbody>
          <tr><td><strong>Advento</strong></td><td>4 domingos antes do Natal até 24/12</td><td>Esperança e purificação</td><td>Roxa</td></tr>
          <tr><td><strong>Natal</strong></td><td>25/12 até 06/01 (Dia de Reis)</td><td>Fé, alegria e acolhimento</td><td>Branca</td></tr>
          <tr><td><strong>Tempo Comum (1ª parte)</strong></td><td>Após Dia de Reis até véspera das Cinzas</td><td>Esperança e escuta da Palavra</td><td>Verde</td></tr>
        </tbody>
      </table>

      <h3>Ciclo da Páscoa</h3>
      <table>
        <thead><tr><th>Tempo</th><th>Período</th><th>Espiritualidade</th><th>Cor</th></tr></thead>
        <tbody>
          <tr><td><strong>Quaresma</strong></td><td>Quarta-Feira de Cinzas até domingo da Ressurreição</td><td>Penitência e conversão</td><td>Roxa</td></tr>
          <tr><td><strong>Tempo Pascal</strong></td><td>Páscoa até Pentecostes</td><td>Alegria em Cristo Ressuscitado</td><td>Branca</td></tr>
          <tr><td><strong>Tempo Comum (2ª parte)</strong></td><td>Segunda após Pentecostes até véspera do Advento</td><td>Vivência do Reino de Deus</td><td>Verde</td></tr>
        </tbody>
      </table>

      <h2>Cores da Liturgia</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro4/image2.webp" alt="Cores litúrgicas" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <table>
        <thead><tr><th>Cor</th><th>Significado</th><th>Quando se usa</th></tr></thead>
        <tbody>
          <tr><td><strong>Roxa</strong></td><td>Preparação, penitência, conversão</td><td>Advento, Quaresma, Semana Santa, Finados</td></tr>
          <tr><td><strong>Branca</strong></td><td>Alegria cristã, Cristo vivo</td><td>Natal, Páscoa, festas do Senhor e dos santos</td></tr>
          <tr><td><strong>Vermelha</strong></td><td>Fogo purificador, sangue e martírio</td><td>Domingo de Ramos, Sexta-Feira Santa, Pentecostes, mártires</td></tr>
          <tr><td><strong>Verde</strong></td><td>Esperança</td><td>Tempo Comum</td></tr>
          <tr><td><strong>Rosa</strong></td><td>Pausa de alegria na tristeza</td><td>3º domingo do Advento (Gaudete) e 4º da Quaresma (Laetare)</td></tr>
          <tr><td><strong>Preta</strong></td><td>Simboliza a morte (em desuso)</td><td>Funerais; vem sendo substituída pela cor roxa. Pode-se usar na celebração de Finados.</td></tr>
        </tbody>
      </table>

      <ContentBlock type="info">
        Se uma festa ou solenidade tomar o lugar da celebração do tempo litúrgico, usa-se a cor
        litúrgica da festa. Exemplo: em 8 de dezembro celebra-se a Solenidade da Imaculada
        Conceição — a cor é branca, não o roxo do Advento.
      </ContentBlock>

      <h2>Como é Definida a Data da Páscoa</h2>
      <p>
        A Páscoa é uma celebração com <strong>datas móveis</strong>, portanto acontece em dias
        diferentes a cada ano. A escolha foi estabelecida pela Igreja Católica durante o{" "}
        <strong>Primeiro Concílio de Niceia, em 325</strong>.
      </p>
      <p>
        No Hemisfério Sul, a data da Páscoa é definida como o{" "}
        <strong>primeiro domingo após a primeira lua cheia que ocorre após o equinócio de
        outono</strong>, que acontece por volta de 21 de março. Essa definição é consistente com
        a tradição de celebrar a Páscoa no primeiro domingo após a primeira lua cheia após o
        equinócio de primavera (no Hemisfério Norte).
      </p>

      <h2>Anos Litúrgicos A, B e C</h2>
      <p>
        O ano litúrgico é dividido em três ciclos para que os Evangelhos sejam lidos em sua
        totalidade ao longo de três anos:
      </p>
      <ul>
        <li><strong>Ano A</strong> — Evangelho de São Mateus</li>
        <li><strong>Ano B</strong> — Evangelho de São Marcos</li>
        <li><strong>Ano C</strong> — Evangelho de São Lucas</li>
        <li><strong>Evangelho de João</strong> — lido em ocasiões especiais, festas e solenidades</li>
      </ul>

      <ContentBlock type="info">
        O cristão que acompanha os três ciclos A, B e C tem uma visão geral de toda a Sagrada
        Escritura, percorrendo em ordem cronológica toda a vida de Jesus, desde o nascimento
        à ascensão.
      </ContentBlock>
    </>
  );
}
