"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Mail, ArrowDown, ArrowUpRight, MapPin, Plus, Minus, Camera, Video as VideoIcon, ClipboardCheck } from "lucide-react";
import { VIDEOS } from "@/data/content";
import VideoCard from "@/components/VideoCard";
import BrandsMarquee from "@/components/BrandsMarquee";
import { track } from "@/lib/tracking";

// Proposta única pra hotéis, passeios e restaurantes do Rio (ugc.laradam.com/rio).
// Uma página só, sem nome de lugar: a Lara manda o mesmo link pra todos.
// Funil dela: capa (ver) → prova e equipe (confiar) → ideias, entrega e contato (contratar).

const WHATSAPP = "5512988729264";
const EMAIL = "laradam.ugc@gmail.com";
const DATAS = "29 a 31 de janeiro";
const PRAZO = "15 de janeiro";

const NUMEROS = [
  { v: "140M+", k: "views em campanhas" },
  { v: "1000+", k: "vídeos gravados" },
  { v: "300+", k: "marcas parceiras" },
  { v: "5,94x", k: "maior ROAS em anúncio" },
];

const CASES = [
  { id: "t0a", metrica: "+100 milhões de views", detalhe: "InfinitePay: virou o criativo principal da campanha." },
  { id: "t0b", metrica: "+30 milhões de views", detalhe: "Méliuz: campanha de cashback, só no TikTok." },
];

const LUGARES = ["va1", "va3", "va2", "e-descorcha-1", "e-abelheiro-4", "va4"];

const EQUIPE = [
  { icone: Camera, nome: "Creator", texto: "Eu, na frente da câmera, vivendo o lugar do jeito que o hóspede vive." },
  { icone: VideoIcon, nome: "Videomaker", texto: "Imagem bonita de verdade: luz, enquadramento e edição com cara de anúncio." },
  { icone: ClipboardCheck, nome: "Gestora de creators", texto: "Cuida do roteiro, da aprovação e do prazo. Vcs falam com uma pessoa só." },
];

const IDEIAS = [
  {
    tipo: "Hotel e pousada",
    ganchos: [
      "\"Eu não esperava ESSE quarto por esse preço\"",
      "Do check-in ao café da manhã em 30 segundos",
      "O detalhe do hotel que ninguém te conta",
    ],
  },
  {
    tipo: "Passeio e experiência",
    ganchos: [
      "A primeira vez, com a reação de verdade",
      "\"Se você vier pro Rio, faz isso\"",
      "O que ninguém te fala antes de ir",
    ],
  },
  {
    tipo: "Restaurante, bar e beach club",
    ganchos: [
      "O prato chegando na mesa e a primeira garfada",
      "\"Achei o lugar mais bonito do Leblon pra jantar\"",
      "O drink que vale a viagem",
    ],
  },
];

const ENTREGA = [
  "1 vídeo vertical editado, pronto pra anúncio",
  "3 ganchos diferentes do mesmo vídeo, pra testar qual vende mais",
  "Pacote de fotos do espaço",
  "Uso livre: Instagram, site, TikTok ou anúncio",
  "De bônus: stories no @eilaradam com o @ e o link de vcs",
];

const PASSOS = [
  { n: "01", t: "Vcs respondem", d: `Até ${PRAZO}, pra dar tempo de planejar.` },
  { n: "02", t: "Roteiro aprovado", d: "Mando o roteiro antes. Nada é gravado sem o OK de vcs." },
  { n: "03", t: "A gente grava", d: `Entre ${DATAS}, sem atrapalhar os outros hóspedes.` },
  { n: "04", t: "Entrega", d: "Vídeo, ganchos e fotos em até 7 dias." },
];

const FAQ = [
  { p: "O que vcs pedem em troca?", r: "Só a experiência pra equipe de 3 pessoas. No hotel, 1 ou 2 noites. No passeio ou no restaurante, a experiência pra equipe. Sem cachê." },
  { p: "Podemos usar o vídeo em anúncio?", r: "Pode. O vídeo é feito pra isso: vcs usam no Instagram, no site, no TikTok ou em tráfego pago." },
  { p: "E se a gente não gostar do roteiro?", r: "Eu ajusto até vcs aprovarem. A ideia é o vídeo ficar com a cara do lugar." },
  { p: "Vai atrapalhar os outros hóspedes?", r: "Não. A gente grava rápido, em horário combinado, e com equipe pequena." },
  { p: "Por que vcs vão pro Rio?", r: "Pra um evento de influenciadoras no Leblon. Já que vamos estar lá, queremos gravar os lugares que a gente mais quer mostrar." },
];

function Rotulo({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
      <span className="font-serif-accent text-base italic normal-case tracking-normal text-primary/70">{n}</span>
      <span className="h-px w-8 bg-primary/40" />
      {children}
    </div>
  );
}

function Pergunta({ p, r }: { p: string; r: string }) {
  const [aberta, setAberta] = useState(false);
  return (
    <div className="border-b border-border">
      <button onClick={() => setAberta(!aberta)} aria-expanded={aberta} className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold">
        {p}
        {aberta ? <Minus size={18} className="flex-shrink-0 text-primary" /> : <Plus size={18} className="flex-shrink-0 text-primary" />}
      </button>
      {aberta && <p className="-mt-1 pb-5 leading-relaxed text-foreground-soft">{r}</p>}
    </div>
  );
}

export default function Rio() {
  // Quantos lugares abriram o link. A Lara abre uma vez com ?eu=1 e o navegador dela fica marcado (dono: true).
  useEffect(() => {
    let dono = false;
    try {
      if (new URLSearchParams(window.location.search).get("eu") === "1") localStorage.setItem("ugc_dono", "1");
      dono = localStorage.getItem("ugc_dono") === "1";
    } catch {}
    track("button_click", "rio_aberta", { dono });
  }, []);

  const zap = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Oi Lara! Vi a proposta do Rio e quero conversar.")}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Proposta Rio | 29 a 31/01")}`;

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
          <a href="/" className="font-display text-lg font-black tracking-tight">
            LARA DAM<span className="text-primary">.</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-foreground-soft md:flex">
            <a href="#portfolio" className="hover:text-primary">Portfólio</a>
            <a href="#ideias" className="hover:text-primary">Ideias</a>
            <a href="#entrega" className="hover:text-primary">O que vcs recebem</a>
          </nav>
          <a href={zap} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-primary">
            <MessageCircle size={16} /> <span><span className="hidden sm:inline">Falar no </span>WhatsApp</span>
          </a>
        </div>
      </header>

      {/* capa: nome à esquerda, foto à direita */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-14 pt-10 md:grid-cols-[1.05fr_1fr] md:px-8 md:pb-20 md:pt-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
            <MapPin size={13} /> Rio de Janeiro · {DATAS}
          </div>
          <h1 className="mt-6 font-display text-6xl font-black leading-[0.88] tracking-tighter md:text-8xl">
            Lara
            <br />
            Dam<span className="text-primary">.</span>
          </h1>
          <p className="mt-5 font-serif-accent text-2xl italic leading-snug text-foreground-soft md:text-3xl">
            Vou pro Rio com a minha equipe. Quero gravar vcs.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            Vamos pra um evento de influenciadoras no Leblon e queremos aproveitar pra mostrar os lugares mais lindos da cidade. Vcs ficam com um vídeo pronto pra anúncio, gravado do jeito que o cliente vive.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#entrega" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-background transition-transform hover:-translate-y-0.5">
              Ver a proposta <ArrowDown size={18} />
            </a>
            <a href={zap} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3.5 font-semibold transition-colors hover:border-primary hover:text-primary">
              <MessageCircle size={18} /> Conversar
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
            {NUMEROS.map((n) => (
              <div key={n.k}>
                <dt className="font-display text-3xl font-black tracking-tight">{n.v}</dt>
                <dd className="mt-0.5 text-xs leading-snug text-muted">{n.k}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative ml-auto aspect-[4/5] w-[85%] overflow-hidden rounded-[2rem] bg-background-alt shadow-xl">
            <img src="/capa/1-sorriso.webp" alt="Lara Dam" className="h-full w-full object-cover object-top" />
          </div>
          <div className="absolute bottom-6 left-0 -rotate-3 rounded-2xl bg-foreground px-4 py-3 text-background shadow-lg">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-on-dark">Equipe de 3</div>
            <div className="text-sm font-semibold">Creator, videomaker e gestora</div>
          </div>
        </div>
      </section>

      <BrandsMarquee />

      {/* prova */}
      <section id="portfolio" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-8 md:py-24">
        <Rotulo n="01">Hospedagem e gastronomia</Rotulo>
        <h2 className="max-w-3xl font-display text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
          Lugar bonito, gravado do jeito que <span className="font-serif-accent italic text-primary">dá vontade de ir</span>.
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
          {LUGARES.map((id, i) => {
            const v = VIDEOS.find((x) => x.id === id);
            return v ? <VideoCard key={id} video={v} index={i} size="sm" /> : null;
          })}
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted">Resultado</div>
            <h3 className="mt-2 font-display text-3xl font-black tracking-tight">Vídeo meu vira criativo principal</h3>
          </div>
          <a href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            Portfólio completo <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 md:max-w-3xl">
          {CASES.map((c, i) => {
            const v = VIDEOS.find((x) => x.id === c.id);
            if (!v) return null;
            return (
              <div key={c.id}>
                <VideoCard video={v} index={i} size="sm" />
                <div className="mt-4 font-display text-2xl font-black tracking-tight">{c.metrica}</div>
                <p className="mt-1 text-sm leading-relaxed text-foreground-soft">{c.detalhe}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* equipe */}
      <section className="bg-background-alt">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Rotulo n="02">A equipe</Rotulo>
          <h2 className="max-w-3xl font-display text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
            Três pessoas, <span className="font-serif-accent italic text-primary">um vídeo de anúncio</span>.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EQUIPE.map((e) => (
              <div key={e.nome} className="rounded-3xl border border-border bg-background p-7">
                <e.icone size={28} className="text-primary" aria-hidden="true" />
                <div className="mt-5 font-display text-2xl font-black tracking-tight">{e.nome}</div>
                <p className="mt-2 leading-relaxed text-foreground-soft">{e.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ideias */}
      <section id="ideias" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-8 md:py-24">
        <Rotulo n="03">Ideias de vídeo</Rotulo>
        <h2 className="max-w-3xl font-display text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
          O vídeo já <span className="font-serif-accent italic text-primary">começa pensado</span>.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground-soft">
          Alguns ganchos que a gente usaria. O roteiro final é feito pro lugar de vcs e passa pela aprovação antes.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {IDEIAS.map((x) => (
            <div key={x.tipo} className="rounded-3xl border border-border p-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">{x.tipo}</div>
              <ul className="mt-5 space-y-4">
                {x.ganchos.map((g) => (
                  <li key={g} className="font-display text-xl font-bold leading-snug tracking-tight">{g}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* entrega */}
      <section id="entrega" className="scroll-mt-20 bg-foreground text-background">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-on-dark">
              <span className="font-serif-accent text-base italic normal-case tracking-normal text-accent-on-dark/70">04</span>
              <span className="h-px w-8 bg-accent-on-dark/50" />
              O que vcs recebem
            </div>
            <h2 className="font-display text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
              Conteúdo que <span className="font-serif-accent italic text-accent-on-dark">fica com vcs</span>.
            </h2>
            <ul className="mt-8 space-y-4">
              {ENTREGA.map((t) => (
                <li key={t} className="flex gap-3 text-lg leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-accent-on-dark" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start rounded-3xl bg-background p-8 text-foreground">
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Em troca</div>
            <div className="mt-3 font-display text-4xl font-black leading-none tracking-tight">Só a experiência</div>
            <p className="mt-3 leading-relaxed text-foreground-soft">pra equipe de 3 pessoas, entre {DATAS}. Sem cachê.</p>
            <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
              <div className="flex justify-between gap-4"><span className="font-semibold">Hotel ou pousada</span><span className="text-foreground-soft">1 ou 2 noites</span></div>
              <div className="flex justify-between gap-4"><span className="font-semibold">Passeio</span><span className="text-foreground-soft">a experiência</span></div>
              <div className="flex justify-between gap-4"><span className="font-semibold">Restaurante ou bar</span><span className="text-foreground-soft">a refeição</span></div>
            </div>
            <a href={zap} target="_blank" rel="noopener" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-background transition-transform hover:-translate-y-0.5">
              <MessageCircle size={18} /> Quero fechar
            </a>
          </div>
        </div>
      </section>

      {/* como funciona */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <Rotulo n="05">Como funciona</Rotulo>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
          {PASSOS.map((p) => (
            <div key={p.n} className="rounded-3xl border border-border p-6">
              <div className="font-serif-accent text-3xl italic text-primary">{p.n}</div>
              <div className="mt-3 font-display text-xl font-black tracking-tight">{p.t}</div>
              <p className="mt-1 text-sm leading-relaxed text-foreground-soft">{p.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-3xl">
          <h3 className="font-display text-3xl font-black tracking-tight">Perguntas</h3>
          <div className="mt-4">
            {FAQ.map((f) => <Pergunta key={f.p} p={f.p} r={f.r} />)}
          </div>
        </div>
      </section>

      {/* contato */}
      <section className="bg-background-alt">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center md:px-8 md:py-24">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
            Bora gravar vcs <span className="font-serif-accent italic text-primary">no Rio</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-foreground-soft">
            Como é alta temporada, preciso fechar até {PRAZO}. Se a data não der, me fala que a gente acha outra!
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={zap} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-background transition-transform hover:-translate-y-0.5">
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a href={mail} className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3.5 font-semibold transition-colors hover:border-primary hover:text-primary">
              <Mail size={18} /> {EMAIL}
            </a>
            <a href="https://instagram.com/eilaradam" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3.5 font-semibold transition-colors hover:border-primary hover:text-primary">
              @eilaradam <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
