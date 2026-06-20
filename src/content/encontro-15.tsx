import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro15() {
  return (
    <>
      <h2>Tempo do Advento</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro15/image1.webp" alt="Advento" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        A palavra "advento" significa <strong>"vinda"</strong> ou <strong>"chegada"</strong>. O
        Advento na Igreja Católica é um período litúrgico de <strong>quatro semanas</strong> que
        inicia o ano litúrgico — um tempo de espera e preparação para o nascimento de Jesus Cristo
        e para a Sua segunda vinda em glória.
      </p>

      <ContentBlock type="definition" label="Quatro Domingos do Advento">
        <strong>1º Domingo:</strong> vigilância ativa e arrependimento<br />
        <strong>2º e 3º Domingos:</strong> alegria e esperança que sustentam a espera do Salvador<br />
        <strong>4º Domingo:</strong> reflexão íntima sobre a encarnação de Deus
      </ContentBlock>

      <h2>A Base Bíblica do Advento</h2>

      <ContentBlock type="verse" label="Isaías 7,14">
        "Por isso, o próprio Senhor vos dará um sinal: uma virgem conceberá e dará à luz um filho,
        e o chamará 'Deus Conosco'."
      </ContentBlock>

      <ContentBlock type="verse" label="Isaías 9,5">
        "[...] porque um menino nos nasceu, um filho nos foi dado; a soberania repousa sobre seus
        ombros, e ele se chama: Conselheiro admirável, Deus forte, Pai eterno, Príncipe da paz."
      </ContentBlock>

      <ContentBlock type="verse" label="Lucas 1,31-33">
        "Eis que conceberás e darás à luz um filho, e lhe porás o nome de Jesus. Ele será grande
        e será chamado Filho do Altíssimo, e o Senhor Deus lhe dará o trono de seu pai Davi; e
        reinará eternamente na casa de Jacó, e o seu reino não terá fim."
      </ContentBlock>

      <h2>Símbolos do Advento</h2>

      <h3>A Coroa do Advento</h3>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro15/image2.webp" alt="Coroa do Advento" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        Composta por quatro velas, a coroa simboliza a luz que cresce à medida que a espera pelo
        Messias se intensifica. A forma circular, sem começo nem fim, remete à eternidade de Deus.
        As cores: <strong>roxa</strong> (penitência e espera) e <strong>rosa</strong> (no 3º
        domingo de Gaudete — pausa de alegria).
      </p>

      <ContentBlock type="definition" label="Curiosidades do Advento">
        <strong>Árvore de Natal:</strong> montar no início do Advento (1º domingo), desmontar no
        Dia de Reis (06/01).<br />
        <strong>Presépio:</strong> símbolo central do Natal, tradição iniciada por São Francisco
        de Assis em 1223.<br />
        <strong>São Nicolau / Papai Noel:</strong> São Nicolau era um santo que ajudava crianças.
        A figura atual com roupas vermelhas é uma criação comercial da Coca-Cola.
      </ContentBlock>

      <h2>Tempo do Natal</h2>
      <p>
        Começa na noite de 24 de dezembro e termina na Festa do Batismo do Senhor (em 2026,
        dia 11 de janeiro).
      </p>
      <ul>
        <li><strong>Natal do Senhor (25/12):</strong> nascimento de Jesus — cor branca</li>
        <li><strong>Sagrada Família (domingo após o Natal):</strong> família de Nazaré como modelo</li>
        <li><strong>Santa Maria, Mãe de Deus (01/01):</strong> solenidade</li>
        <li><strong>Epifania do Senhor (06/01):</strong> manifestação de Jesus aos povos (Reis Magos)</li>
        <li><strong>Batismo do Senhor:</strong> fim do Tempo do Natal, início da vida pública de Jesus</li>
      </ul>

      <h2>A Purificação de Maria no Mikveh</h2>
      <p>
        Quarenta dias depois do Natal, a Igreja celebra a Festa da Purificação de Nossa Senhora.
        Maria foi ao Templo de Jerusalém para o rito de purificação (<em>mikveh</em>) conforme a
        Lei judaica, levando duas rolinhas para sacrifício.
      </p>
      <ContentBlock type="info">
        Jesus tornou obsoletas as leis de impureza ritual: não via problema em estar com pecadores,
        foi curar o servo do centurião (pagão), e não viu problema nenhum em ser tocado pela
        mulher com hemorragia. (cf. Mateus 15)
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro15/image3.webp" alt="Presépio" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro15/image4.webp" alt="Natal" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
    </>
  );
}
