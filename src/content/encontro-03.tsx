import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock, Steps } from "@/components/ContentBlock";

export default function Encontro03() {
  return (
    <>
      <p>
        A Missa é o rito da Celebração Eucarística. Foi instituída por Jesus Cristo na Quinta-Feira
        Santa, antes de sua morte e ressurreição. É a celebração da presença viva e real de Jesus
        no pão e no vinho consagrados.
      </p>

      <ContentBlock type="definition" label="O que significa Missa?">
        A palavra <strong>MISSA</strong> vem do latim <em>missio</em>, que significa despedida ou
        envio — o momento em que os catecúmenos saíam antes da Liturgia Eucarística.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro3/image1.webp" alt="A Santa Missa" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro3/image2.webp" alt="Chegada à igreja" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>As Quatro Partes da Missa</h2>

      <h3>1. Ritos Iniciais</h3>
      <Steps>
        <li><strong>Introdução</strong> — feita pelo comentarista, convite à participação</li>
        <li><strong>Canto de entrada</strong> — procissão: cruz, leitores, ministros, acólito, padre</li>
        <li><strong>Saudação inicial</strong> — "A graça de Nosso Senhor Jesus Cristo..."</li>
        <li><strong>Ato Penitencial</strong> — reconhecer nossas faltas e pedir perdão</li>
        <li><strong>Hino de Louvor (Glória)</strong> — não se canta no Advento e na Quaresma</li>
        <li><strong>Oração</strong> — o padre eleva as intenções de toda a Assembleia</li>
      </Steps>

      <h3>2. Liturgia da Palavra</h3>
      <ContentBlock type="verse" label="Mt 4,4">
        "Não só de pão vive o homem, mas de toda a palavra que sai da boca de Deus."
      </ContentBlock>

      <Steps>
        <li><strong>Primeira Leitura</strong> — geralmente do Antigo Testamento</li>
        <li><strong>Salmo responsorial</strong> — resposta cantada ou recitada à Leitura</li>
        <li><strong>Segunda Leitura</strong> — carta do Novo Testamento (apenas aos domingos e festas)</li>
        <li><strong>Aclamação ao Evangelho (Aleluia)</strong> — na Quaresma sem "Aleluia"</li>
        <li><strong>Proclamação do Evangelho</strong> — traçar sinal da cruz na cabeça, lábios e peito</li>
        <li><strong>Homilia</strong> — explicação dos textos bíblicos proclamados</li>
        <li><strong>Profissão de Fé (Credo)</strong> — professamos nossa fé após ouvir a Palavra</li>
        <li><strong>Oração dos Fiéis (Preces)</strong> — pelos fiéis, pela Igreja, pelos governantes, pelos que sofrem</li>
      </Steps>

      <h3>3. Liturgia Eucarística</h3>
      <p>
        Momento principal da Santa Missa. É a celebração do Mistério da presença real de Jesus no
        pão e vinho consagrados.
      </p>

      <Steps>
        <li><strong>Ofertório</strong> — pão e vinho são levados ao altar; o padre os oferece ao Pai</li>
        <li><strong>Oração Eucarística (Prefácio)</strong> — diálogo: "O Senhor esteja convosco!" / "Santo, Santo, Santo..."</li>
        <li><strong>Consagração do Pão e do Vinho</strong> — "Tomai, todos, e comei, isto é o meu corpo..."</li>
        <li><strong>Grande Amém</strong> — o principal de toda a missa, deve ser festivamente dito</li>
        <li><strong>Pai Nosso</strong> — sem o "Amém" final; o padre continua em oração</li>
        <li><strong>Saudação da Paz</strong> — "A paz do Senhor esteja sempre convosco!"</li>
        <li><strong>Cordeiro de Deus</strong> — canto; o padre parte a hóstia</li>
        <li><strong>Comunhão</strong> — "O Corpo de Cristo!" / "Amém!"</li>
      </Steps>

      <ContentBlock type="definition" label="Transubstanciação">
        Durante as palavras de Consagração, toda a substância do pão se transforma no Corpo de
        Cristo e toda a substância do vinho no Seu Sangue, permanecendo apenas as propriedades
        externas (que percebemos com os sentidos). Essa mudança misteriosa é chamada de{" "}
        <strong>transubstanciação</strong>.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro3/image3.webp" alt="Consagração" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro3/image4.webp" alt="Comunhão" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h3>4. Ritos Finais</h3>
      <Steps>
        <li><strong>Oração após a Comunhão</strong></li>
        <li><strong>Notícias e Avisos</strong></li>
        <li><strong>Bênção Final</strong> — "Abençoe-vos Deus Todo-Poderoso, Pai, Filho e Espírito Santo!"</li>
        <li><strong>Despedida</strong> — "Ide em paz e que o Senhor vos acompanhe!" / "Graças a Deus!"</li>
      </Steps>

      <h2>Relato das Primeiras Missas — São Justino Mártir (Séc. II)</h2>
      <ContentBlock type="verse" label="Catecismo da Igreja Católica, pág. 397">
        "No dia do Sol, como é chamado, reúnem-se num mesmo lugar os habitantes, quer das cidades,
        quer dos campos. Leem-se, na medida em que o tempo permite, ora os comentários dos
        Apóstolos, ora os escritos dos Profetas. Depois, quando o leitor terminou, o que preside
        toma a palavra para aconselhar e exortar à imitação de tão sublimes ensinamentos. A seguir,
        nos colocamos todos de pé e elevamos nossas preces por nós mesmos e por todos os outros,
        onde quer que estejam, a fim de sermos de fato justos por nossa vida e por nossas ações,
        e fiéis aos mandamentos, para assim obtermos a salvação eterna.
        <br /><br />
        Quando as orações terminaram, nos saudamos uns aos outros com um beijo. Em seguida,
        leva-se àquele que preside aos irmãos um pão e um cálice de água e de vinho misturados.
        <br /><br />
        Ele os toma e faz subir louvor e glória ao Pai do universo, no nome do Filho e do Espírito
        Santo e rende graças longamente pelo fato de termos sido julgados dignos desses dons.
        <br /><br />
        Terminadas as orações e as ações de graça, todo povo presente aclama dizendo: Amém.
        <br /><br />
        Depois de o presidente ter feito a ação de graças e o povo ter respondido, os que entre
        nós se chamam diáconos distribuem a todos os que estão presentes pão, vinho e água
        'eucaristizados' e levam (também) aos ausentes."
      </ContentBlock>

      <h2>Outras Orientações na Missa</h2>
      <ul>
        <li>Se houver o Rito da Aspersão (<em>Asperges</em>), fazer o sinal da Cruz quando o
        padre aspergir água em sua direção.</li>
        <li>Se houver entrada da Bíblia, lecionário, velas ou imagens durante a missa, a
        assembleia deve permanecer de pé.</li>
        <li>Quando temos apenas celebração — e não missa — não haverá consagração das hóstias,
        então não existe a Oração Eucarística e não se canta o "Santo".</li>
        <li>Fazer o sinal da cruz antes de sair da igreja.</li>
      </ul>

      <h2>Dúvidas Comuns</h2>
      <ContentBlock type="tip" label="Jejum eucarístico">
        Devemos estar de <strong>jejum de pelo menos uma hora</strong> antes da comunhão. Permite-se
        água e remédios. Idosos e doentes estão isentos.
      </ContentBlock>
      <ContentBlock type="info" label="Posso comungar chegando atrasado?">
        O <em>Código de Direito Canônico</em> não define um momento exato de chegada. Alguns padres
        orientam que só se comungue chegando a tempo do Evangelho, mas isso não existe como regra
        na Igreja. O preceito diz que precisamos participar da missa todos os domingos.
      </ContentBlock>
      <ContentBlock type="info" label="O padre precisa distribuir a comunhão?">
        Sim. Mesmo que haja ministros em número suficiente, o padre deve distribuir a comunhão
        aos fiéis. Pode contar com o auxílio dos ministros, mas não deve abster-se.
      </ContentBlock>
      <ContentBlock type="info" label="O padre celebra missa nas férias?">
        Sim. Conforme o <em>Código de Direito Canônico</em>, o padre deve celebrar diariamente a
        Eucaristia, centro de sua vida e ministério. Pode realizar a missa sozinho, mesmo sem fiéis.
      </ContentBlock>
      <ContentBlock type="info" label="Celebração vale como missa?">
        Celebração não é e nunca será uma missa. Mas nas comunidades sem padre, os fiéis que não
        podem participar da missa em outro local podem participar da celebração e da Eucaristia.
        (CIC 2183)
      </ContentBlock>
      <ContentBlock type="info" label="A missa durante a semana substitui a dominical?">
        Não. Somente a missa no período da tarde de sábado substitui a obrigação do domingo.
        "Satisfaz ao preceito de participar da missa quem assiste à missa celebrada... na tarde do
        dia anterior." (CIC 2180)
      </ContentBlock>
      <ContentBlock type="info" label="Por que se incensa o altar?">
        Incensa-se o altar como sinal visível das adorações e súplicas a Deus, feitas por todos os
        santos que estão na terra ou na glória eterna.
      </ContentBlock>
      <ContentBlock type="info" label="Podemos trabalhar no domingo?">
        A instituição do dia do Senhor contribui para que todos desfrutem de repouso e lazer
        suficientes para cultivar sua vida familiar, cultural, social e religiosa. Quando costumes
        e responsabilidades exigem trabalho no domingo, cada um deve encontrar tempo suficiente para
        as demais necessidades. (CIC 2187)
      </ContentBlock>
      <ContentBlock type="warn" label="Pecado grave">
        Quem está consciente de um pecado grave deve receber o sacramento da Reconciliação{" "}
        <strong>antes</strong> de receber a Comunhão.
      </ContentBlock>
    </>
  );
}
