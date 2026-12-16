"use client";

import { useEffect, useState } from "react";

// Cores do próprio ebook: creme, tinta quase preta e o amarelinho do grifo.
const C = { creme: "#F8F4EA", tinta: "#1B1A17", grifo: "#F3E3A0", suave: "#6B665C", linha: "#E7E0CF", papel: "#FFFDF8" };
const MARCA = "ebook_edicao_avancada";
const PDF = "https://mfrmnquvwwuxraqgemyh.supabase.co/storage/v1/object/public/ig-assets/ebooks/edicao-avancada-lara-dam.pdf";

export default function Ebook() {
  const [liberado, setLiberado] = useState(false);
  const [origem, setOrigem] = useState("edicao-avancada");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("ref") || q.get("utm_campaign");
    // a origem e a marca de "já se cadastrou" só existem no navegador
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (o) setOrigem(o.slice(0, 40));
    try { if (localStorage.getItem(MARCA)) setLiberado(true); } catch {}
  }, []);

  return (
    <main className="min-h-screen pb-20" style={{ background: C.creme, color: C.tinta, fontFamily: "Montserrat, system-ui, sans-serif" }}>
      <div className="mx-auto max-w-xl px-4 pt-7">
        <p className="text-[13px] font-bold tracking-wide" style={{ color: C.suave }}>EBOOK GRÁTIS · @eilaradam</p>
        <h1 className="mt-3 text-[32px] font-extrabold leading-[1.05] tracking-tight sm:text-[40px]">
          Edição avançada: como eu gravo na <span style={{ background: `linear-gradient(transparent 55%, ${C.grifo} 55%)` }}>sala</span> e o vídeo parece de <em className="font-serif font-normal">estúdio</em>
        </h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ebook/edicao-avancada-capa.jpg" alt="Capa do ebook: a mesma gravação na sala e com cara de estúdio" width={900} height={1125}
          className="mt-5 w-full rounded-[22px]" style={{ boxShadow: "0 18px 40px -22px rgba(27,26,23,.45)" }} />
        {liberado ? <Pronto /> : <Cadastro origem={origem} liberar={() => { try { localStorage.setItem(MARCA, "1"); } catch {} setLiberado(true); }} />}
      </div>
    </main>
  );
}

function Pronto() {
  return (
    <section className="mt-6 rounded-[24px] p-6 text-center" style={{ background: C.papel, border: `1px solid ${C.linha}` }}>
      <h2 className="text-2xl font-extrabold">Seu ebook tá aqui 📕</h2>
      <p className="mt-2 text-[15px]" style={{ color: C.suave }}>Salva no celular pra ler com calma. Se testar, me marca no story que eu quero ver!</p>
      <a href={PDF} target="_blank" rel="noopener" className="mt-5 block w-full rounded-full py-3.5 text-[16px] font-extrabold" style={{ background: C.tinta, color: C.creme }}>
        Abrir o ebook
      </a>
    </section>
  );
}

function Cadastro({ origem, liberar }: { origem: string; liberar: () => void }) {
  const [f, setF] = useState({ nome: "", whatsapp: "", email: "", website: "" });
  const [indo, setIndo] = useState(false);
  const [erro, setErro] = useState("");
  const campo = "mt-1 w-full rounded-xl border bg-white px-3.5 py-3 text-[16px] outline-none focus:border-[#1B1A17]";
  const mudar = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (indo) return;
    setErro("");
    setIndo(true);
    try {
      const r = await fetch("/api/edicao-avancada-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, origem }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErro(j.error || "Não consegui salvar agora. Tenta de novo?"); setIndo(false); return; }
      liberar();
    } catch {
      setErro("Sem conexão. Tenta de novo?");
      setIndo(false);
    }
  };

  return (
    <form onSubmit={enviar} className="mt-6 rounded-[24px] p-5 sm:p-6" style={{ background: C.papel, border: `1px solid ${C.linha}` }}>
      <h2 className="text-xl font-extrabold">Recebe o ebook agora</h2>
      <p className="mt-1 text-[14.5px]" style={{ color: C.suave }}>Preenche rapidinho que o botão do ebook aparece na hora.</p>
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
      <button type="submit" disabled={indo} className="mt-5 w-full rounded-full py-3.5 text-[16px] font-extrabold disabled:opacity-60" style={{ background: C.grifo, color: C.tinta, boxShadow: `0 3px 0 ${C.tinta}` }}>
        {indo ? "Liberando…" : "Quero o ebook 📕"}
      </button>
      <p className="mt-3 text-center text-xs" style={{ color: C.suave }}>Seus dados ficam só comigo. Nada de spam.</p>
    </form>
  );
}
