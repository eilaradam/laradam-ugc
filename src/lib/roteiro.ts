// Tipos e utilidades dos roteiros compartilhados (/roteiro/<slug>).
// Usado no servidor e no cliente.

export type Lingua = "pt" | "en" | "es";
export const LINGUAS: Lingua[] = ["pt", "en", "es"];

/** Tradução de um trecho. Guarda de qual texto em português ela saiu, pra saber quando ficou velha. */
export type Traducao = { de: string; t: string };

/** Link de referência (Instagram, TikTok, YouTube, Drive…) que a Lara coloca pra marca assistir. */
export type Ref = { url: string; titulo?: string };

export type Gancho = {
  id: string; // fixo; a letra mostrada sai da posição (letraDoGancho)
  titulo: string;
  fala: string;
  tela?: string;
  recomendado?: boolean;
  /** quem fala (chave de RoteiroConteudo.falantes): pinta a fala com a cor da pessoa */
  falante?: string;
  fotos?: string[];
  refs?: Ref[];
};

export type Parte = {
  id: string;
  nome: string;
  tempo?: string;
  fala: string;
  /** a fala é só um exemplo (ex.: resposta de um convidado, que fala com as próprias palavras) */
  exemplo?: boolean;
  /** texto original da marca: quando existe, a fala aparece como ajuste (riscado o que saiu, verde o que entrou) */
  antes?: string;
  /** idem pra indicação de tela */
  telaAntes?: string;
  /** quem fala (chave de RoteiroConteudo.falantes): pinta a fala com a cor da pessoa */
  falante?: string;
  tela?: string;
  fotos?: string[];
  refs?: Ref[];
};

export type RoteiroConteudo = {
  /** marcado no dia da gravação (botão "Gravado" no modo só os aprovados) */
  gravado_em?: string;
  gravado_por?: string;
  /** título grande do topo (padrão "Roteiro de vídeo") */
  titulo?: string;
  /** cor da marca (hex); vira a cor de destaque da página */
  cor?: string;
  /** logo da marca (URL no bucket roteiros-marca) */
  logo?: string;
  /** foto do produto na capa do topo, com o nome da marca (URL no bucket roteiros-marca) */
  capa?: string;
  /** nome do produto, embaixo da marca na capa */
  produto?: string;
  marca: string;
  creator: string;
  formato: string;
  duracao: string;
  conceito?: string;
  regra?: string;
  ganchos: Gancho[];
  partes: Parte[];
  /** cor de cada pessoa em esquete com mais de uma voz, ex. { "AMIGA 1": "#2563EB" } */
  falantes?: Record<string, string>;
  /** referências gerais do roteiro */
  refs?: Ref[];
  fotos?: string[];
  /** roteiros com o mesmo grupo aparecem um embaixo do outro, na mesma página */
  grupo?: string;
  /** título que junta roteiros seguidos do mesmo grupo (ex.: "01 · Forno Napoli") e vira item do índice */
  secao?: string;
  /** os roteiros do grupo aparecem em faixas compridas, uma embaixo da outra, que abrem ao clicar */
  lista?: boolean;
  /** rótulo em cima do título (ex.: "Opção C · versão mais recente"); sem ele, "Roteiro N" */
  rotulo?: string;
  /** os ganchos não são pra escolher: todos são gravados (ex.: com preço e sem preço) */
  ganchosTodos?: boolean;
  /** a marca escolhe uma opção só do grupo e um gancho numerado (1 ou 2); aprovada uma, as outras travam */
  escolhaUnica?: boolean;
  /** título da lista de partes (padrão "Roteiro · depois do gancho") */
  partesTitulo?: string;
  /** o que precisa estar pronto no set, um item por linha */
  noSet?: string;
  /** motions pra edição (PNG transparente), numa seção no fim do roteiro */
  motions?: { url: string; titulo: string; quando?: string }[];
  /** bloco só informativo (ex.: agenda do dia): sem status nem aprovação */
  semAprovacao?: boolean;
  /** traduções pra marca revisar em outra língua, por alvo ("gancho:A:fala") ou "ref:<url>" pro nome do link */
  traducoes?: Partial<Record<Exclude<Lingua, "pt">, Record<string, Traducao>>>;
};

/** Texto traduzido do trecho, ou null quando a página está em português ou não há tradução. */
export function traduzir(c: RoteiroConteudo, lingua: Lingua, alvo: string, original: string) {
  if (lingua === "pt" || !original) return null;
  const tr = c.traducoes?.[lingua]?.[alvo];
  if (!tr) return null;
  return { texto: tr.t, velha: tr.de.trim() !== original.trim() };
}

export type RoteiroPublico = {
  slug: string;
  conteudo: RoteiroConteudo;
  gancho_escolhido: string | null;
  gancho_escolhido_por: string | null;
  aprovado_em: string | null;
  aprovado_por: string | null;
  updated_at: string;
};

export type Nota = {
  id: string;
  parent_id: string | null;
  alvo: string;
  tipo: "comentario" | "sugestao" | "resposta";
  autor: string;
  autor_lara: boolean;
  texto: string | null;
  original: string | null;
  sugerido: string | null;
  status: "aberta" | "aceita" | "recusada" | "resolvida";
  created_at: string;
};

// Alvo = endereço de um trecho editável: "geral:conceito", "gancho:A:fala", "parte:antes:tela".
const CAMPOS_GERAL = ["conceito", "regra", "titulo", "creator", "marca", "formato", "duracao", "noSet"] as const;
const CAMPOS_GANCHO = ["titulo", "fala", "tela"] as const;
const CAMPOS_PARTE = ["nome", "tempo", "fala", "tela"] as const;

export function lerAlvo(c: RoteiroConteudo, alvo: string): string | undefined {
  const [sec, id, campo] = alvo.split(":");
  if (sec === "geral" && (CAMPOS_GERAL as readonly string[]).includes(id)) {
    return c[id as (typeof CAMPOS_GERAL)[number]];
  }
  if (sec === "gancho" && (CAMPOS_GANCHO as readonly string[]).includes(campo)) {
    return c.ganchos.find((g) => g.id === id)?.[campo as (typeof CAMPOS_GANCHO)[number]];
  }
  if (sec === "parte" && (CAMPOS_PARTE as readonly string[]).includes(campo)) {
    return c.partes.find((p) => p.id === id)?.[campo as (typeof CAMPOS_PARTE)[number]];
  }
  return undefined;
}

/** Devolve uma cópia com o texto do alvo trocado, ou null se o alvo não existe. */
export function gravarAlvo(c: RoteiroConteudo, alvo: string, texto: string): RoteiroConteudo | null {
  const novo: RoteiroConteudo = structuredClone(c);
  const [sec, id, campo] = alvo.split(":");
  if (sec === "geral" && (CAMPOS_GERAL as readonly string[]).includes(id)) {
    novo[id as (typeof CAMPOS_GERAL)[number]] = texto;
    return novo;
  }
  if (sec === "gancho") {
    const g = novo.ganchos.find((x) => x.id === id);
    if (!g || !(CAMPOS_GANCHO as readonly string[]).includes(campo)) return null;
    g[campo as (typeof CAMPOS_GANCHO)[number]] = texto;
    return novo;
  }
  if (sec === "parte") {
    const p = novo.partes.find((x) => x.id === id);
    if (!p || !(CAMPOS_PARTE as readonly string[]).includes(campo)) return null;
    p[campo as (typeof CAMPOS_PARTE)[number]] = texto;
    return novo;
  }
  return null;
}

export type Pedaco = { t: string; tipo: "igual" | "saiu" | "entrou" };

/** Diff por palavra (LCS). Os roteiros são curtos, então O(n·m) basta. */
export function diffPalavras(a: string, b: string): Pedaco[] {
  const A = a.split(/(\s+)/).filter(Boolean);
  const B = b.split(/(\s+)/).filter(Boolean);
  const n = A.length;
  const m = B.length;
  const L: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out: Pedaco[] = [];
  const push = (t: string, tipo: Pedaco["tipo"]) => {
    const ult = out[out.length - 1];
    if (ult && ult.tipo === tipo) ult.t += t;
    else out.push({ t, tipo });
  };
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      push(A[i], "igual");
      i++;
      j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) push(A[i++], "saiu");
    else push(B[j++], "entrou");
  }
  while (i < n) push(A[i++], "saiu");
  while (j < m) push(B[j++], "entrou");
  return out;
}

/** Bloco que guarda fotos e links: "geral", "gancho:A" ou "parte:<id>". */
export function blocoDe(c: RoteiroConteudo, bloco: string): { fotos?: string[]; refs?: Ref[] } | undefined {
  const [sec, id] = bloco.split(":");
  if (sec === "geral") return c;
  if (sec === "gancho") return c.ganchos.find((g) => g.id === id);
  if (sec === "parte") return c.partes.find((p) => p.id === id);
  return undefined;
}

export type TipoRef =
  | { tipo: "youtube"; id: string }
  | { tipo: "instagram"; id: string }
  | { tipo: "tiktok"; id: string }
  | { tipo: "link"; host: string };

export function tipoRef(url: string): TipoRef {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return { tipo: "link", host: url };
  }
  const host = u.hostname.replace(/^www\./, "");
  if (host === "youtu.be") return { tipo: "youtube", id: u.pathname.slice(1) };
  if (host.endsWith("youtube.com")) {
    const id = u.searchParams.get("v") ?? u.pathname.match(/\/(?:shorts|embed|live)\/([\w-]+)/)?.[1];
    if (id) return { tipo: "youtube", id };
  }
  if (host.endsWith("instagram.com")) {
    const id = u.pathname.match(/\/(?:reel|reels|p|tv)\/([\w-]+)/)?.[1];
    if (id) return { tipo: "instagram", id };
  }
  if (host.endsWith("tiktok.com")) {
    const id = u.pathname.match(/\/video\/(\d+)/)?.[1];
    if (id) return { tipo: "tiktok", id };
  }
  return { tipo: "link", host };
}

const COR_PADRAO = "#5b3df5";

export function corDe(c: RoteiroConteudo) {
  return c.cor && /^#[0-9a-f]{6}$/i.test(c.cor) ? c.cor : COR_PADRAO;
}

/** Roteiro em branco pra uma marca nova. */
export function roteiroVazio(marca: string, cor?: string): RoteiroConteudo {
  return {
    titulo: "Roteiro de vídeo",
    cor,
    marca,
    creator: "Lara Dam (@eilaradam)",
    formato: "",
    duracao: "",
    ganchos: [
      { id: "A", titulo: "", fala: "", recomendado: true },
      { id: "B", titulo: "", fala: "" },
    ],
    partes: [
      { id: novoId(), nome: "Abertura", tempo: "0:05", fala: "" },
      { id: novoId(), nome: "CTA", fala: "" },
    ],
  };
}

/** Letra que a marca vê (A, B, C…) pela posição; o id do gancho fica fixo pros comentários não se perderem. */
export function letraDoGancho(c: RoteiroConteudo, id: string | null | undefined) {
  const i = c.ganchos.findIndex((g) => g.id === id);
  if (i < 0) return null;
  return c.escolhaUnica ? String(i + 1) : String.fromCharCode(65 + i);
}

export function novoId() {
  return Math.random().toString(36).slice(2, 8);
}

/**
 * Mudanças de estrutura que só a Lara faz (adicionar, tirar, mover, recomendar).
 * Devolve o conteúdo novo ou uma mensagem de erro.
 */
export function mudarEstrutura(
  c: RoteiroConteudo,
  acao: string,
  bloco: string
): RoteiroConteudo | string {
  const novo: RoteiroConteudo = structuredClone(c);
  const [sec, id] = bloco.split(":");
  const lista: (Gancho | Parte)[] | null = sec === "gancho" ? novo.ganchos : sec === "parte" ? novo.partes : null;
  if (!lista) return "Bloco inválido";
  const i = lista.findIndex((x) => x.id === id);

  if (acao === "item_add") {
    if (sec === "gancho") {
      if (novo.ganchos.length >= 26) return "Gancho demais";
      novo.ganchos.push({ id: novoId(), titulo: "", fala: "" });
    } else {
      // entra logo depois da parte indicada (ou no fim)
      const nova: Parte = { id: novoId(), nome: "Nova parte", fala: "" };
      novo.partes.splice(i >= 0 ? i + 1 : novo.partes.length, 0, nova);
    }
    return novo;
  }
  if (i < 0) return "Item não encontrado";
  if (acao === "item_rm") {
    if (lista.length <= 1) return "Precisa ter pelo menos um";
    lista.splice(i, 1);
    return novo;
  }
  if (acao === "item_subir" || acao === "item_descer") {
    const j = acao === "item_subir" ? i - 1 : i + 1;
    if (j < 0 || j >= lista.length) return novo;
    [lista[i], lista[j]] = [lista[j], lista[i]];
    return novo;
  }
  if (acao === "recomendar" && sec === "gancho") {
    novo.ganchos.forEach((g) => (g.recomendado = g.id === id ? !g.recomendado : false));
    return novo;
  }
  return "Ação inválida";
}
