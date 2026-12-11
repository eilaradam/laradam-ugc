import { supabaseAdmin } from "@/lib/supabase";

// Cartões do Escritório (admin) calculados direto do banco, pra nenhum agente ficar "Parado".
// Chamado pelo cron da Vercel, quando o Escritório abre e quando um pagamento é marcado.

type Linha = Record<string, unknown>;
export type Notas = {
  palpites: Record<string, { tipo: "certo" | "talvez" | "atencao"; texto: string; data?: string }>;
  nao: Record<string, string>;
  conferir: Record<string, { texto: string }>;
};

const FEITOS = ["aprovado", "postado"];
export const hojeSP = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
export const maisDias = (d: string, n: number) => {
  const t = new Date(d.slice(0, 10) + "T12:00:00Z");
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};
export const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`).replace(/\s+/g, " ").trim();
const reais = (n: number) => "R$ " + Math.round(n).toLocaleString("pt-BR");
const br = (d: string) => d.slice(8, 10) + "/" + d.slice(5, 7);
const valor = (c: Linha) => Number(c.valor ?? 0);

export async function lerNotas(): Promise<Notas> {
  const { data } = await supabaseAdmin().from("escritorio_agentes").select("dados").eq("id", "_pagamentos").maybeSingle();
  const d = (data?.dados ?? {}) as Partial<Notas>;
  return { palpites: d.palpites ?? {}, nao: d.nao ?? {}, conferir: d.conferir ?? {} };
}
export async function gravarNotas(n: Notas) {
  await supabaseAdmin().from("escritorio_agentes").upsert({ id: "_pagamentos", estado: "ok", resumo: "", dados: n, rodou_em: new Date().toISOString() }, { onConflict: "id" });
}

export const vencimento = (c: Linha): string | null => {
  if (c.data_pagamento_prevista) return String(c.data_pagamento_prevista);
  if (!c.data_aprovacao) return null;
  return maisDias(String(c.data_aprovacao), Number(String(c.prazo_pagamento ?? "").match(/\d+/)?.[0] ?? 30));
};

const lista = (titulo: string, xs: string[]) => (xs.length ? `<p class="num">${titulo}</p><ul>${xs.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");

async function todas(tabela: string, colunas: string, filtro?: (q: any) => any): Promise<Linha[]> { // eslint-disable-line @typescript-eslint/no-explicit-any
  const out: Linha[] = [];
  for (let i = 0; i < 20000; i += 1000) {
    let q = supabaseAdmin().from(tabela).select(colunas).range(i, i + 999);
    if (filtro) q = filtro(q);
    const { data, error } = await q;
    if (error) throw new Error(tabela);
    out.push(...((data ?? []) as unknown as Linha[]));
    if ((data ?? []).length < 1000) break;
  }
  return out;
}

type Cartao = { id: string; estado: string; resumo: string; html: string };

export async function atualizarEscritorio() {
  const hoje = hojeSP();
  const sete = maisDias(hoje, -7);
  const notas = await lerNotas();
  const cartoes: Cartao[] = [];
  const ler = (f: () => Promise<Cartao>) => f().then((c) => void cartoes.push(c)).catch(() => {});

  const conteudos = await todas("conteudos", "id, nome, status, valor, status_pagamento, prazo_pagamento, data_aprovacao, data_pagamento_prevista, prazo_conteudo", (q) => q.neq("status", "cancelado"));
  const abertos = conteudos.filter((c) => FEITOS.includes(String(c.status)) && c.status_pagamento !== "pago" && valor(c) > 0);
  const item = (c: Linha, fim = "") => `${esc(c.nome)}: ${reais(valor(c))}${fim}`;
  const soma = (xs: Linha[]) => xs.reduce((s, c) => s + valor(c), 0);
  const certo = (c: Linha) => notas.palpites[String(c.id)]?.tipo === "certo" && !notas.nao[String(c.id)];
  const confirmar = abertos.filter(certo);
  const resto = abertos.filter((c) => !certo(c));
  const atrasados = resto.filter((c) => { const v = vencimento(c); return (v && v < hoje) || notas.palpites[String(c.id)]?.tipo === "atencao"; });
  const vaiCair = resto.filter((c) => !atrasados.includes(c) && vencimento(c)).sort((a, b) => vencimento(a)!.localeCompare(vencimento(b)!));
  const semData = resto.filter((c) => !atrasados.includes(c) && !vencimento(c)).sort((a, b) => valor(b) - valor(a));

  await ler(async () => ({
    id: "Cobradora",
    estado: atrasados.length || confirmar.length ? "ajuda" : "on",
    resumo: `${reais(soma(atrasados))} pra cobrar. ${reais(soma(vaiCair))} ainda vai cair no prazo.`,
    html: lista(`Cobrar · ${reais(soma(atrasados))}`, atrasados.map((c) => item(c, notas.palpites[String(c.id)]?.tipo === "atencao" ? `. ${esc(notas.palpites[String(c.id)].texto)}` : vencimento(c) ? `, venceu ${br(vencimento(c)!)}` : ""))) +
      lista(`Parece que já caiu · ${reais(soma(confirmar))}`, confirmar.map((c) => item(c))) +
      lista(`Vai cair · ${reais(soma(vaiCair))}`, vaiCair.slice(0, 6).map((c) => item(c, `, ${br(vencimento(c)!)}`)).concat(vaiCair.length > 6 ? [`e mais ${vaiCair.length - 6}`] : [])) +
      lista(`Sem data · ${reais(soma(semData))}`, semData.slice(0, 6).map((c) => item(c)).concat(semData.length > 6 ? [`e mais ${semData.length - 6}`] : [])),
  }));

  const producao = conteudos.filter((c) => !FEITOS.includes(String(c.status)) && c.status !== "negociando");
  const prazo = (c: Linha) => (c.prazo_conteudo ? String(c.prazo_conteudo).slice(0, 10) : "");
  const suaVez = producao.filter((c) => ["gravacao", "edicao", "roteiro"].includes(String(c.status)));
  const tarde = suaVez.filter((c) => prazo(c) && prazo(c) < hoje).sort((a, b) => prazo(a).localeCompare(prazo(b)));
  const marcaDeve = producao.filter((c) => String(c.status).startsWith("aprovacao") && prazo(c) && prazo(c) < hoje).sort((a, b) => valor(b) - valor(a));
  const breve = suaVez.filter((c) => prazo(c) >= hoje && prazo(c) <= maisDias(hoje, 7));
  const emoji: Record<string, string> = { gravacao: "gravar", edicao: "editar", roteiro: "roteiro" };

  await ler(async () => ({
    id: "Entregas",
    estado: tarde.length ? "ajuda" : "on",
    resumo: tarde.length ? `${tarde.length} vencidas com você. ${marcaDeve.length} esperando a marca.` : `Nada vencido com você. ${marcaDeve.length} esperando a marca.`,
    html: lista("Com você, vencido", tarde.map((c) => `${esc(c.nome)}: ${emoji[String(c.status)]}, ${br(prazo(c))}`)) +
      lista("Próximos 7 dias", breve.map((c) => `${esc(c.nome)}: ${br(prazo(c))}`)) +
      lista("Esperando a marca aprovar", marcaDeve.map((c) => `${esc(c.nome)}, desde ${br(prazo(c))}`)) +
      `<p class="ob">${producao.filter((c) => !prazo(c)).length} trabalhos estão sem prazo.</p>`,
  }));

  await ler(async () => {
    const r = await todas("robo_inscricoes", "criada_em, inscrita_em, atualizado_em");
    const semana = r.filter((x) => String(x.inscrita_em ?? x.criada_em ?? "") >= sete).length;
    const ult = r.map((x) => String(x.atualizado_em ?? "")).sort().pop() ?? "";
    const parado = !ult || Date.now() - Date.parse(ult) > 36 * 36e5;
    return { id: "Robô Plataforma", estado: parado ? "ajuda" : "on", resumo: `${semana} inscrições em 7 dias, ${r.length} no total.`, html: parado ? "<p>O robô não dá notícia faz mais de um dia. Confere se o Mac está ligado.</p>" : '<p class="ob">Dentro da plataforma, sem valor mínimo.</p>' };
  });

  await ler(async () => {
    const { count, error } = await supabaseAdmin().from("ig_deliveries").select("id", { count: "exact", head: true }).gte("ts", sete);
    if (error) throw error;
    const a = await todas("ig_automations", "nome, active", (q) => q.eq("active", true));
    const semNome = a.filter((x) => !String(x.nome ?? "").trim()).length;
    return { id: "Automação", estado: "on", resumo: `${count ?? 0} ações em 7 dias, ${a.length} automações ligadas.`, html: semNome ? `<p>${semNome} automações estão sem nome.</p>` : "" };
  });

  let posts: Linha[] = [];
  await ler(async () => {
    const p = await todas("conteudo_perfil", "titulo, data, status");
    posts = p.filter((x) => x.data && !["postado", "publicado"].includes(String(x.status)));
    const semana = posts.filter((x) => String(x.data) >= hoje && String(x.data) <= maisDias(hoje, 7)).sort((a, b) => String(a.data).localeCompare(String(b.data)));
    const paradas = posts.filter((x) => String(x.data) < hoje);
    return { id: "Pauta", estado: semana.length ? "on" : "ajuda", resumo: `${semana.length} posts nos próximos 7 dias, ${paradas.length} ideias paradas.`, html: lista("Vem aí", semana.map((x) => `${br(String(x.data))}: ${esc(x.titulo)}`)) + lista("Paradas, dá pra usar", paradas.slice(0, 8).map((x) => esc(x.titulo))) };
  });

  await ler(async () => {
    const [bio, espera, alunas] = await Promise.all([todas("bio_leads", "email, created_at"), todas("lista_espera", "email, created_at"), todas("turma05_alunas", "email")]);
    const m = (x: Linha) => String(x.email ?? "").trim().toLowerCase();
    const cli = new Set(alunas.map(m).filter(Boolean));
    const leads = new Map<string, string>();
    for (const x of [...bio, ...espera]) if (m(x) && !(leads.get(m(x))! > String(x.created_at))) leads.set(m(x), String(x.created_at));
    const livres = [...leads].filter(([e]) => !cli.has(e));
    const novos = livres.filter(([, d]) => d >= sete).length;
    return { id: "Vendas", estado: "fila", resumo: `${novos} leads novos na semana que ainda não compraram.`, html: `<ul><li>${leads.size} leads no total</li><li>${livres.length} ainda não compraram</li></ul><p class="ob">Comparado com as alunas até 03/12. Falta ligar a Kiwify ao vivo.</p>` };
  });

  await ler(async () => {
    const urls = ["https://ugc.laradam.com/", "https://creators.laradam.com/", "https://ugc.laradam.com/rotina", "https://ugc.laradam.com/pagamentos", "https://ugc.laradam.com/widget", "https://ugc.laradam.com/ugc2027", "https://ugc.laradam.com/raiox"];
    const ok = await Promise.all(urls.map((u) => fetch(u, { cache: "no-store", signal: AbortSignal.timeout(8000) }).then((r) => r.ok).catch(() => false)));
    const ruins = urls.filter((_, i) => !ok[i]);
    return { id: "Vigia", estado: ruins.length ? "ajuda" : "on", resumo: ruins.length ? `${ruins.length} página fora do ar.` : "Tudo de pé.", html: lista("Fora do ar", ruins.map(esc)) + `<p>${urls.length} páginas conferidas.</p>` };
  });

  // Chefe: o recado único do dia
  await ler(async () => {
    const hojePost = posts.filter((x) => String(x.data).slice(0, 10) === hoje);
    const gravar = [...tarde].sort((a, b) => valor(b) - valor(a)).slice(0, 3);
    const cobrar = [...atrasados].sort((a, b) => valor(b) - valor(a)).slice(0, 3);
    const aprovar = marcaDeve.slice(0, 3);
    return {
      id: "Chefe",
      estado: "on",
      resumo: [gravar[0] && `Fazer: ${String(gravar[0].nome).trim()}`, cobrar[0] && `Cobrar: ${String(cobrar[0].nome).trim()}`, hojePost[0] && `Postar: ${String(hojePost[0].titulo).trim()}`].filter(Boolean).join(". ") || "Dia livre, nada vencido.",
      html: `<p class="ob">Recado de ${br(hoje)}</p>` + lista("Fazer hoje", gravar.map((c) => `${emoji[String(c.status)]} ${esc(c.nome)}: ${reais(valor(c))}`)) +
        lista("Cobrar pagamento", cobrar.map((c) => item(c))) +
        lista("Cobrar aprovação", aprovar.map((c) => esc(c.nome))) +
        lista("Postar hoje", hojePost.map((x) => esc(x.titulo))) +
        (confirmar.length ? `<p>${confirmar.length} pagamentos parecem ter caído. Confirma na página de pagamentos.</p>` : ""),
    };
  });

  const agora = new Date().toISOString();
  const { error } = await supabaseAdmin().from("escritorio_agentes").upsert(cartoes.map((c) => ({ id: c.id, estado: c.estado, resumo: c.resumo, dados: { html: c.html }, rodou_em: agora })), { onConflict: "id" });
  if (error) throw new Error("escritorio");
  return cartoes.length;
}
