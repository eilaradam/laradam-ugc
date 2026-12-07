"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, Download, Infinity as InfinityIcon, Minus, Play, Plus, X } from "lucide-react";
import {
  FR_CICLO, FR_ENTENDEMOS, FR_FAIXAS, FR_FAQ, FR_FORMATOS, FR_GANCHO, FR_HERO_VIDEOS, FR_IDEIAS, FR_MARCAS, FR_NICHOS,
  FR_NUMEROS, FR_PACOTE, FR_PASSOS, FR_PROCESSO, FR_VALIDADE, FR_VIDEOS, FR_WHATS_NUM, precoPorVolume, type Video,
} from "@/data/francal";

type Formato = "tradicional" | "presencial";
type Linha = { id: number; cliente: string; formato: Formato; pacotes: number; videos: number; ganchos: number };
const LINHAS_INICIAIS: Linha[] = [
  { id: 1, cliente: "Molim", formato: "presencial", pacotes: 1, videos: 2, ganchos: 3 },
  { id: 2, cliente: "Leonora", formato: "tradicional", pacotes: 1, videos: 2, ganchos: 3 },
  { id: 3, cliente: "Bolsas e mochilas", formato: "tradicional", pacotes: 1, videos: 2, ganchos: 3 },
  { id: 4, cliente: "Outros expositores", formato: "tradicional", pacotes: 5, videos: 2, ganchos: 3 },
];

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const zapLink = (t: string) => `https://wa.me/${FR_WHATS_NUM}?text=${encodeURIComponent(t)}`;

function Kicker({ children, claro }: { children: React.ReactNode; claro?: boolean }) {
  return <span className={`fx-kicker ${claro ? "claro" : ""}`}><i />{children}</span>;
}

function Step({ v, set, min = 0, passo = 1, label }: { v: number; set: (n: number) => void; min?: number; passo?: number; label: string }) {
  return (
    <div className="fx-step">
      <button type="button" aria-label={`menos ${label}`} onClick={() => set(Math.max(min, v - passo))}><Minus className="w-4 h-4" /></button>
      <input inputMode="numeric" aria-label={label} value={v} onChange={(e) => set(Math.min(9999, parseInt(e.target.value.replace(/\D/g, "") || "0", 10)))} />
      <button type="button" aria-label={`mais ${label}`} onClick={() => set(Math.min(9999, v + passo))}><Plus className="w-4 h-4" /></button>
    </div>
  );
}

function VideoCard({ v, onPlay }: { v: Video; onPlay: () => void }) {
  return (
    <figure className="fx-vcard">
      <button type="button" className="fx-vbox fx-vposter" onClick={onPlay} aria-label={`Assistir ${v.marca}: ${v.titulo}`} data-track="francal_video_play">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={v.poster} alt="" loading="lazy" />
        <span className="fx-play"><Play className="w-5 h-5" fill="currentColor" /></span>
        <span className={`fx-vtag ${v.formato === "Presencial" ? "p" : ""}`}>{v.formato}</span>
      </button>
      <figcaption><b>{v.marca}</b><small>{v.titulo}</small></figcaption>
    </figure>
  );
}

function Player({ v, fechar }: { v: Video; fechar: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") fechar(); };
    window.addEventListener("keydown", esc);
    const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = o; };
  }, [fechar]);
  return (
    <div className="fx-modal" role="dialog" aria-modal="true" aria-label={`${v.marca}: ${v.titulo}`} onClick={fechar}>
      <div className={`fx-modal-box ${v.tipo}`} onClick={(e) => e.stopPropagation()}>
        {v.tipo === "mp4"
          ? <video src={v.src} poster={v.poster} controls autoPlay playsInline />
          : <iframe src={`https://www.instagram.com/p/${v.src}/embed/`} title={v.titulo} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      </div>
      <div className="fx-modal-leg"><b>{v.marca}</b> · {v.titulo}</div>
      <button type="button" className="fx-modal-x" onClick={fechar} aria-label="Fechar"><X className="w-5 h-5" /></button>
    </div>
  );
}

export default function FrancalApp() {
  const [nicho, setNicho] = useState<(typeof FR_NICHOS)[number]>("Todos");
  const [tocando, setTocando] = useState<Video | null>(null);
  const [faq, setFaq] = useState<number | null>(0);
  const [fmtPac, setFmtPac] = useState<Formato>("tradicional");
  const [copiado, setCopiado] = useState(false);

  // planilha de autoatendimento: cada linha é um cliente
  const [linhas, setLinhas] = useState<Linha[]>(LINHAS_INICIAIS);
  const muda = (id: number, p: Partial<Linha>) => setLinhas((ls) => ls.map((l) => (l.id === id ? { ...l, ...p } : l)));
  const add = () => setLinhas((ls) => [...ls, { id: Date.now(), cliente: "", formato: "tradicional", pacotes: 1, videos: FR_PACOTE.videos, ganchos: FR_PACOTE.ganchos }]);
  const tira = (id: number) => setLinhas((ls) => ls.filter((l) => l.id !== id));

  const videosPor = (f: Formato) => linhas.filter((l) => l.formato === f).reduce((s, l) => s + l.pacotes * l.videos, 0);
  const unit = { tradicional: precoPorVolume(videosPor("tradicional"), "tradicional"), presencial: precoPorVolume(videosPor("presencial"), "presencial") };
  const calc = linhas.map((l) => {
    const v = l.pacotes * l.videos;
    const extras = v * Math.max(0, l.ganchos - 1);
    return { ...l, v, conteudos: v * l.ganchos, valor: v * unit[l.formato] + extras * FR_GANCHO };
  });
  const total = calc.reduce((s, l) => s + l.valor, 0);
  const conteudos = calc.reduce((s, l) => s + l.conteudos, 0);
  const pacotes = calc.reduce((s, l) => s + l.pacotes, 0);

  const lista = nicho === "Todos" ? FR_VIDEOS : FR_VIDEOS.filter((v) => v.nicho === nicho);
  const precoPac = (f: Formato) => FR_PACOTE.videos * FR_FAIXAS[0][f] + FR_PACOTE.videos * (FR_PACOTE.ganchos - 1) * FR_GANCHO;

  const nomeF = (f: Formato) => (f === "tradicional" ? "Tradicional" : "Presencial");
  const tsv = [["Cliente", "Formato", "Pacotes", "Vídeos por pacote", "Ganchos por vídeo", "Conteúdos", "Valor"].join("\t"),
    ...calc.map((l) => [l.cliente || "Sem nome", nomeF(l.formato), l.pacotes, l.videos, l.ganchos, l.conteudos, l.valor].join("\t")),
    ["Total", "", pacotes, "", "", conteudos, total].join("\t")].join("\n");
  const resumo = `Oi Lara! Montei a planilha da Francal:\n\n${calc.map((l) => `• ${l.cliente || "Sem nome"} (${nomeF(l.formato)}): ${l.pacotes} pacote(s), ${l.conteudos} conteúdos = ${brl(l.valor)}`).join("\n")}\n\nTotal: ${brl(total)} · ${conteudos} conteúdos`;
  const zapGeral = zapLink("Oi Lara! Vi a proposta da Francal e quero conversar.");
  async function copiar() { try { await navigator.clipboard.writeText(tsv); setCopiado(true); setTimeout(() => setCopiado(false), 2200); } catch { /* sem permissão */ } }

  return (
    <div className="fx">
      {/* NAV */}
      <header className="fx-nav">
        <div className="fx-wrap fx-nav-in">
          <a href="#topo" className="fx-logo font-display">LARA DAM<span>.</span></a>
          <nav>
            <a href="#exemplos">Exemplos</a>
            <a href="#pacote">Pacote</a>
                        <a href="#ideias">Ideias</a>
            <a href="#planilha">Planilha</a>
            <a href="#painel">Painel</a>
          </nav>
          <div className="fx-nav-acoes"><button type="button" className="fx-nav-pdf" onClick={() => window.print()} data-track="francal_nav_pdf"><Download className="w-4 h-4" /> PDF</button><a href={zapGeral} target="_blank" rel="noopener" className="fx-btn sm" data-track="francal_nav_whatsapp">Falar com a Lara</a></div>
        </div>
      </header>

      {/* HERO */}
      <section id="topo" className="fx-hero">
        <div className="fx-wrap fx-hero-in">
          <div className="fx-hero-txt">
            <span className="fx-para">Proposta para <b>Francal · Produtos Digitais</b> · 2027</span>
            <h1 className="font-display">Vídeos de creators para os expositores da Francal, com <em>custo fechado</em> pro ano inteiro.</h1>
            <p>UGC com envio de produto ou gravado no stand, gestão completa e uso em anúncio sem prazo. Pronto pra entrar nos planos de mídia que vocês vendem.</p>
            <div className="fx-hero-cta">
              <a href="#pacote" className="fx-btn grande" data-track="francal_hero_pacote">Ver o pacote <ArrowRight className="w-4 h-4" /></a>
              <a href="#exemplos" className="fx-link claro">Assistir exemplos</a>
            </div>
            <dl className="fx-nums">
              {FR_NUMEROS.map((n) => <div key={n.t}><dt className="font-display">{n.b}</dt><dd>{n.t}</dd></div>)}
            </dl>
          </div>
          <div className="fx-hero-vids" aria-hidden>
            {FR_HERO_VIDEOS.map((s, i) => (
              <div key={s} className={`fx-phone p${i}`}><video src={s} autoPlay muted loop playsInline preload="metadata" /></div>
            ))}
          </div>
        </div>
      </section>

      {/* MARCAS */}
      <section className="fx-marcas" aria-label="Marcas que já trabalharam com a gente">
        <span>Marcas e eventos que já gravaram com a nossa rede</span>
        <div className="fx-marquee"><div>{[...FR_MARCAS, ...FR_MARCAS].map((m, i) => <b key={i} className="font-display">{m}</b>)}</div></div>
      </section>

      {/* ENTENDEMOS */}
      <section className="fx-sec">
        <div className="fx-wrap">
          <Kicker>O que ouvimos na reunião de 18/11</Kicker>
          <h2 className="font-display">Uma proposta montada em cima do que a Francal precisa</h2>
          <div className="fx-ent">
            {FR_ENTENDEMOS.map((e, i) => (
              <div key={e.t} className="fx-ent-c"><span className="font-display">0{i + 1}</span><b>{e.t}</b><p>{e.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMATOS */}
      <section className="fx-sec alt">
        <div className="fx-wrap">
          <Kicker>Dois formatos</Kicker>
          <h2 className="font-display">Em casa ou no stand: o expositor escolhe</h2>
          <div className="fx-forms">
            {FR_FORMATOS.map((f) => (
              <article key={f.id} className="fx-form">
                <div className="fx-form-vid">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.poster} alt="" loading="lazy" />
                  {f.src && <video src={f.src} poster={f.poster} muted loop playsInline autoPlay preload="none" />}
                </div>
                <div className="fx-form-txt">
                  <span className="fx-onde">{f.onde}</span>
                  <h3 className="font-display">{f.nome}</h3>
                  <p>{f.d}</p>
                  <div className="fx-form-preco">a partir de <b className="font-display">{brl(FR_FAIXAS[FR_FAIXAS.length - 1][f.id as "tradicional" | "presencial"])}</b> por conteúdo</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXEMPLOS */}
      <section id="exemplos" className="fx-sec">
        <div className="fx-wrap">
          <div className="fx-cab-row">
            <div>
              <Kicker>Exemplos reais</Kicker>
              <h2 className="font-display">Conteúdos que a nossa rede já entregou</h2>
            </div>
            <div className="fx-chips" role="tablist" aria-label="Filtrar por nicho">
              {FR_NICHOS.map((n) => (
                <button key={n} type="button" role="tab" aria-selected={nicho === n} className={nicho === n ? "on" : ""} onClick={() => { setNicho(n); setTocando(null); }}>{n}</button>
              ))}
            </div>
          </div>
          <div className="fx-galeria">
            {lista.map((v) => <VideoCard key={v.src} v={v} onPlay={() => setTocando(v)} />)}
          </div>
          <p className="fx-nota">Vídeos de creators da nossa rede em campanhas gerenciadas pelo time. Pra escolar, brinquedos e wellness temos mães, pais, professoras, famílias com crianças e creators fitness em São Paulo e no Brasil todo.</p>
        </div>
      </section>

      {/* O PACOTE */}
      <section id="pacote" className="fx-sec">
        <div className="fx-wrap fx-ver-in">
          <div>
            <Kicker>O formato que vocês já entregam</Kicker>
            <h2 className="font-display">{FR_PACOTE.nome}</h2>
            <p className="fx-sub">2 vídeos com 3 ganchos cada. O meio e o fim do vídeo são iguais, só a abertura muda. São 6 conteúdos pra testar no anúncio qual chama mais atenção.</p>
            <div className="fx-hooks" aria-hidden>
              {[1, 2].map((n) => (
                <div key={n} className="fx-hook-v">
                  <span className="fx-hook-lab">Vídeo {n}</span>
                  {[1, 2, 3].map((g) => (
                    <div key={g} className="fx-hook-row"><b className={`g${g}`}>Gancho {g}</b><i>mesmo vídeo</i></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="fx-ver-card">
            <div className="fx-seg2" role="radiogroup" aria-label="Formato de gravação">
              {(["tradicional", "presencial"] as Formato[]).map((f) => (
                <button key={f} type="button" role="radio" aria-checked={fmtPac === f} className={fmtPac === f ? "on" : ""} onClick={() => setFmtPac(f)}>
                  {f === "tradicional" ? "Gravado em casa" : "Gravado no stand"}
                </button>
              ))}
            </div>
            <span className="fx-pac-k">Por expositor</span>
            <div className="fx-pac-preco font-display">{brl(precoPac(fmtPac))}</div>
            <div className="fx-pac-de">2 vídeos × {brl(FR_FAIXAS[0][fmtPac])} + 4 ganchos extras × {brl(FR_GANCHO)}</div>
            <ul>{FR_PACOTE.inclui.map((x) => <li key={x}><Check className="w-4 h-4" />{x}</li>)}</ul>
            <a href="#planilha" className="fx-btn grande full" data-track="francal_pacote_planilha">Montar na planilha</a>
          </div>
        </div>
      </section>

      {/* REGRA DO VALOR */}
      <section id="valores" className="fx-sec alt">
        <div className="fx-wrap">
          <Kicker>Como o valor é calculado</Kicker>
          <h2 className="font-display">Quanto mais vídeos no ano, menor o valor de cada um</h2>
          <div className="fx-tabela">
            <div className="fx-tr cab"><span>Vídeos no ano</span><span>Gravado em casa</span><span>Gravado no stand</span></div>
            {FR_FAIXAS.map((f) => (
              <div key={f.faixa} className="fx-tr">
                <span><b>{f.faixa}</b></span>
                <span className="font-display">{brl(f.tradicional)}<small>/vídeo</small></span>
                <span className="font-display">{brl(f.presencial)}<small>/vídeo</small></span>
              </div>
            ))}
            <div className="fx-tr"><span><b>Gancho extra</b></span><span className="font-display">{brl(FR_GANCHO)}<small>/gancho</small></span><span className="font-display">{brl(FR_GANCHO)}<small>/gancho</small></span></div>
          </div>
          <div className="fx-uso">
            <InfinityIcon className="w-10 h-10" />
            <div>
              <b className="font-display">Uso em anúncio sem prazo, em tudo.</b>
              <p>Mídia paga, site, e-commerce, marketplace e redes, com repasse liberado pro expositor. No mercado, uso sem prazo costuma custar de 150% a 300% a mais. Aqui já está no valor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PLANILHA */}
      <section id="planilha" className="fx-sec">
        <div className="fx-wrap">
          <Kicker>Planilha de autoatendimento</Kicker>
          <h2 className="font-display">Monte o ano cliente por cliente</h2>
          <p className="fx-sub">Uma linha por expositor. Escolha se grava em casa ou no stand e ajuste vídeos e ganchos se precisar. O valor de cada vídeo segue a tabela acima, conforme o total do ano.</p>
          <div className="fx-tab-wrap">
            <table className="fx-plan">
              <thead><tr><th>Cliente</th><th>Gravação</th><th className="c">Pacotes</th><th className="c">Vídeos</th><th className="c">Ganchos</th><th className="r">Conteúdos</th><th className="r">Valor</th><th aria-label="remover" /></tr></thead>
              <tbody>
                {calc.map((l) => (
                  <tr key={l.id}>
                    <td><input className="fx-in" value={l.cliente} placeholder="Nome do expositor" onChange={(e) => muda(l.id, { cliente: e.target.value })} aria-label="Cliente" /></td>
                    <td>
                      <select className="fx-in" value={l.formato} onChange={(e) => muda(l.id, { formato: e.target.value as Formato })} aria-label="Gravação">
                        <option value="tradicional">Em casa</option>
                        <option value="presencial">No stand</option>
                      </select>
                    </td>
                    <td className="c"><Step v={l.pacotes} set={(n) => muda(l.id, { pacotes: Math.max(1, n) })} min={1} label="pacotes" /></td>
                    <td className="c"><Step v={l.videos} set={(n) => muda(l.id, { videos: Math.max(1, n) })} min={1} label="vídeos por pacote" /></td>
                    <td className="c"><Step v={l.ganchos} set={(n) => muda(l.id, { ganchos: Math.max(1, Math.min(10, n)) })} min={1} label="ganchos por vídeo" /></td>
                    <td className="r">{l.conteudos}</td>
                    <td className="r"><b>{brl(l.valor)}</b></td>
                    <td className="c"><button type="button" className="fx-x" onClick={() => tira(l.id)} aria-label={`Remover ${l.cliente || "linha"}`}><X className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><td colSpan={2}><button type="button" className="fx-add" onClick={add} data-track="francal_planilha_add"><Plus className="w-4 h-4" /> Adicionar cliente</button></td><td className="c">{pacotes}</td><td /><td /><td className="r">{conteudos}</td><td className="r font-display">{brl(total)}</td><td /></tr>
              </tfoot>
            </table>
          </div>
          <div className="fx-medias">
            <div><span>Total do ano</span><b className="font-display">{brl(total)}</b></div>
            <div><span>Média por pacote</span><b className="font-display">{pacotes ? brl(Math.round(total / pacotes)) : "—"}</b></div>
            <div><span>Média por conteúdo</span><b className="font-display">{conteudos ? brl(Math.round(total / conteudos)) : "—"}</b></div>
            <div><span>Valor do vídeo hoje</span><b className="font-display">{brl(unit.tradicional)} <small>casa</small> · {brl(unit.presencial)} <small>stand</small></b></div>
          </div>
          <div className="fx-acoes">
            <button type="button" className="fx-btn" onClick={copiar} data-track="francal_planilha_copiar">{copiado ? <><Check className="w-4 h-4" /> Copiado</> : <><Copy className="w-4 h-4" /> Copiar pro Excel ou Google Sheets</>}</button>
            <a href={zapLink(resumo)} target="_blank" rel="noopener" className="fx-link" data-track="francal_planilha_whatsapp">Mandar a planilha pra Lara →</a>
          </div>
        </div>
      </section>

      {/* IDEIAS POR EXPOSITOR */}
      <section id="ideias" className="fx-sec alt">
        <div className="fx-wrap">
          <Kicker>Ideias prontas</Kicker>
          <h2 className="font-display">Como começaríamos com os expositores que já entraram</h2>
          <p className="fx-sub">Os vídeos falam com quem compra no B2B: lojista, comprador e distribuidor. Três ganchos de exemplo pra cada um.</p>
          <div className="fx-ideias">
            {FR_IDEIAS.map((x) => (
              <article key={x.marca} className="fx-ideia">
                <h3 className="font-display">{x.marca}</h3>
                <p className="fx-ideia-ctx">{x.contexto}</p>
                <div className="fx-ideia-fmt"><span>Formato sugerido</span>{x.formato}</div>
                <ol>{x.ganchos.map((g, i) => <li key={g}><b>Gancho {i + 1}</b>“{g}”</li>)}</ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CICLO */}
      <section className="fx-sec">
        <div className="fx-wrap">
          <Kicker>O ano de um expositor</Kicker>
          <h2 className="font-display">Conteúdo antes, durante e depois da feira</h2>
          <ol className="fx-ciclo">
            {FR_CICLO.map((c, i) => (
              <li key={c.k}><span className="fx-ciclo-n">{i + 1}</span><em>{c.k}</em><b className="font-display">{c.t}</b><p>{c.d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* PAINEL */}
      <section id="painel" className="fx-sec escuro">
        <div className="fx-wrap fx-painel-in">
          <div className="fx-painel-txt">
            <Kicker claro>Painel de aprovação</Kicker>
            <h2 className="font-display">Cada expositor com a sua área. Nenhum dado nosso aparece.</h2>
            <p>Subimos as opções de creators com portfólio, faixa etária, região e estilo. Vocês aprovam, ou mandam o link pro expositor aprovar direto. Roteiros, prazos e entregas ficam no mesmo lugar.</p>
            <ol className="fx-proc">
              {FR_PROCESSO.map((p, i) => <li key={p.t}><span>{i + 1}</span><div><b>{p.t}</b><small>{p.d}</small></div></li>)}
            </ol>
          </div>
          <div className="fx-mock" aria-label="Ilustração do painel">
            <div className="fx-mock-bar"><i /><i /><i /><span>painel · expositor</span></div>
            <div className="fx-mock-body">
              <aside>
                <b>Marcas</b>
                <span className="on">Expositor A · Escolar</span>
                <span>Expositor B · Brinquedos</span>
                <span>Expositor C · Wellness</span>
              </aside>
              <div className="fx-mock-main">
                <div className="fx-mock-top"><b>Escolha de creators</b><span>3 de 4 aprovadas</span></div>
                {[
                  { p: "Mãe · 2 filhos · SP", i: "30–40 anos", s: "Aprovada", c: "ok" },
                  { p: "Professora · SP", i: "40+ anos", s: "Aprovada", c: "ok" },
                  { p: "Pai · família · SP", i: "30–40 anos", s: "Aprovada", c: "ok" },
                  { p: "Estudante · Campinas", i: "18–24 anos", s: "Em análise", c: "an" },
                ].map((r, k) => (
                  <div key={k} className="fx-mock-row">
                    <span className={`fx-mock-av a${k}`} />
                    <div><b>{r.p}</b><small>{r.i} · ver portfólio</small></div>
                    <em className={r.c}>{r.s}</em>
                  </div>
                ))}
              </div>
            </div>
            <small className="fx-mock-leg">Ilustração do painel</small>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="fx-sec">
        <div className="fx-wrap fx-faq-in">
          <div>
            <Kicker>Perguntas</Kicker>
            <h2 className="font-display">Antes de fechar</h2>
          </div>
          <div className="fx-faq">
            {FR_FAQ.map((f, i) => (
              <div key={f.q} className={`fx-faq-i ${faq === i ? "on" : ""}`}>
                <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>{f.q}<Plus className="w-5 h-5" /></button>
                {faq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fx-final">
        <div className="fx-wrap">
          <h2 className="font-display">Bora colocar creators em todos os expositores de 2027?</h2>
          <ol className="fx-passos">
            {FR_PASSOS.map((p, i) => <li key={p.t}><span className="font-display">{i + 1}</span><b>{p.t}</b><small>{p.d}</small></li>)}
          </ol>
          <div className="fx-final-cta">
            <a href={zapGeral} target="_blank" rel="noopener" className="fx-btn grande" data-track="francal_final_whatsapp">Falar com a Lara no WhatsApp <ArrowRight className="w-4 h-4" /></a>
            <button type="button" className="fx-btn grande contorno" onClick={() => window.print()} data-track="francal_pdf"><Download className="w-4 h-4" /> Baixar proposta em PDF</button>
          </div>
          <small>Proposta válida até {FR_VALIDADE} · Lara Dam · UGC e creators · ugc.laradam.com</small>
        </div>
      </section>
      {tocando && <Player v={tocando} fechar={() => setTocando(null)} />}
    </div>
  );
}
