import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro11() {
  return (
    <>
      <p>
        Jesus, em sua estadia na Terra, nos ensinou várias verdades por meio das parábolas, para
        que o entendimento fosse propício aos que o ouviam. As parábolas eram retiradas do
        contexto cultural e social, transmitindo verdades espirituais. O ponto central das
        parábolas é o <strong>Reino de Deus</strong>.
      </p>

      <ContentBlock type="definition">
        Nas parábolas, Jesus deixa-nos transparecer que o Reino acontece quando toda a humanidade
        passa pela vida em plenitude, sonhada por Deus.
      </ContentBlock>

      <h2>Parábola do Bom Samaritano — Lucas 10,25-37</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro11/image1.webp" alt="Bom Samaritano" width={280} height={200} priority style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        Um homem foi assaltado e deixado semimorto. Um sacerdote e um levita passaram e não o
        ajudaram. Um samaritano, ao vê-lo, compadeceu-se, fez curativos, levou-o à hospedaria e
        pagou pelo seu cuidado.
      </p>
      <ContentBlock type="verse">
        Jesus perguntou: "Qual destes três lhe parece ter sido o próximo do homem que caiu nas
        mãos dos ladrões?" — "O que usou de misericórdia para com ele." — "Vá e faça o mesmo."
      </ContentBlock>
      <ContentBlock type="tip">
        A principal lição é que a compaixão é agir com bondade e ajudar o próximo, sem julgamentos
        ou preconceitos.
      </ContentBlock>

      <h2>Parábola dos Trabalhadores da Vinha — Mateus 20,1-16</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro11/image2.webp" alt="Trabalhadores da Vinha" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        Um proprietário contratou trabalhadores de manhã, ao meio-dia e ao final da tarde, pagando
        a todos o mesmo salário. Os primeiros reclamaram, mas o proprietário respondeu: "Não tenho
        o direito de fazer o que quero com o meu dinheiro? Ou você está com inveja porque sou
        generoso?"
      </p>
      <ContentBlock type="verse" label="Mt 20,16">
        "Assim, os últimos serão primeiros, e os primeiros serão últimos."
      </ContentBlock>

      <h2>Parábola do Grão de Mostarda — Mateus 13,31-32</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro11/image3.webp" alt="Grão de Mostarda" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <ContentBlock type="verse" label="Mt 13,31-32">
        "O Reino dos céus é como um grão de mostarda que um homem plantou em seu campo. Embora
        seja a menor entre todas as sementes, quando cresce, torna-se uma das maiores plantas e
        atinge a altura de uma árvore, de modo que as aves do céu vêm fazer os seus ninhos em
        seus ramos."
      </ContentBlock>

      <h2>Parábola do Filho Pródigo — Lucas 15,11-32</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro11/image4.webp" alt="Filho Pródigo" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        Um filho pediu a herança ao pai, foi para terras distantes e desperdiçou tudo. Na miséria,
        voltou ao pai cheio de vergonha, mas o pai, vendo-o de longe, "cheio de compaixão, correu
        para seu filho, e o abraçou e beijou". Mandou fazer uma festa: "Este meu filho estava morto
        e voltou à vida; estava perdido e foi achado."
      </p>
      <ContentBlock type="tip">
        O principal ensinamento: Deus não se cansa de nos amar, mesmo quando falhamos. Ele nos dá
        segundas chances e não nos trata segundo nossos pecados, mas sim em Sua graça.
      </ContentBlock>

      <h2>Parábola dos Talentos — Mateus 25,14-30</h2>
      <p>
        Um homem confiou cinco talentos a um servo, dois a outro e um ao terceiro. Os dois primeiros
        os multiplicaram; o terceiro os escondeu por medo. O senhor elogiou os dois primeiros:
        "Muito bem, servo bom e fiel!" — mas condenou o terceiro por sua negligência.
      </p>
      <ContentBlock type="definition" label="Lição dos Talentos">
        Cristo dá a cada um de nós uma missão e talentos de acordo com nossa capacidade. Investir
        os talentos significa desenvolver essas competências em prol do Reino de Deus.
      </ContentBlock>

      <h2>Algumas Parábolas de Jesus</h2>
      <p>
        Jesus nos deu mais de 30 parábolas nos Evangelhos. Algumas das mais conhecidas:
      </p>
      <ul>
        <li>O bom samaritano — Lc 10,30-37</li>
        <li>A ovelha perdida — Lc 15,4-7</li>
        <li>A moeda perdida — Lc 15,8-10</li>
        <li>O filho pródigo — Lc 15,11-32</li>
        <li>O homem rico e Lázaro — Lc 16,19-31</li>
        <li>As dez virgens — Mt 25,1-13</li>
        <li>Os talentos — Mt 25,14-30</li>
        <li>As ovelhas e as cabras — Mt 25,31-36</li>
        <li>A semente de mostarda — Lc 13,18-19</li>
        <li>O joio — Mt 13,24-30</li>
      </ul>

      <ContentBlock type="verse" label="Mateus 13,13">
        Jesus disse: "É por isso que lhes falo por parábolas: 'Embora vendo, não veem; embora
        ouvindo, não ouvem nem entendem.'"
      </ContentBlock>
    </>
  );
}
