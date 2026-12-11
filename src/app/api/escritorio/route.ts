import { supabaseAdmin } from "@/lib/supabase";
import { atualizarEscritorio } from "@/lib/escritorio";

// Atualiza os cartões do Escritório. Não devolve dado nenhum e roda no máximo 1 vez a cada 10 minutos.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  try {
    const { data } = await supabaseAdmin().from("escritorio_agentes").select("rodou_em").eq("id", "Chefe").maybeSingle();
    if (data?.rodou_em && Date.now() - Date.parse(String(data.rodou_em)) < 10 * 60e3) return Response.json({ ok: true });
    await atualizarEscritorio();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
