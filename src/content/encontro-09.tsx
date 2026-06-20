import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro09() {
  return (
    <>
      <p>
        A palavra vocação vem do latim <em>Vocatio-onis</em>, cujo significado é{" "}
        <strong>chamada, convite</strong>. O chamado do Senhor é correspondido por uma resposta
        humana livre e responsável, dado com amor na presença de Deus.
      </p>

      <ContentBlock type="definition" label="O que é Vocação">
        A Vocação é a <strong>doação de si mesmo para o Senhor e para o mundo</strong> na qual a
        pessoa corresponde à vida que recebeu de graça. Ela é um dom de Deus para ser doado para
        os outros.
      </ContentBlock>

      <h2>Citações Bíblicas</h2>

      <ContentBlock type="verse" label="Jeremias 1,4-5">
        "Antes que no seio fosse formado, eu já te conhecia; antes de teu nascimento, eu já te
        havia consagrado, e te havia designado profeta das nações."
      </ContentBlock>

      <ContentBlock type="verse" label="Mateus 5,13-16 — Sermão da Montanha">
        "Vós sois o sal da terra... Vós sois a luz do mundo. Não se pode esconder uma cidade
        situada sobre uma montanha... Assim brilhe vossa luz diante dos homens, para que vejam
        as vossas boas obras, e glorifiquem vosso Pai que está nos céus."
      </ContentBlock>

      <ContentBlock type="verse" label="Efésios 4,1-2">
        "Exorto-vos, prisioneiro que sou pela causa do Senhor, que leveis uma vida digna da
        vocação à qual fostes chamados, com toda humildade e amabilidade, com grandeza de alma,
        suportando-vos mutuamente com caridade."
      </ContentBlock>

      <ContentBlock type="verse" label="João 15,16">
        "Não fostes vós que me escolhestes; fui eu que vos escolhi e vos designei, para dardes
        fruto e para que o vosso fruto permaneça."
      </ContentBlock>

      <h2>As Quatro Vocações</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro9/image1.webp" alt="Vocações" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h3>1. Vocação Sacerdotal</h3>
      <p>
        É o chamado para o ministério ordenado, onde homens são chamados a serem padres, bispos ou
        diáconos, servindo como pastores e líderes espirituais da comunidade.
      </p>

      <h3>2. Vocação Matrimonial</h3>
      <p>
        Celebra a união entre homem e mulher, onde o casal é chamado a viver um amor fiel, fecundo
        e de entrega mútua, sendo testemunhas do amor de Deus na família.
      </p>

      <h3>3. Vocação Religiosa</h3>
      <p>
        Envolve a vida consagrada, onde homens e mulheres se dedicam inteiramente a Deus, vivendo
        em comunidades religiosas e professando votos de pobreza, obediência e castidade.
      </p>

      <h3>4. Vocação Leiga</h3>
      <p>
        É o chamado para os fiéis que vivem no mundo, em suas diversas atividades e estados de
        vida, exercendo sua fé e contribuindo para a construção do Reino de Deus na sociedade.
      </p>

      <h2>Discernimento Vocacional</h2>
      <p>
        O discernimento vocacional é um caminho de reflexão, oração e acompanhamento, onde a
        pessoa busca entender seus dons, talentos e desejos, e como eles podem ser colocados a
        serviço de Deus e do próximo.
      </p>
      <ContentBlock type="tip">
        Será sempre importante a oração pelas vocações para que mais pessoas trabalhem pelo Reino
        de Deus. Deus envia vocações de modo que é preciso conhecê-las e fazer sempre o
        discernimento para que os jovens se decidam bem na vocação.
      </ContentBlock>

      <h2>Agosto — Mês Vocacional</h2>
      <p>
        Agosto é dedicado às vocações na Igreja Católica no Brasil, com cada domingo dedicado a
        uma vocação específica:
      </p>
      <ul>
        <li><strong>1º domingo</strong> — Vocação ao Ministério Ordenado — Dia do Padre</li>
        <li><strong>2º domingo</strong> — Vocação ao Matrimônio — Semana da Família</li>
        <li><strong>3º domingo</strong> — Vocação à Vida Religiosa Consagrada</li>
        <li><strong>4º domingo</strong> — Vocação Batismal — Leigos</li>
        <li><strong>5º domingo</strong> — Vocação dos Catequistas</li>
      </ul>

      <h2>Grupos e Pastorais da Nossa Comunidade</h2>
      <ul>
        <li>Pastoral da Comunicação (Pascom)</li>
        <li>Pastoral da Catequese para Crianças</li>
        <li>Pastoral da Crisma</li>
        <li>Pastoral da Catequese para Adultos</li>
        <li>Pastoral do Batismo</li>
        <li>Pastoral do Dízimo</li>
        <li>Pastoral dos Músicos</li>
        <li>Pastoral dos Coroinhas e Acólitos</li>
        <li>Pastoral dos Ministros Extraordinários da Distribuição Eucarística</li>
        <li>Pastoral Social</li>
        <li>Terço dos Homens</li>
        <li>Legionárias</li>
        <li>Grupo de Oração</li>
        <li>Ornamentação e Liturgia</li>
      </ul>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro9/image2.webp" alt="Discernimento vocacional" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
    </>
  );
}
