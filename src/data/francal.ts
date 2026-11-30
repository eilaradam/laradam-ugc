// Proposta + calculadora pra Francal (reunião de 18/11/2026 com o Jackson).
// Todos os valores ficam aqui. Mudou preço? Mexe só neste arquivo.

export const FR_WHATS_NUM = "5512988729264";

export const FR_PRECO = {
  ugc: 500, // UGC com envio de produto, por vídeo
  // Presencial (feira, stand, showroom): cai conforme o nº de vídeos por creator
  presencial: [
    { ate: 2, valor: 800 },
    { ate: 3, valor: 700 },
    { ate: 99, valor: 600 },
  ],
  ganchoExtra: 100, // cada gancho a mais no mesmo vídeo (o 1º já vem incluso)
  // Uso em anúncio pago. O prazo só conta a partir do dia em que o vídeo vai ao ar.
  uso: [
    { id: "3", rotulo: "3 meses", curto: "3 meses", sub: "incluso", mult: 1 },
    { id: "6", rotulo: "6 meses", curto: "6 meses", sub: "+15%", mult: 1.15 },
    { id: "12", rotulo: "Vigência do contrato (até 12 meses)", curto: "Contrato, até 12m", sub: "+30%", mult: 1.3 },
  ],
} as const;

export const FR_FEIRAS = ["Brin (brinquedos)", "Escolar", "Natural Tech", "Francal (cobertura da feira)", "Outra"];

export type Formato = "ugc" | "presencial";
export type Linha = {
  id: number; nome: string; feira: string; formato: Formato;
  creators: number; videos: number; ganchos: number; uso: string; clientes: number;
};

// Linhas que já abrem preenchidas, com base no que ele contou na reunião.
export const FR_EXEMPLO: Omit<Linha, "id">[] = [
  { nome: "Pacote padrão por cliente (2 vídeos × 3 ganchos)", feira: "Escolar", formato: "ugc", creators: 1, videos: 2, ganchos: 3, uso: "12", clientes: 3 },
  { nome: "Gravação no showroom antes da feira", feira: "Brin (brinquedos)", formato: "presencial", creators: 1, videos: 3, ganchos: 2, uso: "12", clientes: 1 },
  { nome: "Pacote de evento na feira", feira: "Natural Tech", formato: "presencial", creators: 2, videos: 2, ganchos: 1, uso: "6", clientes: 2 },
];

export const FR_COMBINADO = [
  { t: "Dois jeitos de gravar", d: "Com envio do produto pra casa da creator (review, uso, demonstração) ou presencial, no stand, na feira ou no showroom do cliente." },
  { t: "Pacote no formato de vocês", d: "2 vídeos com 3 ganchos cada = 6 versões por cliente, o mesmo corpo de vídeo com três aberturas diferentes." },
  { t: "Uso sem engessar a estratégia", d: "Site, e-commerce, marketplace e orgânico sem prazo. Em anúncio, o prazo só começa quando o vídeo vai ao ar, e pode cobrir a vigência do contrato do cliente." },
  { t: "Seleção pelo nosso sistema", d: "Subimos opções de creators por marca, com apresentação e portfólio. Vocês (ou o cliente de vocês) aprovam por perfil, idade, região e estilo. Nenhum dado nosso aparece pro cliente." },
  { t: "Feiras em São Paulo", d: "Pra cada evento, a gente monta um pacote juntando os clientes de vocês, pra otimizar creators, logística e custo." },
  { t: "Começo em 2027", d: "Dezembro é parado no B2B. A operação começa em janeiro e fevereiro, com gravações de lançamento a partir de março e abril." },
];

export const FR_INCLUSO = [
  "Seleção e aprovação das creators",
  "Roteiro de cada vídeo, alinhado ao briefing",
  "Gestão da produção e dos prazos",
  "1 rodada de ajuste por vídeo",
  "Entrega em vertical, pronta pra anúncio",
  "Acesso ao sistema de aprovação, separado por marca",
];
