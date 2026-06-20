import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro06() {
  return (
    <>
      <p>
        Maria, também conhecida por Nossa Senhora, Maria Santíssima e Virgem Maria, foi a mãe de
        Jesus Cristo. Nasceu em Nazaré, filha de Joaquim e Ana. Era judia, frequentava a sinagoga
        e foi prometida a José ainda na adolescência.
      </p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro6/image1.webp" alt="Maria" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro6/image2.webp" alt="Casamento de Maria e José" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>Citações Bíblicas sobre Maria</h2>

      <ContentBlock type="verse" label="Prenúncio — Isaías 7,14">
        "Por isto, o próprio Senhor vos dará um sinal: uma virgem conceberá e dará à luz a um
        filho, e o chamará Deus Conosco."
      </ContentBlock>

      <ContentBlock type="verse" label="Anúncio da concepção — Lucas 1,30-33">
        O anjo disse-lhe: "Não temas, Maria, pois encontraste graça diante de Deus. Eis que
        conceberás e dará à luz a um filho, e lhe porá o nome de Jesus. Ele será grande e
        chamar-se-á Filho do Altíssimo e o Senhor Deus lhe dará o trono de seu pai Davi; e
        reinará eternamente na casa de Jacó; e seu reino não terá fim."
      </ContentBlock>

      <ContentBlock type="verse" label="Dúvida de Maria — Lucas 1,34-35">
        Maria perguntou ao anjo: "Como se fará isso, pois não conheço homem?" Respondeu-lhe o
        anjo: "O Espírito Santo descerá sobre ti e a força do Altíssimo te envolverá com sua
        sombra. Por isso o ente santo que nascer de ti será chamado Filho de Deus."
      </ContentBlock>

      <ContentBlock type="verse" label="Anúncio da gestação de Isabel — Lucas 1,36-37">
        "Também Isabel, tua parenta, até ela concebeu um filho em sua velhice; e já está no sexto
        mês aquela que é tida por estéril; porque a Deus nenhuma coisa é impossível."
      </ContentBlock>

      <ContentBlock type="verse" label="Aceitação de Maria — Lucas 1,38">
        "Eis aqui a serva do Senhor, faça-se em mim segundo a tua palavra."
      </ContentBlock>

      <ContentBlock type="verse" label="Isabel reconhece a gestação santa de Maria — Lucas 1,39-43">
        Naqueles dias, Maria se levantou e foi às pressas às montanhas, a uma cidade de Judá.
        Entrou em casa de Zacarias e saudou Isabel. Ora, apenas Isabel ouviu a saudação de Maria,
        a criança estremeceu no seu seio; e Isabel ficou cheia do Espírito Santo. E exclamou em
        alta voz: "Bendita és tu entre as mulheres e bendito é o fruto de seu ventre. Donde me
        vem esta honra de vir a mim a mãe do meu Senhor?"
      </ContentBlock>

      <ContentBlock type="verse" label="O Magnificat — Lucas 1,46-50">
        "Minha alma glorifica ao Senhor, meu espírito exulta de alegria em Deus, meu Salvador,
        porque olhou para sua pobre serva. Por isso, desde agora, me proclamarão bem-aventurada
        todas as gerações, porque realizou em mim maravilhas aquele que é poderoso e cujo nome é
        Santo. Sua misericórdia se estende, de geração em geração, sobre os que o temem."
      </ContentBlock>

      <ContentBlock type="verse" label="Tempo de Maria com Isabel — Lucas 1,56">
        "Maria ficou com Isabel cerca de três meses, depois voltou para casa."
      </ContentBlock>

      <ContentBlock type="verse" label="Nascimento de Jesus — Lucas 2,4-7">
        Também José subiu da Galiléia, da cidade de Nazaré, à Judéia, à cidade de Davi, chamada
        Belém... E deu à luz seu filho primogênito e, envolvendo-o em faixas, reclinou-o num
        presépio; porque não havia lugar para eles na hospedaria.
      </ContentBlock>

      <ContentBlock type="verse" label="Silêncio de Maria — Lucas 2,19">
        "Maria conservava todas estas palavras, meditando-as no seu coração."
      </ContentBlock>

      <ContentBlock type="verse" label="Maria perde Jesus em Jerusalém — Lucas 2,46-47">
        Três dias depois o acharam no templo, sentado no meio dos doutores, ouvindo-os e
        interrogando-os. Todos os que o ouviam estavam maravilhados da sabedoria de suas respostas.
      </ContentBlock>

      <ContentBlock type="verse" label="Jesus na casa de seu Pai — Lucas 2,48-50">
        "Meu filho, que nos fizeste? Eis que teu pai e eu andávamos à tua procura, cheios de
        aflição." Respondeu-lhes ele: "Não sabíeis que eu devo ocupar-me das coisas de meu Pai?"
      </ContentBlock>

      <ContentBlock type="verse" label="Primeiro milagre de Jesus — João 2,1-5">
        "Eles já não têm vinho"... Disse, então, sua mãe aos serventes: "Fazei o que ele vos
        disser."
      </ContentBlock>

      <ContentBlock type="verse" label="Pregações de Jesus — Marcos 3,31-32">
        Chegaram sua mãe e irmãos e estando do lado de fora, mandaram chamá-lo. Ora, a multidão
        estava sentada ao redor dele; e disseram-lhe: "Tua mãe e teus irmãos estão aí fora e te
        procuram."
      </ContentBlock>

      <ContentBlock type="verse" label="Maria na Cruz — João 19,25-27">
        "Quando Jesus viu sua mãe e perto dela o discípulo que amava, disse à sua mãe: 'Mulher,
        eis aí teu filho.' Depois disse ao discípulo: 'Eis aí tua mãe.'"
      </ContentBlock>

      <ContentBlock type="verse" label="Pentecostes — Atos 1,14">
        "Todos eles perseveravam unanimemente na oração, juntamente com as mulheres, entre elas,
        Maria, mãe de Jesus."
      </ContentBlock>

      <h2>Maria é Nossa Senhora</h2>
      <p>
        Acredita-se que existam mais de <strong>1.000 invocações</strong> de Nossa Senhora no
        mundo. Algumas das mais conhecidas:
      </p>
      <ul>
        <li><strong>Nossa Senhora Aparecida</strong> — Aparecida (SP), Brasil — Padroeira do Brasil</li>
        <li><strong>Nossa Senhora de Fátima</strong> — Portugal</li>
        <li><strong>Nossa Senhora de Guadalupe</strong> — México</li>
        <li><strong>Nossa Senhora de Lourdes</strong> — França</li>
        <li><strong>Nossa Senhora da Paz (Medjugorje)</strong> — Bósnia</li>
        <li><strong>Nossa Senhora de Nazaré</strong> — Belém (PA), Brasil</li>
        <li><strong>Nossa Senhora da Penha</strong> — Vila Velha (ES), Brasil</li>
        <li><strong>Nossa Senhora do Pilar</strong> — Espanha</li>
        <li><strong>Nossa Senhora da Saúde</strong> — Portugal (época da peste negra)</li>
        <li><strong>Nossa Senhora das Alegrias</strong></li>
      </ul>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro6/image3.webp" alt="Aparições de Nossa Senhora" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro6/image4.webp" alt="Nossa Senhora Aparecida" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>Assunção de Maria</h2>
      <p>
        A Sagrada Tradição da Igreja ensina que Nossa Senhora foi elevada ao céu de corpo e alma
        após sua morte. O <strong>Dogma da Assunção</strong> foi proclamado solenemente pelo Papa
        Pio XII, em 1º de novembro de 1950. Sua festa é celebrada em <strong>15 de agosto</strong>.
      </p>
      <p>Quais os motivos teológicos da Assunção de Nossa Senhora?</p>
      <ul>
        <li>Como Maria não esteve sujeita ao poder do pecado para poder ser a Mãe de Deus, também
        não podia ficar sob o império da morte, pois, como disse São Paulo, "o salário do pecado
        é a morte" (Rm 6,23). Assim, Maria não experimentou a corrupção da carne, mas foi
        glorificada em sua alma e seu corpo.</li>
        <li>A carne de Jesus e a de Maria são a mesma carne. Portanto, a carne de Maria devia ter
        a mesma glória que teve a de seu Filho.</li>
      </ul>

      <ContentBlock type="definition" label="Dogmas Marianos">
        Os quatro dogmas da Igreja Católica sobre Maria são:<br />
        1. <strong>Maternidade Divina</strong> — Maria é Mãe de Deus (Concílio de Éfeso, 431)<br />
        2. <strong>Virgindade Perpétua</strong> — Maria permaneceu virgem por toda vida<br />
        3. <strong>Imaculada Conceição</strong> — concebida sem pecado original<br />
        4. <strong>Assunção</strong> — elevada ao céu em corpo e alma (1950)
      </ContentBlock>

      <ContentBlock type="definition" label="Dogmas sobre Deus">
        <strong>Existência de Deus:</strong> Deus é a causa primeira e final de todas as coisas.<br />
        <strong>Unidade de Deus:</strong> Deus é um só em substância.<br />
        <strong>Imortalidade de Deus:</strong> Deus é eterno, sem princípio nem fim.
      </ContentBlock>

      <h2>O Terço</h2>
      <p>
        O Terço é a terça parte do Santo Rosário. Sua origem remete à recitação dos 150 Salmos
        bíblicos e ao uso de pedrinhas para contar orações pelos anacoretas orientais. Segundo a
        tradição, em 1328 Nossa Senhora apareceu a São Domingos recomendando a reza do Rosário
        para a salvação do mundo.
      </p>
      <p>
        O Rosário, cujo significado é "coroa de rosas", é composto por terços com 50 contas
        pequenas, simbolizando Ave-Marias.
      </p>

      <h2>Maria, Exemplo para Todos Nós</h2>
      <ContentBlock type="tip">
        Maria precisava de Jesus tanto quanto qualquer outra pessoa. Ela foi muito abençoada, mas
        ela própria reconheceu que precisava de um Salvador. Era uma mulher normal e pecadora,
        mas com fé em Deus. Ela seguia a Deus de todo coração.
      </ContentBlock>

      <p>
        Como discípulos modernos: Como vamos expressar nossa alegria em nosso Deus? Como vamos
        expressar o esplendor de Sua misericórdia em nossa vida? Nosso desafio é ter fé para
        submeter nossa vontade à Dele, para aceitar Seus chamados com fé que Seu Espírito nos
        magnificará em Seu serviço.
      </p>
    </>
  );
}
