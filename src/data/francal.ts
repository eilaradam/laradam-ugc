// Proposta Francal · Produtos Digitais (reunião de 18/11/2026 com o Jackson).
// Versão "curta e elegante" (07/12/2026). Todos os valores ficam aqui.
// Regra da Lara: um pacote só, mesmo valor pra qualquer cliente, sem desconto por volume.

export const FR_WHATS_NUM = "5512988729264";
export const FR_DATA = "Dezembro de 2026";
export const FR_VALIDADE = "31/01/2027";

// Preço Premium escolhido pela Lara em 07/12/2026.
// Avulso com uso de 90 dias. Uso sem prazo: +50% sobre o valor (07/12/2026).
export const FR_PRECO = { tradicional: 750, presencial: 950, gancho: 150 };
export const FR_USO_PRAZO_DIAS = 90;
export const FR_SEM_PRAZO = 0.5;
export type Formato = "tradicional" | "presencial";
export const FR_PACOTE = { videos: 2, ganchos: 3, conteudos: 6 };
// Quanto os mesmos 6 conteúdos custariam avulsos (2 vídeos + 4 ganchos extras), já com uso sem prazo.
export const precoAvulso = (f: Formato) =>
  (FR_PACOTE.videos * FR_PRECO[f] + FR_PACOTE.videos * (FR_PACOTE.ganchos - 1) * FR_PRECO.gancho) * (1 + FR_SEM_PRAZO);
// Pacote especial: desconto leve sobre o avulso (pedido da Lara, 07/12/2026).
export const FR_PACOTE_PRECO: Record<Formato, number> = { tradicional: 2500, presencial: 3200 };
export const precoPacote = (f: Formato) => FR_PACOTE_PRECO[f];

export const FR_NUMEROS = [
  { b: "+2.000", t: "creators em rede" },
  { b: "+200", t: "marcas atendidas" },
  { b: "+100", t: "campanhas gerenciadas" },
];
export const FR_MARCAS = ["Mercado Livre Experience", "Magalu", "ZAP Imóveis", "OLX", "Netshoes Run", "Brinox", "Copacol", "Frooty"];

export const FR_ENTENDEMOS = [
  "O vídeo de creator entra como bônus nos planos de mídia que vocês vendem aos expositores.",
  "O custo precisa ser fechado agora, pra entrar no planejamento de 2027.",
  "O formato é o que vocês já entregam: 2 vídeos com 3 ganchos cada.",
  "O vídeo roda quando a estratégia pedir, antes ou depois da feira, sem prazo travando.",
];

export const FR_INCLUI = [
  "Creator escolhida pelo perfil do expositor",
  "Roteiro dos 2 vídeos e dos 6 ganchos",
  "Gestão completa, do envio à entrega",
  "Vídeos verticais editados, prontos pra anúncio",
  "Uso em anúncio sem prazo, com repasse ao expositor",
];

// Só vídeos de OUTRAS creators da rede (portfólio de gestão + eventos). Nenhum vídeo da Lara.
export type Video = { tipo: "mp4" | "ig"; src: string; poster: string; marca: string; titulo: string; formato: "Em casa" | "No stand" };
const ig = (code: string, marca: string, titulo: string): Video => ({ tipo: "ig", src: code, poster: `/capas-ig/${code}.webp`, marca, titulo, formato: "Em casa" });
const ev = (arq: string, marca: string, titulo: string): Video => ({ tipo: "mp4", src: `/eventos/videos/${arq}.mp4`, poster: `/eventos/videos/${arq}.jpg`, marca, titulo, formato: "No stand" });

export const FR_VIDEOS: Video[] = [
  ev("cama-in-box", "Cama in Box", "Mercado Livre Experience"),
  ig("DUjAJxnjdZe", "Little Duck", "Sofá de brincar"),
  ig("DLar1CxO9dY", "Magalu", "Papelaria"),
  ev("frooty-netshoes", "Frooty", "Netshoes Run"),
  ig("DTgWK53ErIb", "Brinox", "Panela que não gruda"),
  ig("DSI1HbikZge", "Frooty", "Pós-corrida"),
  ev("cama-2", "Cama in Box", "Stand na feira"),
  ig("DbI8BXWgbXU", "Coza", "Cesto de lavanderia"),
];

export const FR_PROCESSO = [
  { t: "Briefing", d: "Vocês mandam o expositor, o produto e o objetivo." },
  { t: "Casting", d: "Opções de creators no painel, com portfólio, idade e região." },
  { t: "Roteiro", d: "2 vídeos e 6 ganchos, aprovados antes de gravar." },
  { t: "Gravação", d: "Em casa, com o produto enviado, ou no stand." },
  { t: "Entrega", d: "Vídeos editados no painel da marca, com 1 rodada de ajuste." },
];

export const FR_PASSOS = [
  { t: "Aprovação", d: "Vocês aprovam o formato e os valores." },
  { t: "Contrato", d: "Valores fixos pra 2027, com uso sem prazo." },
  { t: "Primeiro briefing", d: "Em janeiro, com os expositores que já entraram." },
];
