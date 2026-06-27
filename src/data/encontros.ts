export type Cor = "roxo" | "dourado" | "verde" | "azul" | "vermelho" | "teal";

export interface Encontro {
  id: number;
  titulo: string;
  subtitulo: string;
  secao: string;
  cor: Cor;
  badge: string;
}

export const encontros: Encontro[] = [
  { id: 1,  titulo: "A Crisma",                subtitulo: "Sacramento da Iniciação Cristã",           secao: "Iniciação Cristã",     cor: "roxo",     badge: "E1"  },
  { id: 2,  titulo: "Quaresma",                 subtitulo: "Os 40 dias de preparação para a Páscoa",  secao: "Iniciação Cristã",     cor: "roxo",     badge: "E2"  },
  { id: 3,  titulo: "A Santa Missa",            subtitulo: "A celebração da presença viva de Jesus",  secao: "Iniciação Cristã",     cor: "roxo",     badge: "E3"  },
  { id: 4,  titulo: "Liturgia",                 subtitulo: "Como os cristãos celebram o mistério de Cristo", secao: "Liturgia e Fé", cor: "dourado",  badge: "E4"  },
  { id: 5,  titulo: "Espiritualidade",          subtitulo: "A fé como dom e resposta a Deus",         secao: "Liturgia e Fé",        cor: "dourado",  badge: "E5"  },
  { id: 6,  titulo: "Maria",                    subtitulo: "Nossa Senhora, Mãe de Jesus e da Igreja", secao: "Liturgia e Fé",        cor: "dourado",  badge: "E6"  },
  { id: 7,  titulo: "Os Sacramentos",           subtitulo: "Os sete sinais eficazes da graça de Deus",secao: "Sacramentos",          cor: "azul",     badge: "E7"  },
  { id: 8,  titulo: "Dízimo",                   subtitulo: "A décima parte como sinal de gratidão",   secao: "Sacramentos",          cor: "azul",     badge: "E8"  },
  { id: 9,  titulo: "Vocações",                 subtitulo: "O chamado de Deus e a resposta cristã",   secao: "Sacramentos",          cor: "azul",     badge: "E9"  },
  { id: 10, titulo: "A Bíblia",                 subtitulo: "A Palavra de Deus em 73 livros",          secao: "Sagrada Escritura",    cor: "verde",    badge: "E10" },
  { id: 11, titulo: "Parábolas",                subtitulo: "Jesus ensina através de histórias",       secao: "Sagrada Escritura",    cor: "verde",    badge: "E11" },
  { id: 12, titulo: "Missões de Outubro",       subtitulo: "Todos os batizados são evangelizadores",  secao: "Sagrada Escritura",    cor: "verde",    badge: "E12" },
  { id: 13, titulo: "Promessas",                subtitulo: "Os votos e compromissos com Deus",        secao: "Vida Cristã",          cor: "teal",     badge: "E13" },
  { id: 14, titulo: "Novembro — Almas",         subtitulo: "A oração pelos fiéis defuntos",           secao: "Vida Cristã",          cor: "teal",     badge: "E14" },
  { id: 15, titulo: "Advento e Natal",          subtitulo: "O tempo de espera e a vinda de Cristo",   secao: "Vida Cristã",          cor: "teal",     badge: "E15" },
  { id: 16, titulo: "Antigo Testamento (Parte 1)", subtitulo: "A Criação, os Patriarcas e o Êxodo", secao: "História e Teologia", cor: "vermelho", badge: "E16" },
  { id: 17, titulo: "Antigo Testamento (Parte 2)", subtitulo: "A Terra Prometida, os Reis e os Profetas", secao: "História e Teologia", cor: "vermelho", badge: "E17" },
  { id: 18, titulo: "Novo Testamento",          subtitulo: "O testemunho dos primeiros discípulos de Jesus", secao: "História e Teologia", cor: "vermelho", badge: "E18" },
  { id: 19, titulo: "Cartas e Apocalipse",      subtitulo: "As cartas de Paulo e a visão de João",   secao: "História e Teologia",  cor: "vermelho", badge: "E19" },
  { id: 20, titulo: "Reforma Protestante",      subtitulo: "A Reforma e a Contrarreforma Católica",  secao: "História e Teologia",  cor: "vermelho", badge: "E20" },
  { id: 21, titulo: "Escatologia",              subtitulo: "Os mistérios finais à luz da fé cristã", secao: "Escatologia e Missão", cor: "roxo",     badge: "E21" },
  { id: 22, titulo: "Missão do Crismado",       subtitulo: "O confirmado como testemunha de Cristo no mundo", secao: "Escatologia e Missão", cor: "dourado", badge: "E22" },
];

export const secoes = [
  "Iniciação Cristã",
  "Liturgia e Fé",
  "Sacramentos",
  "Sagrada Escritura",
  "Vida Cristã",
  "História e Teologia",
  "Escatologia e Missão",
];

export const corMap: Record<Cor, { bg: string; text: string; border: string }> = {
  roxo:     { bg: "var(--primary-bg)",  text: "var(--primary-text)",  border: "var(--primary)"  },
  dourado:  { bg: "var(--gold-bg)",     text: "var(--gold-text)",     border: "var(--gold)"     },
  verde:    { bg: "var(--green-bg)",    text: "var(--green-text)",    border: "var(--green)"    },
  azul:     { bg: "var(--blue-bg)",     text: "var(--blue-text)",     border: "var(--blue)"     },
  vermelho: { bg: "var(--red-bg)",      text: "var(--red-text)",      border: "var(--red)"      },
  teal:     { bg: "var(--teal-bg)",     text: "var(--teal-text)",     border: "var(--teal)"     },
};
