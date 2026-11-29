import { timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase";

// Leitura para o sistema financeiro (Pluggy): o que vou receber, o que ainda vou produzir e o que já recebi.
// Só leitura. Chave própria (FINANCEIRO_CHAVE) no header x-financeiro, separada da chave da rotina.
// Mesma tabela da aba Conteúdos do admin.

export const dynamic = "force-dynamic";

const FEITOS = ["aprovado", "postado"];

function autorizado(req: Request) {
  const esperada = process.env.FINANCEIRO_CHAVE ?? "";
  const recebida = req.headers.get("x-financeiro") ?? "";
  if (esperada.length < 32 || recebida.length !== esperada.length) return false;
  return timingSafeEqual(Buffer.from(recebida), Buffer.from(esperada));
}

const maisDias = (d: string, n: number) => {
  const t = new Date(d.slice(0, 10) + "T12:00:00Z");
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};
const prazoDias = (p: unknown) => Number(String(p ?? "").match(/\d+/)?.[0] ?? 30);
const hojeSP = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });

export async function GET(req: Request) {
  if (!autorizado(req)) return Response.json({ error: "Chave inválida" }, { status: 401 });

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

  return Response.json(
    { hoje, valores: "brutos, sem imposto", a_receber, a_produzir, recebidos },
    { headers: { "Cache-Control": "no-store" } },
  );
}
