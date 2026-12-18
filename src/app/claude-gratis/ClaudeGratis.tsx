"use client";

import { useEffect, useState } from "react";

// Mesmo visual do carrossel: off-white, marrom-escuro e marca-texto bege.
const C = { fundo: "#F6F4F0", tinta: "#2F2420", bege: "#EAD3A2", suave: "#7A6F68", papel: "#FFFFFF", linha: "#E6DED3", claude: "#D97757" };
const MARCA = "claude_gratis_ok";
const grifo = { background: `linear-gradient(transparent 52%, ${C.bege} 52% 92%, transparent 92%)`, padding: "0 6px" };

const QUEM_EU_SOU =
  "Sou [seu nome], creator UGC de [seu nicho]. Gravo vídeos [do seu jeito: engraçado, calmo, didático] pra marcas como [2 marcas que você ama]. Fale comigo como amiga, direto ao ponto, em português do Brasil. Quando não souber algo, pergunte antes.";

const FORMULA = [
  { n: "1", t: "O que você quer", x: "3 ganchos de vídeo", cor: "#EAD3A2" },
  { n: "2", t: "Pra quem", x: "marca de protetor solar", cor: "#D9E4CF" },
  { n: "3", t: "Do jeito que", x: "tom de amiga, sem cara de anúncio", cor: "#F3D9C9" },
  { n: "4", t: "No formato", x: "até 3 segundos cada", cor: "#DCD6EC" },
];

const PEDIDOS: { e: string; titulo: string; pra: string; texto: string }[] = [
  {
    e: "💌", titulo: "Mensagem pra marca que você quer", pra: "pra mandar no direct ou no e-mail da marca",
    texto: "Escreva uma mensagem curta pra eu mandar no direct da [marca], me apresentando como creator UGC de [seu nicho]. Mostre que eu conheço a marca, cite 1 produto dela e termine com uma pergunta. Sem cara de mensagem copiada.",
  },
  {
    e: "🎬", titulo: "Roteiro de 30 segundos", pra: "o vídeo inteiro, do gancho à chamada",
    texto: "Crie um roteiro de vídeo UGC de 30 segundos pro [produto] da [marca]. Divida em: gancho (até 3 segundos), problema, como o produto resolve e chamada final. Tom de amiga, frases curtas, do jeito que eu falaria.",
  },
  {
    e: "🔎", titulo: "Ideias que a marca ainda não fez", pra: "chegar na marca com ideia pronta",
    texto: "Leia o site [link da marca] e me dê 5 ideias de vídeo que essa marca ainda não fez no Instagram. Pra cada ideia, me diga o gancho, o cenário e por que combina com a marca.",
  },
  {
    e: "✍️", titulo: "Legenda e frase de capa", pra: "depois que o vídeo estiver pronto",
    texto: "Esse é o roteiro do meu vídeo: [cole aqui]. Escreva 3 opções de legenda curta, com uma chamada no final, e 3 frases de capa de até 5 palavras.",
  },
  {
    e: "🧐", titulo: "Revisar como se fosse a marca", pra: "antes de mandar o roteiro pra aprovação",
    texto: "Leia meu roteiro como se você fosse a gerente de marketing da [marca]. Me diga o que ela reprovaria, o que ela amaria e reescreva só as partes fracas.",
  },
  {
    e: "🗓️", titulo: "Organizar a sua semana", pra: "quando tem muita entrega junta",
    texto: "Tenho essas entregas: [marca, o que é e o prazo de cada uma]. Monte a minha semana de gravação e edição, com no máximo [x] horas por dia, deixando uma folga antes de cada prazo.",
  },
  {
    e: "💸", titulo: "Responder proposta baixa", pra: "quando a marca oferece pouco",
    texto: "Uma marca me ofereceu [valor] por [o que ela quer]. Escreva uma resposta educada que valorize meu trabalho e proponha [seu valor], explicando o que está incluso. Se ela não aceitar, me dê uma alternativa com menos entregas.",
  },
];

export default function ClaudeGratis() {
  const [ok, setOk] = useState(false);
  const [origem, setOrigem] = useState("claude-gratis");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("ref") || q.get("utm_campaign");
    // a origem e a liberação só existem no navegador
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (o) setOrigem(o.slice(0, 40));
    try { if (localStorage.getItem(MARCA)) setOk(true); } catch {}
  }, []);

  return (
    <main className="min-h-screen pb-20" style={{ background: C.fundo, color: C.tinta, fontFamily: "Manrope, Montserrat, system-ui, sans-serif" }}>
      <div className="mx-auto max-w-xl px-5 pt-7">
        <div className="flex justify-between text-[13px] font-semibold" style={{ color: C.suave }}>
          <span>@eilaradam</span><span>Lara Dam</span>
        </div>

        <h1 className="mt-6 text-center text-[32px] font-extrabold leading-[1.05] tracking-tight">
          7 pedidos pro Claude<br />
          <em className="font-serif text-[36px] font-normal" style={grifo}>que funcionam no grátis</em>
        </h1>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/claude-gratis/capa.jpg" alt="Lara no sofá com o robozinho laranja do Claude no ombro" width={900} height={1125}
          className="mx-auto mt-6 w-[72%] rounded-[22px]" style={{ boxShadow: "0 18px 40px -22px rgba(47,36,32,.5)" }} />

        {ok ? <Conteudo /> : (
          <Cadastro origem={origem} liberar={() => { try { localStorage.setItem(MARCA, "1"); } catch {} setOk(true); }} />
        )}
      </div>
    </main>
  );
}

function useCopiar() {
  const [copiado, setCopiado] = useState("");
  const copiar = async (id: string, t: string) => {
    try { await navigator.clipboard.writeText(t); setCopiado(id); setTimeout(() => setCopiado(""), 1600); } catch {}
  };
  return { copiado, copiar };
}

function BotaoCopiar({ id, texto, copiado, copiar, rotulo = "Copiar pedido" }: { id: string; texto: string; copiado: string; copiar: (id: string, t: string) => void; rotulo?: string }) {
  const foi = copiado === id;
  return (
    <button type="button" onClick={() => copiar(id, texto)} aria-live="polite"
      className="mt-3 w-full rounded-full py-2.5 text-[14px] font-extrabold transition-transform active:scale-95"
      style={{ background: foi ? C.tinta : C.bege, color: foi ? C.papel : C.tinta }}>
      {foi ? "Copiado ✓" : rotulo}
    </button>
  );
}

function Conteudo() {
  const { copiado, copiar } = useCopiar();
  return (
    <>
      <section className="mt-8">
        <h2 className="text-[22px] font-extrabold tracking-tight"><span style={grifo}>Antes de tudo</span></h2>
        <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: C.suave }}>
          Crie a sua conta grátis em claude.ai ou no app, sem cartão. Depois, preencha o seu “quem eu sou” e cole nas instruções de um projeto. Assim todo chat já sabe quem você é.
        </p>
        <div className="mt-4 rounded-[22px] p-5" style={{ background: C.papel }}>
          <p className="text-[12px] font-extrabold tracking-[.12em]" style={{ color: C.suave }}>MODELO “QUEM EU SOU”</p>
          <p className="mt-2 text-[15.5px] font-semibold leading-relaxed">{QUEM_EU_SOU}</p>
          <BotaoCopiar id="quem" texto={QUEM_EU_SOU} copiado={copiado} copiar={copiar} rotulo="Copiar modelo" />
        </div>

        <p className="mt-6 text-[12px] font-extrabold tracking-[.12em]" style={{ color: C.suave }}>A FÓRMULA DO PEDIDO</p>
        <div className="mt-2 grid gap-2">
          {FORMULA.map((f) => (
            <div key={f.n} className="flex items-center gap-3 rounded-2xl px-4 py-3" style={{ background: C.papel }}>
              <span className="grid h-9 w-9 flex-none place-items-center rounded-full text-[15px] font-extrabold" style={{ background: f.cor }}>{f.n}</span>
              <div>
                <p className="text-[11.5px] font-extrabold uppercase tracking-[.1em]" style={{ color: C.suave }}>{f.t}</p>
                <p className="text-[15px] font-bold">“{f.x}”</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-2xl px-4 py-3 text-[14.5px] font-semibold leading-snug" style={{ background: C.tinta, color: C.fundo }}>
          💡 Faltou um dos 4? A resposta sai genérica.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-[24px] font-extrabold tracking-tight">Os <span className="font-serif text-[27px] font-normal italic" style={grifo}>7 pedidos</span></h2>
        <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: C.suave }}>
          Toque em copiar, cole no Claude e troque o que está entre [colchetes] pelo seu.
        </p>
        <div className="mt-4 grid gap-3">
          {PEDIDOS.map((p, i) => (
            <div key={p.titulo} className="rounded-[22px] p-5" style={{ background: C.papel }}>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-2xl text-[22px]" style={{ background: C.fundo }}>{p.e}</span>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-extrabold tracking-[.12em]" style={{ color: C.suave }}>PEDIDO {i + 1}</p>
                  <p className="text-[17px] font-extrabold leading-tight">{p.titulo}</p>
                </div>
              </div>
              <p className="mt-1.5 text-[13px]" style={{ color: C.suave }}>{p.pra}</p>
              <p className="mt-3 rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed" style={{ background: "#FBF6EC" }}>{p.texto}</p>
              <BotaoCopiar id={"p" + i} texto={p.texto} copiado={copiado} copiar={copiar} />
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 rounded-3xl px-5 py-4 text-[14.5px] leading-relaxed" style={{ background: "#FFF6DF", border: `1px solid ${C.bege}` }}>
        <p className="font-extrabold">⏳ Pro limite render</p>
        <p className="mt-1">Mande tudo num pedido só, abra uma conversa nova a cada assunto e, se a resposta não ficou boa, peça ajuste na mesma conversa em vez de começar de novo.</p>
      </div>

      <p className="mt-8 text-center text-[15px] font-semibold">Testou algum? Me marque no <b>@eilaradam</b> que eu quero ver ✨</p>
    </>
  );
}

function Cadastro({ origem, liberar }: { origem: string; liberar: () => void }) {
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
      const r = await fetch("/api/claude-gratis-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, origem }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) { setErro(j.error || "Não consegui salvar agora. Tente de novo?"); setIndo(false); return; }
      liberar();
    } catch {
      setErro("Sem conexão. Tente de novo?");
      setIndo(false);
    }
  };

  return (
    <form onSubmit={enviar} className="mt-6 rounded-[24px] p-5" style={{ background: C.papel, boxShadow: "0 10px 26px -18px rgba(47,36,32,.4)" }}>
      <h2 className="text-xl font-extrabold">Libere os 7 pedidos agora</h2>
      <p className="mt-1 text-[14.5px]" style={{ color: C.suave }}>Preencha rapidinho que os pedidos, o modelo “quem eu sou” e a fórmula aparecem na hora.</p>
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
        {indo ? "Liberando…" : "Quero os 7 pedidos ✨"}
      </button>
      <p className="mt-3 text-center text-xs" style={{ color: C.suave }}>Seus dados ficam só comigo. Nada de spam.</p>
    </form>
  );
}
