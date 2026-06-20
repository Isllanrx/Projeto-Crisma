import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro12() {
  return (
    <>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0 1.5rem" }}>
        <EnhancedImage src="/imagens/encontro12/image1.webp" alt="Mês das Missões" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <p>
        O mês de outubro começa com a comemoração de Santa Teresinha do Menino Jesus (01/10),
        reconhecida pela Igreja como <strong>padroeira das missões</strong>.
      </p>

      <ContentBlock type="verse">
        "O Mês das Missões deve lembrar a cada um de nós, que é missão de todo batizado ser
        evangelizador. Não é cristão de verdade quem não fala de Cristo e da Igreja. O Batismo
        nos faz 'membros do Corpo de Cristo', a Igreja, e assim, participantes de Sua Missão de
        salvar o mundo, levando-o para Deus, por meio da vivência dos ensinamentos de Jesus."
        <br /><em>— Prof. Felipe Aquino</em>
      </ContentBlock>

      <h2>O Que É Ser Missionário</h2>
      <p>
        Ser missionário católico é viver o Evangelho e anunciar a Boa Nova de Jesus Cristo a
        todos — não apenas em terras estrangeiras, mas também no dia a dia e no trabalho, através
        de palavras, atitudes e atos de amor, justiça e serviço.
      </p>

      <ContentBlock type="definition" label="Características do Missionário">
        <strong>Anúncio do Evangelho:</strong> compartilhar a mensagem de Jesus<br />
        <strong>Testemunho de Vida:</strong> viver de acordo com os ensinamentos de Jesus<br />
        <strong>Serviço e Solidariedade:</strong> estar ao lado dos que mais precisam<br />
        <strong>Despojamento:</strong> viver com simplicidade, dependendo da providência divina<br />
        <strong>Abertura à Vontade de Deus:</strong> estar atento ao chamado de Deus
      </ContentBlock>

      <h2>Coleta Missionária</h2>
      <p>
        Todos os anos, no penúltimo domingo de outubro, acontece a Coleta Missionária. As doações
        são enviadas para o Fundo Mundial de Solidariedade em Roma, que repassa os recursos para
        mais de mil dioceses necessitadas. Em 2023, a contribuição do Brasil foi de quase 11
        milhões de reais.
      </p>

      <h2>O Crismado e Sua Missão</h2>
      <p>
        Crismado é o cristão que recebe o Espírito Santo para ser testemunha de Cristo no mundo.
        O discípulo deve iluminar o mundo — não basta apenas ouvir a Palavra, é preciso
        testemunhá-la através de nosso agir, ver e pensar.
      </p>

      <ContentBlock type="definition" label="Opções para o Crismado">
        1. Assumindo compromissos dentro da própria Igreja<br />
        2. Entregando-se à vocação sacerdotal ou missionária<br />
        3. Sendo testemunha do Evangelho de Cristo no mundo: escola, trabalho, associações,
        lazer ou meios de comunicação
      </ContentBlock>

      <h2>A Parábola do Semeador — Mateus 13,1-9</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro12/image2.webp" alt="Parábola do Semeador" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        "Um semeador saiu a semear. E, semeando, parte da semente caiu ao longo do caminho; os
        pássaros vieram e a comeram. Outra parte caiu em solo pedregoso... queimou-se, por falta
        de raízes. Outras sementes caíram entre os espinhos: os espinhos cresceram e as
        sufocaram. Outras, enfim, caíram em terra boa: deram frutos, cem por um, sessenta por
        um, trinta por um."
      </p>

      <ContentBlock type="definition" label="Interpretação do Semeador">
        🪨 <strong>Caminho:</strong> ouve a mensagem mas o Maligno arranca o que foi semeado<br />
        🌿 <strong>Solo pedregoso:</strong> recebe com alegria mas abandona na tribulação<br />
        🌾 <strong>Espinhos:</strong> a preocupação com a vida e o engano das riquezas sufocam a Palavra<br />
        🌱 <strong>Terra boa:</strong> ouve, entende e dá frutos abundantes
      </ContentBlock>

      <ContentBlock type="verse">
        Mas então não devemos semear em todos os terrenos? — Sim! O missionário semeia em todos
        os terrenos, confiando que Deus fará crescer onde Ele quiser.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro12/image3.webp" alt="Missão" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
    </>
  );
}
