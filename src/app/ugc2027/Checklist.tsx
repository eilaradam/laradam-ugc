"use client";

import { useEffect, useState } from "react";
import { BLOCOS, type Item } from "./conteudo";

// Visual pedido pela Lara: creme com textura de tecido, faixas cacau com título amarelo-claro em Poppins ExtraBold,
// cards brancos, número em terracota, corpo em Courier Prime. Sem azul e sem rosa.
const C = { creme: "#F4EDE1", cacau: "#583828", amarelo: "#F9F3B5", terracota: "#B8653F", tinta: "#2E2926", suave: "#7A6A5E", linha: "#E6DCCB", branco: "#FFFFFF" };
const MARCA = "ugc2027_liberado";
const FEITOS = "ugc2027_feitos";
const TOTAL = BLOCOS.reduce((s, b) => s + b.itens.length, 0);

const textura = {
  backgroundColor: C.creme,
  backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .18 0 0 0 .09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"), repeating-linear-gradient(0deg, rgba(88,56,40,.025) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(88,56,40,.025) 0 1px, transparent 1px 4px)`,
};
const poppins = { fontFamily: "var(--font-poppins), system-ui, sans-serif" };
const courier = { fontFamily: "var(--font-courier), 'Courier New', monospace" };

export default function Checklist() {
  const [liberado, setLiberado] = useState(false);
  const [origem, setOrigem] = useState("ugc2027");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("ref") || q.get("utm_campaign");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (o) setOrigem(o.slice(0, 40));
    try { if (localStorage.getItem(MARCA)) setLiberado(true); } catch {}
  }, []);

  return (
    <main className="min-h-screen pb-24 print:pb-0" style={{ ...textura, ...courier, color: C.tinta }}>
      <div className="mx-auto max-w-xl px-5 pt-8">
        <Capa />
        {liberado ? <Conteudo /> : <Cadastro origem={origem} liberar={() => { try { localStorage.setItem(MARCA, "1"); } catch {} setLiberado(true); }} />}
      </div>
    </main>
  );
}

function Brilho({ className, cor = C.amarelo }: { className?: string; cor?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 2c1.6 9.4 8.6 16.4 18 18-9.4 1.6-16.4 8.6-18 18-1.6-9.4-8.6-16.4-18-18 9.4-1.6 16.4-8.6 18-18Z" fill={cor} />
    </svg>
  );
}

function Capa() {
  return (
    <section className="relative overflow-hidden rounded-[26px] px-6 pb-7 pt-6" style={{ background: C.cacau, color: C.amarelo }}>
      <Brilho className="absolute right-5 top-5 h-9 w-9" />
      <Brilho className="absolute right-14 top-14 h-4 w-4 opacity-70" />
      <p className="text-[13px] font-semibold" style={{ ...poppins, color: "rgba(249,243,181,.75)" }}>@eilaradam</p>
      <h1 className="mt-6 text-[34px] font-extrabold leading-[1.02] tracking-tight" style={poppins}>Checklist Glow up de creator UGC</h1>
      <p className="mt-2 text-[19px] font-semibold leading-snug" style={{ ...poppins, color: C.branco }}>15 coisas pra fazer antes de 2027</p>
      <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "rgba(255,255,255,.82)" }}>o passo a passo de cada item do carrossel</p>
    </section>
  );
}

function Cadastro({ origem, liberar }: { origem: string; liberar: () => void }) {
  const [f, setF] = useState({ nome: "", whatsapp: "", email: "", instagram: "", website: "" });
  const [indo, setIndo] = useState(false);
  const [erro, setErro] = useState("");
  const campo = "mt-1 w-full rounded-xl border bg-white px-3.5 py-3 text-[16px] outline-none focus:border-[#583828]";
  const mudar = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (indo) return;
    setErro("");
    setIndo(true);
    try {
      const r = await fetch("/api/ugc2027-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, origem }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErro(j.error || "Não consegui salvar agora. Tenta de novo?"); setIndo(false); return; }
      liberar();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErro("Sem conexão. Tenta de novo?");
      setIndo(false);
    }
  };

  return (
    <form onSubmit={enviar} className="mt-5 rounded-[22px] p-5 shadow-[0_6px_20px_rgba(88,56,40,.08)] sm:p-6" style={{ background: C.branco }}>
      <h2 className="text-[20px] font-extrabold" style={{ ...poppins, color: C.cacau }}>Libera o seu checklist</h2>
      <p className="mt-1 text-[14.5px] leading-relaxed" style={{ color: C.suave }}>Preenche rapidinho que os 15 itens aparecem na hora, com passo a passo e modelo pronto pra copiar.</p>
      <label className="mt-4 block text-sm font-bold">Seu nome
        <input className={campo} style={{ borderColor: C.linha, ...courier }} value={f.nome} onChange={mudar("nome")} required maxLength={120} autoComplete="given-name" />
      </label>
      <label className="mt-3 block text-sm font-bold">WhatsApp
        <input className={campo} style={{ borderColor: C.linha, ...courier }} value={f.whatsapp} onChange={mudar("whatsapp")} required maxLength={40} autoComplete="tel" inputMode="tel" placeholder="(11) 99999-9999" />
      </label>
      <label className="mt-3 block text-sm font-bold">Seu melhor e-mail
        <input className={campo} style={{ borderColor: C.linha, ...courier }} type="email" value={f.email} onChange={mudar("email")} required maxLength={160} autoComplete="email" inputMode="email" />
      </label>
      <label className="mt-3 block text-sm font-bold">@ do Instagram
        <input className={campo} style={{ borderColor: C.linha, ...courier }} value={f.instagram} onChange={mudar("instagram")} required maxLength={60} autoCapitalize="none" placeholder="@seuperfil" />
      </label>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" value={f.website} onChange={mudar("website")} name="website" />
      {erro && <p className="mt-3 rounded-lg px-3 py-2 text-sm font-semibold" style={{ background: "#FBEFE6", color: "#8A3D1C" }}>{erro}</p>}
      <button type="submit" disabled={indo} className="mt-5 w-full rounded-full py-3.5 text-[16px] font-extrabold disabled:opacity-60" style={{ ...poppins, background: C.cacau, color: C.amarelo }}>
        {indo ? "Liberando…" : "Quero meu checklist ✨"}
      </button>
      <p className="mt-3 text-center text-xs" style={{ color: C.suave }}>Seus dados ficam só comigo.</p>
    </form>
  );
}

function Conteudo() {
  const [feitos, setFeitos] = useState<number[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { setFeitos(JSON.parse(localStorage.getItem(FEITOS) || "[]")); } catch {}
  }, []);
  const marcar = (n: number) => {
    const novo = feitos.includes(n) ? feitos.filter((x) => x !== n) : [...feitos, n];
    setFeitos(novo);
    try { localStorage.setItem(FEITOS, JSON.stringify(novo)); } catch {}
  };

  return (
    <>
      <section className="mt-5 rounded-[22px] p-5" style={{ background: C.branco }}>
        <h2 className="text-[18px] font-extrabold" style={{ ...poppins, color: C.cacau }}>Como usar</h2>
        <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed">
          <li>✦ Faça um bloco por semana ou um item por dia até o fim do ano.</li>
          <li>✦ Copie os modelos e troque o que está entre colchetes.</li>
          <li>✦ Marque cada quadradinho quando terminar. Fica salvo neste celular.</li>
        </ul>
        <div className="mt-4 print:hidden">
          <div className="flex items-baseline justify-between text-[14px] font-bold">
            <span>Seu progresso</span><span style={{ color: C.terracota }}>{feitos.length} de {TOTAL}</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full" style={{ background: C.linha }}>
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(feitos.length / TOTAL) * 100}%`, background: C.terracota }} />
          </div>
        </div>
        <button type="button" onClick={() => window.print()} className="mt-4 w-full rounded-full border py-2.5 text-[14px] font-bold print:hidden" style={{ borderColor: C.cacau, color: C.cacau, ...poppins }}>Salvar em PDF</button>
      </section>

      {BLOCOS.map((b, bi) => (
        <section key={b.titulo} className="mt-8 break-inside-avoid-page">
          <div className="relative overflow-hidden rounded-[18px] px-5 py-4" style={{ background: C.cacau }}>
            <Brilho className="absolute right-3 top-3 h-6 w-6" />
            <p className="text-[13px] font-semibold" style={{ ...poppins, color: "rgba(249,243,181,.7)" }}>Bloco {bi + 1}</p>
            <h2 className="pr-8 text-[22px] font-extrabold leading-tight" style={{ ...poppins, color: C.amarelo }}>{b.titulo}</h2>
          </div>
          {b.itens.map((it) => <Card key={it.n} it={it} feito={feitos.includes(it.n)} marcar={() => marcar(it.n)} />)}
        </section>
      ))}

      <section className="mt-10 rounded-[26px] px-6 py-8 text-center" style={{ background: C.cacau, color: C.amarelo }}>
        <Brilho className="mx-auto h-8 w-8" />
        <p className="mt-3 text-[24px] font-extrabold leading-tight" style={poppins}>Me segue no @eilaradam pra acompanhar 2027 comigo</p>
        <a href="https://instagram.com/eilaradam" className="mt-5 inline-block rounded-full px-6 py-3 text-[15px] font-extrabold print:hidden" style={{ ...poppins, background: C.amarelo, color: C.cacau }}>Abrir o @eilaradam</a>
      </section>
      <p className="mt-6 text-center text-sm" style={{ color: C.suave }}>Fez um item? Me marca no story que eu quero ver ✨</p>
    </>
  );
}

function Card({ it, feito, marcar }: { it: Item; feito: boolean; marcar: () => void }) {
  const [copiou, setCopiou] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(it.modelo); } catch { return; }
    setCopiou(true);
    setTimeout(() => setCopiou(false), 2200);
  };
  return (
    <article className="mt-4 break-inside-avoid rounded-[20px] p-5 shadow-[0_6px_20px_rgba(88,56,40,.08)]" style={{ background: C.branco }}>
      <button type="button" onClick={marcar} className="flex w-full items-start gap-3 text-left" aria-pressed={feito}>
        <span className="mt-0.5 grid h-7 w-7 flex-shrink-0 place-items-center rounded-md border-2 text-[16px] font-bold transition-colors" style={feito ? { background: C.terracota, borderColor: C.terracota, color: C.branco } : { borderColor: C.cacau }}>{feito ? "✓" : ""}</span>
        <span>
          <span className="block text-[26px] font-extrabold leading-none" style={{ ...poppins, color: C.terracota }}>{String(it.n).padStart(2, "0")}</span>
          <span className="mt-1.5 block text-[17px] font-semibold leading-snug" style={{ ...poppins, color: C.tinta, textDecoration: feito ? "line-through" : undefined, opacity: feito ? 0.6 : 1 }}>{it.titulo}</span>
        </span>
      </button>

      <h3 className="mt-4 text-[14px] font-bold" style={{ color: C.terracota }}>Por que isso importa</h3>
      <p className="mt-1 text-[15px] leading-relaxed">{it.porque}</p>

      <h3 className="mt-4 text-[14px] font-bold" style={{ color: C.terracota }}>Passo a passo</h3>
      <ol className="mt-1 space-y-1.5 text-[15px] leading-relaxed">
        {it.passos.map((p, i) => (
          <li key={i} className="flex gap-2.5"><span className="font-bold" style={{ color: C.terracota }}>{i + 1}.</span><span>{p}</span></li>
        ))}
      </ol>

      <h3 className="mt-4 text-[14px] font-bold" style={{ color: C.terracota }}>{it.modeloTitulo}</h3>
      {it.tabela && (
        <div className="mt-2 overflow-x-auto rounded-xl border" style={{ borderColor: C.linha }}>
          <table className="w-full text-left text-[13px]">
            <thead><tr style={{ background: C.creme }}>{it.tabela.cab.map((h) => <th key={h} className="px-2.5 py-2 font-bold">{h}</th>)}</tr></thead>
            <tbody>{it.tabela.linhas.map((l, i) => <tr key={i} className="border-t" style={{ borderColor: C.linha }}>{l.map((c, j) => <td key={j} className="px-2.5 py-2">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      <pre className="mt-2 max-h-[340px] overflow-auto whitespace-pre-wrap rounded-xl p-4 text-[13.5px] leading-relaxed print:max-h-none" style={{ ...courier, background: C.creme, color: C.tinta }}>{it.modelo}</pre>
      <button type="button" onClick={copiar} className="mt-2 w-full rounded-full py-2.5 text-[14px] font-bold print:hidden" style={{ ...poppins, ...(copiou ? { background: C.terracota, color: C.branco } : { background: C.amarelo, color: C.cacau }) }}>
        {copiou ? "Copiado ✓" : "Copiar o modelo"}
      </button>
    </article>
  );
}
