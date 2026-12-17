"use client";

import { useEffect, useState } from "react";

// Mesmo visual do carrossel: off-white, marrom-escuro e marca-texto bege.
const C = { fundo: "#F6F4F0", tinta: "#2F2420", bege: "#EAD3A2", suave: "#7A6F68", papel: "#FFFFFF", linha: "#E6DED3" };
const MARCA = "muse_pedidos";
const grifo = { background: `linear-gradient(transparent 52%, ${C.bege} 52% 92%, transparent 92%)`, padding: "0 6px" };

type Pedido = { titulo: string; texto: string };

const OCULOS: Pedido = {
  titulo: "O do óculos voando",
  texto:
    "Quando a minha mão passar por cima do óculos, faça ele levitar devagar, subir girando no ar e ficar flutuando na altura da parede. Mantenha a mesa, a luz, a parede e o enquadramento exatamente iguais.",
};

const GRUPOS: { nome: string; dica: string; itens: Pedido[] }[] = [
  {
    nome: "Editar um vídeo que você já gravou",
    dica: "Manda o seu vídeo pro Muse e cola o pedido.",
    itens: [
      { titulo: "Trocar o cenário", texto: "Troque o fundo do vídeo por [uma praia no pôr do sol]. Mantenha o meu rosto, a minha roupa e os meus movimentos iguais." },
      { titulo: "Produto que aparece do nada", texto: "No momento em que eu estalar os dedos, faça o [produto] aparecer na minha mão com um brilho suave. O resto do vídeo continua igual." },
      { titulo: "Mudar o clima", texto: "Faça começar a [nevar] devagar no meio do vídeo, com a luz ficando um pouco mais fria. Mantenha todo o resto igual." },
      { titulo: "Câmera de cinema", texto: "Transforme este vídeo num plano que vai se aproximando devagar do meu rosto, como câmera de cinema. Não mude o cenário nem a minha fala." },
      { titulo: "Objeto que ganha vida", texto: "Faça a [xícara] em cima da mesa se mexer sozinha e dar um pulinho quando eu olhar pra ela. Mantenha o resto igual." },
      { titulo: "Continuar o vídeo", texto: "Continue este vídeo a partir do último quadro: eu [pego a bolsa e saio pela porta], com a mesma luz e o mesmo cenário." },
    ],
  },
  {
    nome: "Criar vídeo do zero",
    dica: "Sem gravar nada. Se tiver foto do produto, manda junto.",
    itens: [
      { titulo: "Unboxing", texto: "Vídeo vertical de 10 segundos: close de mãos abrindo uma caixa de [produto] em cima de uma mesa de madeira, luz da janela, som de papel, estilo vídeo de unboxing." },
      { titulo: "Produto girando", texto: "Vídeo vertical: [produto] girando devagar em cima de um pedestal, fundo bege liso, luz suave de estúdio, sem texto." },
    ],
  },
  {
    nome: "Criar imagem",
    dica: "Pra ficar com o seu rosto, manda uma foto sua como referência.",
    itens: [
      { titulo: "A selfie da capa", texto: "Use a minha foto e faça uma selfie minha com o bonequinho do Muse sentado no meu ombro, na minha sala, luz quente de fim de tarde, foto de celular bem realista." },
      { titulo: "Selfie no espelho", texto: "Use a minha foto e faça uma selfie minha no espelho do [quarto], segurando o celular, luz natural da janela, foto de iPhone bem realista." },
      { titulo: "Foto de produto", texto: "Foto de produto: [produto] em cima de [um lençol branco amassado], luz da manhã, sombra de folhas, estilo foto de catálogo." },
    ],
  },
];

export default function Pedidos() {
  const [liberado, setLiberado] = useState(false);
  const [origem, setOrigem] = useState("muse");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("ref") || q.get("utm_campaign");
    // a origem e a marca de "já se cadastrou" só existem no navegador
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (o) setOrigem(o.slice(0, 40));
    try { if (localStorage.getItem(MARCA)) setLiberado(true); } catch {}
  }, []);
  return (
    <main className="min-h-screen pb-20" style={{ background: C.fundo, color: C.tinta, fontFamily: "Manrope, Montserrat, system-ui, sans-serif" }}>
      <div className="mx-auto max-w-xl px-5 pt-7">
        <div className="flex justify-between text-[13px] font-semibold" style={{ color: C.suave }}>
          <span>@eilaradam</span><span>Lara Dam</span>
        </div>

        <h1 className="mt-6 text-center text-[34px] font-extrabold leading-[1.05] tracking-tight">
          pedidos pro Muse<br />
          <em className="font-serif text-[36px] font-normal" style={grifo}>pra testar hoje</em>
        </h1>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/muse/capa.jpg" alt="Selfie da Lara com o bonequinho do Muse, feita no Muse" width={720} height={900}
          className="mx-auto mt-6 w-full max-w-[300px] rounded-[24px]" style={{ boxShadow: "0 18px 40px -22px rgba(47,36,32,.5)" }} />
        <p className="mt-2 text-center text-[12px]" style={{ color: C.suave }}>✦ essa foto também foi feita no Muse</p>

        {!liberado ? <Cadastro origem={origem} liberar={() => { try { localStorage.setItem(MARCA, "1"); } catch {} setLiberado(true); }} /> : <>
        <p className="mt-6 text-[16px] leading-relaxed">
          Oi! Aqui tá o pedido que eu usei no óculos e mais ideias pra você testar. É só copiar, colar no Muse e trocar o que estiver entre <b>[colchetes]</b>.
        </p>

        <ol className="mt-5 grid gap-2">
          {["Abre o app do Muse", "Manda o seu vídeo ou a sua foto", "Cola o pedido e espera"].map((t, i) => (
            <li key={t} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold" style={{ background: C.papel, boxShadow: "0 8px 22px -16px rgba(47,36,32,.35)" }}>
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full text-[14px] font-extrabold" style={{ background: C.bege }}>{i + 1}</span>{t}
            </li>
          ))}
        </ol>

        <Secao nome="O pedido do óculos" dica="Grave a sua mão passando por cima de um objeto e mande esse vídeo.">
          <Cartao p={OCULOS} destaque />
        </Secao>

        {GRUPOS.map((g) => (
          <Secao key={g.nome} nome={g.nome} dica={g.dica}>
            {g.itens.map((p) => <Cartao key={p.titulo} p={p} />)}
          </Secao>
        ))}

        <div className="mt-10 rounded-3xl px-5 py-5 text-[15px] leading-relaxed" style={{ background: C.papel }}>
          <p className="font-extrabold">Dica de quem já testou</p>
          <p className="mt-1">Pede uma coisa de cada vez. Se ele mudar o que não devia, termina o pedido com <b>“mantenha todo o resto exatamente igual”</b>.</p>
        </div>

        <p className="mt-8 text-center text-[15px] font-semibold">Testou? Me marca no <b>@eilaradam</b> que eu quero ver ✨</p>
        </>}
      </div>
    </main>
  );
}

function Secao({ nome, dica, children }: { nome: string; dica: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[22px] font-extrabold tracking-tight"><span style={grifo}>{nome}</span></h2>
      <p className="mt-1 text-[14px]" style={{ color: C.suave }}>{dica}</p>
      <div className="mt-4 grid gap-3">{children}</div>
    </section>
  );
}

function Cartao({ p, destaque }: { p: Pedido; destaque?: boolean }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(p.texto); setCopiado(true); setTimeout(() => setCopiado(false), 1800); } catch {}
  };
  return (
    <div className="rounded-3xl px-5 py-4" style={{ background: C.papel, boxShadow: "0 10px 26px -18px rgba(47,36,32,.4)", border: destaque ? `2px solid ${C.bege}` : "none" }}>
      <p className="text-[15px] font-extrabold">{p.titulo}</p>
      <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "#4A3F3A" }}>{p.texto}</p>
      <button type="button" onClick={copiar} aria-live="polite"
        className="mt-3 rounded-full px-4 py-2 text-[14px] font-bold transition-transform active:scale-95"
        style={{ background: copiado ? C.tinta : C.bege, color: copiado ? C.papel : C.tinta }}>
        {copiado ? "Copiado ✓" : "Copiar pedido"}
      </button>
    </div>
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
      const r = await fetch("/api/muse-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, origem }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErro(j.error || "Não consegui salvar agora. Tenta de novo?"); setIndo(false); return; }
      liberar();
    } catch {
      setErro("Sem conexão. Tenta de novo?");
      setIndo(false);
    }
  };

  return (
    <form onSubmit={enviar} className="mt-6 rounded-[24px] p-5" style={{ background: C.papel, boxShadow: "0 10px 26px -18px rgba(47,36,32,.4)" }}>
      <h2 className="text-xl font-extrabold">Libera os 12 pedidos agora</h2>
      <p className="mt-1 text-[14.5px]" style={{ color: C.suave }}>Preenche rapidinho que eles aparecem na hora.</p>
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
        {indo ? "Liberando…" : "Quero os pedidos ✨"}
      </button>
      <p className="mt-3 text-center text-xs" style={{ color: C.suave }}>Seus dados ficam só comigo. Nada de spam.</p>
    </form>
  );
}
