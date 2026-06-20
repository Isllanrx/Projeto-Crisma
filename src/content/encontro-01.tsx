import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro01() {
  return (
    <>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
        <EnhancedImage src="/imagens/encontro1/image1.webp" alt="Crisma — iniciação cristã" width={280} height={200} priority style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro1/image2.webp" alt="Crisma" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <ContentBlock type="verse" label="Catecismo da Igreja Católica, p. 380">
        Juntamente com o Batismo e a Eucaristia, o sacramento da Confirmação constitui o conjunto dos
        sacramentos da iniciação cristã.
      </ContentBlock>

      <p>
        A recepção deste sacramento é necessária à consumação da graça batismal. Com efeito, pelo
        sacramento da Confirmação, os fiéis são vinculados mais perfeitamente à Igreja, enriquecidos
        pela força especial do Espírito Santo, e assim mais estritamente obrigados a difundir e a
        defender a fé com palavras e atos, como verdadeiras testemunhas de Cristo.
      </p>

      <p>Este mesmo Espírito Santo desceu sobre os apóstolos no dia de Pentecostes:</p>

      <ContentBlock type="verse" label="At 2,11">
        "Repletos do Espírito Santo, os Apóstolos começam a proclamar <em>as maravilhas de Deus</em>."
      </ContentBlock>

      <p>
        Quando recebemos o Espírito Santo pelo Crisma, estamos assumindo um compromisso maior com
        Cristo e a Igreja, e precisamos manifestar nossa fé.
      </p>

      <ContentBlock type="definition" label="O compromisso do crismado">
        O compromisso de um crismado é <strong>anunciar a Palavra de Deus</strong>, testemunhar a fé
        e conduzir as pessoas à comunhão com Deus.
      </ContentBlock>

      <h2>O Tempo de Preparação</h2>
      <p>
        A preparação para o sacramento da Confirmação (Crisma) normalmente dura cerca de 1 ano e meio. 
        Essa duração é necessária por conta da frequência média dos encontros, que ocorrem de 2 a 3 vezes 
        por mês, com duração de aproximadamente 1 hora cada. Esse tempo permite que o catequizando passe 
        por um processo autêntico de amadurecer na fé e vivência comunitária.
      </p>

      <h2>Dinâmica: Sentindo o Espírito Santo</h2>
      <p>Reflexão em grupo sobre a presença do Espírito Santo na vida de cada um.</p>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
        <EnhancedImage src="/imagens/encontro1/image3.webp" alt="Espírito Santo" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro1/image4.webp" alt="Reflexão" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
    </>
  );
}
