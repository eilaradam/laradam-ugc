"use client";

import { useEffect, useState } from "react";

// Mesmo visual do carrossel: off-white, marrom-escuro e marca-texto bege.
const C = { fundo: "#F6F4F0", tinta: "#2F2420", bege: "#EAD3A2", suave: "#7A6F68", papel: "#FFFFFF", linha: "#E6DED3", claude: "#D97757" };
const MARCA = "claude_gratis_ok";
const grifo = { background: `linear-gradient(transparent 52%, ${C.bege} 52% 92%, transparent 92%)`, padding: "0 6px" };

const QUEM_EU_SOU = `QUEM EU SOU
Sou [seu nome], creator UGC de [seu nicho] desde [ano]. Moro em [cidade] e gravo em [casa, estúdio, rua].
Já trabalhei com [2 ou 3 marcas]. Meu ponto forte é [ex.: vídeo engraçado, antes e depois, explicar produto difícil].

QUEM ME ASSISTE
[ex.: mulheres de 25 a 40 anos, mães, que compram pelo celular e odeiam propaganda forçada].

MEU JEITO DE FALAR
Falo como amiga, frases curtas, sem palavras difíceis.
Palavras que eu uso: [ex.: gente, sério, olha isso].
Nunca uso: [ex.: incrível, revolucionário, imperdível].

COMO EU TRABALHO
Vídeos de [15 a 60] segundos, vertical. Entrego em [x] dias e aceito [x] rodadas de ajuste.

COMO VOCÊ DEVE ME RESPONDER
1. Se faltar alguma informação, pergunte antes de começar.
2. Me dê sempre 3 opções diferentes, não uma só.
3. Diga qual você escolheria e por quê, em uma frase.
4. Escreva do jeito que eu falaria em voz alta, nunca como texto de site.
5. Se eu pedir algo que vai prejudicar meu trabalho com a marca, me avise.`;

const FORMULA = [
  { n: "1", t: "O que você quer", x: "3 ganchos de vídeo", cor: "#EAD3A2" },
  { n: "2", t: "Pra quem", x: "marca de protetor solar", cor: "#D9E4CF" },
  { n: "3", t: "Do jeito que", x: "tom de amiga, sem cara de anúncio", cor: "#F3D9C9" },
  { n: "4", t: "No formato", x: "até 3 segundos cada", cor: "#DCD6EC" },
];

const PEDIDOS: { e: string; titulo: string; pra: string; texto: string }[] = [
  {
    e: "🎯", titulo: "Lista de marcas com mensagem pronta", pra: "sai com 10 marcas e uma mensagem pra cada uma",
    texto: `Pesquise na internet 10 marcas brasileiras de [seu nicho] que já fazem vídeo com creators ou anúncio com gente real.
Monte uma tabela com: marca, site, perfil no Instagram, produto mais vendido e uma ideia de vídeo pra esse produto.
Depois, escreva uma mensagem curta de apresentação pra cada marca, citando o produto e a ideia. Cada mensagem tem que ser diferente da outra e caber num direct.`,
  },
  {
    e: "🗣️", titulo: "Ideias com as palavras dos clientes", pra: "vídeo que soa como cliente de verdade",
    texto: `Pesquise o site da [marca], as avaliações dos clientes e o que falam dela na internet.
Me traga: as 5 reclamações ou dúvidas que mais aparecem, as frases exatas que os clientes usam pra elogiar e o que faz alguém desistir de comprar.
Com isso, me dê 5 ideias de vídeo UGC que respondem essas dúvidas usando as palavras dos próprios clientes. Pra cada ideia: gancho, cenário e a frase final.`,
  },
  {
    e: "🎬", titulo: "Roteiro com 3 ganchos pra teste", pra: "a marca testa qual gancho vende mais",
    texto: `Crie um roteiro de vídeo UGC pro [produto] da [marca], com base no briefing que vou colar: [cole o briefing].
Entregue:
1. 3 ganchos diferentes de até 3 segundos (um de curiosidade, um de problema, um de resultado).
2. O roteiro de 30 segundos, em tabela: tempo, o que eu falo, o que aparece na tela e o texto escrito na tela.
3. Uma versão de 15 segundos pra anúncio.
4. A lista de cenas extras que eu preciso gravar.
Antes de entregar, confira se cumpre tudo do briefing e me diga o que ficou de fora.`,
  },
  {
    e: "🧐", titulo: "Revisão da marca antes de mandar", pra: "evita roteiro reprovado e refação",
    texto: `Vou anexar o briefing e o meu roteiro.
Leia como se você fosse a gerente de marketing da [marca] e faça 3 coisas:
1. Uma lista do que o roteiro cumpre e do que não cumpre no briefing, ponto por ponto.
2. O que ela reprovaria e por quê.
3. Reescreva só as partes fracas, mantendo o meu jeito de falar.
No final, dê uma nota de 0 a 10 pra chance de aprovação de primeira.`,
  },
  {
    e: "📊", titulo: "Estudo dos seus últimos Reels", pra: "descobre o que funciona no seu perfil",
    texto: `Vou anexar prints das métricas dos meus últimos 10 Reels (visualizações, tempo médio, salvamentos e envios).
Monte uma tabela com os 10 e encontre os padrões: que tipo de gancho, duração, assunto e formato foram melhor.
Depois, me dê um plano de 2 semanas com 6 posts, explicando o porquê de cada um com base nos meus próprios números.`,
  },
  {
    e: "💼", titulo: "Proposta em página pra mandar o link", pra: "proposta bonita sem saber design",
    texto: `Crie um artefato com a minha proposta comercial pra [marca], em uma página bonita e simples.
Inclua: quem eu sou, 3 pacotes (1 vídeo, 3 vídeos e 3 vídeos com direito de anúncio por [30 ou 90] dias), o que está incluso em cada um, prazo de entrega, quantas rodadas de ajuste e como funciona o pagamento.
Valores: [seus valores]. Use as cores [suas cores] e deixe pronta pra eu publicar e mandar o link.`,
  },
  {
    e: "🗂️", titulo: "Painel das suas campanhas", pra: "nunca mais perde prazo nem pagamento",
    texto: `Crie um artefato que funcione como painel das minhas campanhas.
Colunas: marca, o que é a entrega, data de gravação, prazo, status (roteiro, gravação, edição, enviado, aprovado), valor e se já foi pago.
Em cima, mostre: entregas da semana, o que está atrasado e quanto falta receber.
Já preencha com essas campanhas: [liste suas campanhas]. Deixe fácil de atualizar pelo celular.`,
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
          7 pedidos avançados<br />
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
          <p className="text-[12px] font-extrabold tracking-[.12em]" style={{ color: C.suave }}>MODELO “QUEM EU SOU” COMPLETO</p>
          <p className="mt-1 text-[14.5px] leading-snug" style={{ color: C.suave }}>5 partes: quem você é, quem te assiste, seu jeito de falar, como você trabalha e como ele deve te responder.</p>
          <div className="relative mt-3 max-h-48 overflow-hidden rounded-2xl px-4 py-3" style={{ background: "#FBF6EC" }}>
            <p className="whitespace-pre-line text-[14px] font-semibold leading-relaxed">{QUEM_EU_SOU}</p>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16" style={{ background: "linear-gradient(transparent, #FBF6EC)" }} />
          </div>
          <BotaoCopiar id="quem" texto={QUEM_EU_SOU} copiado={copiado} copiar={copiar} rotulo="Copiar modelo completo" />
          <details className="mt-2">
            <summary className="cursor-pointer list-none text-center text-[13px] font-bold underline" style={{ color: C.suave }}>ver o modelo inteiro</summary>
            <p className="mt-2 whitespace-pre-line rounded-2xl px-4 py-3 text-[14px] leading-relaxed" style={{ background: "#FBF6EC" }}>{QUEM_EU_SOU}</p>
          </details>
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
          Toque em copiar, cole no Claude dentro do seu projeto e troque o que está entre [colchetes] pelo seu. Todos funcionam no plano grátis.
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
              <BotaoCopiar id={"p" + i} texto={p.texto} copiado={copiado} copiar={copiar} />
              <details className="mt-2">
                <summary className="cursor-pointer list-none text-center text-[13px] font-bold underline" style={{ color: C.suave }}>ver o pedido</summary>
                <p className="mt-2 whitespace-pre-line rounded-2xl px-4 py-3 text-[14px] leading-relaxed" style={{ background: "#FBF6EC" }}>{p.texto}</p>
              </details>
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
