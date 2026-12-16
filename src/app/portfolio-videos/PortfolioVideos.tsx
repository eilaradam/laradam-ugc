"use client";

import { useEffect, useState } from "react";

// Vinho + chartreuse + creme: as cores do painel da Lara.
const V = { vinho: "#4A1526", escuro: "#2A0B15", lima: "#D7F25A", creme: "#F6F1E7", papel: "#FFFFFF", tinta: "#1B1B1B", suave: "#5E5A57", linha: "#E9E1D6" };
const MARCA = "portfolio_videos_liberado";
const TURMA = "https://ugc.laradam.com/edicaoclaude?ref=story-portfolio&utm_source=instagram&utm_medium=story&utm_campaign=portfolio-videos";

const PROMPT = `Quero um jeito rápido de escolher quais vídeos vão pro meu portfólio, sem abrir um por um.

Meus vídeos estão nesta pasta: [COLE AQUI O CAMINHO DA PASTA]

Faz assim:
1. Procura todos os vídeos dessa pasta e das subpastas. Ignora brutos, versões sem legenda e cópias em outros formatos (16x9, 1x1), se o nome indicar.
2. Cria uma página no meu computador (localhost) e abre no meu navegador, com todos os vídeos em grade, lado a lado, pra eu assistir ali mesmo, sem baixar nada.
3. Embaixo de cada vídeo: o nome da marca (pelo nome da pasta), um botão 👍 (entra no portfólio), um botão 👎 (não entra) e um campo de nicho (beleza, casa, comida, moda, saúde, tecnologia...) que eu consiga trocar.
4. Salva os meus votos sozinho, pra eu poder fechar e continuar depois. No topo, mostra quantos eu já marquei.
5. Quando eu disser "terminei", pega só os vídeos com 👍, faz uma cópia mais leve de cada um (720p, boa qualidade, pra carregar rápido no site) e uma capa (uma imagem do vídeo).
6. Depois:
   - se o meu portfólio for um site que está no meu computador, coloca os vídeos lá, cada um no nicho certo, e me mostra antes de publicar;
   - se o meu portfólio for em outra plataforma (Canva, Notion, Linktree...), coloca as cópias leves numa pasta "Pro portfólio", separadas por nicho, prontas pra eu subir.

Regras: nunca apaga nem altera os vídeos originais. Sem 👍, o vídeo não sobe. Antes de publicar qualquer coisa, me mostra o que vai mudar e espera eu confirmar.`;

export default function PortfolioVideos() {
  const [liberado, setLiberado] = useState(false);
  const [origem, setOrigem] = useState("story");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("ref") || q.get("utm_campaign");
    // a origem e a marca de "já se cadastrou" só existem no navegador
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (o) setOrigem(o.slice(0, 40));
    try { if (localStorage.getItem(MARCA)) setLiberado(true); } catch {}
  }, []);

  return (
    <main className="min-h-screen pb-20" style={{ background: V.creme, color: V.tinta }}>
      <div className="mx-auto max-w-xl px-4 pt-8">
        <p className="text-sm font-bold" style={{ color: V.vinho }}>@eilaradam</p>

        <section className="relative mt-4 overflow-hidden rounded-[28px] p-6 sm:p-8" style={{ background: `linear-gradient(160deg, ${V.escuro} 0%, ${V.vinho} 100%)`, color: "#fff" }}>
          <p className="text-[26px] leading-none" style={{ fontFamily: "var(--font-caveat)", color: V.lima }}>feito com o Claude ✿</p>
          <h1 className="mt-2 text-[32px] font-extrabold leading-[1.05] tracking-tight sm:text-[40px]">+40 vídeos no portfólio sem dor de cabeça</h1>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "rgba(255,255,255,.8)" }}>
            O Claude monta uma página com todos os seus vídeos. Você assiste, marca 👍 nos que quer e ele separa tudo pro portfólio.
          </p>
          <MiniGrade />
        </section>

        {liberado ? <PassoAPasso /> : <Cadastro origem={origem} liberar={() => { try { localStorage.setItem(MARCA, "1"); } catch {} setLiberado(true); }} />}
      </div>
    </main>
  );
}

function MiniGrade() {
  const cards = [
    { m: "Marca A", ok: true }, { m: "Marca B", ok: false }, { m: "Marca C", ok: true },
  ];
  return (
    <div className="mt-6 grid max-w-[320px] grid-cols-3 gap-2" aria-label="Exemplo da página de escolha">
      {cards.map((c) => (
        <div key={c.m} className="rounded-xl p-1.5" style={{ background: "#fff", border: `2px solid ${c.ok ? V.lima : "transparent"}`, opacity: c.ok ? 1 : 0.55 }}>
          <div className="grid aspect-[9/16] place-items-center rounded-lg text-lg" style={{ background: V.escuro, color: "#fff" }}>▶</div>
          <p className="mt-1 truncate text-[10px] font-bold" style={{ color: V.tinta }}>{c.m}</p>
          <p className="text-center text-[13px]">{c.ok ? "👍" : "👎"}</p>
        </div>
      ))}
    </div>
  );
}

function Cadastro({ origem, liberar }: { origem: string; liberar: () => void }) {
  const [f, setF] = useState({ nome: "", email: "", whatsapp: "", instagram: "", website: "" });
  const [indo, setIndo] = useState(false);
  const [erro, setErro] = useState("");
  const campo = "mt-1 w-full rounded-xl border bg-white px-3.5 py-3 text-[16px] outline-none focus:border-[#4A1526]";
  const mudar = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (indo) return;
    setErro("");
    setIndo(true);
    try {
      const r = await fetch("/api/portfolio-videos-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, origem }) });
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
    <form onSubmit={enviar} className="mt-5 rounded-[24px] p-5 shadow-sm sm:p-6" style={{ background: V.papel, border: `1px solid ${V.linha}` }}>
      <h2 className="text-xl font-extrabold">Libera o prompt</h2>
      <p className="mt-1 text-[14.5px]" style={{ color: V.suave }}>Preenche rapidinho que ele aparece na hora, com o passo a passo.</p>
      <label className="mt-4 block text-sm font-bold">Seu nome
        <input className={campo} style={{ borderColor: V.linha }} value={f.nome} onChange={mudar("nome")} required maxLength={120} autoComplete="given-name" />
      </label>
      <label className="mt-3 block text-sm font-bold">Seu melhor e-mail
        <input className={campo} style={{ borderColor: V.linha }} type="email" value={f.email} onChange={mudar("email")} required maxLength={160} autoComplete="email" inputMode="email" />
      </label>
      <label className="mt-3 block text-sm font-bold">WhatsApp <span className="font-normal" style={{ color: V.suave }}>(opcional)</span>
        <input className={campo} style={{ borderColor: V.linha }} value={f.whatsapp} onChange={mudar("whatsapp")} maxLength={40} autoComplete="tel" inputMode="tel" placeholder="(11) 99999-9999" />
      </label>
      <label className="mt-3 block text-sm font-bold">@ do Instagram <span className="font-normal" style={{ color: V.suave }}>(opcional)</span>
        <input className={campo} style={{ borderColor: V.linha }} value={f.instagram} onChange={mudar("instagram")} maxLength={60} autoCapitalize="none" placeholder="@seuperfil" />
      </label>
      {/* isca pra robô: gente de verdade não vê nem preenche */}
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" value={f.website} onChange={mudar("website")} name="website" />
      {erro && <p className="mt-3 rounded-lg px-3 py-2 text-sm font-semibold" style={{ background: "#FFF1E6", color: "#9A3412" }}>{erro}</p>}
      <button type="submit" disabled={indo} className="mt-5 w-full rounded-full py-3.5 text-[16px] font-extrabold disabled:opacity-60" style={{ background: V.lima, color: V.escuro }}>
        {indo ? "Liberando…" : "Quero o prompt grátis"}
      </button>
      <p className="mt-3 text-center text-xs" style={{ color: V.suave }}>Seus dados ficam só comigo. Nada de spam.</p>
    </form>
  );
}

function Passo({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-4 rounded-[24px] p-5 sm:p-6" style={{ background: V.papel, border: `1px solid ${V.linha}` }}>
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-2xl text-xl font-extrabold" style={{ background: V.lima, color: V.escuro }}>{n}</span>
        <h2 className="text-[19px] font-extrabold leading-tight">{titulo}</h2>
      </div>
      <div className="mt-3 space-y-2.5 text-[15.5px] leading-relaxed" style={{ color: "#33302E" }}>{children}</div>
    </section>
  );
}

function BotaoCopiar({ texto }: { texto: string }) {
  const [copiou, setCopiou] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); } catch { return; }
    setCopiou(true);
    setTimeout(() => setCopiou(false), 2500);
  };
  return (
    <>
      <div className="relative mt-2 rounded-2xl p-4" style={{ background: V.escuro, color: "#F3ECE4" }}>
        <pre className="max-h-[300px] overflow-auto whitespace-pre-wrap text-[13.5px] leading-relaxed" style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>{texto}</pre>
      </div>
      <button type="button" onClick={copiar} className="mt-2 w-full rounded-full py-3 text-[15px] font-extrabold"
        style={copiou ? { background: V.vinho, color: "#fff" } : { background: V.lima, color: V.escuro }}>
        {copiou ? "Copiado ✓" : "Copiar o prompt"}
      </button>
    </>
  );
}

function PassoAPasso() {
  return (
    <>
      <p className="mt-6 px-1 text-[26px] leading-tight" style={{ fontFamily: "var(--font-caveat)", color: V.vinho }}>Prontinho! Bora montar o seu 👇</p>
      <p className="mt-1 px-1 text-[15px]" style={{ color: V.suave }}>Leva uns 10 minutos. Precisa de um computador e do Claude Code.</p>
      <Passo n={1} titulo="Instale o Claude Code">
        <p>É o Claude que mexe nos arquivos do seu computador. Funciona no Mac e no Windows.</p>
        <p className="text-sm" style={{ color: V.suave }}>Nunca usou? Procura no YouTube &ldquo;como instalar Claude Code&rdquo;.</p>
      </Passo>
      <Passo n={2} titulo="Deixe os vídeos no computador">
        <p>Se eles estão no <b>Google Drive</b>, instala o <b>Google Drive para computador</b>. A pasta aparece no Finder (Mac) ou no Explorador (Windows), como se fosse do computador, sem precisar baixar tudo.</p>
        <p>Clica com o botão direito na pasta dos vídeos e copia o caminho dela.</p>
      </Passo>
      <Passo n={3} titulo="Cole o prompt">
        <p>Abre o Claude Code, cola o prompt e troca o que está entre colchetes pelo caminho da sua pasta.</p>
        <BotaoCopiar texto={PROMPT} />
      </Passo>
      <Passo n={4} titulo="Escolha e pronto">
        <p>A página abre sozinha no navegador. Assiste, marca 👍 nos que entram e escreve <b>terminei</b> no Claude. Ele separa tudo pro seu portfólio ✿</p>
        <p className="text-sm" style={{ color: V.suave }}>Deu erro? Copia a mensagem e manda pro Claude que ele arruma.</p>
      </Passo>

      <section className="mt-6 rounded-[24px] p-6" style={{ background: `linear-gradient(160deg, ${V.escuro} 0%, ${V.vinho} 100%)`, color: "#fff" }}>
        <p className="text-[24px] leading-none" style={{ fontFamily: "var(--font-caveat)", color: V.lima }}>quer ir além?</p>
        <h2 className="mt-2 text-[22px] font-extrabold leading-tight">Edite seus vídeos com o Claude</h2>
        <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "rgba(255,255,255,.82)" }}>
          Na Turma 05 eu te ensino a editar com o Claude no seu estilo: legenda, títulos animados e a cara de cada marca. Mais formatos no portfólio, vídeo pronto mais rápido.
        </p>
        <a href={TURMA} className="mt-4 block w-full rounded-full py-3.5 text-center text-[16px] font-extrabold" style={{ background: V.lima, color: V.escuro }}>
          Conhecer a Turma 05 👉
        </a>
      </section>

      <p className="mt-8 text-center text-sm" style={{ color: V.suave }}>
        Fez o seu? Me marca no story <b style={{ color: V.vinho }}>@eilaradam</b> que eu quero ver ✿
      </p>
    </>
  );
}
