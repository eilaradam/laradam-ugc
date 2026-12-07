// Proposta Francal (reunião de 18/11/2026 com o Jackson).
// Todos os valores ficam aqui. Mudou preço? Mexe só neste arquivo.
// Dois produtos só: UGC tradicional (envio de produto) e UGC presencial (mesmos valores de ugc.laradam.com/eventos).

export const FR_WHATS_NUM = "5512988729264";

// Extensão de anúncio: mesma regra já enviada no /eventos.
export const FR_EXTENSAO = { pct: 0.4, rotulo: "+40% a cada 3 meses extras de anúncio" };

// UGC tradicional: a creator recebe o produto e grava em casa.
export const FR_TRADICIONAL = { video: 500, gancho: 100, usoInicial: "3 meses" };

export type PacotePresencial = {
  id: string; nome: string; creators: string; conteudos: string; dias: string;
  stories: boolean; variasMarcas: boolean; anuncio: string; preco: number; destaque?: boolean;
};

// UGC presencial: creators gravam no stand, na feira ou no showroom. Valores "a partir de", iguais ao /eventos.
export const FR_PRESENCIAL: PacotePresencial[] = [
  { id: "essencial", nome: "Essencial", creators: "2", conteudos: "4", dias: "1", stories: false, variasMarcas: false, anuncio: "30 dias", preco: 3200 },
  { id: "destaque", nome: "Destaque", creators: "3", conteudos: "6", dias: "1", stories: false, variasMarcas: false, anuncio: "60 dias", preco: 4500, destaque: true },
  { id: "completo", nome: "Completo", creators: "5", conteudos: "10", dias: "até 2", stories: true, variasMarcas: true, anuncio: "90 dias", preco: 6900 },
  { id: "personalizado", nome: "Personalizado", creators: "10+", conteudos: "20+", dias: "a combinar", stories: true, variasMarcas: true, anuncio: "a combinar", preco: 12800 },
];

export const FR_STORIES = 400; // por creator, por dia de evento

export const FR_INCLUSO = [
  "Seleção das creators, com portfólio pra aprovar",
  "Roteiro de cada vídeo, aprovado antes da gravação",
  "Gestão de prazos e entregas",
  "1 rodada de ajuste por vídeo",
  "Vídeo vertical editado, pronto pra anúncio",
  "Uso sem prazo em site, e-commerce, marketplace e orgânico",
];

export const FR_GLOSSARIO = [
  { t: "Vídeo", d: "Um conteúdo completo, gravado e editado, no formato vertical." },
  { t: "Gancho extra", d: "Outra abertura (os primeiros segundos) pro mesmo vídeo. Serve pra testar no anúncio qual chama mais atenção." },
  { t: "Uso em anúncio", d: "Tempo em que o vídeo pode rodar como mídia paga. O prazo começa no dia em que o anúncio vai ao ar, não no dia da entrega." },
  { t: "Extensão", d: "Cada 3 meses a mais de anúncio custam 40% do valor contratado." },
];
