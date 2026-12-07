// Proposta Francal · Produtos Digitais (reunião de 18/11/2026 com o Jackson).
// Todos os valores e textos ficam aqui. Mudou preço? Mexe só neste arquivo.

export const FR_WHATS_NUM = "5512988729264";

export const FR_NUMEROS = [
  { b: "+2.000", t: "creators em rede, por cidade e nicho" },
  { b: "+200", t: "marcas atendidas" },
  { b: "+100", t: "campanhas gerenciadas" },
];

export const FR_MARCAS = ["Mercado Livre Experience", "ZAP Imóveis", "OLX", "Netshoes Run", "Shopee", "Bradesco", "InfinitePay", "Brinox", "Opera", "Chico Rei", "Wine", "Hostgator"];

// O que ouvimos na reunião. Mostra que a proposta foi feita pra eles.
export const FR_ENTENDEMOS = [
  { t: "Vídeo como bônus do plano", d: "O conteúdo de creator entra nos planos de mídia que vocês vendem aos expositores. O custo precisa caber dentro do pacote." },
  { t: "Custo fechado pro ano", d: "Valor por conteúdo e por expositor definido agora, pra entrar na DRE e no forecast de 2027." },
  { t: "Antes, durante e depois da feira", d: "Vídeo pra aquecer o lançamento, gravar no stand e voltar a falar com quem visitou e não comprou." },
  { t: "Sem amarra de prazo", d: "Os contratos com os expositores são anuais. O vídeo precisa rodar quando a estratégia pedir, sem data travando." },
];

export type Video = { src: string; poster: string; marca: string; nicho: string; formato: "Tradicional" | "Presencial" };

export const FR_NICHOS = ["Todos", "Feiras e eventos", "Wellness e suplementos", "Casa e produto", "Moda e acessórios", "Alimentação"] as const;

export const FR_VIDEOS: Video[] = [
  { src: "/eventos/videos/cama-in-box.mp4", poster: "/eventos/videos/cama-in-box.jpg", marca: "Cama in Box · Mercado Livre Experience", nicho: "Feiras e eventos", formato: "Presencial" },
  { src: "/eventos/videos/frooty-netshoes.mp4", poster: "/eventos/videos/frooty-netshoes.jpg", marca: "Frooty · Netshoes Run", nicho: "Feiras e eventos", formato: "Presencial" },
  { src: "/eventos/videos/zap-1.mp4", poster: "/eventos/videos/zap-1.jpg", marca: "ZAP Imóveis · Casa ZAP", nicho: "Feiras e eventos", formato: "Presencial" },
  { src: "/eventos/videos/cama-2.mp4", poster: "/eventos/videos/cama-2.jpg", marca: "Cama in Box · stand", nicho: "Feiras e eventos", formato: "Presencial" },
  { src: "/eventos/videos/olx-2.mp4", poster: "/eventos/videos/olx-2.jpg", marca: "OLX · ação em loja", nicho: "Feiras e eventos", formato: "Presencial" },
  { src: "/entregas/creatinarosa-1.mp4", poster: "/entregas/creatinarosa-1.jpg", marca: "Creatina Rosa", nicho: "Wellness e suplementos", formato: "Tradicional" },
  { src: "/entregas/verdurar-1.mp4", poster: "/entregas/verdurar-1.jpg", marca: "Verdurar", nicho: "Wellness e suplementos", formato: "Tradicional" },
  { src: "/entregas/eumemo-1.mp4", poster: "/entregas/eumemo-1.jpg", marca: "eumemo", nicho: "Wellness e suplementos", formato: "Tradicional" },
  { src: "/entregas/brinox-1.mp4", poster: "/entregas/brinox-1.jpg", marca: "Brinox", nicho: "Casa e produto", formato: "Tradicional" },
  { src: "/entregas/eos-1.mp4", poster: "/entregas/eos-1.jpg", marca: "EOS", nicho: "Casa e produto", formato: "Tradicional" },
  { src: "/entregas/shopee-1.mp4", poster: "/entregas/shopee-1.jpg", marca: "Shopee", nicho: "Casa e produto", formato: "Tradicional" },
  { src: "/entregas/cygnuss-1.mp4", poster: "/entregas/cygnuss-1.jpg", marca: "Cygnuss", nicho: "Moda e acessórios", formato: "Tradicional" },
  { src: "/entregas/chicorei-1.mp4", poster: "/entregas/chicorei-1.jpg", marca: "Chico Rei", nicho: "Moda e acessórios", formato: "Tradicional" },
  { src: "/entregas/invisionlov-3.mp4", poster: "/entregas/invisionlov-3.jpg", marca: "Invision Lov", nicho: "Moda e acessórios", formato: "Tradicional" },
  { src: "/entregas/voltavibe-1.mp4", poster: "/entregas/voltavibe-1.jpg", marca: "Volta Vibe", nicho: "Alimentação", formato: "Tradicional" },
  { src: "/entregas/wine-1.mp4", poster: "/entregas/wine-1.jpg", marca: "Wine", nicho: "Alimentação", formato: "Tradicional" },
];

export const FR_HERO_VIDEOS = ["/eventos/videos/hero-cama.mp4", "/eventos/videos/hero-frooty.mp4", "/eventos/videos/hero-zap.mp4"];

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
  { faixa: "50 ou mais", min: 50, tradicional: 400, presencial: 600 },
];
export const precoPorVolume = (qtd: number, tipo: "tradicional" | "presencial") => {
  const f = [...FR_FAIXAS].reverse().find((x) => qtd >= x.min) ?? FR_FAIXAS[0];
  return f[tipo];
};

export const FR_FORMATOS = [
  { id: "tradicional", nome: "UGC tradicional", onde: "Na casa da creator", d: "O expositor manda o produto, a creator grava seguindo o roteiro e a gente entrega editado. Serve pra review, demonstração, unboxing e lançamento.", poster: "/entregas/brinox-1.jpg", src: "/entregas/brinox-1.mp4" },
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
  { q: "Qual é o pedido mínimo?", a: "Para conteúdos gerais, 10 conteúdos. O Pacote Expositor (6 vídeos) é um formato especial pensado pro plano de mídia de vocês e pode ser contratado por expositor." },
  { q: "Por quanto tempo posso usar os vídeos em anúncio?", a: "Sem prazo. Vale pra mídia paga, site, e-commerce, marketplace e redes, e vocês podem repassar ao expositor. Vocês decidem quando rodar, durante o contrato e depois." },
  { q: "Quem escolhe as creators?", a: "Vocês e o expositor. Subimos opções no painel com portfólio completo, faixa etária, região e estilo. Só grava quem for aprovado." },
  { q: "Posso mostrar o painel pro meu cliente?", a: "Sim. Cada marca tem a sua área e nenhum dado nosso aparece. Vocês fazem a ponte com o expositor." },
  { q: "E feira fora de São Paulo ou com mais dias?", a: "As feiras da Francal são em São Paulo e já estão na base. Para outros lugares ou mais dias de captação, montamos o valor junto." },
  { q: "Dá pra juntar vários expositores no mesmo evento?", a: "Sim, e é o que recomendamos: um pacote por feira juntando os clientes de vocês, pra otimizar creators, logística e custo." },
];
