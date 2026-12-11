import { supabaseAdmin } from "@/lib/supabase";

// Cartões do Escritório (admin) calculados direto do banco, pra nenhum agente ficar "Parado".
// Chamado pelo cron da Vercel, quando o Escritório abre e quando um pagamento é marcado.

type Linha = Record<string, unknown>;
export type Notas = {
  palpites: Record<string, { tipo: "certo" | "talvez" | "atencao"; texto: string; data?: string; cobranca?: string }>;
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

type Cartao = { id: string; estado: string; resumo: string; html: string; extra?: Record<string, unknown> };
// Botões Feito e Mudar dia que o Escritório entende (data-feito / data-adiar).
const botoes = (ag: string, id: unknown, feito = "Feito", etapa = "") => ` <span class="acoes"><button class="btn mini" data-feito="${esc(String(id))}" data-ag="${esc(ag)}"${etapa ? ` data-etapa="${esc(etapa)}"` : ""}>${feito}</button><button class="btn mini" data-adiar="${esc(String(id))}" data-ag="${esc(ag)}">Mudar dia</button></span>`;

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
      atrasados.map((c) => `<details><summary>Mensagem pronta: ${esc(c.nome)}</summary><p class="ob">${esc(notas.palpites[String(c.id)]?.cobranca ?? `Oi, tudo bem? Passando pra saber do pagamento de ${String(c.nome).trim()}, de ${reais(valor(c))}${vencimento(c) ? `, que estava previsto pra ${br(vencimento(c)!)}` : ""}. Consegue ver uma previsão pra mim? Obrigada!`)}</p></details>`).join("") +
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
  const prox: Record<string, [string, string]> = { gravacao: ["edicao", "Gravei"], edicao: ["aprovacao_video", "Enviei"], roteiro: ["aprovacao_roteiro", "Enviei"] };
  const bt = (c: Linha) => { const p = prox[String(c.status)]; return p ? botoes("Entregas", c.id, p[1], p[0]) : ""; };

  await ler(async () => ({
    id: "Entregas",
    estado: tarde.length ? "ajuda" : "on",
    resumo: tarde.length ? `${tarde.length} vencidas com você. ${marcaDeve.length} esperando a marca.` : `Nada vencido com você. ${marcaDeve.length} esperando a marca.`,
    html: lista("Com você, vencido", tarde.map((c) => `${esc(c.nome)}: ${emoji[String(c.status)]}, ${br(prazo(c))}${bt(c)}`)) +
      lista("Próximos 7 dias", breve.map((c) => `${esc(c.nome)}: ${emoji[String(c.status)]}, ${br(prazo(c))}${bt(c)}`)) +
      lista("Esperando a marca aprovar", marcaDeve.map((c) => `${esc(c.nome)}, desde ${br(prazo(c))}`)) +
      lista("Sem prazo: me fala a data", suaVez.filter((c) => !prazo(c)).map((c) => esc(c.nome) + bt(c))),
    extra: { gravar: producao.filter((c) => c.status === "gravacao").map((c) => String(c.nome).trim().slice(0, 40)).slice(0, 8) },
  }));

  await ler(async () => {
    const r = await todas("robo_inscricoes", "criada_em, inscrita_em, atualizado_em");
    const semana = r.filter((x) => String(x.inscrita_em ?? x.criada_em ?? "") >= sete).length;
    const ult = r.map((x) => String(x.atualizado_em ?? "")).sort().pop() ?? "";
    const parado = !ult || Date.now() - Date.parse(ult) > 36 * 36e5;
    return { id: "Robô Plataforma", estado: parado ? "ajuda" : "on", resumo: `${semana} inscrições em 7 dias, ${r.length} no total.`, html: parado ? "<p>O robô não dá notícia faz mais de um dia. Confere se o Mac está ligado.</p>" : '<p class="ob">Dentro da plataforma, sem valor mínimo.</p>' };
  });

  await ler(async () => {
    const { count, error } = await supabaseAdmin().from("ig_deliveries").select("id", { count: "exact", head: true }).neq("tipo", "follow_check").eq("status", "ok").gte("ts", sete);
    if (error) throw error;
    const a = await todas("ig_automations", "nome, active", (q) => q.eq("active", true));
    const semNome = a.filter((x) => !String(x.nome ?? "").trim()).length;
    return { id: "Automação", estado: "on", resumo: `${count ?? 0} mensagens entregues em 7 dias, ${a.length} automações ligadas.`, html: semNome ? `<p>${semNome} automações estão sem nome.</p>` : "" };
  });

  let posts: Linha[] = [];
  await ler(async () => {
    const p = await todas("conteudo_perfil", "titulo, data, status");
    posts = p.filter((x) => x.data && !["postado", "publicado"].includes(String(x.status)));
    const ordem = [...posts].sort((a, b) => String(a.data).localeCompare(String(b.data)));
    const vem = ordem.filter((x) => String(x.data) >= hoje);
    const paradas = ordem.filter((x) => String(x.data) < hoje);
    return {
      id: "Pauta",
      estado: vem.length ? "on" : "ajuda",
      resumo: vem.length ? `${vem.length} posts marcados. O próximo é dia ${br(String(vem[0].data))}.` : `Nada marcado, ${paradas.length} ideias paradas.`,
      html: lista("Vem aí", vem.slice(0, 6).map((x) => `${br(String(x.data))}: ${esc(x.titulo)}`)) + lista("Paradas, dá pra usar", paradas.slice(0, 8).map((x) => esc(x.titulo))),
    };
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
    const db = supabaseAdmin();
    const [tk, mac, falhas] = await Promise.all([
      db.from("ig_token_status").select("expires_at, last_ok").eq("id", "main").maybeSingle(),
      db.from("escritorio_agentes").select("dados, rodou_em").eq("id", "_mac").maybeSingle(),
      db.from("ig_deliveries").select("id", { count: "exact", head: true }).gte("ts", maisDias(hoje, -1)).or("status.ilike.erro%,status.ilike.falh%"),
    ]);
    const problemas = ruins.map((x) => `Página fora do ar: ${esc(x)}`);
    const vale = String(tk.data?.expires_at ?? "").slice(0, 10);
    if (tk.error || !tk.data?.last_ok || vale < maisDias(hoje, 10)) problemas.push("A conexão do Instagram precisa ser renovada");
    if ((falhas.count ?? 0) > 5) problemas.push(`${falhas.count} mensagens do Instagram falharam desde ontem`);
    const hora = Number(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo", hour: "2-digit", hourCycle: "h23" }));
    const visto = mac.data?.rodou_em ? Date.now() - Date.parse(String(mac.data.rodou_em)) : Infinity;
    const m = (mac.data?.dados ?? {}) as { robo?: boolean; estagiario?: boolean };
    if (hora >= 9 && hora < 21 && visto > 2 * 36e5) problemas.push("O Mac está desligado, então o robô da plataforma não roda");
    else if (visto < 2 * 36e5) {
      if (m.robo === false) problemas.push("O robô da plataforma parou");
      if (m.estagiario === false) problemas.push("O Estagiário parou");
    }
    return {
      id: "Vigia",
      estado: problemas.length ? "ajuda" : "on",
      resumo: problemas.length ? `${problemas.length} coisa pra ver: ${problemas[0]}.` : "Tudo de pé.",
      html: lista("Precisa olhar", problemas) + `<ul><li>${urls.length} páginas conferidas</li>${vale ? `<li>Instagram conectado até ${br(vale)}</li>` : ""}${visto < 2 * 36e5 ? "<li>Mac e robôs conferidos</li>" : ""}</ul>`,
    };
  });

  // Nossa vida (Lara e Isa): a lista mora na linha privada _vida; aqui só vira cartão.
  try {
    const { data } = await supabaseAdmin().from("escritorio_agentes").select("dados").eq("id", "_vida").maybeSingle();
    const vida = (data?.dados ?? {}) as { itens?: Linha[]; fixo?: Record<string, { t: string; l: string[]; fechado?: boolean }[]> };
    const prox = (i: Linha) => (i.quando ? String(i.quando) : i.cada && i.feito ? maisDias(String(i.feito), Number(i.cada)) : "");
    const ags = [...new Set([...(vida.itens ?? []).map((i) => String(i.ag)), ...Object.keys(vida.fixo ?? {})])];
    for (const ag of ags) {
      const its = (vida.itens ?? []).filter((i) => i.ag === ag && !i.fora && (i.cada || !i.feito));
      const marcado = its.filter((i) => i.marcado && prox(i) >= hoje).sort((a, b) => prox(a).localeCompare(prox(b)));
      const urg = its.filter((i) => i.urg && !marcado.includes(i));
      const tarde = its.filter((i) => !urg.includes(i) && !marcado.includes(i) && prox(i) && prox(i) <= hoje);
      const vem = its.filter((i) => !urg.includes(i) && !tarde.includes(i) && !marcado.includes(i) && prox(i)).sort((a, b) => prox(a).localeCompare(prox(b)));
      const sem = its.filter((i) => !prox(i) && !urg.includes(i));
      const li = (i: Linha) => `<b>${esc(i.quem)}</b>: ${esc(i.t)}${prox(i) ? `, ${br(prox(i))}` : ""}${botoes(ag, i.id)}${i.obs ? `<br><span class="ob">${esc(i.obs)}</span>` : ""}`;
      const fixo = (vida.fixo?.[ag] ?? []).map((f) => (f.fechado ? `<details><summary><b>${esc(f.t)}</b></summary><ul>${f.l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : lista(esc(f.t), f.l.map(esc)))).join("");
      const precisa = urg.length + tarde.length;
      const um = urg[0] ?? tarde[0] ?? marcado[0] ?? vem[0];
      cartoes.push({
        id: ag,
        estado: precisa ? "ajuda" : "on",
        resumo: um ? `${um.quem}: ${um.t}${prox(um) ? `, ${br(prox(um))}` : ""}.` : "Tudo em dia.",
        html: lista("🔴 Primeiro", urg.map(li)) + lista("Está na hora", tarde.map(li)) + lista("Marcado", marcado.map(li)) + lista("Próximos", vem.map(li)) + lista("Falta marcar o dia", sem.map(li)) + fixo,
      });
    }
  } catch {}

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
  const { error } = await supabaseAdmin().from("escritorio_agentes").upsert(cartoes.map((c) => ({ id: c.id, estado: c.estado, resumo: c.resumo, dados: { html: c.html, ...(c.extra ?? {}) }, rodou_em: agora })), { onConflict: "id" });
  if (error) throw new Error("escritorio");
  return cartoes.length;
}
