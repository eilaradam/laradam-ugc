"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Download, Minus, Play, Plus, X } from "lucide-react";
import {
  FR_DATA, FR_ENTENDEMOS, FR_INCLUI, FR_MARCAS, FR_NUMEROS, FR_PASSOS, FR_PRECO, FR_PROCESSO, FR_SEM_PRAZO, FR_USO_PRAZO_DIAS,
  FR_VALIDADE, FR_VIDEOS, FR_WHATS_NUM, precoAvulso, precoPacote, type Video,
} from "@/data/francal";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const zapLink = (t: string) => `https://wa.me/${FR_WHATS_NUM}?text=${encodeURIComponent(t)}`;

function Sec({ n, t, children, id }: { n: string; t: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="fp-sec">
      <header className="fp-sec-cab"><span>{n}</span><h2 className="font-display">{t}</h2></header>
      {children}
    </section>
  );
}

function Step({ v, set, label }: { v: number; set: (n: number) => void; label: string }) {
  return (
    <div className="fp-step">
      <button type="button" aria-label={`menos ${label}`} onClick={() => set(Math.max(0, v - 1))}><Minus className="w-4 h-4" /></button>
      <input inputMode="numeric" aria-label={label} value={v} onChange={(e) => set(Math.min(999, parseInt(e.target.value.replace(/\D/g, "") || "0", 10)))} />
      <button type="button" aria-label={`mais ${label}`} onClick={() => set(Math.min(999, v + 1))}><Plus className="w-4 h-4" /></button>
    </div>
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
    <div className="fp-modal" role="dialog" aria-modal="true" aria-label={`${v.marca}: ${v.titulo}`} onClick={fechar}>
      <div className={`fp-modal-box ${v.tipo}`} onClick={(e) => e.stopPropagation()}>
        {v.tipo === "mp4"
          ? <video src={v.src} poster={v.poster} controls autoPlay playsInline />
          : <iframe src={`https://www.instagram.com/p/${v.src}/embed/`} title={v.titulo} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      </div>
      <button type="button" className="fp-modal-x" onClick={fechar} aria-label="Fechar"><X className="w-5 h-5" /></button>
    </div>
  );
}

export default function FrancalApp() {
  const [tocando, setTocando] = useState<Video | null>(null);
  const [casa, setCasa] = useState(0);
  const [stand, setStand] = useState(0);
  const [ganchos, setGanchos] = useState(0);
  const [semPrazo, setSemPrazo] = useState(true);

  const pCasa = precoPacote("tradicional");
  const pStand = precoPacote("presencial");
  const aCasa = precoAvulso("tradicional");
  const aStand = precoAvulso("presencial");
  const tCasa = casa * FR_PRECO.tradicional;
  const tStand = stand * FR_PRECO.presencial;
  const tGanchos = ganchos * FR_PRECO.gancho;
  const base = tCasa + tStand + tGanchos;
  const tUso = semPrazo ? Math.round(base * FR_SEM_PRAZO) : 0;
  const total = base + tUso;
  const pct = `${Math.round(FR_SEM_PRAZO * 100)}%`;
  const conteudos = casa + stand;

  const resumo = `Oi Lara! Fiz a conta da proposta da Francal:\n\n• ${casa} conteúdo(s) gravados em casa × ${brl(FR_PRECO.tradicional)} = ${brl(tCasa)}\n• ${stand} conteúdo(s) gravados no stand × ${brl(FR_PRECO.presencial)} = ${brl(tStand)}${ganchos ? `\n• ${ganchos} gancho(s) extra(s) × ${brl(FR_PRECO.gancho)} = ${brl(tGanchos)}` : ""}${semPrazo ? `\n• Uso em anúncio sem prazo (+${pct}) = ${brl(tUso)}` : ""}\n\nTotal do ano: ${brl(total)} · ${conteudos} conteúdos`;
  const zapGeral = zapLink("Oi Lara! Li a proposta da Francal e quero conversar.");

  return (
    <div className="fp">
      <div className="fp-barra">
        <span className="fp-logo font-display">LARA DAM.</span>
        <button type="button" onClick={() => window.print()} className="fp-pdf" data-track="francal_pdf_topo"><Download className="w-4 h-4" /> Baixar PDF</button>
      </div>

      <main className="fp-doc">
        {/* CAPA */}
        <section className="fp-capa">
          <span className="fp-tag">Proposta comercial</span>
          <h1 className="font-display">Creators para os expositores da Francal em 2027</h1>
          <p>Vídeos UGC no formato que vocês já entregam, com gestão completa e uso em anúncio sem prazo.</p>
          <dl className="fp-meta">
            <div><dt>Para</dt><dd>Francal · Produtos Digitais</dd></div>
            <div><dt>Data</dt><dd>{FR_DATA}</dd></div>
            <div><dt>Válida até</dt><dd>{FR_VALIDADE}</dd></div>
          </dl>
        </section>

        <Sec n="01" t="O que entendemos">
          <ul className="fp-lista">{FR_ENTENDEMOS.map((x) => <li key={x}>{x}</li>)}</ul>
        </Sec>

        <Sec n="02" t="Quem somos">
          <p className="fp-txt">Gestão de campanhas UGC com uma rede de creators organizada por cidade e nicho, incluindo mães, pais, professoras, famílias com crianças e creators de wellness em São Paulo.</p>
          <dl className="fp-nums">{FR_NUMEROS.map((n) => <div key={n.t}><dt className="font-display">{n.b}</dt><dd>{n.t}</dd></div>)}</dl>
          <p className="fp-marcas"><span>Já trabalharam com a rede:</span> {FR_MARCAS.join(" · ")}</p>
        </Sec>

        <Sec n="03" t="O pacote" id="pacote">
          <p className="fp-txt">Um pacote só, com o mesmo valor pra qualquer expositor: <b>2 vídeos com 3 ganchos cada, 6 conteúdos</b>. O meio e o fim do vídeo são iguais, só a abertura muda, pra testar no anúncio qual chama mais atenção. <b>No pacote, o uso sem prazo e a gestão já estão inclusos, e sai bem mais barato do que contratar avulso.</b></p>
          <div className="fp-pacote">
            <div className="fp-preco">
              <span>Gravado em casa</span>
              <s className="fp-de">{brl(aCasa)} avulso com uso sem prazo</s>
              <b className="font-display">{brl(pCasa)}</b>
              <em className="fp-eco">Economia de {brl(aCasa - pCasa)}</em>
              <small>O expositor envia o produto pra creator</small>
            </div>
            <div className="fp-preco">
              <span>Gravado no stand</span>
              <s className="fp-de">{brl(aStand)} avulso com uso sem prazo</s>
              <b className="font-display">{brl(pStand)}</b>
              <em className="fp-eco">Economia de {brl(aStand - pStand)}</em>
              <small>No stand, na feira ou no showroom, em São Paulo</small>
            </div>
          </div>
          <ul className="fp-inclui">{FR_INCLUI.map((x) => <li key={x}><Check className="w-4 h-4" />{x}</li>)}</ul>
        </Sec>

        <Sec n="04" t="Valores unitários">
          <p className="fp-txt">Pra montar formatos diferentes do pacote. Os valores avulsos incluem uso em anúncio por {FR_USO_PRAZO_DIAS} dias.</p>
          <table className="fp-tab">
            <tbody>
              <tr><td>Vídeo gravado em casa</td><td>{brl(FR_PRECO.tradicional)}</td></tr>
              <tr><td>Vídeo gravado no stand</td><td>{brl(FR_PRECO.presencial)}</td></tr>
              <tr><td>Gancho extra</td><td>{brl(FR_PRECO.gancho)}</td></tr>
              <tr><td>Uso em anúncio sem prazo</td><td>+{pct} sobre o valor</td></tr>
              <tr><td>Gestão (casting, roteiro, prazos e painel)</td><td>Inclusa</td></tr>
            </tbody>
          </table>
          <p className="fp-nota">Feira fora de São Paulo ou com mais de um dia de gravação: valor combinado à parte.</p>
        </Sec>

        <Sec n="05" t="Exemplos da rede">
          <div className="fp-videos">
            {FR_VIDEOS.map((v) => (
              <button key={v.src} type="button" className="fp-video" onClick={() => setTocando(v)} aria-label={`Assistir ${v.marca}: ${v.titulo}`} data-track="francal_video_play">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.poster} alt="" loading="lazy" />
                <span className="fp-play"><Play className="w-4 h-4" fill="currentColor" /></span>
                <span className="fp-video-leg"><b>{v.marca}</b>{v.formato}</span>
              </button>
            ))}
          </div>
        </Sec>

        <Sec n="06" t="Como funciona">
          <ol className="fp-proc">
            {FR_PROCESSO.map((p, i) => <li key={p.t}><span>{i + 1}</span><b>{p.t}</b><small>{p.d}</small></li>)}
          </ol>
          <p className="fp-nota">Cada expositor tem a sua área no painel de aprovação. Nenhum dado nosso aparece, então vocês podem compartilhar com o cliente.</p>
        </Sec>

        <Sec n="07" t="Conta do ano" id="conta">
          <p className="fp-txt">Quantos conteúdos vocês esperam contratar no ano. Cada conteúdo é um vídeo entregue, editado e pronto pra anúncio.</p>
          <div className="fp-conta">
            <div className="fp-conta-l"><div><b>Conteúdos gravados em casa</b><small>{brl(FR_PRECO.tradicional)} cada</small></div><Step v={casa} set={setCasa} label="conteúdos gravados em casa" /><span>{casa ? brl(tCasa) : "—"}</span></div>
            <div className="fp-conta-l"><div><b>Conteúdos gravados no stand</b><small>{brl(FR_PRECO.presencial)} cada</small></div><Step v={stand} set={setStand} label="conteúdos gravados no stand" /><span>{stand ? brl(tStand) : "—"}</span></div>
            <div className="fp-conta-l"><div><b>Ganchos extras <em>opcional</em></b><small>{brl(FR_PRECO.gancho)} cada · outra abertura pro mesmo vídeo</small></div><Step v={ganchos} set={setGanchos} label="ganchos extras" /><span>{ganchos ? brl(tGanchos) : "—"}</span></div>
            <label className="fp-conta-l fp-conta-uso"><div><b>Uso em anúncio sem prazo</b><small>+{pct} sobre os conteúdos · já incluso no pacote</small></div><input type="checkbox" checked={semPrazo} onChange={(e) => setSemPrazo(e.target.checked)} aria-label="Uso em anúncio sem prazo" /><span>{semPrazo && base ? brl(tUso) : "—"}</span></label>
            <div className="fp-conta-tot">
              <div><small>Total do ano</small><b className="font-display">{brl(total)}</b></div>
              <div><small>Conteúdos</small><b className="font-display">{conteudos}</b></div>
              <div><small>Média por conteúdo</small><b className="font-display">{conteudos ? brl(Math.round(total / conteudos)) : "—"}</b></div>
            </div>
          </div>
          <a href={zapLink(resumo)} target="_blank" rel="noopener" className="fp-link" data-track="francal_conta_whatsapp">Mandar essa conta pra Lara →</a>
        </Sec>

        <Sec n="08" t="Próximos passos">
          <ol className="fp-passos">
            {FR_PASSOS.map((p, i) => <li key={p.t}><span className="font-display">{i + 1}</span><div><b>{p.t}</b><small>{p.d}</small></div></li>)}
          </ol>
        </Sec>

        <footer className="fp-fim">
          <a href={zapGeral} target="_blank" rel="noopener" className="fp-btn" data-track="francal_final_whatsapp">Falar com a Lara <ArrowRight className="w-4 h-4" /></a>
          <button type="button" onClick={() => window.print()} className="fp-btn claro" data-track="francal_pdf"><Download className="w-4 h-4" /> Baixar em PDF</button>
          <small>Lara Dam · UGC e creators · ugc.laradam.com · Proposta válida até {FR_VALIDADE}</small>
        </footer>
      </main>

      {tocando && <Player v={tocando} fechar={() => setTocando(null)} />}
    </div>
  );
}
