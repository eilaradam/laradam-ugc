import { supabaseAdmin } from "@/lib/supabase";

// Checklist "Coisas pra fazer" do painel lateral (/lateral), que fica fixo na lateral do navegador.
// É uma lista só, guardada como JSON em configuracoes (mesmo esquema do plano da rotina).
// Os vídeos pra entregar vêm de /api/entregas. Usa a mesma chave da rotina (ROTINA_CHAVE).

export const dynamic = "force-dynamic";

const ID = "lateral_tarefas";
const MAX = 200;

type Tarefa = { id: string; texto: string; feito: boolean };

function autorizado(req: Request) {
  const k = new URL(req.url).searchParams.get("k") ?? req.headers.get("x-rotina");
  return !!process.env.ROTINA_CHAVE && k === process.env.ROTINA_CHAVE;
}

function limpar(v: unknown): Tarefa[] {
  if (!Array.isArray(v)) return [];
  const vistos = new Set<string>();
  const saida: Tarefa[] = [];
  for (const t of v.slice(0, MAX)) {
    if (!t || typeof t !== "object") continue;
    const { id, texto, feito } = t as Record<string, unknown>;
    if (typeof id !== "string" || !/^[a-z0-9-]{1,40}$/i.test(id) || vistos.has(id)) continue;
    if (typeof texto !== "string" || !texto.trim()) continue;
    vistos.add(id);
    saida.push({ id, texto: texto.trim().slice(0, 200), feito: feito === true });
  }
  return saida;
}

export async function GET(req: Request) {
  if (!autorizado(req)) return Response.json({ error: "Chave inválida" }, { status: 401 });
  const { data, error } = await supabaseAdmin().from("configuracoes").select("conteudo").eq("id", ID).maybeSingle();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  let tarefas: Tarefa[] = [];
  try {
    tarefas = limpar(data?.conteudo ? JSON.parse(data.conteudo).tarefas : []);
  } catch {}
  return Response.json({ tarefas }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req: Request) {
  if (!autorizado(req)) return Response.json({ error: "Chave inválida" }, { status: 401 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }
  if (!Array.isArray(body.tarefas)) return Response.json({ error: "Sem a lista" }, { status: 400 });
  const tarefas = limpar(body.tarefas);
  const { error } = await supabaseAdmin()
    .from("configuracoes")
    .upsert({ id: ID, conteudo: JSON.stringify({ tarefas }), updated_at: new Date().toISOString() });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ tarefas });
}
