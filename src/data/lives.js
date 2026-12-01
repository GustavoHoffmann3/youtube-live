const imagens = import.meta.glob("../assets/live-*.webp", {
  eager: true,
  import: "default",
});

export const categorias = [
  "Tudo",
  "Música",
  "Games",
  "Notícias",
  "Esportes",
  "Tecnologia",
  "Conversas",
  "IRL",
];

export const lives = [
  {
    id: 6,
    titulo: "Arena nacional de esports",
    canal: "Arena BR",
    categoria: "Games",
    jogo: "Counter-Strike 2",
    espectadores: 67400,
    foto: "arena",
    recompensa: true,
  },
  {
    id: 2,
    titulo: "Sessions ao vivo: novos sons do Brasil",
    canal: "Som Livre",
    categoria: "Música",
    espectadores: 42000,
    foto: "sessions",
  },
  {
    id: 1,
    exclusiva: true,
    titulo: "Rumo ao Mestre! Ranked com inscritos",
    canal: "Erick Gameplays",
    categoria: "Games",
    jogo: "Valorant",
    espectadores: 18432,
    foto: "valorant",
    recompensa: true,
    inscritos: "2,84 mi de inscritos",
    curtidas: 41000,
    duracao: "Começou há 1 hora e 28 minutos",
    subtitulo: "Ranked com a comunidade — ao vivo com Erick Gameplays",
    descricao:
      "Hoje a meta é chegar ao Mestre no Valorant. Partidas com inscritos, desafios do chat e análise das melhores jogadas. Apoios via Pix aparecem em tempo real na transmissão.",
    tags: ["ErickGameplays", "Valorant", "RankedAoVivo"],
  },
  {
    id: 3,
    exclusiva: true,
    titulo: "Papo de futuro: IA para todo mundo",
    canal: "Manual Tech",
    categoria: "Tecnologia",
    espectadores: 8700,
    foto: "podcast",
  },
  {
    id: 4,
    titulo: "Bastidores do festival, direto do palco",
    canal: "Live Sessions",
    categoria: "IRL",
    espectadores: 31000,
    foto: "palco",
  },
  {
    id: 5,
    titulo: "Festival Aurora ao vivo de São Paulo",
    canal: "Festival Aurora",
    categoria: "Música",
    espectadores: 842391,
    foto: "festival",
    descricao:
      "A noite principal começa agora com shows inéditos e acesso aos bastidores.",
  },
  {
    id: 7,
    titulo: "Resumo Agora: as notícias do dia",
    canal: "Resumo Agora",
    categoria: "Notícias",
    espectadores: 12000,
    foto: "podcast",
  },
  {
    id: 8,
    titulo: "Depois do jogo: análise da rodada",
    canal: "Esporte em Pauta",
    categoria: "Esportes",
    espectadores: 5600,
    foto: "arena",
  },
  {
    id: 9,
    titulo: "Conversa de fim de noite",
    canal: "Mesa Aberta",
    categoria: "Conversas",
    espectadores: 2100,
    foto: "podcast",
  },
  {
    id: 10,
    exclusiva: true,
    titulo: "Explorando Shibuya à noite",
    canal: "Tokyo Walks",
    categoria: "IRL",
    espectadores: 12400,
    foto: "shibuya",
    descricao: "Explore Tóquio ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Tóquio"],
  },
  {
    id: 11,
    titulo: "Passeando pelas ruas de Akihabara",
    canal: "Japão sem Filtro",
    categoria: "IRL",
    espectadores: 8300,
    foto: "akihabara",
    descricao: "Explore Tóquio ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Tóquio"],
  },
  {
    id: 12,
    titulo: "Conhecendo as ruas de Seul",
    canal: "Seoul Explorer",
    categoria: "IRL",
    espectadores: 5600,
    foto: "seoul",
    descricao: "Explore Seul ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Seul"],
  },
  {
    id: 13,
    titulo: "Caminhando pela Times Square",
    canal: "NYC Live",
    categoria: "IRL",
    espectadores: 21800,
    foto: "times-square",
    descricao: "Explore Nova York ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Nova York"],
  },
  {
    id: 14,
    titulo: "Passeio pela orla de Copacabana",
    canal: "Rio Ao Vivo",
    categoria: "IRL",
    espectadores: 15200,
    foto: "copacabana",
    descricao:
      "Explore Rio de Janeiro ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Rio de Janeiro"],
  },
  {
    id: 15,
    titulo: "Explorando a Avenida Paulista",
    canal: "SP nas Ruas",
    categoria: "IRL",
    espectadores: 7400,
    foto: "paulista",
    descricao: "Explore São Paulo ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "São Paulo"],
  },
  {
    id: 16,
    titulo: "Caminhada pelo centro de Londres",
    canal: "London Walks",
    categoria: "IRL",
    espectadores: 9800,
    foto: "london",
    descricao: "Explore Londres ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Londres"],
  },
  {
    id: 17,
    titulo: "Passeio pelos arredores da Torre Eiffel",
    canal: "Paris Explorer",
    categoria: "IRL",
    espectadores: 11300,
    foto: "paris",
    descricao: "Explore Paris ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Paris"],
  },
  {
    id: 18,
    titulo: "Conhecendo as praias de Florianópolis",
    canal: "Floripa Live",
    categoria: "IRL",
    espectadores: 3200,
    foto: "floripa",
    descricao: "Explore Florianópolis ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Florianópolis"],
  },
  {
    id: 19,
    titulo: "Explorando o porto de Sydney",
    canal: "Aussie Explorer",
    categoria: "IRL",
    espectadores: 4100,
    foto: "sydney",
    descricao: "Explore Sydney ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Sydney"],
  },
  {
    id: 20,
    titulo: "Conhecendo a Cidade do Cabo",
    canal: "Africa Adventures",
    categoria: "IRL",
    espectadores: 2800,
    foto: "cape-town",
    descricao:
      "Explore Cidade do Cabo ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Cidade do Cabo"],
  },
  {
    id: 21,
    titulo: "Explorando Dubai à noite",
    canal: "Dubai Live",
    categoria: "IRL",
    espectadores: 13600,
    foto: "dubai",
    descricao: "Explore Dubai ao vivo e acompanhe o passeio pelo chat.",
    tags: ["IRL", "Viagem", "Dubai"],
  },
].map((live) => ({
  ...live,
  aoVivo: true,
  imagem: imagens[`../assets/live-${live.foto}.webp`],
}));

export const destaque = lives.find((live) => live.id === 5);

export function abreviar(numero) {
  return new Intl.NumberFormat("pt-BR", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(numero);
}

export function iniciais(nome) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}
