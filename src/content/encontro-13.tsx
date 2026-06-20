import Image from 'next/image';
import { EnhancedImage } from '@/components/EnhancedImage';
import { ContentBlock } from "@/components/ContentBlock";

export default function Encontro13() {
  return (
    <>
      <p>
        As promessas dos fiéis na Igreja Católica são compromissos feitos com Deus ou santos em
        troca de uma graça alcançada, podendo variar de penitências e orações a ações práticas.
      </p>

      <ContentBlock type="verse" label="Catecismo da Igreja Católica § 2101">
        "Em várias circunstâncias, o cristão é convidado a fazer promessas a Deus. Por devoção
        pessoal, o cristão pode também prometer a Ele este ou aquele ato, oração, esmola,
        peregrinação etc. A fidelidade às promessas feitas ao Senhor é uma manifestação do
        respeito devido à majestade divina e do amor para com o Deus fiel."
      </ContentBlock>

      <h2>Promessas na Bíblia</h2>

      <ContentBlock type="verse" label="Gênesis 28,20-22 — Jacó">
        "Se Deus for comigo, se ele me guardar durante essa viagem... então, o Senhor será o meu
        Deus... e pagarei o dízimo de tudo o que me derdes."
      </ContentBlock>

      <ContentBlock type="verse" label="1 Samuel 1,11 — Ana">
        "Se vos dignardes olhar para a aflição de vossa serva... se lhe derdes um filho varão, eu
        o consagrarei ao Senhor durante todos os dias de sua vida."
      </ContentBlock>

      <ContentBlock type="verse" label="Jonas 2,2-11">
        "Do fundo das entranhas do peixe, Jonas fez esta prece ao Senhor... Eu, porém, oferecerei
        um sacrifício com cânticos de louvor, e cumprirei os votos que fiz. Do Senhor vem a
        salvação. Então o Senhor ordenou ao peixe, e este vomitou Jonas na praia."
      </ContentBlock>

      <h2>Tipos de Promessas</h2>
      <ul>
        <li><strong>Devocionais:</strong> rezar novenas, terços, participar de devoções específicas</li>
        <li><strong>Penitenciais:</strong> jejum, sacrifícios físicos (não comer doces, não cortar o cabelo)</li>
        <li><strong>Assistenciais:</strong> doar bens aos pobres, obras de caridade</li>
        <li><strong>Práticas:</strong> vestir trajes do santo padroeiro, rezar número específico de orações</li>
      </ul>

      <ContentBlock type="warn" label="Observações importantes">
        <strong>Cumprimento:</strong> não se deve fazer promessas para que outro as cumpra<br />
        <strong>Intenção:</strong> as promessas devem ser expressão de amor e devoção, não "troca" com Deus<br />
        <strong>Bons motivos:</strong> faça apenas o que consegue cumprir, com bom propósito
      </ContentBlock>

      <h2>Jesus Mandou Pedir e com Insistência</h2>
      <ContentBlock type="verse" label="Lucas 11,9-10">
        "Pedi, e dar-se-vos-á; buscai, e achareis; batei e abrir-se-vos-á. Pois todo aquele que
        pede, recebe; aquele que procura, acha; e ao que bater, se lhe abrirá."
      </ContentBlock>

      <ContentBlock type="tip" label="E se não conseguir cumprir a promessa?">
        Procure um sacerdote e peça que troque a matéria da promessa. O Código Canônico prevê
        essa possibilidade: "o sacerdote fixará o valor de acordo com os meios de quem fizer o
        voto" (Lv 27,8).
      </ContentBlock>

      <h2>A Sala das Promessas — Basílica de Aparecida</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <EnhancedImage src="/imagens/encontro13/image1.webp" alt="Sala das Promessas" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
        <EnhancedImage src="/imagens/encontro13/image2.webp" alt="Ex-votos" width={280} height={200} style={{ borderRadius: "var(--radius)", objectFit: "cover" }} />
      </div>
      <p>
        As grandes igrejas católicas possuem <em>salas das promessas</em>, locais onde os fiéis
        depositam objetos em agradecimento pelas graças alcançadas. Na Basílica de Aparecida, há
        cerca de 70 mil fotografias em exposição.
      </p>
      <ContentBlock type="definition" label="Ex-votos">
        A palavra deriva da expressão <em>"ex-voto suscepto"</em>, que significa "por um voto
        alcançado" em latim. São objetos, fotos e cartas deixados como agradecimento pelas graças
        recebidas.
      </ContentBlock>

      <h2>As Promessas de Deus</h2>
      <ContentBlock type="verse" label="Marcos 10,28-30">
        "Ninguém há que tenha deixado casa ou irmãos, ou pai, ou mãe, ou filhos, ou terras por
        causa de mim e por causa do Evangelho que não receba, já neste século, cem vezes mais...
        e no século vindouro a vida eterna."
      </ContentBlock>

      <ContentBlock type="definition" label="A promessa do Crisma">
        "Renunciais a Satanás e a todas as suas obras e seduções?" — assim pergunta o bispo aos
        crismandos na renovação das promessas do batismo. A verdadeira renúncia se dá no dia a
        dia, quando renunciamos aos nossos pecados de estimação.
      </ContentBlock>

      <h2>A Dor Não Nega a Promessa</h2>
      <p>
        O Papa Leão XIV alertou sobre "a pretensão de que a alegria deve ser desprovida de feridas"
        ou "provações". Na catequese sobre a Ressurreição de Cristo, o papa disse que{" "}
        <strong>"a dor não é a negação da promessa"</strong>.
      </p>
      <p>
        O papa iniciou sua catequese com a imagem dos discípulos de Emaús, que "caminhavam tristes,
        pois esperavam um Messias que não passasse pela Cruz". Apesar de terem ouvido que o túmulo
        está vazio, eles "não conseguem sorrir". Mas Jesus "põe-se ao lado deles, ajudando-os
        pacientemente a compreender que a dor não é a negação da promessa, mas o caminho ao longo
        do qual Deus manifestou a medida do seu amor (cf. Lc 24,13-27)".
      </p>
      <ContentBlock type="verse" label="Papa Leão XIV">
        "Nenhuma queda é definitiva, nenhuma noite é eterna, nenhuma ferida está destinada a
        permanecer aberta para sempre. Por mais distantes, confusos ou indignos que nos possamos
        sentir, não há distância que possa extinguir a força infalível do amor de Deus. Sob as
        cinzas do desencanto e do cansaço, há sempre uma brasa viva, que só espera ser reavivada."
      </ContentBlock>
    </>
  );
}
