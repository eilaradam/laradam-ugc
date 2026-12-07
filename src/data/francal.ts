// Proposta Francal · Produtos Digitais (reunião de 18/11/2026 com o Jackson).
// Todos os valores e textos ficam aqui. Mudou preço? Mexe só neste arquivo.

export const FR_WHATS_NUM = "5512988729264";

export const FR_NUMEROS = [
  { b: "+2.000", t: "creators em rede, por cidade e nicho" },
  { b: "+200", t: "marcas atendidas" },
  { b: "+100", t: "campanhas gerenciadas" },
];

export const FR_MARCAS = ["Mercado Livre Experience", "Magalu", "ZAP Imóveis", "OLX", "Netshoes Run", "Brinox", "Copacol", "Frooty", "Little Duck", "Cama in Box", "Coza", "Sofá na Caixa"];

// O que ouvimos na reunião. Mostra que a proposta foi feita pra eles.
export const FR_ENTENDEMOS = [
  { t: "Vídeo como bônus do plano", d: "O conteúdo de creator entra nos planos de mídia que vocês vendem aos expositores. O custo precisa caber dentro do pacote." },
  { t: "Custo fechado pro ano", d: "Valor por conteúdo e por expositor definido agora, pra entrar na DRE e no forecast de 2027." },
  { t: "Antes, durante e depois da feira", d: "Vídeo pra aquecer o lançamento, gravar no stand e voltar a falar com quem visitou e não comprou." },
  { t: "Sem amarra de prazo", d: "Os contratos com os expositores são anuais. O vídeo precisa rodar quando a estratégia pedir, sem data travando." },
];

// Só vídeos de OUTRAS creators da rede (portfólio de gestão + eventos). Nenhum vídeo da Lara.
// mp4 = arquivo local (eventos). ig = reel do Instagram, abre o embed num modal; capa local em /capas-ig.
export type Video = { tipo: "mp4" | "ig"; src: string; poster: string; marca: string; titulo: string; nicho: string; formato: "Tradicional" | "Presencial" };

export const FR_NICHOS = ["Todos", "Feiras e eventos", "Infantil e escolar", "Wellness e alimentação", "Casa e produto", "Varejo e marketplace"] as const;

const ig = (code: string, marca: string, titulo: string, nicho: string): Video => ({ tipo: "ig", src: code, poster: `/capas-ig/${code}.webp`, marca, titulo, nicho, formato: "Tradicional" });
const ev = (arq: string, marca: string, titulo: string): Video => ({ tipo: "mp4", src: `/eventos/videos/${arq}.mp4`, poster: `/eventos/videos/${arq}.jpg`, marca, titulo, nicho: "Feiras e eventos", formato: "Presencial" });

export const FR_VIDEOS: Video[] = [
  ev("cama-in-box", "Cama in Box", "Mercado Livre Experience"),
  ev("frooty-netshoes", "Frooty", "Netshoes Run"),
  ev("cama-2", "Cama in Box", "Stand na feira"),
  ev("olx-2", "OLX", "Ação em loja"),
  ig("DUjAJxnjdZe", "Little Duck", "Sofá de brincar", "Infantil e escolar"),
  ig("DSXnRGlDQSH", "Little Duck", "Conheça a fábrica", "Infantil e escolar"),
  ig("DLar1CxO9dY", "Magalu", "Papelaria", "Infantil e escolar"),
  ig("DLaQPpTOuQ-", "Magalu", "Liquidação da Metade", "Infantil e escolar"),
  ig("DSI1HbikZge", "Frooty", "Pós-corrida", "Wellness e alimentação"),
  ig("DSBG8z5kbxf", "Frooty", "Na rotina", "Wellness e alimentação"),
  ig("DUY_yYNCKRx", "Copacol", "Salada com frango", "Wellness e alimentação"),
  ig("DIR8uSzPDE5", "Copacol", "Peixe na grelha", "Wellness e alimentação"),
  ig("DUY_qQwAmRW", "Brinox", "5 motivos · Ceramiclife", "Casa e produto"),
  ig("DTgWK53ErIb", "Brinox", "Panela que não gruda", "Casa e produto"),
  ig("DbI8BXWgbXU", "Coza", "Cesto de lavanderia", "Casa e produto"),
  ig("DbRTjSqhSH6", "Coza", "Linha Dry · geladeira", "Casa e produto"),
  ig("DHmLuhpNWQt", "OLX", "A amiga que compra tudo", "Varejo e marketplace"),
  ig("DLbE5YXp7nn", "Magalu", "Item no carrinho", "Varejo e marketplace"),
  ig("DIcBndMP5DC", "ZAP Imóveis", "POV: a amiga exigente", "Varejo e marketplace"),
  ig("DOZM18bj5kA", "OLX", "15 anos · cupons", "Varejo e marketplace"),
];

export const FR_HERO_VIDEOS = ["/eventos/videos/hero-cama.mp4", "/eventos/videos/hero-frooty.mp4", "/eventos/videos/hero-zap.mp4"];

// ===== PACOTE 6 VERSÕES (o formato que a Francal já vende: 2 vídeos × 3 ganchos) =====
export const FR_GANCHO = 70; // gancho extra (definido pela Lara em 07/12/2026)
export const FR_VERSOES = {
  nome: "Pacote 6 Versões",
  videos: 2,
  ganchos: 3,
  preco: 2 * 500 + 4 * 70, // 2 vídeos + 4 ganchos extras (cada vídeo já vem com 1) = R$ 1.280
  inclui: [
    "1 creator escolhida pelo perfil do expositor",
    "2 vídeos com 3 ganchos cada = 6 versões pra testar",
    "Roteiro dos 2 vídeos e dos 6 ganchos",
    "Gestão completa e vídeos editados",
    "Uso em anúncio sem prazo",
  ],
};

// ===== PACOTE EXPOSITOR (o "6 vídeos" que a Francal já vende) =====
export const FR_PACOTE = {
  nome: "Pacote Expositor",
  videos: 6,
  preco: 2700, // SUGESTÃO: R$ 450 por vídeo (10% abaixo do avulso), com gestão e uso sem prazo
  cheio: 3000, // 6 × R$ 500
  formatos: [
    { id: "2x3", rotulo: "2 creators × 3 vídeos", d: "Duas creators, cada uma grava 3 vídeos. Mais profundidade em cada perfil." },
    { id: "3x2", rotulo: "3 creators × 2 vídeos", d: "Três creators, 2 vídeos cada. Mais rostos e públicos diferentes pra testar." },
  ],
  inclui: [
    "Seleção das creators pelo perfil do expositor",
    "Roteiro de cada vídeo, aprovado antes de gravar",
    "Gestão completa: envio do produto, prazos e revisão",
    "Vídeos verticais editados, prontos pra anúncio",
    "Uso em anúncio sem prazo",
    "Painel de aprovação da marca",
  ],
};

// ===== CONTEÚDOS GERAIS: valor por conteúdo, por volume. Pedido mínimo: 10 conteúdos. =====
export const FR_MINIMO = 10;
export const FR_FAIXAS = [
  { faixa: "10 a 19", min: 10, tradicional: 500, presencial: 690 },
  { faixa: "20 a 49", min: 20, tradicional: 450, presencial: 640 },
  { faixa: "50 ou mais", min: 50, tradicional: 450, presencial: 600 }, // mínimo do tradicional: R$ 450 (Lara, 07/12)
];
export const precoPorVolume = (qtd: number, tipo: "tradicional" | "presencial") => {
  const f = [...FR_FAIXAS].reverse().find((x) => qtd >= x.min) ?? FR_FAIXAS[0];
  return f[tipo];
};

export const FR_FORMATOS = [
  { id: "tradicional", nome: "UGC tradicional", onde: "Na casa da creator", d: "O expositor manda o produto, a creator grava seguindo o roteiro e a gente entrega editado. Serve pra review, demonstração, unboxing e lançamento.", poster: "/capas-ig/DTgWK53ErIb.webp", src: "" },
  { id: "presencial", nome: "UGC presencial", onde: "No stand, na feira ou no showroom", d: "Creators de São Paulo gravando no local, com o produto e o movimento da feira. Ideal pra lançamento de coleção e cobertura de stand.", poster: "/eventos/videos/cama-in-box.jpg", src: "/eventos/videos/cama-in-box.mp4" },
];

// Ciclo de um expositor ao longo do ano (o que o Jackson descreveu com a Molim).
export const FR_CICLO = [
  { k: "Showroom", t: "Gravação do lançamento", d: "Meses antes da feira, gravamos a coleção nova no showroom ou com envio de produto." },
  { k: "Pré-feira", t: "Aquecimento", d: "Os vídeos rodam 2 a 3 meses antes, chamando o comprador pro stand." },
  { k: "Feira", t: "Presencial no stand", d: "Creators gravam o produto e o movimento do evento, em São Paulo." },
  { k: "Pós-feira", t: "Reabordagem", d: "Vídeo novo pra quem visitou e não comprou. O uso sem prazo deixa rodar quando fizer sentido." },
];

export const FR_PROCESSO = [
  { t: "Briefing", d: "Vocês mandam o expositor, o produto e o objetivo." },
  { t: "Casting", d: "Subimos opções de creators no painel, com portfólio, idade e região." },
  { t: "Roteiro", d: "Um roteiro por vídeo, aprovado antes de gravar." },
  { t: "Gravação", d: "Com envio de produto ou presencial, com direção." },
  { t: "Entrega", d: "Vídeo editado, com 1 rodada de ajuste, no painel da marca." },
];

export const FR_FAQ = [
  { q: "Qual é o pedido mínimo?", a: "Para vídeos avulsos, 10 vídeos. O Pacote 6 Versões e o Pacote Expositor são formatos especiais pensados pro plano de mídia de vocês e podem ser contratados por expositor." },
  { q: "O que é um gancho?", a: "É a abertura do vídeo, os primeiros segundos que fazem a pessoa parar de rolar. Com 3 ganchos pro mesmo vídeo, vocês testam no anúncio qual chama mais atenção e investem no que funciona. Gancho extra: R$ 70." },
  { q: "Por quanto tempo posso usar os vídeos em anúncio?", a: "Sem prazo. Vale pra mídia paga, site, e-commerce, marketplace e redes, e vocês podem repassar ao expositor. Vocês decidem quando rodar, durante o contrato e depois." },
  { q: "Quem escolhe as creators?", a: "Vocês e o expositor. Subimos opções no painel com portfólio completo, faixa etária, região e estilo. Só grava quem for aprovado." },
  { q: "Posso mostrar o painel pro meu cliente?", a: "Sim. Cada marca tem a sua área e nenhum dado nosso aparece. Vocês fazem a ponte com o expositor." },
  { q: "E feira fora de São Paulo ou com mais dias?", a: "As feiras da Francal são em São Paulo e já estão na base. Para outros lugares ou mais dias de captação, montamos o valor junto." },
  { q: "Dá pra juntar vários expositores no mesmo evento?", a: "Sim, e é o que recomendamos: um pacote por feira juntando os clientes de vocês, pra otimizar creators, logística e custo." },
];

// Ideias prontas pros expositores que o Jackson citou na reunião. Público B2B: lojista, comprador, distribuidor.
export const FR_IDEIAS = [
  {
    marca: "Molim",
    contexto: "Fábrica com linhas licenciadas, que leva lançamentos pra feira.",
    formato: "Pacote Expositor, presencial no showroom (março e abril) e rodando 2 a 3 meses antes da feira.",
    ganchos: [
      "Lojista: os personagens que as crianças vão pedir em 2027 já estão aqui.",
      "Entrei no showroom da Molim antes da feira. Olha o que vem por aí.",
      "Se a sua loja vende material escolar, salva esse vídeo antes da feira.",
    ],
  },
  {
    marca: "Leonora",
    contexto: "Distribuidora grande de material escolar do Sul.",
    formato: "Pacote 6 Versões com envio de produto, falando com papelarias e revendas.",
    ganchos: [
      "Vai abastecer a papelaria pra volta às aulas? Começa por aqui.",
      "Uma professora abrindo o kit que chega na sua loja.",
      "O que não pode faltar na prateleira em janeiro.",
    ],
  },
  {
    marca: "Bolsas e mochilas",
    contexto: "A marca de bolsas e mochilas que acabou de entrar.",
    formato: "Pacote 6 Versões com uma mãe ou estudante, mais um vídeo pós-feira.",
    ganchos: [
      "Mochila que aguenta o ano letivo inteiro? Testei.",
      "Lojista: essa é a coleção que as mães vão procurar na sua loja.",
      "Passou no nosso stand e não fechou pedido? Ainda dá tempo.",
    ],
  },
];

export const FR_VALIDADE = "31/01/2027"; // SUGESTÃO: confirmar com a Lara
export const FR_PASSOS = [
  { t: "Vocês aprovam", d: "Formato e valores pro planejamento de 2027." },
  { t: "Contrato anual", d: "Valores fixos pro ano, com uso sem prazo em contrato." },
  { t: "Primeiro briefing", d: "Em janeiro, com os expositores que já entraram." },
];
