export interface Questao {
  pergunta: string;
  opcoes: string[];
  respostaCorreta: number;
  dificuldade: "facil" | "media" | "dificil";
}

export const perguntasPorEncontro: Record<number, Questao[]> = {
  1: [
    // Fáceis
    {
      pergunta: "Quais são os três sacramentos da iniciação cristã?",
      opcoes: ["Batismo, Crisma e Eucaristia", "Batismo, Penitência e Eucaristia", "Crisma, Matrimônio e Ordem", "Batismo, Crisma e Unção dos Enfermos"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem é o ministro ordinário do sacramento da Crisma?",
      opcoes: ["O Catequista", "O Bispo", "O Padre", "O Padrinho"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual óleo é utilizado na unção da Crisma?",
      opcoes: ["Óleo dos Enfermos", "Óleo dos Catecúmenos", "Óleo do Crisma (Santo Crisma)", "Azeite comum"],
      respostaCorreta: 2,
      dificuldade: "facil"
    },
    {
      pergunta: "Em qual dia bíblico o Espírito Santo desceu plenamente sobre os Apóstolos?",
      opcoes: ["Natal", "Páscoa", "Pentecostes", "Epifania"],
      respostaCorreta: 2,
      dificuldade: "facil"
    },
    {
      pergunta: "O que a Crisma confirma no fiel?",
      opcoes: ["Apenas a frequência na igreja", "A graça do Batismo e o compromisso cristão", "A escolha de uma profissão", "O término dos estudos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "De acordo com o Catecismo, a recepção da Crisma é necessária para:",
      opcoes: ["A consumação da graça batismal", "Casar na Igreja", "Poder comungar na missa", "Ser ordenado padre"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual o gesto litúrgico que simboliza a transmissão do Espírito Santo pelos Apóstolos?",
      opcoes: ["A imposição das mãos", "O lava-pés", "A aspersão de água", "O abraço da paz"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Que tipo de marca espiritual a Crisma imprime na alma do fiel?",
      opcoes: ["Nenhuma marca permanente", "Um sinal temporário", "Um caráter espiritual indelével (permanente)", "Uma bênção que expira em 5 anos"],
      respostaCorreta: 2,
      dificuldade: "media"
    },
    {
      pergunta: "Qual é a principal missão de um cristão confirmado (crismado)?",
      opcoes: ["Apenas ler a Bíblia em casa", "Difundir e defender a fé por palavras e obras", "Assistir passivamente às missas", "Liderar toda a paróquia sozinho"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Com que idade máxima Jesus começou sua vida pública na Judeia?",
      opcoes: ["12 anos", "18 anos", "Aproximadamente 30 anos", "40 anos"],
      respostaCorreta: 2,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "O que significa dizer que a Crisma confere o caráter de 'soldado de Cristo'?",
      opcoes: ["Que o fiel deve se alistar no exército nacional", "Que ele está pronto para combater o erro e sofrer por amor a Cristo", "Que ele deve usar armadura física na missa", "Que ele tem direito de punir os outros"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual a composição tradicional do Óleo do Crisma consagrado pelo Bispo?",
      opcoes: ["Óleo mineral puro", "Azeite de oliva e bálsamo aromático", "Óleo de girassol com água benta", "Óleo de soja com mirra"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual destas passagens bíblicas é usada tradicionalmente para falar da unção do Espírito?",
      opcoes: ["Atos 8,17", "Gênesis 1,1", "Apocalipse 22,20", "Mateus 1,1"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Como o Sacramento da Confirmação era chamado nos primeiros séculos da Igreja?",
      opcoes: ["Primeira Eucaristia", "Lava-pés", "Imposição das mãos ou Consignação", "Bênção final"],
      respostaCorreta: 2,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quem pode ser padrinho ou madrinha de Crisma segundo o Direito Canônico?",
      opcoes: ["Qualquer pessoa de outra religião", "Um católico firme na fé, crismado e com vida condizente", "Apenas parentes de primeiro grau", "Crianças menores de 12 anos"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  2: [
    // Fáceis
    {
      pergunta: "O que é a Quaresma?",
      opcoes: ["O período de preparação de 40 dias para o Natal", "O período de preparação de 40 dias para a Páscoa", "A celebração do nascimento de Jesus", "A festa de Pentecostes"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Com qual celebração litúrgica se inicia a Quaresma?",
      opcoes: ["Domingo de Ramos", "Quarta-feira de Cinzas", "Sexta-feira Santa", "Quinta-feira Santa"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quais são os três pilares da Quaresma propostos pela Igreja?",
      opcoes: ["Oração, Jejum (Penitência) e Caridade", "Festa, Alegria e Dança", "Estudo, Trabalho e Descanso", "Canto, Viagem e Compras"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual é a cor litúrgica utilizada durante a Quaresma?",
      opcoes: ["Branca", "Verde", "Vermelha", "Roxa"],
      respostaCorreta: 3,
      dificuldade: "facil"
    },
    {
      pergunta: "Em qual dia relembramos a Paixão e Morte de Jesus Cristo?",
      opcoes: ["Quinta-feira Santa", "Sexta-feira Santa", "Sábado de Aleluia", "Domingo de Páscoa"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Por que o período da Quaresma dura exatamente 40 dias (sem contar os domingos)?",
      opcoes: ["Em alusão ao jejum de Jesus no deserto e outros fatos bíblicos de 40 dias/anos", "Porque é a duração exata do inverno", "Porque foi definido aleatoriamente no século X", "Pois representa as 40 horas que Jesus ficou sepultado"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual das alternativas abaixo NÃO é uma das Obras de Misericórdia Corporais?",
      opcoes: ["Dar bom conselho", "Dar de comer a quem tem fome", "Visitar os enfermos", "Enterrar os mortos"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O que a Quarta-feira de Cinzas nos recorda?",
      opcoes: ["Que somos pó e ao pó voltaremos, chamando à conversão", "Que devemos queimar ramos antigos para limpar a casa", "O nascimento de João Batista", "A ressurreição de Lázaro"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "No Brasil, qual campanha social a Igreja promove anualmente durante a Quaresma?",
      opcoes: ["Campanha do Agasalho", "Campanha da Fraternidade", "Dízimo Paroquial", "Missões da Amazônia"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "O que se celebra na Quinta-feira Santa na Missa da Ceia do Senhor?",
      opcoes: ["A morte na cruz", "A instituição da Eucaristia, o Sacerdócio e o Lava-pés", "A Ressurreição", "A descida do Espírito Santo"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quem passou 40 dias e 40 noites no Monte Sinai jejuando antes de receber as Tábuas da Lei?",
      opcoes: ["Moisés", "Elias", "Davi", "Abraão"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quais são os dias do chamado 'Tríduo Pascal'?",
      opcoes: ["Quarta, Quinta e Sexta-feira Santa", "Quinta-feira Santa (noite), Sexta-feira Santa e Sábado Santo", "Sexta, Sábado e Domingo de Páscoa", "Domingo de Ramos, Quinta e Sexta-feira"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "No Sábado Santo, durante a Vigília Pascal, qual elemento simboliza a luz de Cristo que ressuscitou?",
      opcoes: ["O Círio Pascal", "O Ramos bentos", "O Cálice de Ouro", "A Cruz de madeira"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual papa escreveu que a penitência quaresmal deve nos ajudar a criar novos bons hábitos ou afastar hábitos ruins?",
      opcoes: ["Bento XVI", "Papa Francisco", "João Paulo II", "João XXIII"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quantos anos os Hebreus caminharam no deserto até chegar à Terra Prometida?",
      opcoes: ["10 anos", "40 anos", "7 anos", "100 anos"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  3: [
    // Fáceis
    {
      pergunta: "Qual celebração é considerada a fonte e o ápice de toda a vida cristã?",
      opcoes: ["A Santa Missa (Eucaristia)", "O Batismo", "O Casamento", "A Procissão"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Quais são as duas partes principais da Santa Missa?",
      opcoes: ["Entrada e Saída", "Liturgia da Palavra e Liturgia Eucarística", "Canto e Silêncio", "Homilia e Ofertório"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem consagrou o pão e o vinho pela primeira vez, instituindo a Eucaristia?",
      opcoes: ["São Pedro", "Jesus Cristo", "Moisés", "São Paulo"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Em qual momento da Missa o pão e o vinho se tornam Corpo e Sangue de Jesus?",
      opcoes: ["Na Homilia", "Na Consagração (Oração Eucarística)", "Nos Ritos Finais", "No Canto de Entrada"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "O que a assembleia responde após a proclamação da Palavra de Deus (Leituras)?",
      opcoes: ["Amém", "Graças a Deus", "Senhor, tende piedade", "Glória a vós, Senhor"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "O que significa o termo 'Transubstanciação' na Eucaristia?",
      opcoes: ["A mudança simbólica da fé", "A transformação real de toda a substância do pão e do vinho no Corpo e Sangue de Cristo", "A união física de Jesus com o padre", "Um mero memorial sem alteração real"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Quem escreveu o relato das primeiras missas no Século II, detalhando a estrutura que mantemos hoje?",
      opcoes: ["São Justino Mártir", "São Pedro", "Santo Agostinho", "São Tomás de Aquino"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual oração rezamos na Missa que resume as verdades da nossa fé católica?",
      opcoes: ["Pai Nosso", "Credo (Profissão de Fé)", "Glória ao Pai", "Ave Maria"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual das seguintes respostas damos à proclamação do Evangelho pelo Padre?",
      opcoes: ["Graças a Deus", "Glória a vós, Senhor", "Palavra da Salvação", "Senhor, escutai a nossa prece"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Substituir a missa de domingo por uma missa de dia de semana por mera conveniência é:",
      opcoes: ["Sempre permitido e equivalente", "Incorreto, pois o domingo é o Dia do Senhor e dia de preceito", "Permitido apenas se comungar duas vezes", "Apenas aconselhável"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quais são as quatro partes em que a Missa se subdivide detalhadamente?",
      opcoes: ["Ritos Iniciais, Liturgia da Palavra, Liturgia Eucarística e Ritos Finais", "Acolhida, Canto, Oração e Despedida", "Leituras, Homilia, Pai Nosso e Comunhão", "Glória, Credo, Ofertório e Bênção"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual oração na Liturgia Eucarística invoca o Espírito Santo para santificar as oferendas do pão e do vinho?",
      opcoes: ["Epiclese", "Doxologia", "Pai Nosso", "Prefácio"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Segundo a orientação litúrgica, o que o fiel deve fazer se chegar após o Evangelho no domingo?",
      opcoes: ["Ir embora imediatamente", "Participar com devoção, mas ciente de que não cumpriu plenamente o preceito dominical", "Apenas rezar em silêncio", "Assistir a duas missas seguidas"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual é o principal sentido do Ofertório na Missa?",
      opcoes: ["Apenas recolher o dinheiro da coleta", "Apresentar a Deus o pão, o vinho e nossas vidas para serem transformados", "Dar um intervalo para os cantores", "Pedir bênçãos materiais"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Em que língua foi celebrada a Última Ceia original por Jesus e os Apóstolos?",
      opcoes: ["Aramaico/Hebraico", "Latim", "Grego antigo", "Português"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  4: [
    // Fáceis
    {
      pergunta: "O que é Liturgia?",
      opcoes: ["O serviço público oficial da Igreja para celebrar nossa fé", "Um livro de cantos religiosos", "A reunião administrativa da paróquia", "A decoração do altar da igreja"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Quando se inicia o Ano Litúrgico da Igreja Católica?",
      opcoes: ["No dia 1º de Janeiro", "No primeiro Domingo do Advento", "Na Quarta-feira de Cinzas", "No Domingo de Páscoa"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual cor litúrgica representa o Tempo Comum e simboliza a esperança?",
      opcoes: ["Branca", "Roxa", "Verde", "Vermelha"],
      respostaCorreta: 2,
      dificuldade: "facil"
    },
    {
      pergunta: "Quantos anos compõem o ciclo de leituras dominicais da Igreja?",
      opcoes: ["1 ano", "3 anos (Anos A, B e C)", "5 anos", "7 anos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual cor litúrgica é usada em festas de mártires e no Domingo de Ramos?",
      opcoes: ["Roxa", "Vermelha", "Verde", "Rosa"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Como é definida a data do Domingo de Páscoa a cada ano?",
      opcoes: ["Fixada em 25 de abril", "O primeiro domingo após a primeira lua cheia do outono (hemisfério sul) / primavera (hemisfério norte)", "Pelo Bispo local no início do ano", "Coincidindo sempre com o feriado civil de Tiradentes"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Durante o Ano A, qual Evangelho é lido predominantemente nos domingos?",
      opcoes: ["São Mateus", "São Marcos", "São Lucas", "São João"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual das seguintes cores litúrgicas simboliza alegria e pode ser usada no 3º Domingo do Advento e 4º da Quaresma?",
      opcoes: ["Branca", "Rosa", "Preta", "Dourada"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual é o centro de todo o Ano Litúrgico Católico?",
      opcoes: ["O Natal", "O Tríduo Pascal e a Ressurreição", "A festa de Pentecostes", "O Corpus Christi"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "O que celebramos durante o 'Tempo Comum' na liturgia?",
      opcoes: ["A expectativa do nascimento", "A caminhada com Jesus, seus ensinamentos e milagres no dia a dia", "A Paixão de Cristo", "Apenas a vida dos Santos do mês"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Qual concílio ecumênico promoveu uma grande reforma na liturgia, permitindo a missa nas línguas locais?",
      opcoes: ["Concílio de Trento", "Concílio Vaticano II", "Concílio de Niceia", "Concílio de Constantinopla"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "No Ano B, qual Evangelho é a fonte principal das leituras litúrgicas?",
      opcoes: ["São Mateus", "São Marcos", "São Lucas", "São João"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual o significado da cor Vermelha na liturgia da Igreja?",
      opcoes: ["Penitência e preparação", "Fogo do Espírito Santo e o sangue do martírio", "Alegria e glória", "Esperança e vida"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Em qual época do ano litúrgico a cor branca é usada continuamente?",
      opcoes: ["Tempo Comum", "Advento e Quaresma", "Tempo do Natal e Tempo Pascal", "Somente nos dias de Finados"],
      respostaCorreta: 2,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quais livros litúrgicos contêm, respectivamente, as Leituras e as Orações do Altar?",
      opcoes: ["Bíblia e Hinário", "Lecionário e Missal Romano", "Catecismo e Ritual de Sacramentos", "Evangeliário e Saltério"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  5: [
    // Fáceis
    {
      pergunta: "De quem é a iniciativa de nos conceder a Fé?",
      opcoes: ["De nós mesmos, por esforço próprio", "De Deus, pois a Fé é um dom divino", "Dos nossos pais apenas", "Da escola onde estudamos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Jesus disse que se tivéssemos fé do tamanho de uma semente de ____ moveríamos montanhas.",
      opcoes: ["Melancia", "Mostarda", "Feijão", "Abóbora"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem é considerado o 'Pai da Fé' no Antigo Testamento?",
      opcoes: ["Moisés", "Abraão", "Davi", "Noé"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Como a fé sem obras é descrita na Carta de São Tiago?",
      opcoes: ["Forte", "Morta", "Incompleta mas salva", "Desnecessária"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual oração diária nos ajuda a manter a conexão direta com Deus?",
      opcoes: ["Conversar com amigos", "A Oração", "Ler notícias", "Dormir"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Qual a definição teológica de Fé apresentada na Carta aos Hebreus (Hb 11,1)?",
      opcoes: ["Uma vaga esperança de que as coisas melhorem", "A certeza de coisas que se esperam e a convicção de fatos que não se veem", "Um sentimento emocional forte passageiro", "Seguir regras sem questionar"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Quem é o modelo perfeito de fé e obediência total à vontade de Deus no Novo Testamento?",
      opcoes: ["Maria, Mãe de Jesus", "São Pedro", "São Tomé", "Maria Madalena"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Como podemos fortalecer a nossa fé no cotidiano?",
      opcoes: ["Pela oração, leitura da Palavra e recepção dos Sacramentos", "Apenas assistindo televisão", "Evitando falar sobre religião", "Comprando artigos religiosos caros"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "De acordo com Tiago 2, o que os demônios fazem em relação a Deus?",
      opcoes: ["Eles amam a Deus", "Eles creem e tremem, mas não obedecem nem praticam o bem", "Eles não acreditam em Deus", "Eles controlam a Igreja"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual sacramento nos concede a primeira infusão da fé teologal?",
      opcoes: ["Crisma", "Batismo", "Eucaristia", "Ordem"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quais são as três chamadas 'Virtudes Teologais' infundidas por Deus na alma?",
      opcoes: ["Justiça, Prudência e Temperança", "Fé, Esperança e Caridade", "Pobreza, Castidade e Obediência", "Sabedoria, Conselho e Piedade"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual Papa escreveu a encíclica 'Lumen Fidei' (A Luz da Fé), iniciada por Bento XVI?",
      opcoes: ["Papa Francisco", "João Paulo II", "Paulo VI", "João XXIII"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que a Igreja ensina sobre a relação entre Fé e Razão?",
      opcoes: ["Que são inimigas e se contradizem", "Que são como duas asas pelas quais o espírito humano se eleva para a verdade", "Que a razão deve ser totalmente descartada na fé", "Que a fé é inferior à ciência"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual o nome da heresia que nega que a salvação requer a graça de Deus e a fé, confiando apenas no esforço humano?",
      opcoes: ["Pelagianismo", "Arianismo", "Gnosticismo", "Protestantismo"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que significa 'crer com o intelecto' no assentimento da fé?",
      opcoes: ["Um sentimento cego", "Acolher livremente a verdade revelada por Deus, iluminado pelo Espírito Santo", "Apenas decorar respostas", "Ter provas científicas completas de tudo"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  6: [
    // Fáceis
    {
      pergunta: "Quem é Maria?",
      opcoes: ["Uma santa comum", "A Mãe de Jesus Cristo e nossa Mãe", "A esposa de São Pedro", "Uma profetisa do Antigo Testamento"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Onde Jesus realizou seu primeiro milagre a pedido de Maria?",
      opcoes: ["Nas bodas de Caná", "No rio Jordão", "Em Jerusalém", "No mar da Galileia"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual anjo anunciou a Maria que ela seria a Mãe do Salvador?",
      opcoes: ["Miguel", "Gabriel", "Rafael", "Uriel"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual oração mariana tradicional é composta pela meditação dos mistérios da vida de Jesus?",
      opcoes: ["Pai Nosso", "O Santo Terço (Rosário)", "Creio", "Salve Rainha"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Como chamamos a visita de Maria à sua prima Isabel?",
      opcoes: ["Anunciação", "Visitação", "Assunção", "Purificação"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "O que celebramos no dogma da Imaculada Conceição?",
      opcoes: ["Que Maria concebeu Jesus por obra do Espírito Santo", "Que Maria foi preservada do pecado original desde o primeiro instante de sua concepção", "A Assunção de Maria ao céu", "A virgindade perpétua"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual é o termo em grego definido no Concílio de Éfeso para expressar que Maria é a Mãe de Deus?",
      opcoes: ["Theotokos", "Christotokos", "Kecharitomene", "Panagia"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O que a Igreja Católica ensina sobre o fim da vida terrena de Maria?",
      opcoes: ["Que ela foi assunta ao céu em corpo e alma", "Que ela permaneceu sepultada em Jerusalém", "Que ela morreu em Roma", "Que ela virou um anjo no céu"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Nas bodas de Caná, quais foram as últimas palavras de Maria registradas na Bíblia?",
      opcoes: ["'Eles não têm mais vinho'", "'Fazei tudo o que Ele vos disser'", "'Eis aqui a serva do Senhor'", "'Onde está meu filho?'"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual das alternativas abaixo NÃO é um Dogma Mariano?",
      opcoes: ["Maternidade Divina", "Imaculada Conceição", "Aparência de Fátima", "Virgindade Perpétua"],
      respostaCorreta: 2,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Em qual ano e por qual Papa foi proclamado o Dogma da Assunção de Maria?",
      opcoes: ["1854 por Pio IX", "1950 por Pio XII", "1965 por Paulo VI", "2000 por João Paulo II"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "A palavra 'Kecharitomene' dita pelo anjo Gabriel a Maria (Lc 1,28) significa:",
      opcoes: ["Cheia de graça / agraciada de forma permanente por Deus", "Mulher abençoada temporariamente", "Mãe carinhosa", "Jovem de Nazaré"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O Rosário completo é composto tradicionalmente por quantos mistérios em sua totalidade?",
      opcoes: ["15 mistérios originais + 5 mistérios luminosos adicionados por São João Paulo II", "Apenas 10 mistérios", "50 mistérios", "12 mistérios"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual a diferença teológica entre a adoração devida a Deus e a veneração prestada a Maria?",
      opcoes: ["Nenhuma, adoramos Maria e Deus igualmente", "Adoração (Latria) é devida somente a Deus; veneração especial (Hiperdulia) é prestada a Maria", "Veneração simples (Dulia) é para Maria e Hiperdulia para os Santos", "Adoramos Maria e veneramos Jesus"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Em qual concílio foi reafirmado o dogma da Virgindade Perpétua de Maria?",
      opcoes: ["Concílio de Constantinopla II (553)", "Concílio Vaticano I", "Concílio de Trento", "Concílio de Niceia I"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  7: [
    // Fáceis
    {
      pergunta: "Quantos são os Sacramentos da Igreja Católica?",
      opcoes: ["3 sacramentos", "7 sacramentos", "10 sacramentos", "5 sacramentos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual é o primeiro sacramento que recebemos, abrindo a porta para os outros?",
      opcoes: ["Crisma", "Eucaristia", "Batismo", "Confissão"],
      respostaCorreta: 2,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual sacramento confere o perdão dos pecados cometidos após o Batismo?",
      opcoes: ["Unção dos Enfermos", "Penitência (Confissão/Reconciliação)", "Matrimônio", "Ordem"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem instituiu todos os 7 sacramentos da Igreja?",
      opcoes: ["Jesus Cristo", "Os Apóstolos", "Os Bispos locais", "O Papa Francisco"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual sacramento une um homem e uma mulher em uma aliança de amor abençoada por Deus?",
      opcoes: ["Ordem", "Matrimônio", "Crisma", "Unção dos Enfermos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Os sacramentos dividem-se em três grupos. Quais são?",
      opcoes: ["Iniciação Cristã, Cura, e Serviço da Comunhão (Missão)", "Principais, Secundários e Especiais", "De Água, de Óleo e de Fogo", "Infantis, Juvenis e Adultos"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Quais são os dois sacramentos conhecidos como 'Sacramentos de Cura'?",
      opcoes: ["Batismo e Crisma", "Penitência e Unção dos Enfermos", "Ordem e Matrimônio", "Eucaristia e Penitência"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Para se confessar validamente, o que é essencial além de dizer os pecados?",
      opcoes: ["Pagar uma taxa", "Ter arrependimento sincero (contrição) e firme propósito de não pecar mais", "Ter memorizado o catecismo", "Estar em jejum completo"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual é o sacramento do serviço por meio do qual homens são consagrados para o ministério pastoral?",
      opcoes: ["Matrimônio", "Ordem (Diaconato, Presbiterato, Episcopado)", "Crisma", "Confissão"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual o preceito da Igreja em relação à Confissão?",
      opcoes: ["Confessar-se toda semana", "Confessar-se ao menos uma vez por ano e sempre que houver pecado grave", "Confessar-se apenas antes de casar", "A confissão é opcional e nunca obrigatória"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Dos 7 sacramentos, quais imprimem caráter espiritual indelével e não podem ser repetidos?",
      opcoes: ["Batismo, Crisma e Ordem", "Batismo, Eucaristia e Confissão", "Crisma, Eucaristia e Unção dos Enfermos", "Matrimônio, Ordem e Confissão"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Segundo o Catecismo, qual é a matéria e a forma essencial do Sacramento do Batismo?",
      opcoes: ["Água natural; e as palavras 'Eu te batizo em nome do Pai, do Filho e do Espírito Santo'", "Óleo sagrado; e a oração do Pai Nosso", "Sal abençoado; e a bênção do padrinho", "Vela acesa; e o Credo"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O pecado grave (mortal) que nos separa totalmente da amizade com Deus requer três condições:",
      opcoes: ["Matéria grave, pleno conhecimento e pleno consentimento", "Pensamento ruim, falar alto e não ir à missa", "Ser cometido na sexta-feira, ser contra a família e sem querer", "Esquecimento, raiva passageira e fofoca leve"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "A Unção dos Enfermos é destinada para:",
      opcoes: ["Qualquer dor leve ou cansaço", "Fiéis que sofrem de doença grave ou velhice que os coloque em perigo de morte", "Apenas pessoas que já morreram", "Substituir a medicina física"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quem pode batizar em caso de extrema necessidade ou perigo iminente de morte?",
      opcoes: ["Somente o Papa", "Apenas um padre ou diácono", "Qualquer pessoa, desde que utilize água natural e tenha a intenção de fazer o que a Igreja faz", "Ninguém fora os ministros ordenados"],
      respostaCorreta: 2,
      dificuldade: "dificil"
    }
  ],
  8: [
    // Fáceis
    {
      pergunta: "O que representa o Dízimo na Igreja Católica?",
      opcoes: ["Um imposto civil obrigatório", "Uma devolução a Deus, sinal de gratidão e corresponsabilidade com a comunidade", "Uma compra de bênçãos", "Uma doação de roupas antigas"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Historicamente, o dízimo corresponde à ____ parte dos rendimentos ofertada a Deus.",
      opcoes: ["Metade (50%)", "Décima (10%)", "Centésima (1%)", "Terça (33%)"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem deve participar do Dízimo na paróquia?",
      opcoes: ["Apenas os ricos", "Todos os paroquianos que possuem renda, segundo suas possibilidades e generosidade", "Apenas os padres e catequistas", "Somente os idosos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "O dízimo ajuda a manter qual das seguintes dimensões da Igreja?",
      opcoes: ["Templos físicos, sustento do clero e obras de caridade", "Viagens turísticas dos bispos", "Empresas privadas", "Candidaturas políticas"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual livro da Bíblia diz que Deus ama a quem dá com alegria?",
      opcoes: ["Gênesis", "2 Coríntios (2Cor 9,7)", "Apocalipse", "Levítico"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Quais são as dimensões pastorais em que os recursos do dízimo são aplicados na Igreja?",
      opcoes: ["Dimensões Religiosa/Eclesial, Social (Caridade) e Missionária", "Dimensões Política, Comercial e Turística", "Apenas salários de músicos", "Apenas luz e água da paróquia"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O dízimo diferencia-se da oferta espontânea da missa porque o dízimo é:",
      opcoes: ["Um compromisso mensal e sistemático com a sustentação da comunidade", "Muito mais caro e obrigatório por lei civil", "Entregue apenas em dinheiro de papel", "Destinado apenas ao Bispo pessoalmente"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual é o Quinto Mandamento da Igreja Católica?",
      opcoes: ["Não matar", "Ajudar a Igreja em suas necessidades (pagar o dízimo segundo o costume)", "Ir à missa no domingo", "Casar sob as bênçãos da Igreja"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Em qual passagem profética do Antigo Testamento Deus convida a trazer os dízimos e provar Sua abundância?",
      opcoes: ["Malaquias 3,10", "Salmo 23", "Gênesis 3,1", "Jeremias 29,11"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "A oferta que a viúva pobre depositou no templo foi elogiada por Jesus porque:",
      opcoes: ["Era uma quantia de ouro muito grande", "Ela ofertou de sua indigência, tudo o que possuía para viver", "Ela fez muito barulho ao doar", "O dinheiro era importado"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Qual o ensinamento da Igreja sobre o valor exato a ser pago no Dízimo atualmente?",
      opcoes: ["É obrigatório dar exatamente 10% do salário líquido sob pena de excomunhão", "A Igreja propõe o valor histórico de 10%, mas acolhe a contribuição livre, proporcional e consciente de cada fiel", "A contribuição máxima permitida é de 5%", "Não se deve dar dízimo, apenas ofertas de missa"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes passagens do Antigo Testamento narra a primeira menção ao dízimo, quando Abraão entrega o dízimo ao sacerdote Melquisedeque?",
      opcoes: ["Gênesis 14,20", "Êxodo 20,1", "Números 6,24", "Deuteronômio 5,1"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que a dimensão Social/Caritativa do Dízimo financia prioritariamente?",
      opcoes: ["Obras de assistência social da paróquia, socorro a famílias necessitadas e vicentinos", "A reforma cosmética do presbitério", "As passagens de avião para os missionários", "Apenas a compra de computadores de escritório"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Como a Igreja justifica a necessidade teológica do sustento do clero por meio do Dízimo?",
      opcoes: ["Pelo ensinamento de Jesus de que 'o trabalhador tem direito ao seu sustento' (Mt 10,10)", "Pela lei de impostos estatais de Roma", "Porque os padres não têm permissão para fazer nenhuma outra tarefa humana", "Porque eles pagam aluguel especial"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Em qual concílio a Igreja primitiva organizou formalmente a prática do dízimo na Idade Média?",
      opcoes: ["Concílio de Mâcon (585)", "Concílio de Trento", "Concílio Vaticano II", "Concílio de Niceia"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  9: [
    // Fáceis
    {
      pergunta: "O que significa a palavra 'Vocação'?",
      opcoes: ["Um emprego lucrativo", "Um chamado de Deus para a nossa vida", "Uma obrigação escolar", "Um traço de personalidade herdado"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual mês é celebrado na Igreja no Brasil como o Mês Vocacional?",
      opcoes: ["Maio", "Agosto", "Outubro", "Dezembro"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quantas são as vocações principais reconhecidas pela Igreja?",
      opcoes: ["2 vocações", "4 vocações (Matrimônio, Sacerdócio/Ordenada, Religiosa/Consagrada e Leiga)", "10 vocações", "Nenhuma"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem chama os jovens para segui-Lo e servir à Sua vinha?",
      opcoes: ["Apenas os pais", "Jesus Cristo (Deus)", "O prefeito da cidade", "O diretor da escola"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual vocação é assumida por freiras e monges que vivem em mosteiros?",
      opcoes: ["Vida Consagrada/Religiosa", "Matrimônio", "Sacerdócio", "Vida Leiga Solteira"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "O que celebramos no primeiro domingo do Mês Vocacional (Agosto)?",
      opcoes: ["Vocação Matrimonial", "Vocação dos Ministérios Ordenados (Sacerdotal)", "Vocação Religiosa", "Vocação Leiga"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual é a vocação comum a todos os batizados, que fundamenta qualquer outro chamado específico?",
      opcoes: ["Vocação à santidade e ao amor", "Vocação a ser Papa", "Vocação ao celibato obrigatório", "Vocação à riqueza material"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Como chamamos o processo de escuta e discernimento do próprio chamado de Deus?",
      opcoes: ["Seminário", "Discernimento Vocacional", "Retiro de silêncio", "Catequese final"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "No contexto da paróquia, o que são as 'Pastorais'?",
      opcoes: ["Campos com ovelhas físicas", "Setores de serviço e evangelização integrados por leigos e clérigos", "Aulas exclusivas para padres", "Reuniões secretas dos bispos"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "A vocação do leigo consiste essencialmente em:",
      opcoes: ["Trabalhar o tempo todo dentro da igreja física", "Consagrar o mundo a Deus no trabalho, na família e na sociedade", "Substituir o padre na missa de preceito", "Apenas rezar passivamente sem agir"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quais são os conselhos evangélicos assumidos pelos religiosos nos votos de profissão?",
      opcoes: ["Justiça, Paz e Verdade", "Pobreza, Castidade e Obediência", "Estudo, Oração e Silêncio", "Trabalho, Lazer e Caridade"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes pastorais lida diretamente com a acolhida e preparação dos noivos para o casamento?",
      opcoes: ["Pastoral da Saúde", "Pastoral Familiar", "Pastoral da Juventude", "Pastoral da Criança"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que caracteriza a chamada 'Vocação Leiga Celibatária' no mundo?",
      opcoes: ["Uma incapacidade de se casar por falta de opções", "O compromisso voluntário de viver solteiro para se dedicar integralmente ao Reino de Deus e ao serviço aos outros", "Viver como monge dentro de casa sem trabalhar", "Uma punição eclesiástica"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual passagem evangélica retrata o chamado dos primeiros discípulos ('Segui-me, e eu farei de vós pescadores de homens')?",
      opcoes: ["Mateus 4,19", "Lucas 1,38", "João 19,30", "Gênesis 12,1"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "A instituição das pastorais na estrutura paroquial contemporânea foi fortemente impulsionada por qual documento eclesial?",
      opcoes: ["Apostolicam Actuositatem (Decreto sobre o Apostolado dos Leigos)", "Missal Romano", "Syllabus de Pio IX", "Rerum Novarum"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  10: [
    // Fáceis
    {
      pergunta: "Quantos livros compõem a Bíblia Católica completa?",
      opcoes: ["66 livros", "73 livros", "46 livros", "27 livros"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quais são as duas grandes partes em que a Bíblia é dividida?",
      opcoes: ["Antigo e Novo Testamento", "Torá e Apocalipse", "Livros Históricos e Proféticos", "Gênesis e Apocalipse"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem é o verdadeiro autor principal da Sagrada Escritura?",
      opcoes: ["São Pedro", "Deus (por inspiração do Espírito Santo)", "Moisés", "São Jerônimo"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual é o primeiro livro da Bíblia, que narra a criação do mundo?",
      opcoes: ["Êxodo", "Gênesis", "Mateus", "Apocalipse"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quantos são os Evangelhos no Novo Testamento?",
      opcoes: ["3 evangelhos", "4 evangelhos (Mateus, Marcos, Lucas e João)", "12 evangelhos", "7 evangelhos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Quantos livros compõem o Antigo Testamento na Bíblia Católica?",
      opcoes: ["39 livros", "46 livros", "27 livros", "50 livros"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Quantos livros compõem o Novo Testamento?",
      opcoes: ["39 livros", "27 livros", "46 livros", "21 livros"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Quem traduziu a Bíblia inteira para o Latim no Século IV (a famosa versão Vulgata)?",
      opcoes: ["Santo Agostinho", "São Jerônimo", "São Gregório", "São Bento"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Quais foram as três línguas originais em que os livros bíblicos foram escritos?",
      opcoes: ["Hebraico, Aramaico e Grego", "Latim, Italiano e Grego", "Hebraico, Latim e Espanhol", "Árabe, Grego e Aramaico"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual a diferença numérica de livros entre a Bíblia Católica e a Bíblia Protestante?",
      opcoes: ["A Bíblia Católica tem 7 livros a mais no Antigo Testamento", "A Bíblia Católica tem 7 livros a menos", "Não há diferença de quantidade", "A Bíblia Protestante tem 27 livros a mais"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quais são os 7 livros deuterocanônicos presentes na Bíblia Católica e ausentes na Protestante?",
      opcoes: ["Tobias, Judite, Sabedoria, Eclesiástico, Baruc, 1 e 2 Macabeus (e trechos de Ester e Daniel)", "Gênesis, Êxodo, Levítico, Números, Deuteronômio, Josué e Juízes", "Romanos, Coríntios, Gálatas, Efésios, Filipenses, Colossenses e Hebreus", "Apocalipse, Mateus, Marcos, Lucas, João, Atos e Tiago"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que a Igreja entina sobre a Inerrância Bíblica?",
      opcoes: ["Que a Bíblia não erra em fatos científicos ou matemáticos modernos", "Que os livros da Escritura ensinam com certeza, fidelidade e sem erro a verdade que Deus quis consignar para nossa salvação", "Que a Bíblia tem contradições irreconciliáveis de fé", "Que ela só é verdadeira quando interpretada individualmente"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Ao longo de aproximadamente quantos anos a Bíblia foi escrita na história humana?",
      opcoes: ["100 anos", "Cerca de 1.600 anos", "5.000 anos", "10 anos"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "A palavra grega 'Bíblia' é o plural de 'biblion', que significa originalmente:",
      opcoes: ["Coleção de pequenos livros (rolos)", "Palavra sagrada", "História de Israel", "Doutrina"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual constituição dogmática do Concílio Vaticano II trata especificamente sobre a Revelação Divina e a Bíblia?",
      opcoes: ["Lumen Gentium", "Dei Verbum", "Sacrosanctum Concilium", "Gaudium et Spes"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  11: [
    // Fáceis
    {
      pergunta: "O que é uma Parábola?",
      opcoes: ["Um poema romântico", "Uma comparação ou história simples do cotidiano usada por Jesus para ensinar verdades do Reino de Deus", "Uma regra ou lei civil estrita", "Uma mentira com final feliz"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem ajudou o homem assaltado e ferido na Parábola do Bom Samaritano?",
      opcoes: ["O Sacerdote", "O Levita", "O Samaritano", "O Soldado"],
      respostaCorreta: 2,
      dificuldade: "facil"
    },
    {
      pergunta: "Na Parábola do Filho Pródigo, como o pai recebe o filho que gastou toda a herança?",
      opcoes: ["Com raiva e punição severa", "Com um abraço, misericórdia e uma grande festa", "Exigindo que ele pagasse o que devia antes de entrar", "Ignorando-o completamente"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Na Parábola do Semeador, quais sementes crescem e dão frutos abundantes?",
      opcoes: ["As que caíram à beira do caminho", "As que caíram em terra boa", "As que caíram entre espinhos", "As que caíram em solo rochoso"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Na Parábola da Ovelha Perdida, o que o pastor faz?",
      opcoes: ["Deixa as 99 seguras e vai em busca da única ovelha que se perdeu", "Abandona todas as ovelhas", "Compra outra ovelha no mercado", "Fica chorando sem fazer nada"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Na Parábola do Bom Samaritano, quais duas figuras religiosas passaram pelo homem ferido e não o ajudaram?",
      opcoes: ["Um sacerdote e um levita", "Um fariseu e um escriba", "Um apóstolo e um profeta", "Um cobrador de impostos e um pastor"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Na Parábola do Filho Pródigo, qual a atitude do irmão mais velho que sempre ficou com o pai?",
      opcoes: ["Fica feliz e abraça o irmão", "Sente ciúme e raiva, recusando-se a entrar na festa", "Foge de casa no dia seguinte", "Pede desculpas ao pai"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "O que representa o 'fermento' na parábola onde Jesus compara o Reino dos Céus ao fermento que a mulher esconde na massa?",
      opcoes: ["A corrupção do pecado", "A força discreta mas transformadora da graça de Deus que atua de dentro para fora", "A necessidade de cozinhar pão sem fermento", "A inflação econômica da época"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual o ensinamento central da Parábola do Credor Incompassível (que foi perdoado de uma grande dívida mas não perdoou o seu companheiro)?",
      opcoes: ["Que devemos guardar dinheiro", "Que Deus não perdoa ninguém", "Que devemos perdoar de coração aos nossos irmãos, assim como Deus nos perdoa", "Que a lei romana era justa"],
      respostaCorreta: 2,
      dificuldade: "media"
    },
    {
      pergunta: "Na Parábola do Semeador, o que representam os 'espinhos'?",
      opcoes: ["As preocupações mundanas e o engano das riquezas que sufocam a Palavra", "As perseguições físicas", "A falta de inteligência do ouvinte", "A má tradução da Bíblia"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Por que Jesus frequentemente ensinava por meio de parábolas, segundo Mateus 13,10-15?",
      opcoes: ["Para que somente os humildes de coração compreendessem, revelando os mistérios do Reino aos discípulos e ocultando-os dos orgulhosos", "Porque Ele não sabia falar em termos teológicos mais profundos", "Para confundir seus próprios apóstolos", "Porque era a moda literária grega"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Na Parábola do Joio e do Trigo, por que o dono do campo não permite arrancar o joio imediatamente?",
      opcoes: ["Porque ele queria colher joio para comer", "Para evitar que, ao arrancar o joio, se arrancasse também o trigo com ele; ambos devem crescer juntos até a colheita (fim do mundo)", "Porque ele tinha preguiça", "Porque o joio era valioso"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Na Parábola dos Trabalhadores da Vinha, por que os que trabalharam o dia todo reclamam com o proprietário?",
      opcoes: ["Porque receberam menos do que o combinado", "Porque o dono pagou o mesmo valor (um denário) aos que trabalharam apenas uma hora", "Porque não receberam comida", "Porque a vinha era muito íngreme"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Em qual Evangelho encontramos a maioria das parábolas de misericórdia (Filho Pródigo, Ovelha Perdida, Dracma Perdida)?",
      opcoes: ["São Mateus", "São Marcos", "São Lucas", "São João"],
      respostaCorreta: 2,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual o significado da Parábola da Pérola de Grande Valor (ou do Tesouro Escondido)?",
      opcoes: ["Que devemos acumular joias preciosas", "Que o Reino de Deus vale mais do que todos os nossos bens terrenos, justificando vender tudo para adquiri-lo", "Que devemos procurar tesouros arqueológicos", "Que a terra vale mais do que a água"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  12: [
    // Fáceis
    {
      pergunta: "Quem é responsável por evangelizar e fazer missões na Igreja?",
      opcoes: ["Apenas os padres e freiras", "Todos os batizados", "Apenas o Papa", "Somente os idosos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual mês é dedicado na Igreja Católica especialmente às Missões e ao Santo Rosário?",
      opcoes: ["Janeiro", "Maio", "Outubro", "Dezembro"],
      respostaCorreta: 2,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem é a padroeira universal das missões na Igreja Católica?",
      opcoes: ["Santa Teresinha do Menino Jesus", "Santa Dulce dos Pobres", "Santa Rita de Cássia", "Santa Clara de Assis"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual o mandato missionário dado por Jesus aos Apóstolos antes de subir ao céu (Mt 28,19)?",
      opcoes: ["'Ficai em Jerusalém e descansai'", "'Ide por todo o mundo e pregai o Evangelho a toda criatura'", "'Escrevei um livro sobre mim'", "'Construí templos em cada cidade'"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Como ajudamos as missões no dia a dia?",
      opcoes: ["Com orações, sacrifícios e ofertas materiais para o sustento de missionários", "Apenas assistindo televisão", "Não fazendo nada", "Comprando produtos importados"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Por que Santa Teresinha do Menino Jesus é a padroeira das missões se ela viveu enclausurada em um Carmelo?",
      opcoes: ["Porque ela fugia do convento às vezes", "Porque ela oferecia todas as suas orações, sacrifícios e dores pelo fruto espiritual do trabalho de todos os missionários no mundo", "Porque ela escrevia cartas para jornais", "Por escolha política de sua diocese"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "O que é a 'Coleta Missionária' realizada anualmente nas igrejas?",
      opcoes: ["Uma arrecadação no penúltimo domingo de outubro cujas ofertas são destinadas integralmente para sustentar as missões e paróquias pobres em todo o mundo", "Um imposto especial para o Vaticano", "Uma coleta apenas para reformar a igreja local", "A venda de rifas paroquiais"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Quem é o padroeiro masculino das missões, conhecido por suas grandes viagens de evangelização na Ásia?",
      opcoes: ["São Francisco de Assis", "São Francisco Xavier", "Santo Antônio", "São Bento"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "A frase 'A Igreja é essencialmente missionária' significa que:",
      opcoes: ["Ela só existe para arrecadar fundos", "Sua própria natureza é anunciar a salvação em Jesus Cristo a todas as nações e povos", "Ela deve fechar as igrejas locais para todos viajarem", "A fé é um assunto privado"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "O termo 'Evangelização' significa literalmente:",
      opcoes: ["Dizer palavras difíceis", "Anunciar a Boa Nova (Boa Notícia) da salvação operada por Cristo", "Forçar as pessoas a mudarem de comportamento", "Ler apenas a Bíblia antiga"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Qual importante encíclica missionária foi escrita pelo Papa João Paulo II reafirmando a urgência do mandato missionário?",
      opcoes: ["Redemptoris Missio (A Missão do Redentor)", "Rerum Novarum", "Humanae Vitae", "Laudato Si"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quem são os chamados 'Ad Gentes' no contexto missionário da Igreja?",
      opcoes: ["Aqueles que realizam missões em sua própria família", "Os missionários enviados especificamente para povos e culturas que ainda não conhecem Jesus Cristo", "Os secretários paroquiais", "Os coroinhas das paróquias"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes organizações mundiais é responsável por canalizar o apoio dos fiéis às obras missionárias sob a autoridade direta do Papa?",
      opcoes: ["Pontifícias Obras Missionárias (POM)", "Cruz Vermelha", "Vicentinos", "Caritas Internacional"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Na história do Brasil colonial, qual ordem religiosa se destacou pela evangelização missionária dos indígenas por meio das 'Reduções'?",
      opcoes: ["Jesuítas (Companhia de Jesus)", "Franciscanos", "Beneditinos", "Carmelitas"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual Papa instituiu o 'Dia Mundial das Missões' em 1926?",
      opcoes: ["Pio XI", "Pio XII", "Bento XV", "Leão XIII"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  13: [
    // Fáceis
    {
      pergunta: "O que são as 'Promessas do Batismo'?",
      opcoes: ["As promessas de presentes dos padrinhos", "Os compromissos de renúncia ao pecado e profissão de fé em Deus assumidos no Batismo e renovados na Crisma", "Um contrato comercial com a paróquia", "Regras para entrar no templo"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "O que prometemos renunciar na renovação das promessas do Batismo?",
      opcoes: ["À alegria e à diversão saudável", "Ao pecado, às obras do mal e a Satanás", "Ao estudo e ao trabalho cotidiano", "À convivência com pessoas de fora da Igreja"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Em qual celebração anual toda a Igreja renova solenemente as Promessas do Batismo?",
      opcoes: ["Vigília Pascal (Domingo de Páscoa)", "Missa do Galo (Natal)", "Quarta-feira de Cinzas", "Corpus Christi"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Na renovação das promessas do Batismo, a quem professamos nossa fé e amor?",
      opcoes: ["Ao Imperador Romano", "Em Deus Pai, Deus Filho, Deus Espírito Santo e na Santa Igreja", "Nas ciências humanas apenas", "Nas forças da natureza"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "No Batismo infantil, quem responde e assume as promessas em nome da criança?",
      opcoes: ["Os avós", "Os pais e padrinhos", "Os amigos da família", "Ninguém responde"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Por que renovamos as Promessas do Batismo no rito do sacramento da Crisma?",
      opcoes: ["Porque o Batismo anterior foi apagado", "Para assumirmos conscientemente e de forma madura a fé que nossos pais escolheram para nós quando éramos bebês", "Porque o Bispo exige para tirar fotos", "Para mudar de padrinho"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "O que significa 'professar a fé católica' nas promessas do Batismo?",
      opcoes: ["Concordar verbalmente e viver de acordo com a verdade revelada por Deus transmitida pela Igreja", "Apenas ler o Credo em voz alta sem precisar praticar", "Esconder a fé para evitar conflitos", "Criar a própria doutrina pessoal"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "De acordo com o Evangelho, qual o maior inimigo da nossa amizade com Deus que prometemos combater?",
      opcoes: ["O pecado", "A inteligência", "A ciência", "O dinheiro"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O que representa a 'água' derramada no Batismo em relação às nossas culpas?",
      opcoes: ["Um mero banho físico refrescante", "A lavagem e o perdão do pecado original e de todos os pecados anteriores", "Uma bênção temporária para a saúde", "Apenas um rito de apresentação social"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual personagem do Antigo Testamento fez a promessa: 'Consagrarei meu filho ao Senhor durante todos os dias de sua vida'?",
      opcoes: ["Ana (mãe de Samuel)", "Sara (mulher de Abraão)", "Maria", "Rute"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "A palavra 'Sacramento' deriva do latim 'sacramentum', que originalmente na Roma Antiga significava:",
      opcoes: ["Um juramento solene de fidelidade feito pelos soldados ao imperador", "Um pagamento de imposto", "Um livro de orações", "Um segredo de estado"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Na liturgia da renovação, quando o sacerdote pergunta: 'Credes em Deus Pai...?', qual a resposta coletiva da assembleia?",
      opcoes: ["Amém", "Sim, creio!", "Senhor, tende piedade", "Graças a Deus"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes passagens do Novo Testamento fundamenta a renovação espiritual diária do compromisso cristão?",
      opcoes: ["Romanos 12,2 ('Transformai-vos pela renovação do vosso espírito')", "Mateus 1,1", "Apocalipse 1,1", "Gênesis 1,2"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Em qual passagem do Antigo Testamento, Josué convida o povo a escolher a quem servir, dizendo: 'Eu e minha casa serviremos ao Senhor'?",
      opcoes: ["Josué 24,15", "Gênesis 12,3", "Levítico 19,2", "Êxodo 20,3"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "No rito litúrgico do Batismo, o óleo dos catecúmenos é aplicado no peito do batizando para significar:",
      opcoes: ["Beleza física", "A força de Cristo para lutar contra as tentações e o mal", "Nutrição espiritual física", "Um remédio para doenças respiratórias"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  14: [
    // Fáceis
    {
      pergunta: "Em qual dia a Igreja Católica celebra a Solenidade de Todos os Santos?",
      opcoes: ["12 de Outubro", "1º de Novembro", "25 de Dezembro", "1º de Janeiro"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual é o dia de Finados, dedicado à oração por todos os fiéis defuntos?",
      opcoes: ["1º de Novembro", "2 de Novembro", "25 de Dezembro", "12 de Outubro"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "O que a Igreja chama de 'Purgatório'?",
      opcoes: ["Um lugar de condenação eterna sem saída", "O estado de purificação final de quem morre na amizade com Deus, mas precisa limpar resquícios do pecado antes do céu", "Apenas uma invenção literária medieval", "O mesmo que o inferno"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Como a Igreja ajuda as almas no Purgatório?",
      opcoes: ["Por meio de orações, missas de sufrágio, esmolas e penitências em favor delas", "Não é possível ajudá-las de forma alguma", "Apenas chorando no cemitério", "Não há necessidade de ajuda"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Para onde vai a alma humana imediatamente após a morte física?",
      opcoes: ["Para a reencarnação em outro ser vivo", "Para o juízo particular, sendo destinada ao Céu, Purgatório ou Inferno", "Fica vagando pela terra sem rumo", "Desaparece completamente no nada"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "O que é a 'Comunhão dos Santos' professada no Credo?",
      opcoes: ["Apenas a comunhão recebida pelos santos canonizados", "A união espiritual dos fiéis da terra, das almas do purgatório e dos santos no céu", "A reunião administrativa de bispos", "Um livro de orações mariano"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Em qual livro do Antigo Testamento encontramos a prática de oferecer sacrifícios e orações pelos mortos (2Mc 12,46)?",
      opcoes: ["1 e 2 Macabeus", "Gênesis", "Salmos", "Isaías"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual a diferença teológica entre o Juízo Particular e o Juízo Final?",
      opcoes: ["O Juízo Particular ocorre no momento da morte; o Juízo Final ocorre na vinda gloriosa de Cristo no fim dos tempos, ressuscitando todos os corpos", "Não há nenhuma diferença, são a mesma coisa", "O Particular é provisório e o Final pode ser mudado", "O Particular é julgado pelos anjos e o Final por Jesus"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual das seguintes orações tradicionais é dita em sufrágio pelas almas dos defuntos?",
      opcoes: ["Salve Rainha", "'Dai-lhes, Senhor, o repouso eterno. E a luz perpétua os ilumine. Descansem em paz. Amém'", "Glória ao Pai", "Creio em Deus Pai"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual cor litúrgica pode ser usada na Missa de Finados e nas exéquias (funerais)?",
      opcoes: ["Roxa, Preta ou Branca (sinal de ressurreição)", "Vermelha ou Verde", "Dourada", "Azul"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Qual das seguintes passagens do Novo Testamento fundamenta biblicamente a existência de um estado de purificação após a morte (como pelo fogo)?",
      opcoes: ["1 Coríntios 3,15 ('será salvo, mas como através do fogo')", "Mateus 1,1", "Romanos 8,28", "Apocalipse 22,20"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O dogma do Purgatório foi formalmente definido e reafirmado em quais importantes concílios ecumênicos da Igreja?",
      opcoes: ["Florença (1439) e Trento (1563)", "Niceia (325) e Calcedônia (451)", "Vaticano I e Vaticano II", "Constantinopla I e II"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual a diferença teológica entre a intercessão dos santos por nós e a nossa oração pelas almas do purgatório?",
      opcoes: ["Os santos rezam por nós de sua glória; nós rezamos pelas almas do Purgatório pois elas não podem mais merecer ou ajudar a si mesmas na purificação", "Nenhuma, todas as almas rezam da mesma forma", "As almas do purgatório nos perdoam os pecados", "Nós adoramos os santos e veneramos as almas"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que a Igreja ensina sobre a reencarnação das almas?",
      opcoes: ["É aceita como hipótese secundária", "É formalmente rejeitada, pois 'está determinado que os homens morram uma só vez' (Hebreus 9,27)", "É aceita apenas para crianças", "É opcional crer ou não"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual Doutor da Igreja escreveu detalhadamente sobre a validade e a eficácia das orações pelos defuntos em sua Suma Teológica?",
      opcoes: ["São Tomás de Aquino", "Santo Agostinho", "São Boaventura", "São Basílio"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  15: [
    // Fáceis
    {
      pergunta: "O que significa a palavra 'Advento'?",
      opcoes: ["Nascimento", "Espera / Vinda (chegada de Cristo)", "Festa da colheita", "Penitência máxima"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quantas semanas dura o Tempo do Advento na preparação para o Natal?",
      opcoes: ["2 semanas", "4 semanas", "6 semanas", "40 dias"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "O que celebramos no dia de Natal (25 de Dezembro)?",
      opcoes: ["A morte de Jesus", "O nascimento de Jesus Cristo (Encarnação do Verbo)", "A vinda do Espírito Santo", "A ressurreição"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual cor litúrgica predomina durante o Tempo do Advento?",
      opcoes: ["Verde", "Branca", "Roxa (ou Lilás)", "Vermelha"],
      respostaCorreta: 2,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual símbolo do Advento é composto por uma coroa verde com 4 velas que acendemos a cada semana?",
      opcoes: ["A Árvore de Natal", "A Coroa do Advento", "O Presépio", "O Círio Pascal"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Quais são as duas principais dimensões de espera espiritual vivenciadas no Advento?",
      opcoes: ["A preparação para a primeira vinda histórica de Jesus no Natal; e a expectativa da Sua segunda vinda gloriosa no fim dos tempos", "A compra de presentes e a montagem da árvore", "O jejum de doces e a oração do terço", "Apenas a festa de ano novo e o feriado"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Quem é a figura profética do Novo Testamento que clama no deserto: 'Preparai o caminho do Senhor', meditada no Advento?",
      opcoes: ["São João Batista", "São Paulo", "São José", "Isaías"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Quando se encerra o Tempo de Natal no calendário litúrgico católico?",
      opcoes: ["No dia 25 de Dezembro de noite", "Na festa do Batismo do Senhor (primeiro domingo após a Epifania / Dia de Reis)", "No dia 1º de Janeiro", "Na Quarta-feira de Cinzas"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Quem criou a tradição do Presépio de Natal na Idade Média, montando-o com animais reais em Greccio?",
      opcoes: ["São Bento", "São Francisco de Assis", "Santo Antônio", "São Domingos"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual profeta do Antigo Testamento é muito lido no Advento por profetizar o nascimento da Virgem e do Messias?",
      opcoes: ["Jeremias", "Isaías", "Daniel", "Ezequiel"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Como se chama o 3º Domingo do Advento, onde a cor litúrgica rosa pode ser usada como sinal de alegria?",
      opcoes: ["Domingo de Ramos", "Domingo Gaudete (Alegrai-vos)", "Domingo Laetare", "Domingo de Pentecostes"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "A palavra 'Encarnação' refere-se ao mistério pelo qual:",
      opcoes: ["A alma de Jesus foi criada nos céus", "A segunda Pessoa da Santíssima Trindade assumiu a natureza humana no seio da Virgem Maria", "Jesus ressuscitou em um corpo físico", "O homem virou Deus pelo esforço"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que celebramos na solenidade da 'Epifania do Senhor'?",
      opcoes: ["A revelação de Jesus Cristo como Salvador de toda a humanidade, manifestada na adoração dos Reis Magos", "A crucificação", "O Batismo no rio Jordão", "A tentação no deserto"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes passagens é conhecida como a profecia de Emanuel ('Eis que a virgem conceberá e dará à luz um filho')?",
      opcoes: ["Isaías 7,14", "Gênesis 3,15", "Malaquias 3,1", "Lucas 1,26"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que representam as quatro velas da Coroa do Advento na tradição espiritual (uma para cada semana)?",
      opcoes: ["As quatro virtudes cardeais", "Os quatro mil anos de espera do povo de Israel pela vinda do Messias", "Os quatro Evangelistas", "Os quatro cantos do mundo"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  16: [
    // Fáceis
    {
      pergunta: "Quantos livros compõem o Antigo Testamento na Bíblia Católica?",
      opcoes: ["39 livros", "46 livros", "27 livros", "73 livros"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual herói bíblico libertou os hebreus do Egito e recebeu os 10 Mandamentos?",
      opcoes: ["Abraão", "Moisés", "Davi", "Sansão"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem derrotou o gigante Golias e se tornou o rei mais famoso de Israel?",
      opcoes: ["Salomão", "Davi", "Saul", "Josué"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual é o primeiro livro do Antigo Testamento, que relata o Dilúvio e a arca de Noé?",
      opcoes: ["Gênesis", "Êxodo", "Levítico", "Salmos"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual profeta foi engolido por um grande peixe após tentar fugir da missão de pregar em Nínive?",
      opcoes: ["Elias", "Jonas", "Isaías", "Jeremias"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Quem conduziu o povo de Israel na conquista da Terra Prometida após a morte de Moisés?",
      opcoes: ["Josué", "Caleb", "Aarão", "Gedeão"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Quem foi o filho e sucessor de Davi, famoso por construir o Templo de Jerusalém e por sua sabedoria?",
      opcoes: ["Roboão", "Salomão", "Absalão", "Jeroboão"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual a aliança que Deus faz com Noé após o Dilúvio, simbolizada pelo arco-íris?",
      opcoes: ["Que não destruirá novamente a terra pelas águas de um dilúvio", "Que eles seriam reis de todo o mundo", "A lei da circuncisão", "Os 10 Mandamentos"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Quem foi vendido como escravo por seus irmãos ao Egito e depois se tornou governador daquela terra?",
      opcoes: ["José do Egito", "Benjamim", "Judá", "Rúben"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O que celebravam os judeus na Páscoa original instituída no livro do Êxodo?",
      opcoes: ["O nascimento de Moisés", "A libertação da escravidão do Egito e a passagem do anjo destruidor", "A construção do templo", "A entrada na Terra Prometida"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "O Antigo Testamento católico divide-se classicamente em quais quatro grandes categorias de livros?",
      opcoes: ["Pentateuco, Livros Históricos, Livros Sapienciais e Livros Proféticos", "Gênesis, Êxodo, Levítico e Números", "Evangelhos, Epístolas, Atos e Apocalipse", "Livros Primitivos, Intermediários, Finais e Apócrifos"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual patriarca lutou com um anjo de Deus durante toda uma noite e recebeu o novo nome de 'Israel'?",
      opcoes: ["Jacó", "Isaac", "Abraão", "José"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quem foi o grande profeta que desafiou e venceu os profetas de Baal no Monte Carmelo, fazendo chover fogo do céu?",
      opcoes: ["Elias", "Eliseu", "Amós", "Miqueias"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O exílio da Babilônia, período doloroso em que o templo foi destruído e os judeus deportados, começou em qual ano aproximado?",
      opcoes: ["586 a.C. por Nabucodonosor II", "722 a.C. pelos assírios", "1000 a.C. com Davi", "70 d.C. por Tito"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O que representa teologicamente o Antigo Testamento para a fé cristã?",
      opcoes: ["Uma coleção de mitos desprovidos de verdade e sem valor hoje", "A revelação inicial da promessa de salvação de Deus que prepara, prefigura e aponta para a vinda de Jesus Cristo", "A lei estrita que ainda devemos cumprir inteiramente em seus ritos de sacrifício de animais", "O livro sagrado apenas dos judeus que não tem relação com Jesus"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    }
  ],
  17: [
    // Fáceis
    {
      pergunta: "Quantos livros compõem o Novo Testamento?",
      opcoes: ["27 livros", "39 livros", "46 livros", "73 livros"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual livro do Novo Testamento narra o nascimento e expansão da Igreja primitiva sob a ação do Espírito Santo?",
      opcoes: ["Evangelho de João", "Atos dos Apóstolos", "Epístola aos Romanos", "Apocalipse"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quais são os chamados 'Evangelhos Sinóticos' devido à sua estrutura semelhante?",
      opcoes: ["Mateus, Marcos e Lucas", "Mateus, Lucas e João", "Marcos, Lucas e João", "Mateus, Marcos, Lucas e João"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem escreveu a maior parte das cartas (epístolas) presentes no Novo Testamento?",
      opcoes: ["São Pedro", "São Paulo", "São João", "São Tiago"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual apóstolo traiu Jesus com um beijo por 30 moedas de prata?",
      opcoes: ["Judas Iscariotes", "Pedro", "Tomé", "João"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Quem escreveu os Atos dos Apóstolos e também o Terceiro Evangelho?",
      opcoes: ["São Mateus", "São Marcos", "São Lucas", "São João"],
      respostaCorreta: 2,
      dificuldade: "media"
    },
    {
      pergunta: "Qual Evangelho destaca-se por uma linguagem mais teológica, poética e profunda, iniciando com: 'No princípio era o Verbo'?",
      opcoes: ["São Mateus", "São Marcos", "São Lucas", "São João"],
      respostaCorreta: 3,
      dificuldade: "media"
    },
    {
      pergunta: "Em qual cidade São Paulo teve sua conversão fulgurante ao cair do cavalo ao ouvir a voz de Jesus?",
      opcoes: ["Caminho de Damasco", "Jerusalém", "Atenas", "Roma"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O Novo Testamento foi escrito originalmente em qual idioma comum no Império Romano?",
      opcoes: ["Latim", "Grego comum (Koiné)", "Hebraico", "Aramaico"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual o foco central de todo o conteúdo do Novo Testamento?",
      opcoes: ["A vida de Moisés", "A Pessoa de Jesus Cristo, Sua revelação, ensinamentos, paixão, morte, ressurreição e a missão da Igreja", "A história das guerras de Israel", "As profecias sobre a queda da Babilônia apenas"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quais eram os perfis e os destinatários primários do Evangelho de São Mateus?",
      opcoes: ["Era um apóstolo e ex-cobrador de impostos; escreveu prioritariamente para judeus convertidos ao cristianismo, demonstrando que Jesus é o Messias prometido", "Era um médico; escreveu para pagãos gregos", "Era um jovem discípulo de Pedro; escreveu para romanos perseguidos", "Era o discípulo amado; escreveu para filósofos gnósticos"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual o mais curto dos quatro Evangelhos, considerado por muitos estudiosos como o primeiro a ser escrito?",
      opcoes: ["São Mateus", "São Marcos", "São Lucas", "São João"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "O Evangelho de Lucas apresenta uma forte ênfase teológica em quais temas?",
      opcoes: ["Misericórdia, o papel das mulheres, os pobres, a oração e a ação do Espírito Santo", "Apenas a lei de Moisés e as árvores genealógicas", "Discussões filosóficas complexas e profecias sobre reis", "Críticas violentas a todo o Império Romano"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "O livro dos Atos dos Apóstolos foca majoritariamente na atuação de quais dois grandes líderes da Igreja primitiva?",
      opcoes: ["São Pedro (capítulos 1-12) e São Paulo (capítulos 13-28)", "São João e São Tiago", "São Mateus e São Judas", "Santo Estêvão e São Barnabé"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes passagens narra o Pentecostes católico original, quando línguas de fogo pousaram sobre os discípulos?",
      opcoes: ["Atos 2,1-4", "Lucas 24,50", "Mateus 28,19", "João 20,22"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  18: [
    // Fáceis
    {
      pergunta: "Qual o último livro da Bíblia Sagrada?",
      opcoes: ["Evangelho de João", "Apocalipse (Revelação)", "Carta aos Hebreus", "Atos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem escreveu o Livro do Apocalipse enquanto estava exilado na ilha de Patmos?",
      opcoes: ["São Paulo", "São João (o Apóstolo)", "São Pedro", "São Lucas"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Para quem São Paulo enviava suas cartas?",
      opcoes: ["Para reis pagãos distantes apenas", "Para as primeiras comunidades cristãs locais que ele fundou ou acompanhava", "Para si mesmo como diário", "Apenas para governadores romanos"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual carta paulina é famosa pelo hino da Caridade ('Ainda que eu falasse as línguas dos homens e dos anjos...')?",
      opcoes: ["Romanos", "1 Coríntios (1Cor 13)", "Gálatas", "Efésios"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "A palavra 'Apocalipse' significa originalmente em grego:",
      opcoes: ["Fim do mundo trágico", "Revelação ou Desvelamento", "Destruição por fogo", "Livro secreto"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Além das cartas de São Paulo, o Novo Testamento tem as 'Cartas Católicas'. Qual o sentido da palavra 'Católica' neste contexto?",
      opcoes: ["Que foram escritas em Roma", "Universais, ou seja, destinadas a toda a Igreja em geral e não a uma comunidade específica", "Escritas exclusivamente para o Papa", "Com conteúdo secreto"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Para qual comunidade Paulo escreveu sua mais longa e teologicamente profunda carta, discorrendo sobre a salvação pela fé em Cristo?",
      opcoes: ["Gálatas", "Romanos", "Tessalonicenses", "Filipenses"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "No livro do Apocalipse, o número de fiéis selados (144.000) representa simbolicamente:",
      opcoes: ["O número máximo exato de pessoas que vão entrar no céu", "A totalidade do povo de Deus (as 12 tribos de Israel multiplicadas pelos 12 apóstolos multiplicadas por 1.000)", "Uma data futura", "Nenhum sentido religioso"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual das seguintes cartas contém a famosa passagem: 'Tudo posso naquele que me fortalece'?",
      opcoes: ["Filipenses (Fl 4,13)", "Romanos", "Colossenses", "Hebreus"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual das Cartas Católicas adverte fortemente contra os perigos da língua que pode incendiar florestas e pede controle sobre o falar?",
      opcoes: ["Tiago", "1 Pedro", "1 João", "Judas"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quantas cartas são atribuídas formalmente à autoria ou tradição paulina no Novo Testamento?",
      opcoes: ["7 cartas", "14 cartas (incluindo Hebreus na tradição antiga)", "21 cartas", "4 cartas"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "O gênero literário apocalíptico da Bíblia utiliza abundantes símbolos, visões e linguagem cifrada principalmente para:",
      opcoes: ["Assustar as pessoas e provocar desespero na humanidade", "Consolar e dar esperança a cristãos perseguidos pelo Império Romano, garantindo que Deus vencerá o mal no final", "Esconder a verdade dos próprios apóstolos", "Prever o ano exato do fim do planeta"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Na Segunda Carta de Pedro (2Pe 3,8), qual a passagem que ensina sobre a paciência de Deus em relação ao tempo?",
      opcoes: ["'Para o Senhor, um dia é como mil anos, e mil anos como um dia'", "'O tempo urge, convertei-vos'", "'Deus criou o tempo no sexto dia'", "'Ninguém conhece o tempo'"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual o sentido simbólico do número '666' no contexto histórico do Apocalipse?",
      opcoes: ["Um código numerológico em aramaico (Gematria) correspondente ao nome do imperador perseguidor César Nero", "A assinatura física do diabo", "A quantidade de anos de duração do mundo", "O número de demônios libertados no abismo"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quais são as três cartas pastorais de Paulo escritas a bispos individuais contendo instruções para a liderança na Igreja?",
      opcoes: ["1 e 2 Timóteo, e Tito", "Gálatas, Efésios e Filipenses", "Romanos, Coríntios e Colossenses", "Tiago, Pedro e João"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  19: [
    // Fáceis
    {
      pergunta: "Quem foi o iniciador da Reforma Protestante em 1517 ao fixar 95 teses na porta da igreja de Wittenberg?",
      opcoes: ["João Calvino", "Martinho Lutero", "Henrique VIII", "Inácio de Loyola"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual importante concílio ecumênico a Igreja convocou para responder à Reforma e organizar a Contrarreforma Católica?",
      opcoes: ["Concílio Vaticano II", "Concílio de Trento", "Concílio de Niceia", "Concílio Vaticano I"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual monarca rompeu com o Papa e criou a Igreja Anglicana na Inglaterra por interesses dinásticos?",
      opcoes: ["Henrique VIII", "Luís XIV", "Carlos Magno", "Filipe II"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual santo fundou a Companhia de Jesus (Jesuítas), que desempenhou papel crucial na educação e nas missões na contrarreforma?",
      opcoes: ["São Francisco de Assis", "Santo Inácio de Loyola", "São Bento", "São João Bosco"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem fundou a vertente reformada chamada Calvinismo na Suíça?",
      opcoes: ["Martinho Lutero", "João Calvino", "John Wycliffe", "Ulrico Zuínglio"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Qual a diferença teológica essencial entre o protestantismo e o catolicismo sobre a autoridade da fé?",
      opcoes: ["Os protestantes creem na Sola Scriptura (somente a Bíblia); os católicos creem na Sagrada Escritura, Tradição Apostólica e no Magistério da Igreja", "Não há nenhuma diferença teológica", "Os católicos não leem a Bíblia de forma alguma", "Os protestantes adoram o Papa e os católicos não"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Quantos sacramentos os reformadores protestantes em geral mantiveram, rejeitando os outros cinco?",
      opcoes: ["Nenhum sacramento", "2 sacramentos (Batismo e Santa Ceia/Eucaristia simbólica)", "7 sacramentos", "5 sacramentos"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Quanto tempo durou o Concílio de Trento, considerado o mais longo concílio da história da Igreja?",
      opcoes: ["1 ano", "18 anos (de 1545 a 1563, com interrupções)", "100 anos", "3 meses"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual heresia Lutero defendeu ao afirmar a 'Sola Fide'?",
      opcoes: ["Que o ser humano é salvo somente pela fé em Cristo, sem a necessidade de cooperação livre por obras de caridade", "Que Jesus era apenas um homem", "Que Maria não era virgem", "Que o dízimo era proibido"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual papa convocou inicialmente o Concílio de Trento em 1545?",
      opcoes: ["Papa Paulo III", "Papa Leão X", "Papa Pio V", "Papa Júlio II"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Quais são os chamados 'Cinco Solas' que resumem a teologia reformada protestante?",
      opcoes: ["Sola Fide, Sola Scriptura, Solo Christo, Sola Gratia, Soli Deo Gloria", "Sola Ecclesia, Sola Maria, Sola Traditio, Solo Papa, Sola Missa", "Sola Razão, Sola Ciência, Sola Natureza, Sola Pátria, Sola Liberdade", "Nenhuma das alternativas"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes afirmações sobre a Eucaristia foi dogmatizada no Concílio de Trento contra os protestantes?",
      opcoes: ["Que Cristo está presente apenas de modo espiritual e figurativo", "A confirmação dogmática da presença real, verdadeira e substancial de Jesus Cristo no pão e no vinho (Transubstanciação)", "Que a missa é apenas um banquete de fraternidade sem sacrifício", "Que os leigos devem consagrar em casa"],
      respostaCorreta: 1,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual catecismo monumental foi publicado após o Concílio de Trento para instruir toda a Igreja universal contra os erros protestantes?",
      opcoes: ["Catecismo Romano (Catecismo de São Pio V)", "Catecismo da Igreja Católica de João Paulo II", "Catecismo de Baltimore", "Catecismo Amarelo"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "No contexto da Reforma na Inglaterra, qual chanceler real e filósofo foi martirizado (decapitado) por se recusar a jurar fidelidade ao rei Henrique VIII como chefe supremo da Igreja?",
      opcoes: ["São Tomás Moro (Thomas More)", "São João da Cruz", "São Tomás de Aquino", "São João Fisher"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Quem foi o reformador escocês que fundou a vertente presbiteriana da fé reformada?",
      opcoes: ["John Knox", "John Wesley", "Philip Melanchthon", "Thomas Cranmer"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  20: [
    // Fáceis
    {
      pergunta: "O que é Escatologia à luz da fé cristã?",
      opcoes: ["O estudo das estrelas", "O estudo sobre as realidades últimas da vida humana (Morte, Juízo, Céu, Inferno)", "A história da Idade Média", "A administração financeira da paróquia"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Como a Igreja define o 'Céu'?",
      opcoes: ["Um lugar físico nas nuvens", "O estado de felicidade suprema e definitiva de comunhão plena de amor com Deus e todos os santos", "Um período temporário de férias", "Uma reencarnação feliz"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "O que é o 'Inferno' segundo a teologia católica?",
      opcoes: ["Um lugar criado para punir quem faz pequenas mentiras involuntárias", "O estado de autoexclusão definitiva da comunhão com Deus, fruto da recusa obstinada do Seu amor até o fim da vida", "Apenas uma lenda infantil", "O purgatório temporário"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "O que acontece com o corpo físico no momento da ressurreição no Juízo Final?",
      opcoes: ["Desaparece para sempre", "Os mortos ressuscitarão em corpos gloriosos unidos novamente às suas almas", "O corpo se reencarna em outro animal", "Fica como fantasma invisível"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual oração rezamos na Missa onde afirmamos crer na 'ressurreição dos mortos e na vida do mundo que há de vir'?",
      opcoes: ["Pai Nosso", "Credo (Niceno-Constantinopolitano)", "Salve Rainha", "Ave Maria"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Quais são os chamados 'Quatro Novíssimos do Homem' da escatologia clássica?",
      opcoes: ["Nascimento, Casamento, Trabalho e Aposentadoria", "Morte, Juízo, Inferno e Paraíso (Céu)", "Água, Terra, Fogo e Ar", "Juventude, Maturidade, Velhice e Morte"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "O que acontece com o pecador obstinado que morre voluntariamente em pecado mortal sem arrependimento?",
      opcoes: ["Ele vai para o céu após 10 anos de purgatório", "Ele autoexclui-se eternamente da comunhão com Deus (inferno)", "Deus o perdoa forçosamente contra a vontade dele", "Ele reencarna para tentar de novo"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "A doutrina da 'ressurreição da carne' significa que:",
      opcoes: ["Viveremos novamente em corpos mortais sujeitos a doenças", "A nossa identidade corporal humana total será transfigurada e glorificada em Deus na eternidade", "A alma morre com o corpo", "Viraremos seres de pura fumaça"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    {
      pergunta: "Qual a passagem bíblica do Novo Testamento que assegura que 'o que os olhos não viram... é o que Deus preparou para os que o amam'?",
      opcoes: ["1 Coríntios 2,9", "Mateus 1,1", "Apocalipse 13,1", "Gênesis 3,15"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "A ressurreição dos mortos ocorrerá em qual momento da história da salvação?",
      opcoes: ["No momento da morte individual de cada um de forma invisível", "Na Parusia (a segunda vinda de Cristo em glória no Fim dos Tempos)", "No ano 2000", "Apenas após todos passarem pelo Purgatório"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "O que caracteriza teologicamente a chamada 'Parusia' na escatologia?",
      opcoes: ["A segunda vinda gloriosa de Jesus Cristo no final dos tempos para julgar os vivos e os mortos e consumar a história", "O batizado individual", "O exílio da Babilônia", "O concílio de bispos"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual a diferença essencial entre a dor física e a chamada 'pena de dano' no Inferno?",
      opcoes: ["A pena de dano consiste na separação eterna e definitiva de Deus, que é o anseio supremo de felicidade da alma", "Não há penas de dano, apenas fogo físico", "A pena de dano pode ser aliviada com preces", "A pena de dano é temporária"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual das seguintes heresias antigas foi combatida por defender que todos os condenados e demônios acabarão sendo salvos por Deus no final (Apocatástase)?",
      opcoes: ["Origenismo (Apocatástase)", "Pelagianismo", "Arianismo", "Montanismo"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Em qual passagem evangélica Jesus retrata graficamente o Juízo Final com a separação entre as ovelhas (à direita) e os cabritos (à esquerda)?",
      opcoes: ["Mateus 25,31-46", "João 3,16", "Lucas 15,11", "Marcos 1,1"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "A visão beatífica, o núcleo da felicidade do céu, consiste em:",
      opcoes: ["Ver a Deus face a face em Sua essência gloriosa, preenchendo infinitamente nossa capacidade de amar e conhecer", "Olhar a Terra lá de cima como em um filme", "Brincar de voar nas nuvens", "Dormir por toda a eternidade"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ],
  21: [
    // Fáceis
    {
      pergunta: "A Crisma representa o fim dos estudos religiosos ou a formatura da fé?",
      opcoes: ["Sim, após a Crisma o fiel não precisa fazer mais nada", "Não, a Crisma é o início de uma missão cristã permanente no mundo", "Sim, após crismar o fiel ganha um título civil de doutor", "Significa apenas a confirmação escolar"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quantos são os Dons do Espírito Santo que recebemos de modo especial na Crisma?",
      opcoes: ["3 dons", "7 dons", "12 dons", "10 dons"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Qual dom do Espírito Santo nos dá a coragem para professar e defender a fé católica sem medo?",
      opcoes: ["Piedade", "Fortaleza", "Ciência", "Temor de Deus"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    {
      pergunta: "Quem derrama os dons e nos consagra na Crisma?",
      opcoes: ["O Espírito Santo de Deus", "Os padrinhos", "A comunidade local", "O prefeito da cidade"],
      respostaCorreta: 0,
      dificuldade: "facil"
    },
    {
      pergunta: "O crismado é chamado de soldado de Cristo para:",
      opcoes: ["Guerrear contra outras nações", "Combater o pecado e o erro em si mesmo e testemunhar o amor de Cristo", "Lutar fisicamente", "Ter direitos especiais na política"],
      respostaCorreta: 1,
      dificuldade: "facil"
    },
    // Médias
    {
      pergunta: "Quais são os 7 Dons do Espírito Santo?",
      opcoes: ["Sabedoria, Entendimento, Conselho, Fortaleza, Ciência, Piedade e Temor de Deus", "Fé, Esperança, Caridade, Prudência, Justiça, Fortaleza e Temperança", "Pobreza, Castidade, Obediência, Oração, Jejum, Caridade e Penitência", "Alegria, Paz, Paciência, Longanimidade, Bondade, Benignidade e Mansidão"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O que o Bispo faz e fala no momento principal da unção na testa do crismando?",
      opcoes: ["Ele faz o sinal da cruz com o óleo sagrado dizendo: 'N., recebe, por este sinal, o Espírito Santo, dom de Deus'", "Ele joga água na cabeça dizendo: 'Eu te batizo'", "Ele abraça o jovem dizendo: 'Parabéns pela formatura'", "Ele lê o Evangelho de São João"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Na Quinta-Feira Santa, na Missa do Crisma, o Bispo consagra quais três óleos sagrados?",
      opcoes: ["Óleo dos Catecúmenos, Óleo dos Enfermos e Santo Crisma", "Óleo de oliva comum, Óleo de soja e Azeite doce", "Óleo de milho, Óleo de mirra e Óleo de rosas", "Nenhum óleo é consagrado"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "Qual a diferença entre os óleos de Batismo/Enfermos e o Óleo do Crisma?",
      opcoes: ["Os outros são simples óleos minerais; o Crisma é azeite aromático com bálsamo, consagrado solenemente", "Não há nenhuma diferença física ou de bênção", "O de Crisma é importado de Israel obrigatoriamente", "O de Crisma é feito com óleo de coco"],
      respostaCorreta: 0,
      dificuldade: "media"
    },
    {
      pergunta: "O gesto da leve palmada dada pelo Bispo na face do crismado após a unção simboliza:",
      opcoes: ["Uma agressão física de castigo", "Que o soldado de Cristo deve estar pronto para sofrer provações e contrariedades por causa do Evangelho", "Uma despedida apressada", "Nenhum sentido litúrgico real"],
      respostaCorreta: 1,
      dificuldade: "media"
    },
    // Difíceis
    {
      pergunta: "Qual passagem profética do Antigo Testamento enumera originalmente os dons do Espírito do Senhor sobre o Messias?",
      opcoes: ["Isaías 11,2-3", "Gênesis 1,2", "Salmo 23", "Jeremias 31,31"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "No rito da Crisma, qual o significado litúrgico do gesto da imposição das mãos realizada pelo Bispo e padres estendendo as mãos em silêncio sobre os crismandos?",
      opcoes: ["É o gesto apostólico que remete a Atos 8,17, invocando a descida e a efusão do Espírito Santo sobre eles", "Uma mera regra de etiqueta de boas-vindas", "Gesto para alinhar a coluna física do jovem", "Para abençoar as roupas novas dos crismandos"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual a diferença entre os Dons do Espírito Santo e os Frutos do Espírito Santo?",
      opcoes: ["Os Dons são as disposições permanentes concedidas por Deus para nos ajudar a agir sob o Espírito; os Frutos são os atos virtuosos maduros gerados em nós sob a ação dessas graças", "Dons e Frutos são exatamente a mesma coisa em teologia", "Dons são para os sacerdotes e Frutos para os leigos", "Os frutos são comprados e os dons dados de graça"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "Qual destas passagens de Atos retrata o envio e missão dos crismados ('Recebereis a força do Espírito Santo... e sereis minhas testemunhas... até os confins da terra')?",
      opcoes: ["Atos 1,8", "Atos 8,1", "Lucas 24,49", "Mateus 28,18"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    },
    {
      pergunta: "De acordo com o Catecismo e as diretrizes pastorais, quais são as três grandes áreas de atuação e missão em que o crismado maduro é instado a servir?",
      opcoes: ["Trabalho pastoral na própria paróquia, discernimento vocacional específico (como sacerdócio/consagrada) e testemunho cristão ativo nas realidades do mundo", "Ir apenas ao grupo de jovens, pagar o dízimo e ler o folheto de missa", "Estudar na universidade, viajar pelo mundo e casar", "Comprar livros teológicos, dar esmolas no farol e orar na capela"],
      respostaCorreta: 0,
      dificuldade: "dificil"
    }
  ]
};
