import { supabaseAdmin } from "@/lib/supabase";
import { guardLead, validEmail, str } from "@/lib/guard";

// Lead da página ugc.laradam.com/claude-gratis (carrossel "precisa pagar o Claude?": "comenta CLAUDE").
// Vai pra lista_espera (interesse "claude-gratis"). Sem @: o direct já sabe quem é.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Dados inválidos" }, { status: 400 });

  const barrado = guardLead(req, body, { name: "claude-gratis-lead", limit: 30, windowMs: 60 * 60 * 1000 });
  if (barrado) return barrado;

  const nome = str(body.nome, 120);
  if (!nome) return Response.json({ error: "Escreva seu nome" }, { status: 400 });
  const zap = str(body.whatsapp, 40);
  if (!zap || zap.replace(/\D/g, "").length < 10) return Response.json({ error: "Coloque seu WhatsApp com DDD" }, { status: 400 });
  if (!validEmail(body.email)) return Response.json({ error: "Esse e-mail não parece certo" }, { status: 400 });

  const { error } = await supabaseAdmin().from("lista_espera").insert({
    nome,
    email: String(body.email).trim().toLowerCase(),
    whatsapp: zap,
    origem: str(body.origem, 40) || "claude-gratis",
    interesse: "claude-gratis",
  });
  if (error?.code === "23505") return Response.json({ ok: true, ja: true });
  if (error) {
    console.error("[claude-gratis-lead]", error.message);
    return Response.json({ error: "Não consegui salvar agora. Tente de novo?" }, { status: 500 });
  }
  return Response.json({ ok: true });
}
