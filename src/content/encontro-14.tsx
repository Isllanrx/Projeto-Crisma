import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro14() {
  return (
    <>
      <ContentBlock type="definition" label="Novembro — Mês das Almas">
        No catolicismo, a morte é vista como uma <strong>passagem da vida terrena para a vida
        eterna</strong>. Novembro é o último mês do ano litúrgico, dedicado às reflexões
        escatológicas e à oração pelos fiéis defuntos.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro14/image1.webp" alt="Novembro — Almas" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <ContentBlock type="verse" label="2 Macabeus 12,46">
        "Santo e piedoso costume é o de orar pelos mortos."
      </ContentBlock>

      <h2>02 de Novembro — Dia de Finados</h2>
      <p>
        O Dia de Finados é dedicado às orações por todos os fiéis falecidos. Cremos que as almas,
        por elas mesmas, não podem conseguir sua purificação; dependem de nossas orações, missas,
        esmolas e penitências por elas.
      </p>
      <ContentBlock type="verse" label="2 Macabeus 12,46">
        "Eis por que ele, Judas Macabeu, mandou oferecer este sacrifício expiatório pelos que
        haviam morrido, a fim de que fossem absolvidos de seu pecado."
      </ContentBlock>

      <h2>O Que Acontece Após a Morte?</h2>

      <h3>O Céu</h3>
      <p>
        O céu é a própria vida de Deus, da Santíssima Trindade. Fomos salvos por Jesus para viver
        eternamente na vida de Deus. No céu, experimentaremos plenamente o amor do Senhor — a
        nossa alegria e felicidade eterna.
      </p>

      <h3>O Inferno</h3>
      <p>
        O inferno é aquele estado da alma em que a pessoa, com consciência clara, rejeitou a vida
        de Deus. Deus, no respeito da nossa liberdade, respeita também aquele filho que quis dizer
        não a Ele. O inferno seria esse momento definitivo em que a pessoa escolhe uma existência
        eterna sem Deus.
      </p>

      <h3>O Purgatório</h3>
      <p>
        Se a pessoa procurou seguir a Cristo, mas em alguns momentos não viveu com tanta
        coerência, a Igreja acredita que passa por uma experiência de <strong>purificação
        final</strong> antes de participar eternamente da glória de Deus — o purgatório.
      </p>

      <ContentBlock type="verse" label="São Paulo — Filipenses 1,21 / 2 Timóteo 2,11">
        "Para mim, a vida é Cristo, e morrer é lucro." — "Fiel é esta palavra: se com Ele
        morremos, com Ele viveremos."
      </ContentBlock>

      <h2>Como Enfrentar a Morte e o Luto de Forma Cristã</h2>
      <ul>
        <li><strong>Recorrer aos Sacramentos:</strong> pedir um sacerdote para a visita ao enfermo</li>
        <li><strong>Compreender que a morte nos liberta</strong> e nos faz entrar na vida eterna</li>
        <li><strong>Conservar com amor a lembrança</strong> dos que partiram</li>
        <li><strong>Auxiliar as famílias</strong> que perderam seus entes queridos</li>
        <li><strong>Evitar brigas</strong> por causa de dinheiro ou herança</li>
        <li><strong>Evitar práticas espíritas</strong> ou supersticiosas para mitigar a dor</li>
        <li><strong>Rezar</strong> pelo descanso eterno dos que partiram</li>
      </ul>

      <ContentBlock type="verse" label="Lucas 23,43 — Jesus a Dimas na Cruz">
        "Em verdade te digo: hoje mesmo estarás comigo no Paraíso."
      </ContentBlock>

      <ContentBlock type="warn" label="Reencarnação?">
        O Catecismo da Igreja Católica é claro:{" "}
        <strong>não existe reencarnação</strong>. "Os homens morrem uma só vez" (Hb 9,27). Não
        existe 'reencarnação' depois da morte.
      </ContentBlock>

      <h2>Temos um Dia Certo para Morrer?</h2>
      <p>
        Muita gente diz: <em>"Ele morreu porque chegou a hora dele."</em> Isso é verdade? Bem, depende:
      </p>
      <ul>
        <li><strong>É verdade</strong> se entendemos que Deus está no comando e, mesmo que um mal
        terrível aconteça, no Fim dos Tempos veremos que dali Ele tirou algum bem maior.</li>
        <li><strong>Não é verdade</strong> se achamos que Deus estabelece o dia exato em que vamos
        morrer com rigor matemático.</li>
      </ul>
      <p>
        Várias forças interagem para determinar a hora da nossa morte: nossas{" "}
        <strong>escolhas livres</strong> (hábitos, suicídio), nossa{" "}
        <strong>carga genética</strong>, a <strong>imperícia, negligência ou maldade de
        outros</strong> (acidentes, guerras) e os{" "}
        <strong>fenômenos da natureza</strong> (terremotos, enchentes). A evolução da tecnologia
        médica e medidas de higiene claramente alteraram o tempo médio de vida.
      </p>
      <ContentBlock type="verse" label="Isaías 38,1">
        "Assim diz o Senhor, o Deus de teu pai Davi: 'Ouvi a tua oração, vi as tuas lágrimas;
        eis que acrescentarei quinze anos à tua vida'."
      </ContentBlock>
      <p>
        Esse texto mostra que as atitudes de uma pessoa podem alterar o número de dias de sua vida.
      </p>

      <h2>Doação de Órgãos</h2>
      <p>
        A Igreja Católica aprova a doação dos órgãos de pessoas falecidas após a cuidadosa
        constatação da morte cerebral, desde que os familiares concedam a devida autorização. Esse
        parecer é aceito desde 1985.
      </p>
      <ContentBlock type="tip">
        Pessoas vivas também podem doar seus órgãos, caso se voluntariem a isso, desde que a
        doação não prejudique sua integridade física.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro14/image2.webp" alt="Cemitério" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
    </>
  );
}
