// Proposta + calculadora pra Francal (reunião de 18/11/2026 com o Jackson).
// Todos os valores ficam aqui. Mudou preço? Mexe só neste arquivo.

export const FR_WHATS_NUM = "5512988729264";

// Uso em anúncio pago. O prazo só conta a partir do dia em que o vídeo vai ao ar.
export const FR_USO = {
  base: "3 meses de anúncio",
  contrato: { rotulo: "Durante o contrato do cliente (até 12 meses)", acrescimo: 0.3 },
};

export type Pacote = { id: string; nome: string; preco: number; resumo: string; itens: string[]; tag?: string };

// Base: envio de produto R$ 500/vídeo · presencial R$ 800 (até 2 vídeos/creator) a R$ 700 (3) · gancho extra R$ 100.
export const FR_PACOTES: Pacote[] = [
  { id: "seis", nome: "Pacote 6 versões", preco: 1400, tag: "Formato de vocês",
    resumo: "O produto vai pra casa da creator. 2 vídeos com 3 ganchos cada.",
    itens: ["1 creator", "2 vídeos × 3 ganchos", "6 versões pra testar"] },
  { id: "presencial", nome: "Gravação presencial", preco: 2100,
    resumo: "No showroom ou no stand, com o lançamento na mão.",
    itens: ["1 creator", "3 vídeos", "No local do cliente"] },
  { id: "evento", nome: "Pacote de feira", preco: 3200,
    resumo: "Duas creators circulando no stand durante a feira.",
    itens: ["2 creators", "2 vídeos cada", "4 vídeos no total"] },
  { id: "avulso", nome: "Vídeo avulso", preco: 500,
    resumo: "Um vídeo com envio de produto, pra ação pontual.",
    itens: ["1 creator", "1 vídeo", "Review ou demonstração"] },
];

export const FR_FEIRAS = [
  { id: "escolar", nome: "Escolar", pacote: "seis", clientes: 3 },
  { id: "brin", nome: "Brin", pacote: "presencial", clientes: 1 },
  { id: "natural", nome: "Natural Tech", pacote: "evento", clientes: 2 },
  { id: "francal", nome: "Outras ações", pacote: "seis", clientes: 0 },
];

export const FR_COMBINADO = [
  { t: "Dois jeitos de gravar", d: "Com o produto enviado pra creator ou presencial, no stand, na feira ou no showroom." },
  { t: "Uso sem engessar", d: "Site, e-commerce, marketplace e orgânico sem prazo. Em anúncio, o prazo só começa quando o vídeo vai ao ar." },
  { t: "Vocês escolhem as creators", d: "Mandamos opções com portfólio, separadas por marca. Dá pra mostrar ao cliente sem aparecer nenhum dado nosso." },
  { t: "Feiras em São Paulo", d: "Pra cada evento, um pacote juntando os clientes de vocês, pra baixar custo e logística." },
];

export const FR_INCLUSO = ["Seleção das creators", "Roteiro de cada vídeo", "Gestão de prazos", "1 rodada de ajuste", "Vídeo vertical pronto pra anúncio", "Sistema de aprovação por marca"];
