import { supabaseAdmin } from "@/lib/supabase";
import { guardLead, validEmail, str } from "@/lib/guard";

// Lead da página ugc.laradam.com/tokens (Reels do assalto: "comenta TOKENS" → código de indicação do Muse).
// O código só sai daqui, depois do cadastro, pra não ficar no código da página.
// Vai pra lista_espera (interesse "muse-tokens"). Sem @: o direct já sabe quem é.
const CODIGO = "W3Z167";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Dados inválidos" }, { status: 400 });

  const barrado = guardLead(req, body, { name: "tokens-lead", limit: 30, windowMs: 60 * 60 * 1000 });
  if (barrado) return barrado;

  const nome = str(body.nome, 120);
  if (!nome) return Response.json({ error: "Escreve seu nome" }, { status: 400 });
  const zap = str(body.whatsapp, 40);
  if (!zap || zap.replace(/\D/g, "").length < 10) return Response.json({ error: "Coloca seu WhatsApp com DDD" }, { status: 400 });
  if (!validEmail(body.email)) return Response.json({ error: "Esse e-mail não parece certo" }, { status: 400 });

  const { error } = await supabaseAdmin().from("lista_espera").insert({
    nome,
    email: String(body.email).trim().toLowerCase(),
    whatsapp: zap,
    origem: str(body.origem, 40) || "tokens",
    interesse: "muse-tokens",
  });
  if (error?.code === "23505") return Response.json({ ok: true, ja: true, codigo: CODIGO });
  if (error) {
    console.error("[tokens-lead]", error.message);
    return Response.json({ error: "Não consegui salvar agora. Tenta de novo?" }, { status: 500 });
  }
  return Response.json({ ok: true, codigo: CODIGO });
}
