import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro10() {
  return (
    <>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0 1.5rem" }}>
        <EnhancedImage src="/imagens/encontro10/image1.webp" alt="Bíblia" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <ContentBlock type="definition" label="O que é a Bíblia?">
        A palavra <strong>"Bíblia"</strong> vem do grego <em>biblos</em>, significando{" "}
        <strong>"coleção de livros"</strong>. Foi escrita por cerca de 40 autores diferentes ao
        longo de aproximadamente 1.600 anos, em três línguas:{" "}
        <strong>hebraico</strong> (AT), <strong>aramaico</strong> (AT) e <strong>grego koiné</strong>{" "}
        (NT). É o livro mais traduzido e distribuído do mundo.
      </ContentBlock>

      <h2>Quem Escreveu a Bíblia?</h2>
      <ContentBlock type="verse" label="CIC 136">
        "Deus é o autor da Sagrada Escritura e, ao inspirar seus autores humanos, age neles e por
        meio deles. Fornece assim a garantia de que seus escritos ensinem, sem erro, a verdade
        salvífica."
      </ContentBlock>

      <h2>Quantos Livros Compõem a Bíblia?</h2>
      <p>
        A Bíblia Católica contém <strong>73 livros</strong>: 46 no Antigo Testamento e 27 no Novo.
        Esta lista é denominada "Cânon" das Escrituras. Os livros do Antigo Testamento se dividem
        em:
      </p>
      <ul>
        <li><strong>Pentateuco</strong> (5 livros): Gênesis, Êxodo, Levítico, Números e Deuteronômio — a Torá</li>
        <li><strong>Livros Históricos</strong></li>
        <li><strong>Livros Sapienciais</strong> (escritos em forma de poesia)</li>
        <li><strong>Livros Proféticos</strong> (4 maiores e 12 menores)</li>
      </ul>
      <p>Os livros do Novo Testamento:</p>
      <ul>
        <li><strong>Evangelhos e Atos dos Apóstolos</strong> (5 livros históricos)</li>
        <li><strong>Cartas dos Apóstolos</strong> (21 cartas)</li>
        <li><strong>Apocalipse</strong> (1 livro profético)</li>
      </ul>

      <h2>História da Bíblia</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0" }}>
        <EnhancedImage src="/imagens/encontro10/image2.webp" alt="História da Bíblia" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <ul>
        <li>O <strong>Pentateuco</strong> foi compilado por Moisés a partir de tradições orais e documentos existentes</li>
        <li>Os <strong>livros históricos</strong> se desenvolveram entre 1200 a.C. e 500 a.C.</li>
        <li>Os <strong>Evangelhos</strong> foram escritos entre 70 e 100 d.C. (Marcos, Mateus, Lucas, João)</li>
        <li>Em <strong>367 d.C.</strong>, Atanásio de Alexandria listou os 27 livros do Novo Testamento</li>
        <li>Em <strong>393 d.C.</strong>, o Concílio de Hipona estabeleceu formalmente o cânone</li>
        <li>No <strong>Século IV</strong>, São Jerônimo traduziu a Bíblia para o latim — a <em>Vulgata</em> (mais de 30 anos de trabalho)</li>
        <li>Em <strong>1450</strong>, a Bíblia foi o primeiro livro impresso em larga escala</li>
        <li>Em <strong>1546</strong>, o Concílio de Trento confirmou definitivamente o cânone</li>
      </ul>

      <h2>Como Ler a Bíblia</h2>
      <p>
        A leitura e interpretação da Sagrada Escritura deve ser feita dentro de três critérios
        (CIC §112-114):
      </p>
      <ol>
        <li>Prestar atenção ao conteúdo e à unidade da Escritura inteira</li>
        <li>Ler a Escritura dentro da Tradição viva da Igreja</li>
        <li>Pedir o auxílio do Espírito Santo, que também foi o inspirador dos autores sagrados</li>
      </ol>

      <ContentBlock type="tip" label="Por onde começar?">
        Comece pelo Novo Testamento, especificamente pelos Evangelhos (Marcos, Mateus, Lucas e
        João). Desenvolva o hábito da leitura constante, anote suas reflexões e releia os textos
        — a cada leitura, novos significados surgem.
      </ContentBlock>

      <ContentBlock type="verse" label="Salmo 119,105">
        "Lâmpada para meus passos é a tua palavra, e luz no meu caminho."
      </ContentBlock>

      <h2>Curiosidades</h2>
      <ul>
        <li><strong>Maior livro:</strong> Os Salmos (150 composições), do rei Davi</li>
        <li><strong>Menor livro:</strong> Terceira Epístola de João (apenas 14 versículos)</li>
        <li><strong>Livro mais antigo:</strong> Jó (cerca de 1400 a.C.) — não Gênesis</li>
        <li><strong>Livro mais novo:</strong> Apocalipse</li>
        <li><strong>Idiomas:</strong> traduzida por completo em mais de 670 idiomas</li>
        <li><strong>Chegada ao Brasil:</strong> a partir de 1814</li>
      </ul>

      <ContentBlock type="warn" label="A Bíblia não está em ordem cronológica">
        A Bíblia organiza seus livros com base em temas e gêneros, não seguindo estritamente uma
        linha do tempo.
      </ContentBlock>
    </>
  );
}
