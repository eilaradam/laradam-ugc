export const SITE = {
  name: "Lara Dam",
  role: "UGC Creator & Content Strategist",
  location: "Litoral de SP, Brasil",
  email: "laradam.ugc@gmail.com",
  instagram: "@eilaradam",
  tiktok: "@eularadam",
  whatsapp: "5512988729264",
  whatsappLabel: "(12) 98872-9264",
};

export const STATS = [
  { value: "1000+", label: "Vídeos gravados" },
  { value: "300+", label: "Parceiros" },
  { value: "140M+", label: "Views acumulados" },
  { value: "3 anos", label: "De experiência" },
];

export const MARQUEE_ITEMS = [
  "UGC de Conversão",
  "Criativos de Alta Performance",
  "Roteiros Estratégicos",
  "Fotos Lifestyle",
  "Conteúdo E-commerce",
  "Consultoria UGC",
  "Publipost",
];

export const ABOUT = {
  greeting: "Oie, eu sou a Lara Dam",
  body: "Tenho 27 anos e sou UGC Creator e estrategista de conteúdo no Litoral de SP. Com 3 anos de experiência, meu trabalho é focado em criar conexões reais e estratégias de alta conversão para marcas que buscam destaque. Com uma bagagem sólida de mais de 1000 vídeos gravados e parcerias com mais de 300 marcas parceiras, utilizo meu olhar analítico para transformar produtos em desejos de consumo, garantindo autoridade e resultados concretos através de um conteúdo autêntico e humano.",
  body2:
    "Mais de 140M de views em campanhas, recorde de CTR no Meta, CPA reduzido em até 38% e ROAS de 2.4x. Conteúdo que virou playbook de criativo pra marcas como InfinitePay, Méliuz e DT3.",
};

export type Service = {
  title: string;
  description: string;
  icon: string; // nome do ícone Lucide
  tag?: string;
  highlight?: boolean;
};

export const SERVICES: Service[] = [
  {
    title: "UGC de Conversão",
    description: "Vídeos autênticos pensados pra vender.",
    icon: "Video",
    tag: "Mais pedido",
    highlight: true,
  },
  {
    title: "Criativos para Tráfego",
    description: "Ads otimizados pro Meta, TikTok e YouTube.",
    icon: "Target",
  },
  {
    title: "Roteiros Estratégicos",
    description: "Scripts validados por performance.",
    icon: "FileText",
  },
  {
    title: "Fotos Lifestyle",
    description: "Imagens com direção de arte pra campanhas.",
    icon: "Camera",
  },
  {
    title: "Conteúdo E-commerce",
    description: "Pacotes mensais pra manter o feed vivo.",
    icon: "ShoppingBag",
  },
  {
    title: "Consultoria UGC",
    description: "Briefing, curadoria e direção de creators.",
    icon: "Sparkles",
  },
];

export type Category = {
  slug: string;
  name: string;
  tagline: string;
};

/**
 * Fotos da capa nova (HeroCapaGrande). É SÓ AQUI que se troca a imagem do carrossel:
 * põe o arquivo em /public e escreve o caminho abaixo. A ordem da lista é a ordem
 * que aparece. `legenda` é opcional, some se ficar vazia.
 */
export type HeroFoto = {
  src: string;
  alt?: string;
  legenda?: string;
  /** Enquadramento dentro da faixa. Padrao "center 28%". Ex: "center top", "50% 40%". */
  posicao?: string;
};

// A faixa da capa é larga e baixa: foto HORIZONTAL serve muito melhor.
// Das quatro, só a fotobio é horizontal, por isso ela abre o carrossel.
// As verticais viram close (a faixa mostra ~1/4 da altura delas): o `posicao`
// ajusta qual pedaço aparece. Pra capa ficar top, o ideal é subir mais fotos
// horizontais aqui.
// (a lara-sobre.jpg ficou de fora: tem só 724px de largura, esticada na faixa
// fica borrada e o rosto não cabe no corte. É só adicionar de volta se quiser.)
export const HERO_FOTOS: HeroFoto[] = [
  { src: "/fotobio.png", alt: "Lara Dam", posicao: "center 32%" },
  { src: "/2.png", alt: "Lara Dam", posicao: "center 17%" },
  { src: "/lara-sobre1.png", alt: "Lara Dam", posicao: "center 12%" },
];

export const CATEGORIES: Category[] = [
  { slug: "all", name: "Todos", tagline: "" },
  { slug: "ia", name: "Conteúdo com IA", tagline: "Inteligência artificial virando conteúdo" },
  { slug: "tech", name: "Tech & Apps", tagline: "Apps e gadgets em linguagem humana" },
  { slug: "gastronomia", name: "Gastronomia", tagline: "Comida que dá água na boca" },
  { slug: "casa", name: "Casa & Deco", tagline: "Ambientes que inspiram" },
  { slug: "beleza", name: "Beleza", tagline: "Produtos que viram ritual" },
  { slug: "financas", name: "Finanças", tagline: "Dinheiro e fintech sem complicação" },
  { slug: "food", name: "Drinks e Sobremesas", tagline: "Bebidas, doces e sabores que viram desejo" },
  { slug: "saude", name: "Saúde & Fitness", tagline: "Suplementos e bem-estar que viram rotina" },
  { slug: "moda", name: "Moda", tagline: "Outfits que contam história" },
  { slug: "viagem", name: "Viagem", tagline: "Experiências & destinos" },
];

export type Video = {
  id: string;
  title: string;
  category: string;
  brand: string;
  views?: string;
  youtubeId?: string;
  /** Reel publicado no Instagram (código da URL, ex: "Ddmx8TpR2_c"). Precisa de `thumbnail` local, o IG não deixa puxar a capa. */
  instagram?: string;
  /** Vídeo .mp4 baixado localmente (public/videos-ig/<code>.mp4). Toca num <video> nativo, sem o embed/chrome do Instagram (curtidas, link do post). Tem prioridade sobre `instagram` no player. */
  videoLocal?: string;
  /** Marca desligou o embed desse post: o clique abre no Instagram em vez do player. */
  externo?: boolean;
  /** Curtidas (Instagram) ou views (YouTube) pra ordenar os carrosséis por engajamento. */
  engajamento?: number;
  thumbnail?: string;
  featured?: boolean;
  landscape?: boolean; // abre o modal em 16:9 ao invés de 9:16 (vertical)
  audioOnly?: boolean; // toca o áudio mas esconde o vídeo com overlay de waveform
};

export const VIDEOS: Video[] = [
  // CONTEÚDO COM IA
  { id: "e-eitaia-1", title: "Eita IA", category: "ia", brand: "Eita IA", videoLocal: "/entregas/eitaia-1.mp4", thumbnail: "/entregas/eitaia-1.jpg" },
  { id: "e-iveteia-1", title: "Ivete.IA", category: "ia", brand: "Ivete.IA", videoLocal: "/entregas/iveteia-1.mp4", thumbnail: "/entregas/iveteia-1.jpg" },
  { id: "e-hicreator-1", title: "HiCreator", category: "ia", brand: "HiCreator", videoLocal: "/entregas/hicreator-1.mp4", thumbnail: "/entregas/hicreator-1.jpg" },
  { id: "ia1", title: "Vozo", category: "ia", brand: "Vozo", youtubeId: "PlrpWvdSK1s" },
  { id: "ia2", title: "Sintra", category: "ia", brand: "Sintra", youtubeId: "FlbG-BtKedg" },
  { id: "ia3", title: "Vozo", category: "ia", brand: "Vozo", youtubeId: "QmKELZR_GeM" },
  { id: "ia4", title: "Ace Studio", category: "ia", brand: "Ace Studio", youtubeId: "s_U9EUNP_o0" },
  { id: "ia5", title: "Hostgator", category: "ia", brand: "Hostgator", youtubeId: "rnb44YHTlAY" },

  // GASTRONOMIA
  { id: "e-descorcha-1", title: "Descorcha", category: "gastronomia", brand: "Descorcha", videoLocal: "/entregas/descorcha-1.mp4", thumbnail: "/entregas/descorcha-1.jpg" },
  { id: "e-descorcha-2", title: "Descorcha", category: "gastronomia", brand: "Descorcha", videoLocal: "/entregas/descorcha-2.mp4", thumbnail: "/entregas/descorcha-2.jpg" },
  { id: "e-abelheiro-4", title: "Abelheiro", category: "gastronomia", brand: "Abelheiro", videoLocal: "/entregas/abelheiro-4.mp4", thumbnail: "/entregas/abelheiro-4.jpg" },
  { id: "e-abelheiro-3", title: "Abelheiro", category: "gastronomia", brand: "Abelheiro", videoLocal: "/entregas/abelheiro-3.mp4", thumbnail: "/entregas/abelheiro-3.jpg" },
  { id: "e-abelheiro-2", title: "Abelheiro", category: "gastronomia", brand: "Abelheiro", videoLocal: "/entregas/abelheiro-2.mp4", thumbnail: "/entregas/abelheiro-2.jpg" },
  { id: "g-oliv1", title: "Oliv", category: "gastronomia", brand: "Oliv", youtubeId: "UeU757r2FUw" },
  { id: "g-oliv2", title: "Oliv", category: "gastronomia", brand: "Oliv", youtubeId: "rrIv0BFvq38" },
  { id: "g1", title: "Ateliê", category: "gastronomia", brand: "Ateliê", youtubeId: "0FhBNV71z9A" },
  { id: "g2", title: "Ateliê", category: "gastronomia", brand: "Ateliê", youtubeId: "XmjA7cpCPfQ" },
  { id: "g3", title: "Rap10", category: "gastronomia", brand: "Rap10", youtubeId: "orhbzi_XYiA" },
  { id: "g4", title: "Rap10", category: "gastronomia", brand: "Rap10", youtubeId: "It7GiFzsOe0" },
  { id: "g5", title: "Copacol", category: "gastronomia", brand: "Copacol", youtubeId: "Kq93tU1dYuA" },
  { id: "e-bomdemais-1", title: "Bom Demais", category: "food", brand: "Bom Demais", videoLocal: "/entregas/bomdemais-1.mp4", thumbnail: "/entregas/bomdemais-1.jpg" },
  { id: "e-wine-1", title: "Wine", category: "food", brand: "Wine", videoLocal: "/entregas/wine-1.mp4", thumbnail: "/entregas/wine-1.jpg" },
  { id: "e-voltavibe-1", title: "Volta Vibe", category: "food", brand: "Volta Vibe", videoLocal: "/entregas/voltavibe-1.mp4", thumbnail: "/entregas/voltavibe-1.jpg" },
  { id: "g6", title: "Tropical", category: "food", brand: "Tropical", youtubeId: "QgCK-EJKTm0" },

  // BELEZA
  { id: "b-creamy", title: "Creamy", category: "beleza", brand: "Creamy", youtubeId: "08Bl9O930Kg" },
  { id: "b-anethun", title: "Anethun", category: "beleza", brand: "Anethun", youtubeId: "YwEt7sa0zAE" },
  { id: "b-noma", title: "Noma", category: "beleza", brand: "Noma", youtubeId: "TbRE2_mezCg" },
  { id: "b1", title: "Box Magenta", category: "beleza", brand: "Box Magenta", views: "500k", youtubeId: "6kvtFKsPQPw" },
  { id: "b2", title: "Inglot", category: "beleza", brand: "Inglot", youtubeId: "0g1pFDhxi-4" },
  { id: "b3", title: "Rituaria", category: "beleza", brand: "Rituaria", youtubeId: "Yt_UjtmiMgg" },
  { id: "b4", title: "Rituaria", category: "beleza", brand: "Rituaria", youtubeId: "CzO13_qS6Fs" },
  { id: "b5", title: "Musquee", category: "beleza", brand: "Musquee", youtubeId: "ctKWcVRF35k" },
  { id: "b6", title: "Quintal", category: "beleza", brand: "Quintal", youtubeId: "U_T_I-vcM7k" },
  { id: "b7", title: "Quintal", category: "beleza", brand: "Quintal", youtubeId: "aTe89tMdv28" },
  { id: "b8", title: "Quintal", category: "beleza", brand: "Quintal", youtubeId: "UCgbmlmT618" },
  { id: "b9", title: "Amobeleza", category: "beleza", brand: "Amobeleza", youtubeId: "V5gvw_l08go" },
  { id: "b10", title: "Belleton", category: "beleza", brand: "Belleton", youtubeId: "_d2dByXfvIw" },
  { id: "b11", title: "Rarissima", category: "beleza", brand: "Rarissima", youtubeId: "dj9LD5x8MWI" },
  { id: "b12", title: "Box Magenta", category: "beleza", brand: "Box Magenta", youtubeId: "XwhHAl2LJ6k" },
  { id: "b13", title: "Box Magenta", category: "beleza", brand: "Box Magenta", youtubeId: "cDRldAKYyKU" },
  { id: "b14", title: "Cand Óculos", category: "beleza", brand: "Cand", youtubeId: "JPz1wMt_R4I" },
  { id: "b15", title: "Bem Me Fiz", category: "beleza", brand: "Bem Me Fiz", youtubeId: "P3UrVHbwI9g" },
  { id: "b16", title: "Botox", category: "beleza", brand: "Botox", youtubeId: "YOmm3Zi87PE" },
  // (a pedido da Lara, 01/10: fica em último em Beleza)
  { id: "s-pharma-pdrn", title: "Pharmapele PDRN", category: "beleza", brand: "Pharmapele", youtubeId: "r5Ls6pbsmWQ" },

  // CASA & DECO
  { id: "e-caixatomada-1", title: "Caixa Tomada", category: "casa", brand: "Caixa Tomada", videoLocal: "/entregas/caixatomada-1.mp4", thumbnail: "/entregas/caixatomada-1.jpg" },
  { id: "e-caixatomada-2", title: "Caixa Tomada", category: "casa", brand: "Caixa Tomada", videoLocal: "/entregas/caixatomada-2.mp4", thumbnail: "/entregas/caixatomada-2.jpg" },
  { id: "e-coala-1", title: "Coala", category: "casa", brand: "Coala", videoLocal: "/entregas/coala-1.mp4", thumbnail: "/entregas/coala-1.jpg" },
  { id: "e-coala-2", title: "Coala", category: "casa", brand: "Coala", videoLocal: "/entregas/coala-2.mp4", thumbnail: "/entregas/coala-2.jpg" },
  { id: "e-eos-6", title: "EOS", category: "casa", brand: "EOS", videoLocal: "/entregas/eos-6.mp4", thumbnail: "/entregas/eos-6.jpg" },
  { id: "e-eos-7", title: "EOS", category: "casa", brand: "EOS", videoLocal: "/entregas/eos-7.mp4", thumbnail: "/entregas/eos-7.jpg" },
  { id: "e-iwannasleep-1", title: "I Wanna Sleep", category: "casa", brand: "I Wanna Sleep", videoLocal: "/entregas/iwannasleep-1.mp4", thumbnail: "/entregas/iwannasleep-1.jpg" },
  { id: "e-iwannasleep-2", title: "I Wanna Sleep", category: "casa", brand: "I Wanna Sleep", videoLocal: "/entregas/iwannasleep-2.mp4", thumbnail: "/entregas/iwannasleep-2.jpg" },
  { id: "e-eos-5", title: "EOS", category: "casa", brand: "EOS", videoLocal: "/entregas/eos-5.mp4", thumbnail: "/entregas/eos-5.jpg" },
  { id: "e-eos-1", title: "EOS", category: "casa", brand: "EOS", videoLocal: "/entregas/eos-1.mp4", thumbnail: "/entregas/eos-1.jpg" },
  { id: "e-zapimoveis-1", title: "Zap Imóveis", category: "casa", brand: "Zap Imóveis", videoLocal: "/entregas/zapimoveis-1.mp4", thumbnail: "/entregas/zapimoveis-1.jpg" },
  { id: "e-brinox-1", title: "Brinox", category: "casa", brand: "Brinox", videoLocal: "/entregas/brinox-1.mp4", thumbnail: "/entregas/brinox-1.jpg" },
  { id: "d-noroeste", title: "Noroeste Solar", category: "casa", brand: "Noroeste Solar", youtubeId: "vP3qucUXC8I" },
  { id: "d-hoomy", title: "Hoomy", category: "casa", brand: "Hoomy", youtubeId: "IcBBViuO6Gw" },
  // Short sem maxresdefault/sddefault no YouTube (dão 404): fixamos a capa
  // vertical oar2 direto pra não depender da cascata de fallback do VideoCard.
  { id: "d-lorenzetti", title: "Lorenzetti", category: "casa", brand: "Lorenzetti", youtubeId: "7k843Vkuipo", thumbnail: "https://i.ytimg.com/vi/7k843Vkuipo/oar2.jpg" },
  { id: "d-unipega", title: "Unipega", category: "casa", brand: "Unipega", youtubeId: "rkdMNa32XhY" },
  { id: "d-coza2", title: "Coza", category: "casa", brand: "Coza", youtubeId: "nbq1HzdlPJE", thumbnail: "/coza-organizadores-capa.jpg" },
  { id: "d1", title: "DT3", category: "casa", brand: "DT3", youtubeId: "Imt3HZDlCXU" },
  { id: "d2", title: "DT3", category: "casa", brand: "DT3", youtubeId: "JwblS_1IReM" },
  { id: "d3", title: "DT3", category: "casa", brand: "DT3", youtubeId: "RPNeR2ANyrM" },
  { id: "d4", title: "Coza", category: "casa", brand: "Coza", youtubeId: "1Fm5v3bSdKM" },
  { id: "d5", title: "Coala", category: "casa", brand: "Coala", youtubeId: "plSEfBiygVw" },
  { id: "d6", title: "Coala", category: "casa", brand: "Coala", youtubeId: "tClA-xjxP68" },
  { id: "d7", title: "Mez Móveis", category: "casa", brand: "Mez Móveis", youtubeId: "R-y96AP_NLo" },
  { id: "d8", title: "Mez Móveis", category: "casa", brand: "Mez Móveis", youtubeId: "mEc4A2oJ0_w" },
  { id: "d9", title: "Vinagreen", category: "casa", brand: "Vinagreen", youtubeId: "8T_dTUk5oX4" },
  { id: "d10", title: "Offertus", category: "casa", brand: "Offertus", youtubeId: "ucf6vv64SNY" },
  { id: "d11", title: "Velds", category: "casa", brand: "Velds", youtubeId: "TZK3XeajRyI" },
  { id: "d12", title: "Velds", category: "casa", brand: "Velds", youtubeId: "i9dHLO0VlFk" },
  { id: "d13", title: "Lumai", category: "casa", brand: "Lumai", youtubeId: "2y9Xe6Q5eMc" },
  { id: "d14", title: "Lumai", category: "casa", brand: "Lumai", youtubeId: "0Mkvi_n-bFU" },

  // FOOD & BEBIDAS
  { id: "o1", title: "Cafeza", category: "food", brand: "Cafeza", youtubeId: "R-PC_tGXdFk" },
  { id: "o2", title: "Tropical", category: "food", brand: "Tropical", youtubeId: "bUf0ItCQdUU" },
  { id: "o3", title: "Tropical", category: "food", brand: "Tropical", youtubeId: "vFmYLAliwIk" },
  { id: "o4", title: "Smoo Sorvete", category: "food", brand: "Smoo", youtubeId: "AXzcHi_Qq_Y" },

  // SAÚDE & FITNESS
  { id: "e-creatinarosa-1", title: "Creatina Rosa", category: "saude", brand: "Creatina Rosa", videoLocal: "/entregas/creatinarosa-1.mp4", thumbnail: "/entregas/creatinarosa-1.jpg" },
  { id: "e-eumemo-1", title: "eumemo", category: "saude", brand: "eumemo", videoLocal: "/entregas/eumemo-1.mp4", thumbnail: "/entregas/eumemo-1.jpg" },
  { id: "e-verdurar-1", title: "Verdurar", category: "saude", brand: "Verdurar", videoLocal: "/entregas/verdurar-1.mp4", thumbnail: "/entregas/verdurar-1.jpg" },
  { id: "s1", title: "Squadz", category: "saude", brand: "Squadz", youtubeId: "vbQW-1VEjPk" },
  { id: "s-pharma-creatina", title: "Pharmapele Creatina", category: "saude", brand: "Pharmapele", youtubeId: "_6sCm4K8DRE" },
  { id: "s-pharma", title: "Pharmapele", category: "saude", brand: "Pharmapele", youtubeId: "Eul1uuQhU7g" },
  { id: "s-pharma-emagrece", title: "Pharmapele Emagrecimento", category: "saude", brand: "Pharmapele", youtubeId: "K31BzOy3qt0" },
  { id: "t-voy2", title: "Voy Emagrecimento", category: "saude", brand: "Voy", youtubeId: "ZVNvzvdz4Ow" },

  // FINANÇAS
  { id: "e-osney-1", title: "Osney", category: "financas", brand: "Osney", videoLocal: "/entregas/osney-1.mp4", thumbnail: "/entregas/osney-1.jpg" },
  { id: "e-pierre-2", title: "Pierre", category: "financas", brand: "Pierre", videoLocal: "/entregas/pierre-2.mp4", thumbnail: "/entregas/pierre-2.jpg" },
  { id: "t0a", title: "InfinitePay", category: "financas", brand: "InfinitePay", youtubeId: "5wf8Fv2CTa4", views: "100M", featured: true },
  { id: "t0b", title: "Méliuz", category: "financas", brand: "Méliuz", youtubeId: "wesTfq67X9o", views: "30M", featured: true },
  { id: "f-bv3", title: "Banco BV", category: "financas", brand: "BV", youtubeId: "-Znut2F7-kI" },
  { id: "f-lemon1", title: "Lemon Bank", category: "financas", brand: "Lemon Bank", youtubeId: "HyErhMy2F_8" },
  { id: "f-bv4", title: "Banco BV", category: "financas", brand: "BV", youtubeId: "RLdPGs8EZlc" },
  { id: "f-lemon2", title: "Lemon Bank", category: "financas", brand: "Lemon Bank", youtubeId: "XczFsjLCIUU" },
  { id: "f-curso", title: "Curso de Finanças", category: "financas", brand: "Finanças", youtubeId: "lmIRlTUsie0" },
  { id: "t5", title: "Méliuz App", category: "financas", brand: "Méliuz", youtubeId: "GPcPWfWmA3A" },
  { id: "t2", title: "BV Financeiro", category: "financas", brand: "BV", youtubeId: "2NMavMHi4jM" },
  { id: "t3", title: "BV Financeiro", category: "financas", brand: "BV", youtubeId: "Q_n4uwkxiDo" },

  // TECH & APPS
  { id: "e-operaair-1", title: "Opera Air", category: "tech", brand: "Opera Air", videoLocal: "/entregas/operaair-1.mp4", thumbnail: "/entregas/operaair-1.jpg" },
  { id: "e-reforma100-3", title: "Reforma100", category: "tech", brand: "Reforma100", videoLocal: "/entregas/reforma100-3.mp4", thumbnail: "/entregas/reforma100-3.jpg" },
  { id: "e-reforma100-4", title: "Reforma100", category: "tech", brand: "Reforma100", videoLocal: "/entregas/reforma100-4.mp4", thumbnail: "/entregas/reforma100-4.jpg" },
  { id: "e-zapimoveis-2", title: "Zap Imóveis", category: "tech", brand: "Zap Imóveis", videoLocal: "/entregas/zapimoveis-2.mp4", thumbnail: "/entregas/zapimoveis-2.jpg" },
  { id: "e-reforma100-2", title: "Reforma100", category: "tech", brand: "Reforma100", videoLocal: "/entregas/reforma100-2.mp4", thumbnail: "/entregas/reforma100-2.jpg" },
  { id: "e-reforma100-1", title: "Reforma100", category: "tech", brand: "Reforma100", videoLocal: "/entregas/reforma100-1.mp4", thumbnail: "/entregas/reforma100-1.jpg" },
  { id: "e-hostgator-1", title: "Hostgator", category: "tech", brand: "Hostgator", videoLocal: "/entregas/hostgator-1.mp4", thumbnail: "/entregas/hostgator-1.jpg" },
  { id: "e-opera-1", title: "Opera", category: "tech", brand: "Opera", videoLocal: "/entregas/opera-1.mp4", thumbnail: "/entregas/opera-1.jpg" },
  { id: "e-seuinfluencer-1", title: "Seu Influencer", category: "tech", brand: "Seu Influencer", videoLocal: "/entregas/seuinfluencer-1.mp4", thumbnail: "/entregas/seuinfluencer-1.jpg" },
  { id: "e-marquei-3", title: "Marquei", category: "tech", brand: "Marquei", videoLocal: "/entregas/marquei-3.mp4", thumbnail: "/entregas/marquei-3.jpg" },
  { id: "e-garimpeiros-1", title: "Garimpeiros", category: "tech", brand: "Garimpeiros", videoLocal: "/entregas/garimpeiros-1.mp4", thumbnail: "/entregas/garimpeiros-1.jpg" },
  { id: "e-reachup-1", title: "Reach Up", category: "tech", brand: "Reach Up", videoLocal: "/entregas/reachup-1.mp4", thumbnail: "/entregas/reachup-1.jpg" },
  { id: "e-shopee-1", title: "Shopee", category: "tech", brand: "Shopee", videoLocal: "/entregas/shopee-1.mp4", thumbnail: "/entregas/shopee-1.jpg" },
  { id: "t-fancy", title: "Fancy Carregador Portátil", category: "tech", brand: "Fancy", youtubeId: "0VDR45qTci8" },
  { id: "t-infinitepay", title: "InfinitePay Tap", category: "tech", brand: "InfinitePay", views: "4M", youtubeId: "40q0gv_b9AM" },
  { id: "t-reforma100", title: "Reforma100", category: "tech", brand: "Reforma100", youtubeId: "XWnvZbTcHJw" },
  { id: "t-proton", title: "Proton VPN", category: "tech", brand: "Proton VPN", youtubeId: "PkDuP91RErg" },
  { id: "t-decolar", title: "Decolar", category: "tech", brand: "Decolar", youtubeId: "J7_OQ-y0v0g" },
  { id: "t-meidigital", title: "MEI Digital", category: "tech", brand: "MEI Digital", youtubeId: "vO2ygP0PpO8", landscape: true },
  { id: "t-vero", title: "Vero", category: "tech", brand: "Vero", youtubeId: "8QRM5LPK5M8" },
  { id: "t6", title: "Focus", category: "tech", brand: "Focus", youtubeId: "GvLjL_Ru19U" },
  { id: "t7", title: "Logitech", category: "tech", brand: "Logitech", youtubeId: "sspAuh3TFqw" },
  { id: "t8", title: "Logitech", category: "tech", brand: "Logitech", youtubeId: "xyaWdRi9pK4" },
  { id: "t9", title: "Reclame Aqui", category: "tech", brand: "Reclame Aqui", youtubeId: "DxiroerLBGw" },
  { id: "t10", title: "Gamma", category: "tech", brand: "Gamma", youtubeId: "nZQoMA114MA" },

  // MODA
  { id: "e-danif-1", title: "Dani Fernandes", category: "moda", brand: "Dani Fernandes", videoLocal: "/entregas/danif-1.mp4", thumbnail: "/entregas/danif-1.jpg" },
  { id: "e-danif-2", title: "Dani Fernandes", category: "moda", brand: "Dani Fernandes", videoLocal: "/entregas/danif-2.mp4", thumbnail: "/entregas/danif-2.jpg" },
  { id: "e-vbcamisetas-1", title: "VB Camisetas", category: "moda", brand: "VB Camisetas", videoLocal: "/entregas/vbcamisetas-1.mp4", thumbnail: "/entregas/vbcamisetas-1.jpg" },
  { id: "e-cygnuss-1", title: "Cygnuss", category: "moda", brand: "Cygnuss", videoLocal: "/entregas/cygnuss-1.mp4", thumbnail: "/entregas/cygnuss-1.jpg" },
  { id: "e-chicorei-1", title: "Chico Rei", category: "moda", brand: "Chico Rei", videoLocal: "/entregas/chicorei-1.mp4", thumbnail: "/entregas/chicorei-1.jpg" },
  { id: "e-invisionlov-3", title: "Invision Lov", category: "moda", brand: "Invision Lov", videoLocal: "/entregas/invisionlov-3.mp4", thumbnail: "/entregas/invisionlov-3.jpg" },
  { id: "m-salvatore", title: "Salvatore Macacão", category: "moda", brand: "Salvatore", youtubeId: "fqG3TpTft5c" },
  { id: "m-invisalove", title: "Invisalove Sutiã Adesivo", category: "moda", brand: "Invisalove", youtubeId: "sRvIU18YUXg" },
  { id: "b-ds", title: "DS", category: "moda", brand: "DS", youtubeId: "CxJeyu75qQc" },
  { id: "m1", title: "Outfit do dia", category: "moda", brand: "Lust", youtubeId: "nV1oWxv_J_4" },
  { id: "m2", title: "Midas Time", category: "moda", brand: "Midas Time", youtubeId: "wZgUdGFouNA" },
  { id: "m3", title: "Midas Time", category: "moda", brand: "Midas Time", youtubeId: "t2aysMm2INg" },
  { id: "m4", title: "Midas Time", category: "moda", brand: "Midas Time", youtubeId: "QE-bUfK8z14" },
  { id: "m5", title: "Rarissima", category: "moda", brand: "Rarissima", youtubeId: "_YF_bwGgC0Y" },
  { id: "m6", title: "Rarissima", category: "moda", brand: "Rarissima", youtubeId: "Nhq12rZkpa8" },

  // VIAGEM
  { id: "e-topviagens-2", title: "Top Viagens", category: "viagem", brand: "Top Viagens", videoLocal: "/entregas/topviagens-2.mp4", thumbnail: "/entregas/topviagens-2-capa.jpg" },
  { id: "e-milhaai-1", title: "Milha.Ai", category: "viagem", brand: "Milha.Ai", videoLocal: "/entregas/milhaai-1.mp4", thumbnail: "/entregas/milhaai-1.jpg" },
  { id: "va1", title: "OKA House", category: "viagem", brand: "OKA House", youtubeId: "7TzuVW8847A" },
  { id: "va2", title: "OKA House", category: "viagem", brand: "OKA House", youtubeId: "DzIWctdbjgg" },
  { id: "va3", title: "Airbnb", category: "viagem", brand: "Airbnb", youtubeId: "s5iwpfzgxbI" },
  { id: "va4", title: "Airbnb", category: "viagem", brand: "Airbnb", youtubeId: "wUxGOQ3QwFw" },
  { id: "t1", title: "App Decolar", category: "viagem", brand: "Decolar", youtubeId: "Y8nN7CMb73U" },

];

export type Testimonial = {
  quote: string;
  author?: string;
  role?: string;
  brand: string;
  instagram?: string; // @handle do Instagram (sem o @) — exibido no card e linkado pro perfil
  brandDomain?: string; // logo do cliente no card via Clearbit (fallback)
  logoFile?: string; // arquivo local em /public/logo-1/ (preferido)
  metric?: { value: string; label: string }; // ex: "3.2M views" / "Primeira campanha"
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "A Lara entrega muito além do que a gente pede. Ela entende de performance e o vídeo veio pronto pra rodar como criativo, bateu recorde de CTR no Meta.",
    brand: "InfinitePay",
    instagram: "infinitepay",
    logoFile: "59.png",
    role: "Vídeo recorde no Meta",
    metric: { value: "50M", label: "views em 1 vídeo" },
  },
  {
    quote:
      "Trabalho com vários creators e a Lara é a que mais converte. Roteiro afiado, entrega rápida e ela pega direção de brief no primeiro review.",
    brand: "Méliuz",
    instagram: "meliuzoficial",
    logoFile: "35.png",
    role: "Roteiro + criativo pra growth",
    metric: { value: "10M", label: "views · campanha mercado" },
  },
  {
    quote:
      "Já fechamos 4 campanhas e cada uma performou melhor que a anterior. A Lara virou parte do nosso playbook de criativo.",
    brand: "DT3",
    instagram: "dt3office",
    logoFile: "61.png",
    role: "Playbook de criativo recorrente",
    metric: { value: "4+", label: "campanhas ativas" },
  },
  {
    quote:
      "A Lara desempenhou um trabalho incrível. Amamos o resultado do vídeo criado, além da qualidade e toda a atenção para entender a demanda. Super recomendamos.",
    brand: "Tropical Especiarias",
    instagram: "tropicalespeciarias",
    logoFile: "27.png",
    role: "Conteúdo pra e-commerce + ads",
    metric: { value: "+2.4x", label: "ROAS · e-commerce com ads" },
  },
  {
    quote:
      "O trabalho da Lara foi incrível. Ela fez a cobertura total do evento, filmou cada detalhe e agregou DEMAIS pras marcas. Foi a creator que mais gerou conteúdo pra BF em 2024.",
    brand: "Beauty Fair",
    instagram: "beautyfairprofissional",
    logoFile: "62.png",
    role: "Conteúdo em evento presencial",
    metric: { value: "+30", label: "vídeos durante o evento BF" },
  },
  {
    quote:
      "Lara entregou um material muito legal e bem feito. Com certeza vamos querer trabalhar novamente!",
    brand: "Terramazonia",
    instagram: "terramazonia_",
    logoFile: "63.png",
    role: "Campanha de receitas",
    metric: { value: "+180K", label: "alcance no reels" },
  },
  {
    quote:
      "Alto nível de domínio em UGC: roteiro, narrativa, performance natural na frente da câmera e edição. Comunicação fluida em todas as etapas!",
    brand: "Velds",
    instagram: "veldsbrasil",
    logoFile: "28.png",
    role: "Conteúdo pra e-commerce + ads",
    metric: { value: "+45%", label: "vendas no e-commerce com ads" },
  },
];

// Lista de arquivos de logo em /public/logo-1/ (usada pelo BrandsMarquee).
// 60 logos em PNG transparente, nomeados 1.png - 60.png
export const BRAND_LOGO_FILES: string[] = Array.from(
  { length: 60 },
  (_, i) => `${i + 1}.png`
);

// Marcas reais que a Lara já trabalhou (usada na seção Brands — vitrine em grid)
// logo: caminho local em /public/logos/*.png (prioridade 1)
// domain: fallback pra logo.clearbit.com se o arquivo local não existir
export type Brand = {
  name: string;
  logo?: string;
  domain?: string;
};

export const BRANDS: Brand[] = [
  { name: "InfinitePay", logo: "infinitepay.png", domain: "infinitepay.io" },
  { name: "Méliuz", logo: "meliuz.png", domain: "meliuz.com.br" },
  { name: "Dolly", logo: "dolly.png", domain: "dolly.com.br" },
  { name: "Decolar", logo: "decolar.png", domain: "decolar.com" },
  { name: "Airbnb", logo: "airbnb.png", domain: "airbnb.com.br" },
  { name: "Logitech", logo: "logitech.png", domain: "logitech.com" },
  { name: "L'Oréal", logo: "loreal.png", domain: "loreal.com" },
  { name: "Reclame Aqui", logo: "reclameaqui.png", domain: "reclameaqui.com.br" },
  { name: "BV Financeiro", logo: "bv.png", domain: "bv.com.br" },
  { name: "Rap10", logo: "rap10.png", domain: "rap10.com.br" },
  { name: "Inglot", logo: "inglot.png", domain: "inglot.com" },
  { name: "Box Magenta", logo: "boxmagenta.png", domain: "boxmagenta.com.br" },
  { name: "Quintal", logo: "quintal.png", domain: "quintaldemanu.com.br" },
  { name: "Bem Me Fiz", logo: "bemmefiz.png", domain: "bemmefiz.com.br" },
  { name: "DT3", logo: "dt3.png", domain: "dt3sports.com.br" },
  { name: "Coza", logo: "coza.png", domain: "coza.com.br" },
  { name: "Coala", logo: "coala.png", domain: "coalacolchoes.com.br" },
  { name: "Mez Móveis", logo: "mezmoveis.png", domain: "mezmoveis.com.br" },
  { name: "OKA House", logo: "okahouse.png", domain: "okahouse.com.br" },
  { name: "Rituaria", logo: "rituaria.png", domain: "rituaria.com.br" },
];
