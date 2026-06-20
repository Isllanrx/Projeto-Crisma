import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro02() {
  return (
    <>
      <h2>O que é a Quaresma?</h2>
      <p>
        A Quaresma é o período em que toda a Igreja se recolhe e se purifica para preparar a Páscoa.
        É o período de quarenta dias que antecedem a maior festa do cristianismo: a ressurreição de
        Jesus Cristo, comemorada no Domingo de Páscoa.
      </p>
      <p>
        Se inicia na Quarta-Feira de Cinzas e termina no Sábado de Aleluia (os domingos não são
        contados).
      </p>

      <ContentBlock type="definition" label="A Quaresma em síntese">
        A Quaresma é uma caminhada de <strong>40 dias</strong> que nos conduz à Páscoa.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro2/image1.webp" alt="Quaresma" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro2/image2.webp" alt="Calendário da Quaresma" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>Desde quando a Quaresma foi instituída?</h2>
      <p>
        Cerca de duzentos anos após o nascimento de Cristo, os cristãos começaram a preparar a festa
        da Páscoa com três dias de oração, meditação e jejum. No século IV, a preparação passou a
        durar 40 dias.
      </p>

      <h2>Por que devemos nos preparar para a Páscoa?</h2>
      <p>
        Todo calendário litúrgico é pautado em duas grandes datas: Natal e Páscoa. No Natal temos o
        Advento; na Páscoa temos a Quaresma. Precisamos de uma preparação espiritual — não como a
        das festas do mundo. Jesus não precisava se preparar, mesmo assim ficou 40 dias no deserto.
      </p>

      <h2>Por que 40 dias?</h2>
      <ul>
        <li>O período do dilúvio foi de 40 dias (Gn 7,4).</li>
        <li>Moisés passou quarenta dias e quarenta noites jejuando, onde recebeu as Tábuas da Lei.</li>
        <li>Os Hebreus caminharam 40 anos no deserto até a Terra Prometida (Js 5,6).</li>
        <li>Elias caminhou 40 dias no deserto para chegar ao monte de Deus (1Rs 19,8).</li>
        <li>A duração do bom reinado de Davi foi de 40 anos (2Sm 5,4).</li>
        <li>Cristo jejuou 40 dias no deserto antes de iniciar a sua vida pública (Mt 4,2).</li>
        <li>Após a ressurreição, Jesus permaneceu na terra 40 dias (At 1,3).</li>
      </ul>

      <h2>Datas marcantes da Quaresma</h2>
      <ul>
        <li><strong>Quarta-feira de Cinzas</strong> — início da Quaresma; celebração das cinzas</li>
        <li>1° ao 5° Domingo da Quaresma</li>
        <li><strong>Domingo de Ramos</strong> — entrada triunfal de Jesus em Jerusalém</li>
        <li><strong>Quinta-feira Santa</strong> — Instituição da Eucaristia, Lava-pés, Bênção dos Santos Óleos</li>
        <li><strong>Sexta-feira Santa</strong> — Paixão e Morte de Cristo (celebração às 15h)</li>
        <li><strong>Sábado de Aleluia</strong> — Vigília Pascal, Bênção do Fogo, Círio Pascal</li>
        <li><strong>Domingo de Páscoa</strong> — Ressurreição do Senhor</li>
      </ul>

      <h2>O que devemos fazer na Quaresma?</h2>
      <p>
        A Igreja Católica propõe, por meio do Evangelho da Quarta-feira de Cinzas, três grandes
        linhas de ação:
      </p>

      <ContentBlock type="definition" label="Os três pilares da Quaresma">
        <strong>Penitência</strong> — prepara o terreno<br />
        <strong>Oração</strong> — rega o terreno<br />
        <strong>Caridade</strong> — fecunda o terreno
      </ContentBlock>

      <h3>A Penitência</h3>
      <p>
        Papa Francisco diz que a penitência é o início. Penitência é uma ferramenta para que o corpo
        obedeça à alma — como uma ginástica espiritual para vencer o pecado.
      </p>

      <ContentBlock type="tip" label="Dica do Papa Francisco">
        Escolha algo que consiga cumprir. Pode usar a penitência para criar um hábito novo ou para
        afastar um hábito ruim. O importante é que te faça lembrar de Cristo.
      </ContentBlock>

      <EnhancedImage src="/imagens/encontro2/image3.webp" alt="Penitência quaresmal" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "auto", height: "auto", margin: "1rem 0" }} />

      <h3>A Oração</h3>
      <p>
        A penitência deve ser acompanhada de oração. Sem oração é só dieta — para ser penitência
        precisa falar com Deus, precisa entregar.
      </p>
      <ContentBlock type="info">
        <strong>A oração não é um botão de liga e desliga para falar com Deus. Deus pode estar o
        dia todo conosco.</strong>
      </ContentBlock>

      <h3>A Caridade</h3>
      <p>As 14 obras de misericórdia dividem-se em corporais e espirituais:</p>

      <table>
        <thead>
          <tr>
            <th>Obras Corporais</th>
            <th>Obras Espirituais</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Dar de comer a quem tem fome</td><td>Dar bom conselho</td></tr>
          <tr><td>Dar de beber a quem tem sede</td><td>Ensinar os ignorantes</td></tr>
          <tr><td>Vestir os nus</td><td>Corrigir os que erram</td></tr>
          <tr><td>Dar pousada aos peregrinos</td><td>Perdoar as injúrias</td></tr>
          <tr><td>Visitar os enfermos</td><td>Consolar os tristes</td></tr>
          <tr><td>Visitar os presos</td><td>Sofrer com paciência as fraquezas do próximo</td></tr>
          <tr><td>Enterrar os mortos</td><td>Rezar a Deus por vivos e defuntos</td></tr>
        </tbody>
      </table>

      <ContentBlock type="warn" label="Atenção">
        Aquele que perseverou na Quaresma é para subir de patamar, não é para jogar fora no final.
        Não é para deixar de beber na Quaresma e tomar um porre na Páscoa.
      </ContentBlock>

      <h2>Quaresma e Campanha da Fraternidade</h2>
      <p>
        No Brasil, a dimensão comunitária da Quaresma é vivenciada pela Campanha da Fraternidade.
        A cada ano, a Igreja destaca uma situação social que precisa ser mudada, iluminando
        especialmente a oração, a penitência e a caridade.
      </p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1rem" }}>
        <EnhancedImage src="/imagens/encontro2/image4.webp" alt="Campanha da Fraternidade" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
    </>
  );
}
