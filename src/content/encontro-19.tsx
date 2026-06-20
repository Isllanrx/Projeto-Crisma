import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro19() {
  return (
    <>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1rem 0 1.5rem" }}>
        <EnhancedImage src="/imagens/encontro19/image1.webp" alt="Reforma Protestante" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>Contexto da Reforma</h2>
      <p>
        No início do século XVI, a Igreja Católica enfrentava sérios problemas internos: corrupção
        no clero, venda de indulgências, nepotismo e falta de formação dos sacerdotes. O humanismo
        renascentista e a invenção da imprensa por Gutenberg (~1450) criaram um ambiente propício
        para questionamentos.
      </p>

      <h2>Martinho Lutero e as 95 Teses (1517)</h2>
      <ContentBlock type="definition" label="31 de outubro de 1517">
        Martinho Lutero, frade agostiniano e professor de teologia em Wittenberg (Alemanha),
        afixou suas <strong>95 Teses</strong> na porta da catedral — uma lista de críticas à
        venda de indulgências. Esse ato é considerado o marco inicial da Reforma Protestante.
      </ContentBlock>

      <p>Principais pontos da teologia de Lutero:</p>
      <ul>
        <li><strong>Sola Scriptura:</strong> somente a Bíblia como autoridade — rejeição do Magistério</li>
        <li><strong>Sola Fide:</strong> justificação somente pela fé — rejeição das obras</li>
        <li><strong>Sola Gratia:</strong> somente pela graça de Deus</li>
        <li>Rejeição do papado, do purgatório, de 5 sacramentos e do celibato clerical</li>
        <li>Tradução da Bíblia para o alemão vernáculo (1522)</li>
      </ul>

      <ContentBlock type="warn">
        Lutero retirou 7 livros do Antigo Testamento do cânone bíblico (os chamados
        "deuterocanônicos"), reduzindo a Bíblia de 73 para 66 livros. A Igreja Católica mantém
        os 73 livros definidos no Concílio de Hipona (393 d.C.) e confirmados em Trento.
      </ContentBlock>

      <h2>Propagação da Reforma</h2>
      <p>
        Após Lutero, surgiram outros reformadores com teologias próprias:
      </p>
      <ul>
        <li><strong>João Calvino</strong> (Genebra) — predestinação; Calvinismo/Presbiterianismo</li>
        <li><strong>Ulrico Zuínglio</strong> (Zurique) — reforma radical do culto</li>
        <li><strong>Henrique VIII</strong> (Inglaterra) — criou a Igreja Anglicana por motivações políticas (divórcio), não teológicas</li>
        <li><strong>Anabatistas</strong> — batismo apenas de adultos; origem dos Batistas e Menonitas</li>
      </ul>

      <h2>A Contrarreforma Católica</h2>
      <p>
        A Igreja Católica respondeu à Reforma com um processo profundo de renovação interna,
        combatendo abusos e reafirmando sua doutrina.
      </p>

      <h3>Concílio de Trento (1545–1563)</h3>
      <ContentBlock type="definition" label="Concílio de Trento">
        O mais longo concílio da história (18 anos), convocado pelo Papa Paulo III. Definiu
        formalmente a doutrina católica em resposta ao protestantismo:
        <br /><br />
        <strong>Confirmou:</strong> os 7 sacramentos, os 73 livros da Bíblia, o purgatório,
        a intercessão dos santos, o valor das obras junto à fé, o celibato clerical, a
        Tradição como fonte de Revelação ao lado da Escritura.
        <br /><br />
        <strong>Reformou:</strong> formação obrigatória de sacerdotes em seminários, proibição
        de venda de cargos eclesiásticos e de indulgências por dinheiro.
      </ContentBlock>

      <h3>Companhia de Jesus — Os Jesuítas</h3>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro19/image2.webp" alt="Inácio de Loyola" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <ContentBlock type="definition" label="Companhia de Jesus (1540)">
        Fundada por <strong>Santo Inácio de Loyola</strong> (basco, ex-militar), a Companhia
        de Jesus foi a principal força da Contrarreforma. Os jesuítas se dedicavam à educação,
        missões e defesa da fé. São Francisco Xavier levou o Evangelho à Índia e ao Japão.
        No Brasil, os jesuítas chegaram em 1549 com o Padre Manuel da Nóbrega.
      </ContentBlock>

      <h2>Impacto na Bíblia</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
        <thead>
          <tr style={{ background: "var(--primary-bg)" }}>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Aspecto</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Igreja Católica</th>
            <th style={{ padding: "0.5rem 0.75rem", textAlign: "left", border: "1px solid var(--border)" }}>Igrejas Protestantes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Número de livros</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>73 (46 AT + 27 NT)</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>66 (39 AT + 27 NT)</td>
          </tr>
          <tr style={{ background: "var(--primary-bg)" }}>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Livros excluídos</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>—</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Tobias, Judite, 1-2 Macabeus, Sabedoria, Eclesiástico, Baruc</td>
          </tr>
          <tr>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Autoridade</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Bíblia + Tradição + Magistério</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Somente a Bíblia (Sola Scriptura)</td>
          </tr>
          <tr style={{ background: "var(--primary-bg)" }}>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Canon definido por</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Concílio de Hipona (393) + Trento (1546)</td>
            <td style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--border)" }}>Lutero seguiu lista judaica (século I d.C.)</td>
          </tr>
        </tbody>
      </table>

      <ContentBlock type="tip">
        A Reforma, apesar dos erros que provocou na unidade cristã, foi usada por Deus para
        despertar a Igreja para uma renovação necessária. O diálogo ecumênico entre Católicos e
        Protestantes tem avançado muito nos últimos séculos.
      </ContentBlock>
    </>
  );
}
