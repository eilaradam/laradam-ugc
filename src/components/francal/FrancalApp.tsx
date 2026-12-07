"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Download, Infinity as InfinityIcon, Minus, Play, Plus, X } from "lucide-react";
import {
  FR_CICLO, FR_ENTENDEMOS, FR_FAIXAS, FR_FAQ, FR_FORMATOS, FR_HERO_VIDEOS, FR_MARCAS, FR_MINIMO, FR_NICHOS,
  FR_GANCHO, FR_IDEIAS, FR_NUMEROS, FR_PASSOS, FR_VALIDADE, FR_PACOTE, FR_VERSOES, FR_PROCESSO, FR_VIDEOS, FR_WHATS_NUM, precoPorVolume, type Video,
} from "@/data/francal";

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
  const [formato, setFormato] = useState(FR_PACOTE.formatos[0].id);
  const [faq, setFaq] = useState<number | null>(0);

  // simulador anual
  const [versoes, setVersoes] = useState(6);
  const [expos, setExpos] = useState(2);
  const [trad, setTrad] = useState(20);
  const [pres, setPres] = useState(10);
  const uTrad = precoPorVolume(trad, "tradicional");
  const uPres = precoPorVolume(pres, "presencial");
  const tVer = versoes * FR_VERSOES.preco;
  const tPac = expos * FR_PACOTE.preco;
  const tTrad = trad >= FR_MINIMO ? trad * uTrad : 0;
  const tPres = pres >= FR_MINIMO ? pres * uPres : 0;
  const total = tVer + tPac + tTrad + tPres;
  const videosTotal = versoes * FR_VERSOES.videos + expos * FR_PACOTE.videos + (trad >= FR_MINIMO ? trad : 0) + (pres >= FR_MINIMO ? pres : 0);

  const lista = nicho === "Todos" ? FR_VIDEOS : FR_VIDEOS.filter((v) => v.nicho === nicho);
  const fmt = FR_PACOTE.formatos.find((f) => f.id === formato)!;
  const [nCreators, nVideos] = formato === "2x3" ? [2, 3] : [3, 2];

  const resumo = `Oi Lara! Montei o orçamento de 2027 na proposta da Francal:\n\n• Pacote 6 Versões: ${versoes} expositor(es) × ${brl(FR_VERSOES.preco)} = ${brl(tVer)}\n• Pacote Expositor: ${expos} expositor(es) × ${brl(FR_PACOTE.preco)} = ${brl(tPac)}\n• Vídeos gravados em casa: ${trad} × ${brl(uTrad)} = ${brl(tTrad)}\n• Vídeos gravados no stand: ${pres} × ${brl(uPres)} = ${brl(tPres)}\n\nTotal do ano: ${brl(total)} (${videosTotal} vídeos)`;
  const zapGeral = zapLink("Oi Lara! Vi a proposta da Francal e quero conversar.");

  return (
    <div className="fx">
      {/* NAV */}
      <header className="fx-nav">
        <div className="fx-wrap fx-nav-in">
          <a href="#topo" className="fx-logo font-display">LARA DAM<span>.</span></a>
          <nav>
            <a href="#exemplos">Exemplos</a>
            <a href="#pacotes">Pacotes</a>
            <a href="#valores">Valores</a>
            <a href="#ideias">Ideias</a>
            <a href="#simulador">Simulador</a>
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
              <a href="#pacotes" className="fx-btn grande" data-track="francal_hero_pacote">Ver os pacotes <ArrowRight className="w-4 h-4" /></a>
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

      {/* PACOTE 6 VERSÕES */}
      <section id="pacotes" className="fx-sec">
        <div className="fx-wrap fx-ver-in">
          <div>
            <Kicker>O formato que vocês já vendem</Kicker>
            <h2 className="font-display">{FR_VERSOES.nome}</h2>
            <p className="fx-sub">Os “6 vídeos” do plano de mídia: 2 vídeos com 3 ganchos cada. O meio e o fim do vídeo são iguais, só a abertura muda. Vocês testam no anúncio qual gancho chama mais atenção.</p>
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
            <p className="fx-nota">Gancho extra avulso: {brl(FR_GANCHO)}. Cada vídeo já vem com 1 gancho.</p>
          </div>
          <div className="fx-ver-card">
            <span className="fx-pac-k">Por expositor</span>
            <div className="fx-pac-preco font-display">{brl(FR_VERSOES.preco)}</div>
            <div className="fx-pac-de">2 vídeos × {brl(500)} + 4 ganchos × {brl(FR_GANCHO)}</div>
            <ul>{FR_VERSOES.inclui.map((x) => <li key={x}><Check className="w-4 h-4" />{x}</li>)}</ul>
            <a href={zapLink("Oi Lara! Quero falar sobre o Pacote 6 Versões (2 vídeos × 3 ganchos) pra Francal.")} target="_blank" rel="noopener" className="fx-btn grande full" data-track="francal_versoes_whatsapp">Quero esse pacote</a>
            <small>Pode ser contratado por expositor, sem pedido mínimo.</small>
          </div>
        </div>
      </section>

      {/* PACOTE EXPOSITOR */}
      <section id="pacote" className="fx-pacote">
        <div className="fx-wrap fx-pac-in">
          <div className="fx-pac-txt">
            <Kicker claro>Upgrade · 6 vídeos completos</Kicker>
            <h2 className="font-display">{FR_PACOTE.nome}</h2>
            <p className="fx-pac-sub">Em vez de 2 vídeos com ganchos trocados, 6 vídeos inteiros gravados por 2 ou 3 creators diferentes. Mais rostos, mais públicos e mais material pra rodar o ano todo.</p>
            <div className="fx-seg" role="radiogroup" aria-label="Formato do pacote">
              {FR_PACOTE.formatos.map((f) => (
                <button key={f.id} type="button" role="radio" aria-checked={formato === f.id} className={formato === f.id ? "on" : ""} onClick={() => setFormato(f.id)}>{f.rotulo}</button>
              ))}
            </div>
            <div className="fx-pac-viz" aria-hidden>
              {Array.from({ length: nCreators }).map((_, c) => (
                <div key={`${formato}-${c}`} className="fx-cr">
                  <span className="fx-av">C{c + 1}</span>
                  <div>{Array.from({ length: nVideos }).map((__, v) => <i key={v} />)}</div>
                </div>
              ))}
            </div>
            <p className="fx-pac-d">{fmt.d}</p>
          </div>
          <div className="fx-pac-card">
            <span className="fx-pac-k">Por expositor</span>
            <div className="fx-pac-preco font-display">{brl(FR_PACOTE.preco)}</div>
            <div className="fx-pac-de"><s>{brl(FR_PACOTE.cheio)}</s> · {brl(FR_PACOTE.preco / FR_PACOTE.videos)} por vídeo</div>
            <ul>{FR_PACOTE.inclui.map((x) => <li key={x}><Check className="w-4 h-4" />{x}</li>)}</ul>
            <a href={zapLink(`Oi Lara! Quero falar sobre o Pacote Expositor (${fmt.rotulo}) pra Francal.`)} target="_blank" rel="noopener" className="fx-btn grande full" data-track="francal_pacote_whatsapp">Quero esse pacote</a>
            <small>Pode ser contratado por expositor, sem pedido mínimo.</small>
          </div>
        </div>
      </section>

      {/* VALORES GERAIS */}
      <section id="valores" className="fx-sec">
        <div className="fx-wrap">
          <Kicker>Conteúdos gerais</Kicker>
          <h2 className="font-display">Valor por conteúdo, cai conforme o volume</h2>
          <p className="fx-sub">Para campanhas fora dos pacotes. Pedido mínimo de {FR_MINIMO} conteúdos, com gestão, roteiro e uso sem prazo inclusos.</p>
          <div className="fx-tabela">
            <div className="fx-tr cab"><span>Conteúdos no pedido</span><span>UGC tradicional</span><span>UGC presencial</span></div>
            {FR_FAIXAS.map((f, i) => (
              <div key={f.faixa} className={`fx-tr ${i === FR_FAIXAS.length - 1 ? "melhor" : ""}`}>
                <span><b>{f.faixa}</b>{i === FR_FAIXAS.length - 1 && <em>melhor valor</em>}</span>
                <span className="font-display">{brl(f.tradicional)}<small>/conteúdo</small></span>
                <span className="font-display">{brl(f.presencial)}<small>/conteúdo</small></span>
              </div>
            ))}
          </div>
          <div className="fx-uso">
            <InfinityIcon className="w-10 h-10" />
            <div>
              <b className="font-display">Uso em anúncio sem prazo, em tudo.</b>
              <p>Mídia paga, site, e-commerce, marketplace e redes, com repasse liberado pro expositor. Vocês rodam quando a estratégia pedir: pré-feira, pós-feira ou durante todo o contrato. No mercado, uso sem prazo costuma custar de 150% a 300% a mais. Aqui já está no valor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULADOR */}
      <section id="simulador" className="fx-sec alt">
        <div className="fx-wrap">
          <Kicker>Simulador de orçamento</Kicker>
          <h2 className="font-display">Monte o orçamento de 2027</h2>
          <p className="fx-sub">Coloque quantos vídeos vocês esperam contratar no ano. O total aparece ao lado, pronto pra lançar no planejamento.</p>
          <div className="fx-sim">
            <div className="fx-sim-linhas">
              <div className="fx-sim-l">
                <div><span className="fx-sim-n">1</span><b>Quantos expositores vão receber o Pacote 6 Versões?</b><small>2 vídeos × 3 ganchos por expositor, {brl(FR_VERSOES.preco)} cada</small></div>
                <Step v={versoes} set={setVersoes} label="expositores no Pacote 6 Versões" />
                <span className="fx-sim-v">{versoes ? brl(tVer) : "—"}</span>
              </div>
              <div className="fx-sim-l">
                <div><span className="fx-sim-n">2</span><b>Quantos vão receber o Pacote Expositor?</b><small>6 vídeos completos por expositor, {brl(FR_PACOTE.preco)} cada</small></div>
                <Step v={expos} set={setExpos} label="expositores" />
                <span className="fx-sim-v">{expos ? brl(tPac) : "—"}</span>
              </div>
              <div className="fx-sim-l">
                <div><span className="fx-sim-n">3</span><b>Vídeos avulsos gravados em casa</b><small>{trad > 0 && trad < FR_MINIMO ? <span className="fx-alerta">Pedido mínimo de {FR_MINIMO} vídeos</span> : <>{brl(uTrad)} cada vídeo{trad < 20 ? " · fica mais barato a partir de 20" : ""}</>}</small></div>
                <Step v={trad} set={setTrad} passo={5} label="vídeos gravados em casa" />
                <span className="fx-sim-v">{tTrad ? brl(tTrad) : "—"}</span>
              </div>
              <div className="fx-sim-l">
                <div><span className="fx-sim-n">4</span><b>Vídeos avulsos gravados no stand ou showroom</b><small>{pres > 0 && pres < FR_MINIMO ? <span className="fx-alerta">Pedido mínimo de {FR_MINIMO} vídeos</span> : <>{brl(uPres)} cada vídeo{pres < 20 ? " · fica mais barato a partir de 20" : ""}</>}</small></div>
                <Step v={pres} set={setPres} passo={5} label="vídeos gravados no stand" />
                <span className="fx-sim-v">{tPres ? brl(tPres) : "—"}</span>
              </div>
            </div>
            <aside className="fx-sim-tot">
              <span>Total do ano</span>
              <div className="font-display">{brl(total)}</div>
              <dl>
                <div><dt>Vídeos no total</dt><dd>{videosTotal}</dd></div>
                <div><dt>Cada vídeo sai, em média, por</dt><dd>{videosTotal ? brl(Math.round(total / videosTotal)) : "—"}</dd></div>
              </dl>
              <a href={zapLink(resumo)} target="_blank" rel="noopener" className="fx-btn full claro" data-track="francal_simulacao_whatsapp">Mandar esse orçamento pra Lara</a>
            </aside>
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
