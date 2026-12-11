import { createHash, timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase";
import { atualizarEscritorio, esc, gravarNotas, lerNotas } from "@/lib/escritorio";

// Leitura para o sistema financeiro (Pluggy): o que vou receber, o que ainda vou produzir e o que já recebi.
// GET lê; POST só atualiza o cartão Financeiro do Escritório e os palpites de pagamento. Chave própria (FINANCEIRO_CHAVE) no header x-financeiro, separada da chave da rotina.
// Mesma tabela da aba Conteúdos do admin.

export const dynamic = "force-dynamic";

const FEITOS = ["aprovado", "postado"];

// Vale a FINANCEIRO_CHAVE do servidor ou a chave da rotina, guardada só como hash no banco.
async function autorizado(req: Request) {
  const recebida = req.headers.get("x-financeiro") ?? "";
  if (recebida.length < 32 || recebida.length > 200) return false;
  const igual = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
  const esperada = process.env.FINANCEIRO_CHAVE ?? "";
  if (esperada.length >= 32 && igual(recebida, esperada)) return true;
  const { data } = await supabaseAdmin().from("escritorio_agentes").select("dados").eq("id", "_chave_financeiro").maybeSingle();
  const hash = String((data?.dados as { sha256?: string } | null)?.sha256 ?? "");
  return hash.length === 64 && igual(createHash("sha256").update(recebida).digest("hex"), hash);
}

const maisDias = (d: string, n: number) => {
  const t = new Date(d.slice(0, 10) + "T12:00:00Z");
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};
const prazoDias = (p: unknown) => Number(String(p ?? "").match(/\d+/)?.[0] ?? 30);
const hojeSP = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });

export async function GET(req: Request) {
  if (!(await autorizado(req))) return Response.json({ error: "Chave inválida" }, { status: 401 });

  const { data, error } = await supabaseAdmin()
    .from("conteudos")
    .select("id, nome, cliente, status, valor, status_pagamento, prazo_pagamento, data_aprovacao, data_pagamento_prevista, data_pagamento, prazo_conteudo")
    .neq("status", "cancelado")
    .order("created_at", { ascending: true });
  if (error) return Response.json({ error: "Erro ao ler os trabalhos" }, { status: 500 });

  const hoje = hojeSP();
  const linhas = data ?? [];
  const valor = (c: { valor: unknown }) => Number(c.valor ?? 0);

  const a_receber = linhas
    .filter((c) => FEITOS.includes(c.status) && c.status_pagamento !== "pago")
    .map((c) => {
      const terminei = (c.data_aprovacao as string | null) ?? null;
      const vence = (c.data_pagamento_prevista as string | null) ?? (terminei ? maisDias(terminei, prazoDias(c.prazo_pagamento)) : null);
      return { id: c.id, nome: c.nome, cliente: c.cliente, valor: valor(c), terminei, vence, atrasado: !!vence && vence < hoje };
    });

  const a_produzir = linhas
    .filter((c) => !FEITOS.includes(c.status) && c.status_pagamento !== "pago")
    .map((c) => {
      const prazo = (c.prazo_conteudo as string | null) ?? null;
      return {
        id: c.id, nome: c.nome, cliente: c.cliente, status: c.status, valor: valor(c),
        prazo_conteudo: prazo,
        vence_estimado: (c.data_pagamento_prevista as string | null) ?? (prazo ? maisDias(prazo, prazoDias(c.prazo_pagamento)) : null),
      };
    });

  const recebidos = linhas
    .filter((c) => c.status_pagamento === "pago")
    .map((c) => ({ id: c.id, nome: c.nome, cliente: c.cliente, valor: valor(c), data_pagamento: c.data_pagamento ?? null }));

  // Contas a pagar do painel Dinheiro, pra rotina achar no banco o que já foi pago.
  const { data: din } = await supabaseAdmin().from("escritorio_agentes").select("dados").eq("id", "_dinheiro").maybeSingle();
  const obrigacoes = (((din?.dados ?? {}) as { obrigacoes?: Record<string, unknown>[] }).obrigacoes ?? [])
    .filter((o) => !o.pago)
    .map((o) => ({ id: o.id, nome: o.nome, valor: o.valor, vence: o.vence, imposto: !!o.imposto, divida: !!o.divida, estimado: !!o.estimado }));

  return Response.json(
    { hoje, valores: "brutos, sem imposto", a_receber, a_produzir, recebidos, obrigacoes },
    { headers: { "Cache-Control": "no-store" } },
  );
}

// A rotina da noite manda o retrato do dinheiro. Nunca marca trabalho como pago: só deixa um palpite pra Lara confirmar.
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const real = (v: number) => "R$ " + Math.round(v).toLocaleString("pt-BR");
const arr = (v: unknown) => (Array.isArray(v) ? v.slice(0, 12) : []) as Record<string, unknown>[];
const txt = (v: unknown, n: number) => esc(String(v ?? "").slice(0, n));
const CSS = "<style>.fin{display:grid;gap:26px;font-size:16px;line-height:1.4}.fin h4{margin:0 0 10px;font-size:18px}.fin-t{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fin-t div{border-radius:18px;padding:18px;background:#FDF6CF}.fin-t div+div{background:#141414;color:#fff}.fin-t b{display:block;font-size:clamp(24px,3.4vw,36px);letter-spacing:-.03em;line-height:1.15;white-space:nowrap}.fin-b{display:grid;grid-template-columns:minmax(0,9.5em) minmax(0,1fr) auto;gap:8px 12px;align-items:center}.fin-b i{display:block;height:14px;border-radius:9px;background:#141414}.fin-b b{white-space:nowrap}.fin small{display:block;font-size:14px;color:#55534E}.fin-d{display:grid;grid-template-columns:1fr auto;gap:10px 12px}.fin-d b{white-space:nowrap}</style>";

export async function POST(req: Request) {
  if (!(await autorizado(req))) return Response.json({ error: "Chave inválida" }, { status: 401 });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }
  const contas = arr(b.contas).filter((c) => num(c.valor) > 0);
  const dividas = arr(b.dividas).filter((c) => num(c.valor) > 0);
  if (!contas.length) return Response.json({ error: "Sem contas" }, { status: 400 });
  const soma = (xs: Record<string, unknown>[]) => xs.reduce((s, c) => s + num(c.valor), 0);
  const maior = Math.max(...contas.map((c) => num(c.valor)));
  const html = `${CSS}<div class="fin"><div class="fin-t"><div>Guardado<b>${real(soma(contas))}</b></div><div>Cartões e empréstimo<b>${real(soma(dividas))}</b></div></div>` +
    `<div><h4>Onde está o dinheiro</h4><div class="fin-b">${contas.map((c) => `<span>${txt(c.nome, 30)}</span><i style="width:${Math.max(2, Math.round((num(c.valor) / maior) * 100))}%"></i><b>${real(num(c.valor))}</b>`).join("")}</div></div>` +
    (dividas.length ? `<div><h4>O que falta pagar</h4><div class="fin-d">${dividas.map((c) => `<span>${txt(c.nome, 30)}<small>${txt(c.obs, 60)}</small></span><b>${real(num(c.valor))}</b>`).join("")}</div></div>` : "") +
    `<small>Retrato de ${hojeSP().split("-").reverse().slice(0, 2).join("/")}. ${txt(b.aviso, 200)}</small></div>`;
  const { error } = await supabaseAdmin().from("escritorio_agentes").upsert(
    { id: "Financeiro", estado: "on", resumo: String(b.resumo ?? "").slice(0, 120) || `${real(soma(contas))} guardado.`, dados: { html }, rodou_em: new Date().toISOString() },
    { onConflict: "id" },
  );
  if (error) return Response.json({ error: "Erro ao gravar" }, { status: 500 });

  // Guarda os números crus pro painel Dinheiro. Só troca saldos e dívidas: o resto da linha é da Lara.
  const db = supabaseAdmin();
  const { data: din } = await db.from("escritorio_agentes").select("dados").eq("id", "_dinheiro").maybeSingle();
  if (din) {
    const antes = (din.dados ?? {}) as { saldos?: { nome?: string; pendente?: number }[] };
    const saldos = contas.map((c) => {
      const pend = antes.saldos?.find((s) => s.nome === c.nome)?.pendente;
      return { nome: String(c.nome ?? "").slice(0, 40), valor: num(c.valor), ...(pend ? { pendente: pend } : {}) };
    });
    // Conta a pagar que a rotina achou paga no banco: só marca a data, nunca muda valor nem apaga.
    const obs = ((din.dados ?? {}) as { obrigacoes?: Record<string, unknown>[] }).obrigacoes ?? [];
    for (const p of arr(b.pagos)) {
      const o = obs.find((x) => x.id === p.id && !x.pago);
      const d = String(p.data ?? "");
      if (o && /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= hojeSP()) o.pago = d;
    }
    // Entrou e saiu por mês (últimos 6), pro cofrinho da meta e o gráfico do Escritório.
    const meses = arr(b.meses)
      .filter((m) => /^\d{4}-\d{2}$/.test(String(m.mes ?? "")))
      .map((m) => ({ mes: String(m.mes), entrou: Math.round(num(m.entrou)), saiu: Math.round(num(m.saiu)) }))
      .sort((x, y) => x.mes.localeCompare(y.mes))
      .slice(-6);
    const novo = { ...antes, ...(meses.length ? { meses } : {}), obrigacoes: obs, saldos, dividas: dividas.map((c) => ({ nome: String(c.nome ?? "").slice(0, 40), valor: num(c.valor) })), saldos_em: hojeSP() };
    await db.from("escritorio_agentes").update({ dados: novo }).eq("id", "_dinheiro");
  }

  const palpites = arr(b.palpites).filter((p) => typeof p.id === "string" && typeof p.texto === "string");
  if (palpites.length) {
    const notas = await lerNotas();
    const { data } = await supabaseAdmin().from("conteudos").select("id").in("id", palpites.map((p) => String(p.id))).neq("status_pagamento", "pago");
    const vale = new Set((data ?? []).map((c) => String(c.id)));
    for (const p of palpites) {
      const id = String(p.id);
      if (!vale.has(id) || notas.palpites[id] || notas.nao[id]) continue;
      const data = /^\d{4}-\d{2}-\d{2}$/.test(String(p.data ?? "")) ? String(p.data) : undefined;
      notas.palpites[id] = { tipo: "talvez", texto: String(p.texto).slice(0, 160), data };
    }
    await gravarNotas(notas);
  }
  await atualizarEscritorio().catch(() => {});
  return Response.json({ ok: true });
}
