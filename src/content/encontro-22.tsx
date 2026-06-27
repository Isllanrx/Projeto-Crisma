import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock, Steps } from "@/components/ContentBlock";

export default function Encontro21() {
  return (
    <>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0 1.5rem" }}>
        <EnhancedImage src="/imagens/encontro22/image1.webp" alt="Missão do Crismado" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <p>
        A Crisma não é "a formatura da Igreja" — é o início de uma missão. O crismado recebe o
        Espírito Santo para ser testemunha de Cristo no mundo, com força e coragem.
      </p>

      <ContentBlock type="definition" label="Três Caminhos do Crismado">
        <strong>1. Dentro da própria Igreja:</strong> assumindo compromissos pastorais, sendo
        catequista, ministro, animador de pastoral, leitor, etc.<br /><br />
        <strong>2. Vocação consagrada:</strong> entregando-se à vida sacerdotal, religiosa ou
        missionária.<br /><br />
        <strong>3. Testemunho no mundo:</strong> sendo luz do Evangelho no trabalho, escola,
        família, associações e meios de comunicação.
      </ContentBlock>

      <h2>O Significado do Óleo na Bíblia</h2>
      <p>
        Na Bíblia o óleo aparece com vários significados: no sentido de aliviar a dor (parábola
        do Bom Samaritano), alimentar a lâmpada (parábola das virgens). Mas o óleo é também sinal
        de fraternidade. Jesus mandou os discípulos ungirem com óleo os doentes (Mc 6,13).
      </p>

      <h2>O Óleo do Crisma</h2>
      <ContentBlock type="definition" label="Missa dos Santos Óleos">
        Na <strong>Quinta-Feira Santa</strong> de cada ano, o bispo celebra a Missa dos Santos
        Óleos (também chamada <em>Missa Crismal</em>) com todos os padres da diocese. Nessa
        Missa são consagrados os três óleos usados nos sacramentos ao longo do ano:
        <br /><br />
        <strong>Óleo dos Catecúmenos (OC):</strong> usado no Batismo (unção antes do banho)<br />
        <strong>Óleo dos Enfermos (OI):</strong> usado na Unção dos Enfermos<br />
        <strong>Óleo do Crisma (SC — Santa Crisma):</strong> mistura de azeite de oliva e
        bálsamo aromático, consagrado pelo bispo; usado na Crisma e na Ordem
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro22/image2.webp" alt="Óleos Sagrados" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>O Rito da Crisma</h2>
      <p>
        A celebração da Confirmação segue uma ordem litúrgica definida pelo Ritual Romano.
        Normalmente presidida pelo bispo (que pode delegar a um padre).
      </p>

      <Steps>
        <li>Os crismandos e seus padrinhos tomam lugar nas bancas reservadas</li>
        <li>Ritos Iniciais da Missa: entrada, ato penitencial, Glória, oração coletora</li>
        <li>Liturgia da Palavra: leituras e Evangelho sobre o Espírito Santo</li>
        <li>Apresentação dos crismandos ao bispo pelo responsável pela catequese</li>
        <li>Homilia do bispo sobre o significado da Confirmação</li>
        <li>Renovação das Promessas do Batismo: renúncia a Satanás e profissão de fé</li>
        <li>Imposição das mãos: o bispo (e os padres presentes) estendem as mãos sobre todos os crismandos em silêncio — gesto que remete aos Apóstolos (At 8,17)</li>
        <li>Unção com o Óleo do Crisma na testa: o bispo faz o sinal da cruz com o óleo</li>
        <li>Formulário sacramental: bispo e crismando</li>
        <li>Ofertório — crismandos levam os dons ao altar</li>
        <li>Liturgia Eucarística — Eucaristia (os crismados comungam)</li>
        <li>Bênção final e envio: "Ide, a Missa está encerrada"</li>
      </Steps>

      <h2>A Fórmula Sacramental</h2>
      <ContentBlock type="verse" label="Formulário da Confirmação">
        <strong>BISPO:</strong> "Recebe, por este sinal, o Espírito Santo, dom de Deus."<br />
        <strong>CRISMANDO:</strong> "Amém."<br />
        <strong>BISPO:</strong> "A paz esteja contigo."<br />
        <strong>CRISMANDO:</strong> "Amém."<br /><br />
        O bispo dá uma leve palmada na face do crismando como sinal de que o soldado de Cristo
        deve estar pronto para sofrer por Ele.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro22/image3.webp" alt="Unção com Crisma" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro22/image4.webp" alt="Imposição das mãos" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>Os Dons do Espírito Santo</h2>
      <p>
        Na Crisma, o crismado recebe plenamente os <strong>sete dons do Espírito Santo</strong>
        (Is 11,2-3), para fortalecer a vida cristã e a missão:
      </p>
      <ul>
        <li><strong>Sabedoria</strong> — julgar tudo à luz de Deus</li>
        <li><strong>Entendimento</strong> — compreender as verdades da fé</li>
        <li><strong>Conselho</strong> — discernir o bem e o mal</li>
        <li><strong>Fortaleza</strong> — coragem para testemunhar a fé</li>
        <li><strong>Ciência</strong> — conhecer Deus e as criaturas</li>
        <li><strong>Piedade</strong> — amor filial a Deus e respeito ao próximo</li>
        <li><strong>Temor de Deus</strong> — reverência e amor a Deus</li>
      </ul>

      <ContentBlock type="verse" label="Atos 1,8">
        "Recebereis a força do Espírito Santo que descerá sobre vós; e sereis minhas
        testemunhas em Jerusalém, em toda a Judéia e Samaria, e até os confins da terra."
      </ContentBlock>

      <ContentBlock type="tip">
        A Crisma imprime um caráter indelével na alma — não pode ser repetida. Da mesma forma
        que o soldado é marcado na pele, o crismado é marcado no espírito para sempre como
        soldado de Cristo e testemunha do Evangelho.
      </ContentBlock>
    </>
  );
}
