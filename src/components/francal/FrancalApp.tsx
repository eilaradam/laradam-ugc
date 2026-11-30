"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Minus, Plus } from "lucide-react";
import { FR_COMBINADO, FR_FEIRAS, FR_INCLUSO, FR_PACOTES, FR_USO, FR_WHATS_NUM } from "@/data/francal";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const pacote = (id: string) => FR_PACOTES.find((p) => p.id === id)!;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="fx-eyebrow"><i />{children}</span>;
}

export default function FrancalApp() {
  const [feiras, setFeiras] = useState(FR_FEIRAS.map((f) => ({ ...f })));
  const [contrato, setContrato] = useState(true);
  const [copiado, setCopiado] = useState(false);
  const mult = contrato ? 1 + FR_USO.contrato.acrescimo : 1;
  const muda = (id: string, p: Partial<(typeof feiras)[number]>) => setFeiras((fs) => fs.map((f) => (f.id === id ? { ...f, ...p } : f)));

  const linhas = useMemo(() => feiras.map((f) => {
    const p = pacote(f.pacote);
    const porCliente = Math.round(p.preco * mult);
    return { ...f, p, porCliente, total: porCliente * f.clientes };
  }), [feiras, mult]);
  const total = linhas.reduce((s, l) => s + l.total, 0);
  const clientes = linhas.reduce((s, l) => s + l.clientes, 0);

  const resumo = `Oi Lara! Simulei 2027 na calculadora:\n\n${linhas.filter((l) => l.clientes).map((l) => `• ${l.nome}: ${l.p.nome} × ${l.clientes} cliente(s) = ${brl(l.total)}`).join("\n")}\n\nUso em anúncio: ${contrato ? FR_USO.contrato.rotulo : FR_USO.base}\nTotal previsto: ${brl(total)}`;
  const zap = `https://wa.me/${FR_WHATS_NUM}?text=${encodeURIComponent(resumo)}`;
  async function copiar() {
    try { await navigator.clipboard.writeText(resumo); setCopiado(true); setTimeout(() => setCopiado(false), 2000); } catch { /* sem permissão */ }
  }

  return (
    <div className="fx">
      <header className="fx-topo">
        <div className="fx-wrap fx-topo-in">
          <span className="fx-logo font-display">LARA DAM.</span>
          <nav><a href="#pacotes">Pacotes</a><a href="#calculadora">Calculadora</a><a href="#combinado">Combinado</a></nav>
          <a href={zap} target="_blank" rel="noopener" className="fx-btn navy sm" data-track="francal_topo_whatsapp">Falar com a Lara</a>
        </div>
      </header>

      {/* CAPA: texto à esquerda, foto à direita */}
      <section className="fx-wrap fx-capa">
        <div className="fx-capa-txt">
          <span className="fx-selo"><Check className="w-4 h-4" /></span>
          <span className="fx-selo-t">Proposta para a Francal · Produtos digitais</span>
          <h1 className="font-display">Creators pros seus expositores, com custo <em>previsível</em></h1>
          <p>Escolha o pacote de cada feira, diga quantos clientes vão comprar e veja na hora quanto entra no planejamento de 2027.</p>
          <div className="fx-capa-cta">
            <a href="#calculadora" className="fx-btn teal" data-track="francal_capa_calc">Simular 2027</a>
            <a href="#pacotes" className="fx-link">Ver os pacotes →</a>
          </div>
        </div>
        <div className="fx-capa-foto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/capa/5-pb-rindo.webp" alt="Lara Dam" />
          <div className="fx-flutua a"><span className="fx-ok"><Check className="w-3.5 h-3.5" /></span><div><b>+2.000 creators na rede</b><small>Escolar, brinquedos, wellness</small></div></div>
          <div className="fx-flutua b"><span className="fx-ok"><Check className="w-3.5 h-3.5" /></span><div><b>Começa em 2027</b><small>Janeiro e fevereiro</small></div></div>
        </div>
      </section>

      {/* PACOTES */}
      <section id="pacotes" className="fx-sec">
        <div className="fx-wrap">
          <Eyebrow>Pacotes</Eyebrow>
          <h2 className="font-display">O que dá pra <em>contratar</em></h2>
          <p className="fx-sub">Valor por cliente, já com roteiro, seleção e gestão. Inclui 3 meses de anúncio.</p>
          <div className="fx-pacotes">
            {FR_PACOTES.map((p) => (
              <div key={p.id} className={`fx-pac ${p.tag ? "dest" : ""}`}>
                {p.tag && <span className="fx-tag">{p.tag}</span>}
                <h3 className="font-display">{p.nome}</h3>
                <div className="fx-preco font-display">{brl(p.preco)}</div>
                <p>{p.resumo}</p>
                <ul>{p.itens.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="fx-nota">Base: R$ 500 por vídeo com envio de produto · R$ 700 a R$ 800 por vídeo presencial · R$ 100 por gancho a mais.</p>
        </div>
      </section>

      {/* CALCULADORA */}
      <section id="calculadora" className="fx-sec alt">
        <div className="fx-wrap">
          <Eyebrow>Calculadora</Eyebrow>
          <h2 className="font-display">Monte o seu <em>2027</em></h2>
          <p className="fx-sub">Pra cada feira: qual pacote e quantos clientes. O total aparece embaixo.</p>

          <div className="fx-calc">
            <div className="fx-feiras">
              {linhas.map((l) => (
                <div key={l.id} className="fx-feira">
                  <div className="fx-feira-cab">
                    <b className="font-display">{l.nome}</b>
                    <span>{l.clientes ? brl(l.total) : "—"}</span>
                  </div>
                  <div className="fx-chips" role="radiogroup" aria-label={`Pacote ${l.nome}`}>
                    {FR_PACOTES.map((p) => (
                      <button key={p.id} type="button" role="radio" aria-checked={l.pacote === p.id} className={l.pacote === p.id ? "on" : ""} onClick={() => muda(l.id, { pacote: p.id })}>{p.nome}</button>
                    ))}
                  </div>
                  <div className="fx-qtd">
                    <span>Clientes</span>
                    <div className="fx-step">
                      <button type="button" aria-label="menos" onClick={() => muda(l.id, { clientes: Math.max(0, l.clientes - 1) })}><Minus className="w-4 h-4" /></button>
                      <b>{l.clientes}</b>
                      <button type="button" aria-label="mais" onClick={() => muda(l.id, { clientes: Math.min(99, l.clientes + 1) })}><Plus className="w-4 h-4" /></button>
                    </div>
                    <small>{brl(l.porCliente)} por cliente</small>
                  </div>
                </div>
              ))}

              <div className="fx-uso">
                <span>Uso em anúncio</span>
                <div className="fx-seg">
                  <button type="button" className={!contrato ? "on" : ""} onClick={() => setContrato(false)}>3 meses <small>incluso</small></button>
                  <button type="button" className={contrato ? "on" : ""} onClick={() => setContrato(true)}>Contrato todo <small>+30%</small></button>
                </div>
                <small>O prazo só começa quando o vídeo vai ao ar.</small>
              </div>
            </div>

            <aside className="fx-total">
              <span className="k">Previsão 2027</span>
              <div className="v font-display">{brl(total)}</div>
              <p>{clientes} cliente{clientes === 1 ? "" : "s"} · valores brutos</p>
              <ul>
                {linhas.filter((l) => l.clientes).map((l) => (
                  <li key={l.id}><span>{l.nome}<small>{l.clientes} × {l.p.nome}</small></span><b>{brl(l.total)}</b></li>
                ))}
              </ul>
              <a href={zap} target="_blank" rel="noopener" className="fx-btn claro" data-track="francal_enviar_simulacao">Mandar pra Lara no WhatsApp</a>
              <button type="button" className="fx-copiar" onClick={copiar} data-track="francal_copiar">{copiado ? <><Check className="w-4 h-4" /> Copiado</> : <><Copy className="w-4 h-4" /> Copiar resumo</>}</button>
            </aside>
          </div>
          <p className="fx-nota">Feiras com vários clientes juntos podem ter valor menor. Esse é o teto pra planejar.</p>
        </div>
      </section>

      {/* COMBINADO */}
      <section id="combinado" className="fx-sec">
        <div className="fx-wrap fx-comb">
          <div>
            <Eyebrow>Reunião de 18/11</Eyebrow>
            <h2 className="font-display">O que a gente <em>combinou</em></h2>
          </div>
          <ol>
            {FR_COMBINADO.map((c, i) => (
              <li key={c.t}><span className="font-display">{String(i + 1).padStart(2, "0")}</span><div><b>{c.t}</b><p>{c.d}</p></div></li>
            ))}
          </ol>
        </div>
        <div className="fx-wrap">
          <div className="fx-incluso">
            <b className="font-display">Em todo pacote</b>
            {FR_INCLUSO.map((x) => <span key={x}><Check className="w-4 h-4" />{x}</span>)}
          </div>
        </div>
      </section>

      <footer className="fx-rod">
        <div className="fx-wrap">
          <h2 className="font-display">Bora começar <em>2027</em> juntos?</h2>
          <a href={zap} target="_blank" rel="noopener" className="fx-btn teal" data-track="francal_rodape_whatsapp">Falar com a Lara no WhatsApp</a>
          <small>Lara Dam · ugc.laradam.com</small>
        </div>
      </footer>
    </div>
  );
}
