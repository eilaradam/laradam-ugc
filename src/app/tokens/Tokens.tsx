"use client";

import { useEffect, useState } from "react";
import { BLOCOS } from "./pedidos";

// Mesmo visual do carrossel do Muse: off-white, marrom-escuro e marca-texto bege, com o dourado da moeda.
const C = { fundo: "#F6F4F0", tinta: "#2F2420", bege: "#EAD3A2", suave: "#7A6F68", papel: "#FFFFFF", linha: "#E6DED3", ouro: "#E0A92E" };
const MARCA = "muse_tokens_codigo";
const grifo = { background: `linear-gradient(transparent 52%, ${C.bege} 52% 92%, transparent 92%)`, padding: "0 6px" };

export default function Tokens() {
  const [codigo, setCodigo] = useState("");
  const [origem, setOrigem] = useState("tokens");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("ref") || q.get("utm_campaign");
    // a origem e o código guardado só existem no navegador
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (o) setOrigem(o.slice(0, 40));
    try { const c = localStorage.getItem(MARCA); if (c) setCodigo(c); } catch {}
  }, []);

  return (
    <main className="min-h-screen pb-20" style={{ background: C.fundo, color: C.tinta, fontFamily: "Manrope, Montserrat, system-ui, sans-serif" }}>
      <div className="mx-auto max-w-xl px-5 pt-7">
        <div className="flex justify-between text-[13px] font-semibold" style={{ color: C.suave }}>
          <span>@eilaradam</span><span>Lara Dam</span>
        </div>

        <h1 className="mt-6 text-center text-[32px] font-extrabold leading-[1.05] tracking-tight">
          1 bilhão de tokens<br />
          <em className="font-serif text-[36px] font-normal" style={grifo}>e os pedidos do assalto</em>
        </h1>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tokens/cofre.jpg" alt="Cena final do vídeo: o cofre cheio de moedas com 1B TOKENS escrito" width={1280} height={720}
          className="mt-6 w-full rounded-[22px]" style={{ boxShadow: "0 18px 40px -22px rgba(47,36,32,.5)" }} />

        {codigo ? <Codigo codigo={codigo} /> : (
          <Cadastro origem={origem} liberar={(c) => { try { localStorage.setItem(MARCA, c); } catch {} setCodigo(c); }} />
        )}
      </div>
    </main>
  );
}

function Codigo({ codigo }: { codigo: string }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(codigo); setCopiado(true); setTimeout(() => setCopiado(false), 1800); } catch {}
  };
  const passos = [
    "Baixa o app do Muse e cria a sua conta.",
    "Em até 48 horas depois de entrar, vai em Configurações e procura o campo do código de convite.",
    "Cola o código e pronto: 1 bilhão de tokens pra você (e pra mim também 🤍).",
  ];
  return (
    <>
      <section className="mt-6 rounded-[24px] p-6 text-center" style={{ background: C.papel, boxShadow: "0 10px 26px -18px rgba(47,36,32,.4)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tokens/moeda.png" alt="" width={520} height={520} className="mx-auto w-[130px]" />
        <p className="mt-2 text-[14px] font-bold" style={{ color: C.suave }}>MEU CÓDIGO DO MUSE</p>
        <p className="mt-1 text-[44px] font-extrabold tracking-[.12em]">{codigo}</p>
        <button type="button" onClick={copiar} aria-live="polite"
          className="mt-3 w-full rounded-full py-3.5 text-[16px] font-extrabold transition-transform active:scale-95"
          style={{ background: copiado ? C.tinta : C.bege, color: copiado ? C.papel : C.tinta, boxShadow: `0 3px 0 ${C.tinta}` }}>
          {copiado ? "Copiado ✓" : "Copiar código"}
        </button>
      </section>

      <h2 className="mt-9 text-[22px] font-extrabold tracking-tight"><span style={grifo}>Como resgatar</span></h2>
      <ol className="mt-4 grid gap-2">
        {passos.map((t, i) => (
          <li key={t} className="flex items-start gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold leading-snug" style={{ background: C.papel }}>
            <span className="grid h-8 w-8 flex-none place-items-center rounded-full text-[14px] font-extrabold" style={{ background: C.bege }}>{i + 1}</span>{t}
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-3xl px-5 py-4 text-[14.5px] leading-relaxed" style={{ background: "#FFF6DF", border: `1px solid ${C.bege}` }}>
        <p className="font-extrabold">⚠️ Importante</p>
        <p className="mt-1">O código vale pros <b>30 primeiros</b> que resgatarem, e só funciona em <b>conta nova</b> do Muse, em até 48 horas depois de entrar. Se esgotar, eu aviso no story quando tiver mais.</p>
      </div>

      <Pedidos />

      <p className="mt-8 text-center text-[15px] font-semibold">Gastou os tokens em algo legal? Me marca no <b>@eilaradam</b> que eu quero ver ✨</p>
    </>
  );
}

function Cadastro({ origem, liberar }: { origem: string; liberar: (c: string) => void }) {
  const [f, setF] = useState({ nome: "", whatsapp: "", email: "", website: "" });
  const [indo, setIndo] = useState(false);
  const [erro, setErro] = useState("");
  const campo = "mt-1 w-full rounded-xl border bg-white px-3.5 py-3 text-[16px] outline-none focus:border-[#2F2420]";
  const mudar = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (indo) return;
    setErro("");
    setIndo(true);
    try {
      const r = await fetch("/api/tokens-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, origem }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.codigo) { setErro(j.error || "Não consegui salvar agora. Tenta de novo?"); setIndo(false); return; }
      liberar(j.codigo);
    } catch {
      setErro("Sem conexão. Tenta de novo?");
      setIndo(false);
    }
  };

  return (
    <form onSubmit={enviar} className="mt-6 rounded-[24px] p-5" style={{ background: C.papel, boxShadow: "0 10px 26px -18px rgba(47,36,32,.4)" }}>
      <h2 className="text-xl font-extrabold">Libera o meu código agora</h2>
      <p className="mt-1 text-[14.5px]" style={{ color: C.suave }}>Preenche rapidinho que o código e os pedidos do vídeo aparecem na hora. O código vale pros 30 primeiros.</p>
      <label className="mt-4 block text-sm font-bold">Seu nome
        <input className={campo} style={{ borderColor: C.linha }} value={f.nome} onChange={mudar("nome")} required maxLength={120} autoComplete="given-name" />
      </label>
      <label className="mt-3 block text-sm font-bold">WhatsApp
        <input className={campo} style={{ borderColor: C.linha }} value={f.whatsapp} onChange={mudar("whatsapp")} required maxLength={40} autoComplete="tel" inputMode="tel" placeholder="(11) 99999-9999" />
      </label>
      <label className="mt-3 block text-sm font-bold">Seu melhor e-mail
        <input className={campo} style={{ borderColor: C.linha }} type="email" value={f.email} onChange={mudar("email")} required maxLength={160} autoComplete="email" inputMode="email" />
      </label>
      {/* isca pra robô: gente de verdade não vê nem preenche */}
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" value={f.website} onChange={mudar("website")} name="website" />
      {erro && <p className="mt-3 rounded-lg px-3 py-2 text-sm font-semibold" style={{ background: "#FFF1E6", color: "#9A3412" }}>{erro}</p>}
      <button type="submit" disabled={indo} className="mt-5 w-full rounded-full py-3.5 text-[16px] font-extrabold disabled:opacity-60" style={{ background: C.bege, color: C.tinta, boxShadow: `0 3px 0 ${C.tinta}` }}>
        {indo ? "Liberando…" : "Quero o código 🎁"}
      </button>
      <p className="mt-3 text-center text-xs" style={{ color: C.suave }}>Seus dados ficam só comigo. Nada de spam.</p>
    </form>
  );
}

function Pedidos() {
  const [copiado, setCopiado] = useState("");
  const copiar = async (id: string, t: string) => {
    try { await navigator.clipboard.writeText(t); setCopiado(id); setTimeout(() => setCopiado(""), 1600); } catch {}
  };
  return (
    <section className="mt-10">
      <h2 className="text-[24px] font-extrabold tracking-tight">Os pedidos do <span className="font-serif text-[27px] font-normal italic" style={grifo}>assalto</span></h2>
      <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: C.suave }}>
        O pedido exato que eu usei pro vídeo, mais os pedidos das imagens que vão junto. Copia, cola e troca o que quiser.
      </p>
      {BLOCOS.map((b) => (
        <details key={b.titulo} className="mt-4 rounded-[20px] px-4 py-3" style={{ background: C.papel }} open={b.titulo.startsWith("1")}>
          <summary className="cursor-pointer list-none text-[17px] font-extrabold">
            {b.titulo} <span className="text-[13px] font-semibold" style={{ color: C.suave }}>· {b.itens.length} pedidos ▾</span>
          </summary>
          <p className="mt-1 text-[13.5px]" style={{ color: C.suave }}>{b.sub}</p>
          <div className="mt-3 grid gap-3">
            {b.itens.map((p) => {
              const id = b.titulo + p.titulo;
              return (
                <div key={id} className="rounded-2xl p-3" style={{ background: C.fundo }}>
                  <p className="text-[14.5px] font-extrabold">{p.titulo}</p>
                  {p.dica && <p className="mt-0.5 text-[13px] font-semibold" style={{ color: C.suave }}>📎 {p.dica}</p>}
                  <p className="mt-2 text-[13px] leading-relaxed break-words" style={{ color: C.tinta, fontFamily: "ui-monospace, Menlo, monospace" }}>{p.texto}</p>
                  <button type="button" onClick={() => copiar(id, p.texto)} aria-live="polite"
                    className="mt-2 rounded-full px-4 py-2 text-[13px] font-extrabold transition-transform active:scale-95"
                    style={{ background: copiado === id ? C.tinta : C.bege, color: copiado === id ? C.papel : C.tinta }}>
                    {copiado === id ? "Copiado ✓" : "Copiar pedido"}
                  </button>
                </div>
              );
            })}
          </div>
        </details>
      ))}
    </section>
  );
}
