import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro05() {
  return (
    <>
      <p>
        <strong>Espiritualidade</strong> refere-se à busca humana por significado e propósito na
        vida — a busca de Deus pelo homem.
      </p>

      <div style={{ margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro5/image1.webp" alt="Espiritualidade" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "auto", height: "auto" }} />
      </div>

      <ContentBlock type="definition" label="Reflexão">
        O quanto a luz e a consciência do olhar fizeram com que os traços ficassem mais precisos e
        harmoniosos? <strong>Assim também é o despertar da espiritualidade.</strong>
      </ContentBlock>

      <h2>A Fé é Dom de Deus</h2>
      <ContentBlock type="verse" label="Efésios 2,8">
        "Porque é gratuitamente que fostes salvos mediante a fé. Isto não provém de vossos méritos,
        mas é puro dom de Deus."
      </ContentBlock>

      <ContentBlock type="definition" label="Dom da Fé">
        Crer e confiar em Deus, aceitar a vontade divina é a resposta certa — não vacilar nem
        mesmo diante de causas impossíveis.
      </ContentBlock>

      <h2>A Fé Move Montanhas</h2>
      <ContentBlock type="verse" label="Marcos 11,22-23">
        "Respondeu-lhes Jesus: Tende fé em Deus. Em verdade vos declaro: Todo o que disser a este
        monte: Levanta-te e lança-se ao mar, se ele não duvidar no seu coração, mas acreditar que
        sucederá tudo que disser, ele obterá esse milagre."
      </ContentBlock>

      <h2>Exemplos de Fé</h2>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro5/image2.webp" alt="Noé" width={200} height={160} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro5/image3.webp" alt="Abraão" width={200} height={160} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h3>Noé</h3>
      <p>
        Noé acreditou que Deus seria fiel à Sua palavra e confiou que Deus iria cumprir Sua
        promessa de preservar a vida na Terra através do dilúvio. Ele seguiu as instruções divinas
        com precisão, construindo a Arca mesmo quando as pessoas o zombavam. A história de Noé
        demonstra que a fé não é apenas acreditar, mas também <strong>agir em obediência</strong>{" "}
        àquilo em que se acredita.
      </p>

      <h3>Abraão</h3>
      <p>
        Abraão demonstra uma confiança inabalável em Deus — enfrentou inúmeras dificuldades e
        provações, mas nunca desanimou. Deixou sua casa, família e terra, movido pela promessa
        divina, e obedeceu a Deus mesmo quando isso significava sacrificar seu filho Isaque. Por
        isso muitos o chamam de <strong>Pai da Fé</strong>.
      </p>

      <h3>Outros Exemplos</h3>
      <ul>
        <li>
          <strong>A mulher com fluxo de sangue</strong> (Marcos 5:25-34): sua fé em Jesus era tão
          forte que acreditava que o simples toque seria suficiente para sua cura — e assim aconteceu.
        </li>
        <li>
          <strong>Pedro</strong>: seus momentos de força e fraqueza servem como modelo para os
          cristãos, mostrando que a fé é um caminho de crescimento e transformação.
        </li>
        <li>
          <strong>Paulo</strong>: converteu-se ao encontrar Jesus ressuscitado na estrada para
          Damasco e tornou-se um dos maiores defensores da fé cristã — o "Apóstolo dos Gentios".
        </li>
      </ul>

      <h2>Como Fortalecer Nossa Fé</h2>
      <ul>
        <li>Catequese</li>
        <li>Leitura bíblica</li>
        <li>Oração</li>
        <li>Celebrações</li>
        <li>Grupo de jovens</li>
        <li>Grupos de reflexão</li>
        <li>Comunidade</li>
      </ul>
      <ContentBlock type="tip">
        Sobretudo, a fé é graça divina — <strong>precisamos pedir a Deus o dom da fé</strong>.
      </ContentBlock>

      <h2>Fé e Obras — Tiago 2,14-26</h2>
      <ContentBlock type="verse" label="Tiago 2,14-26">
        "De que adianta, meus irmãos, alguém dizer que tem fé, se não tem obras? Acaso a fé pode
        salvá-lo?... Assim também a fé, por si só, se não for acompanhada de obras, está morta...
        Você pode ver que tanto a fé como as suas obras estavam atuando juntas, e a fé foi
        aperfeiçoada pelas obras... Assim como o corpo sem espírito está morto, também a fé sem
        obras está morta."
      </ContentBlock>
    </>
  );
}
