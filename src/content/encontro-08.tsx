import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro08() {
  return (
    <>
      <p>
        A palavra dízimo significa <strong>"a décima parte"</strong>. O dízimo é uma doação de um
        décimo de sua renda para o serviço de Deus. Desde a antiguidade, Deus ordenou a Seu povo
        que desse um décimo de tudo o que ganhasse de volta a Ele.
      </p>

      <ContentBlock type="definition" label="Definição da CNBB">
        "O dízimo é uma contribuição sistemática e periódica dos fiéis, por meio da qual cada
        comunidade assume, corresponsavelmente, sua sustentação e a da Igreja. Ele pressupõe
        pessoas evangelizadas e comprometidas com a evangelização."
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro8/image1.webp" alt="Dízimo" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>

      <h2>Citações Bíblicas</h2>

      <ContentBlock type="verse" label="Neemias 10,38">
        "Do mesmo modo, de levar aos sacerdotes, nas salas da casa de Deus, as primícias de nossos
        alimentos, nossas oferendas, assim como dos frutos de todas as árvores, do vinho e do
        azeite; e de entregar o dízimo de nosso solo aos levitas, que estavam encarregados de
        transportá-lo para todas as nossas aglomerações agrícolas."
      </ContentBlock>

      <ContentBlock type="verse" label="Tobias 1,6">
        "Dirigia-se ao templo do Senhor em Jerusalém, onde adorava o Senhor Deus de Israel,
        oferecendo fielmente as primícias e os dízimos de todos os seus bens."
      </ContentBlock>

      <ContentBlock type="verse" label="Malaquias 3,10">
        "Pagai integralmente os dízimos ao tesouro do templo para que haja alimento em minha casa.
        Fazei a experiência, diz o Senhor dos exércitos, e verei se não vos abro os reservatórios
        do céu e se não derramo a minha benção sobre vós muito além do necessário."
      </ContentBlock>

      <ContentBlock type="verse" label="2 Coríntios 9,7">
        "Cada um dê como dispôs em seu coração, sem pena nem constrangimento, pois Deus ama a
        quem dá com alegria."
      </ContentBlock>

      <ContentBlock type="verse" label="Filipenses 4,16-19">
        "Já por duas vezes mandastes para Tessalônica o que me era necessário. (...) Estou bem
        provido, depois que recebi de Epafrodito a vossa oferta: foi um suave perfume, um
        sacrifício que Deus aceita com agrado. Em recompensa, o meu Deus há de prover
        magnificamente a todas as vossas necessidades, segundo a sua glória, em Jesus Cristo."
      </ContentBlock>

      <ContentBlock type="verse" label="Provérbios 11,25">
        "A alma generosa será cumulada de bens, e o que largamente dá, largamente receberá."
      </ContentBlock>

      <h2>O Dízimo e os 10%</h2>
      <p>
        Muitos se questionam sobre a quantia dos 10%. O importante é se perguntar sobre a medida da
        própria gratidão. A gratidão não tem medida! Deus não gosta de nada forçado e nem de
        medidas mesquinhas.
      </p>

      <ContentBlock type="tip" label="Liberdade na doação">
        <strong>Você é quem decide.</strong> Não há obrigação de pagar exatamente 10%. Até nisso a
        Igreja nos deixa livres! Mas lembre-se: Deus sabe se estamos sendo generosos ou não.
      </ContentBlock>

      <ContentBlock type="tip" label="Fé na Providência Divina">
        Na Bíblia, Deus promete prover as necessidades materiais de quem paga o dízimo. Mesmo que
        a pessoa esteja em aperto financeiro, ela faz um sacrifício para ajudar os pobres e
        sustentar a Igreja (lembram da oferta da viúva?). A pessoa é fiel ao dízimo, confiando
        que o Senhor a ajudará.
      </ContentBlock>

      <h2>Os Cinco Mandamentos da Igreja</h2>
      <p>
        O Catecismo da Igreja Católica (§2041-2043) apresenta os cinco mandamentos da Igreja:
      </p>
      <ol>
        <li>Participar da missa inteira dos domingos e festas de guarda e abster-se de ocupações de trabalho.</li>
        <li>Confessar-se ao menos uma vez por ano.</li>
        <li>Receber o sacramento da Eucaristia ao menos pela Páscoa da Ressurreição.</li>
        <li>Jejuar e abster-se de carne, conforme manda a Santa Mãe Igreja.</li>
        <li><strong>Ajudar a Igreja em suas necessidades.</strong></li>
      </ol>
      <p>
        E acrescenta: "recorda aos fiéis que devem ir ao encontro das necessidades materiais da
        Igreja, cada um conforme as próprias possibilidades."
      </p>

      <h2>Quem Deve Ser Dizimista?</h2>
      <p>
        Todas as pessoas que participam da vida da Igreja e têm uma fonte de renda são convidadas
        a ser dizimistas. Menores de idade que trabalham e têm renda própria também são convidados.
        Crianças que não trabalham podem contribuir com ofertas livres.
      </p>

      <h2>Onde São Aplicados os Recursos?</h2>
      <p>
        Os recursos do dízimo são usados para: pagamento de funcionários, encargos sociais, energia
        elétrica, água, telefone, material de limpeza, manutenção das estruturas, despesas pastorais
        (eventos), formação, manutenção dos sacerdotes, material litúrgico (velas, flores, hóstias),
        partilha com a Arquidiocese, ações missionárias, caridade, etc.
      </p>

      <ContentBlock type="info">
        Os recursos financeiros provenientes das paróquias <strong>não pertencem ao pároco</strong>.
        O pároco não tem um percentual sobre o dízimo arrecadado. A transparência é um direito
        dos fiéis.
      </ContentBlock>

      <ContentBlock type="warn" label="Teologia da Prosperidade">
        Algumas pessoas pensam que devem pagar o dízimo para receber algo em troca. Na Igreja
        Católica, <strong>não é assim que ensinamos</strong>. O dízimo é expressão de gratidão e
        fidelidade, não um comércio com Deus.
      </ContentBlock>

      <h2>Dinâmica — A Nossa Importância como Igreja</h2>
      <p>
        Participantes ficam em círculo fazendo as bexigas se manterem no ar. Aos poucos, cada
        pessoa é retirada do círculo. Percebe-se como aumenta a dificuldade para os que restam.
      </p>
      <ContentBlock type="definition" label="Reflexão">
        A Igreja, assim como as bexigas, não pode se sustentar sozinha ou com poucas pessoas.
        Ela precisa de todos nós. Cada um tem um lugar especial na Igreja.
      </ContentBlock>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro8/image2.webp" alt="Transparência" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
    </>
  );
}
