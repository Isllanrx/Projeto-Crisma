import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro07() {
  return (
    <>
      <ContentBlock type="verse" label="Papa Paulo VI — Sacrosanctum Concilium">
        "Os sacramentos não só supõem a fé, mas também a alimentam, fortificam e exprimem por meio
        de palavras e coisas, razão pela qual se chamam sacramentos da fé."
      </ContentBlock>

      <p>Os sete sacramentos da Igreja Católica se classificam em três grupos:</p>
      <ul>
        <li><strong>Sacramentos da iniciação cristã:</strong> Batismo, Confirmação e Eucaristia</li>
        <li><strong>Sacramentos de cura:</strong> Penitência e Unção dos Enfermos</li>
        <li><strong>Sacramentos a serviço da comunidade:</strong> Ordem e Matrimônio</li>
      </ul>

      <ContentBlock type="definition" label="Sacramentos indeléveis">
        Três sacramentos <strong>não podem ser recebidos mais de uma vez</strong>: o Batismo, a
        Confirmação (Crisma) e a Ordem (sacerdócio), pois imprimem um caráter indelével na alma.
      </ContentBlock>

      <h2>Batismo</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro7/image1.webp" alt="Batismo" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        O batismo é o primeiro sacramento e insere o fiel na vida cristã. Por ele, somos libertos
        do pecado, entregues à paternidade de Deus, unidos em Jesus Cristo e incorporados à Igreja.
        Desde Pentecostes, a Igreja administra o Batismo a quem crê em Jesus Cristo.
      </p>
      <ContentBlock type="verse" label="Mt 28,19-20">
        "Ide, pois, fazer discípulos entre todas as nações, e batizai-os em nome do Pai, e do
        Filho, e do Espírito Santo."
      </ContentBlock>
      <p>
        O rito essencial consiste em imergir ou derramar água sobre a cabeça do candidato,
        invocando a Santíssima Trindade. Os ritos secundários incluem o óleo (ungido do Espírito
        Santo), a vela (Cristo ilumina) e a veste branca (pureza e novo começo).
      </p>

      <h2>Penitência (Confissão)</h2>
      <ContentBlock type="verse" label="João 20,22-23">
        Jesus ressuscitado disse aos apóstolos: "Recebei o Espírito Santo. A quem perdoardes os
        pecados, ser-lhes-ão perdoados, a quem os retiverdes, ser-lhes-ão retidos."
      </ContentBlock>
      <p>
        Os elementos essenciais da Reconciliação são: <strong>exame de consciência</strong>,{" "}
        <strong>arrependimento</strong>, <strong>confissão</strong> ao sacerdote,{" "}
        <strong>absolvição</strong> e <strong>penitência</strong>. Todo fiel deve confessar seus
        pecados graves ao menos uma vez por ano e antes de receber a sagrada comunhão.
      </p>
      <ContentBlock type="warn" label="Pecado grave">
        Para que um pecado seja mortal, precisa cumprir três condições: ser matéria grave, ser
        cometido com pleno conhecimento e ser consentido livremente.
      </ContentBlock>

      <h2>Eucaristia</h2>
      <ContentBlock type="verse" label="João 6,51.54.56">
        "Eu sou o pão vivo que desceu do céu. Quem come desse pão viverá eternamente... Quem se
        alimenta com a minha carne e bebe o meu sangue tem a vida eterna... permanece em mim,
        e eu nele."
      </ContentBlock>
      <p>
        Jesus instituiu a Eucaristia na Quinta-Feira Santa, durante a Última Ceia. Para receber a
        comunhão é preciso estar em estado de graça (sem pecado mortal) e em jejum de 1 hora.
      </p>

      <h2>Confirmação (Crisma)</h2>
      <p>
        Na Confirmação, os batizados avançam em seu caminho de iniciação cristã e são enriquecidos
        com os dons do Espírito Santo. O rito essencial é a unção com o santo crisma (óleo com
        bálsamo, consagrado na Quinta-Feira Santa) com a imposição das mãos do bispo, que pronuncia:
      </p>
      <ContentBlock type="definition" label="Fórmula do Crisma">
        "<em>N., recebe, por este sinal, o Espírito Santo, o dom de Deus.</em>" — Amém.
      </ContentBlock>

      <h2>Matrimônio</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro7/image2.webp" alt="Matrimônio" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <ContentBlock type="verse" label="Mc 10,9 / Gn 1,28">
        "O que Deus uniu o homem não separe." — "Sede fecundos e multiplicai-vos."
      </ContentBlock>
      <p>
        A união matrimonial está ordenada à comunhão e ao bem dos cônjuges e à geração e bem dos
        filhos. O consentimento mútuo é indispensável e deve ser livre e consciente.
      </p>

      <h2>Ordem</h2>
      <p>
        O Sacramento da Ordem tem três graus: <strong>Episcopado</strong> (plenitude do
        sacerdócio, sucessores dos apóstolos), <strong>Presbiterado</strong> (padres — configuram
        a Cristo sacerdote, celebram a Eucaristia) e <strong>Diaconado</strong> (serviço).
        Somente o batizado do sexo masculino pode recebê-lo validamente.
      </p>

      <h2>Unção dos Enfermos</h2>
      <p>
        A Igreja encomenda a Deus os fiéis gravemente doentes, ungindo-os com óleo e proferindo as
        orações prescritas. Pode ser administrada sempre que um fiel católico começa a correr perigo
        de morte por doença ou velhice.
      </p>

      <ContentBlock type="definition" label="O que é Viático?">
        É a Eucaristia recebida por aqueles que estão para deixar esta vida terrena e
        preparam-se para a passagem à vida eterna.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro7/image3.webp" alt="Os sete sacramentos" width={560} height={300} style={{ borderRadius: "var(--radius)", width: "100%", height: "auto" }} />
      </div>

      <h2>Exemplos de Pecados Graves</h2>
      <ul>
        <li><strong>Adultério:</strong> relações sexuais fora do casamento</li>
        <li><strong>Fornicação:</strong> relações sexuais antes do casamento</li>
        <li><strong>Bigamia:</strong> casar-se com mais de uma pessoa simultaneamente</li>
        <li><strong>Sacrilégio:</strong> abusar de objetos sagrados ou profanar lugares santos</li>
        <li><strong>Apostas:</strong> jogos de azar que envolvam exploração e vício</li>
        <li><strong>Mentira grave:</strong> quando envolve prejuízo a outras pessoas</li>
        <li><strong>Ira:</strong> descontrolada e sem arrependimento, levando a violência</li>
        <li><strong>Inveja:</strong> desejo ardente do que pertence a outro, levando a ações prejudiciais</li>
        <li><strong>Avareza:</strong> apego excessivo a bens materiais, com negligência dos deveres</li>
        <li><strong>Gula:</strong> ingestão excessiva que leva à perda do domínio sobre si mesmo</li>
        <li><strong>Luxúria:</strong> desejo desordenado por prazeres sexuais de forma desenfreada</li>
        <li><strong>Preguiça / Acédia:</strong> negligência com deveres religiosos e morais</li>
        <li><strong>Desobediência aos pais:</strong> desrespeito com atos de violência</li>
        <li><strong>Injúria:</strong> ofender e insultar outra pessoa com palavras que a denigrem</li>
      </ul>

      <h2>Perguntas e Respostas — Revisão dos Sacramentos</h2>
      <p style={{ fontSize: "13px", color: "var(--text2)" }}>
        (Podem ser usadas em competição de equipes ou em painel de revisão)
      </p>
      <ol style={{ lineHeight: 2 }}>
        <li>Quais os sacramentos da Iniciação Cristã? <strong>Batismo, Crisma e Eucaristia</strong></li>
        <li>Símbolos do sacramento do Batismo? <strong>Água, vela acesa, veste branca, óleo</strong></li>
        <li>Símbolos do sacramento da Crisma? <strong>Óleo dos catecúmenos e imposição das mãos</strong></li>
        <li>Quais são os sacramentos da Cura? <strong>Unção e Penitência</strong></li>
        <li>Quais são os sacramentos do Serviço? <strong>Matrimônio e Ordem</strong></li>
        <li>Símbolos do sacramento do Matrimônio? <strong>Alianças e consentimento</strong></li>
        <li>Símbolos do sacramento da Eucaristia? <strong>Pão e vinho</strong></li>
        <li>Símbolos do sacramento da Unção dos Enfermos? <strong>Óleo dos enfermos</strong></li>
        <li>O que é o sacramento da Penitência? <strong>Sacramento do perdão</strong></li>
        <li>Quantas vezes recebemos os sacramentos do Batismo, Ordem e Matrimônio? <strong>Uma vez</strong></li>
        <li>Quando somos batizados nos tornamos... <strong>filhos de Deus</strong></li>
        <li>Fórmula do Batismo... <strong>Eu te batizo, em nome do Pai, do Filho e do Espírito Santo</strong></li>
        <li>Somos batizados em nome de quem? <strong>Da Santíssima Trindade</strong></li>
        <li>Só será salvo aquele que crer e for... <strong>Batizado (Mc 16,16)</strong></li>
        <li>Sacramento que aumenta a graça batismal? <strong>Sacramento da Crisma</strong></li>
        <li>Alguns dons do Espírito Santo... <strong>Fortaleza, piedade, ciência</strong></li>
        <li>Como chamamos o dia da vinda do Espírito Santo? <strong>Pentecostes</strong></li>
        <li>Fórmula da Crisma... <strong>Recebe por este sinal o Espírito Santo dom de Deus</strong></li>
        <li>Nos alimenta e dá força para caminhar fazendo o bem evitando o pecado? <strong>Eucaristia</strong></li>
        <li>Quantas vezes devemos receber a Eucaristia? <strong>Muitas vezes</strong></li>
        <li>Como devemos estar para receber a Eucaristia? <strong>Sem pecado grave</strong></li>
        <li>Quantos são os sacramentos? <strong>7</strong></li>
        <li>Pão e Vinho consagrados são... <strong>O Corpo e o Sangue de Jesus</strong></li>
        <li>Quem recebemos no sacramento da Eucaristia? <strong>O próprio Jesus</strong></li>
        <li>Celebração da paixão, morte e ressurreição de Jesus é a celebração da... <strong>Missa</strong></li>
        <li>Como precisamos estar para receber o perdão através da penitência? <strong>Arrependidos</strong></li>
        <li>Primeiro passo para se receber o sacramento da penitência? <strong>Fazer o exame de consciência</strong></li>
        <li>Quem pode receber o sacramento da Unção dos Enfermos? <strong>Os idosos e os que estiverem doentes</strong></li>
        <li>Quem celebra o sacramento do matrimônio? <strong>Os noivos</strong></li>
        <li>Quem celebra o sacramento da Crisma? <strong>O Bispo</strong></li>
        <li>Quando foi instituído o sacramento da Eucaristia e da Ordem? <strong>Na Última Ceia</strong></li>
        <li>Três graus do sacramento da Ordem... <strong>Episcopado, Presbiterado e Diaconado</strong></li>
      </ol>
    </>
  );
}
