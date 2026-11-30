"use client";

import { useMemo, useState } from "react";
import { Copy, Plus, Trash2, Check } from "lucide-react";
import { FR_COMBINADO, FR_EXEMPLO, FR_FEIRAS, FR_INCLUSO, FR_PRECO, FR_WHATS_NUM, type Formato, type Linha } from "@/data/francal";
import Rodape from "@/components/perfil/Rodape";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function precoVideo(formato: Formato, videosPorCreator: number) {
  if (formato === "ugc") return FR_PRECO.ugc;
  return FR_PRECO.presencial.find((t) => videosPorCreator <= t.ate)!.valor;
}

function calcula(l: Linha) {
  const videos = l.creators * l.videos;
  const base = precoVideo(l.formato, l.videos);
  const extra = (l.ganchos - 1) * FR_PRECO.ganchoExtra;
  const mult = FR_PRECO.uso.find((u) => u.id === l.uso)?.mult ?? 1;
  const porCliente = Math.round(videos * (base + extra) * mult);
  const versoes = videos * l.ganchos;
  return { videos, versoes, base, porCliente, total: porCliente * l.clientes, porVersao: versoes ? porCliente / versoes : 0 };
}

let proxId = 1;
const nova = (o?: Partial<Linha>): Linha => ({ id: proxId++, nome: "", feira: "Escolar", formato: "ugc", creators: 1, videos: 2, ganchos: 3, uso: "12", clientes: 1, ...o });

function Num({ v, set, min = 1, max = 50, rotulo }: { v: number; set: (n: number) => void; min?: number; max?: number; rotulo: string }) {
  return (
    <div className="fr-num" aria-label={rotulo}>
      <button type="button" onClick={() => set(Math.max(min, v - 1))} aria-label={`menos ${rotulo}`}>−</button>
      <input inputMode="numeric" value={v} onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, "") || String(min)); set(Math.min(max, Math.max(min, n))); }} />
      <button type="button" onClick={() => set(Math.min(max, v + 1))} aria-label={`mais ${rotulo}`}>+</button>
    </div>
  );
}

export default function FrancalApp() {
  const [linhas, setLinhas] = useState<Linha[]>(() => FR_EXEMPLO.map((e) => nova(e)));
  const [copiado, setCopiado] = useState(false);
  const muda = (id: number, p: Partial<Linha>) => setLinhas((ls) => ls.map((l) => (l.id === id ? { ...l, ...p } : l)));

  const res = useMemo(() => {
    const porLinha = linhas.map((l) => ({ l, c: calcula(l) }));
    const total = porLinha.reduce((s, x) => s + x.c.total, 0);
    const videos = porLinha.reduce((s, x) => s + x.c.videos * x.l.clientes, 0);
    const versoes = porLinha.reduce((s, x) => s + x.c.versoes * x.l.clientes, 0);
    const porFeira: Record<string, number> = {};
    porLinha.forEach((x) => { porFeira[x.l.feira] = (porFeira[x.l.feira] ?? 0) + x.c.total; });
    return { porLinha, total, videos, versoes, porFeira };
  }, [linhas]);

  const resumo = useMemo(() => {
    const ls = res.porLinha.map(({ l, c }) =>
      `• ${l.nome || l.feira} (${l.feira}): ${l.formato === "ugc" ? "envio de produto" : "presencial"}, ${l.creators} creator(s) × ${l.videos} vídeo(s), ${l.ganchos} gancho(s), uso ${FR_PRECO.uso.find((u) => u.id === l.uso)?.rotulo}. ${brl(c.porCliente)} por cliente × ${l.clientes} = ${brl(c.total)}`);
    return `Oi Lara! Simulei na calculadora:\n\n${ls.join("\n")}\n\nTotal previsto: ${brl(res.total)} (${res.videos} vídeos, ${res.versoes} versões)`;
  }, [res]);

  const maxFeira = Math.max(1, ...Object.values(res.porFeira));
  const zap = `https://wa.me/${FR_WHATS_NUM}?text=${encodeURIComponent(resumo)}`;

  async function copiar() {
    try { await navigator.clipboard.writeText(resumo); setCopiado(true); setTimeout(() => setCopiado(false), 2000); } catch { /* sem permissão */ }
  }

  return (
    <div className="ag-j fr">
      <header className="pf-topo">
        <div className="pf-wrap pf-topo-linha">
          <a href="#top" className="pf-marca">laradam<span>.gestão</span></a>
          <nav className="pf-menu" aria-label="Seções">
            <a href="#combinado">O combinado</a><a href="#valores">Valores</a><a href="#calculadora">Calculadora</a><a href="#incluso">O que inclui</a>
          </nav>
          <a href={zap} target="_blank" rel="noopener" className="pf-topo-cta" data-track="francal_topo_whatsapp">Falar com a Lara →</a>
        </div>
      </header>

      <main className="pf-wrap" id="top">
        <section className="fr-capa">
          <span className="k">Proposta · Francal · Produtos digitais</span>
          <h1>Creators pros expositores, <span>com custo previsível pra 2027</span></h1>
          <p>O que alinhamos na reunião de 18/11, a tabela base e uma calculadora pra você montar os pacotes de cada cliente e levar o número direto pro planejamento.</p>
          <a href="#calculadora" className="pf-btn azul" data-track="francal_capa_calc">Abrir a calculadora ↓</a>
        </section>

        <section id="combinado" className="pf-sec">
          <div className="pf-sec-cab"><div><h2>O que combinamos</h2><p className="sub">Resumo da conversa, pra ficar tudo por escrito.</p></div></div>
          <div className="fr-grid">
            {FR_COMBINADO.map((c, i) => (
              <div key={c.t} className="fr-card"><span className="n">{String(i + 1).padStart(2, "0")}</span><b>{c.t}</b><p>{c.d}</p></div>
            ))}
          </div>
        </section>

        <section id="valores" className="pf-sec">
          <div className="pf-sec-cab"><div><h2>Tabela base</h2><p className="sub">Valor por vídeo entregue. Quanto mais vídeos por creator, menor o valor.</p></div></div>
          <div className="fr-tabelas">
            <div className="pf-caixa">
              <span className="k">Envio de produto</span>
              <div className="fr-preco">{brl(FR_PRECO.ugc)}<small>/vídeo</small></div>
              <p>A marca manda o produto, a creator grava em casa: review, uso, demonstração, unboxing.</p>
            </div>
            <div className="pf-caixa">
              <span className="k">Presencial (feira, stand, showroom)</span>
              <ul className="fr-faixas">
                {FR_PRECO.presencial.map((t, i) => {
                  const de = i === 0 ? 1 : FR_PRECO.presencial[i - 1].ate + 1;
                  const txt = t.ate >= 99 ? `${de} ou mais vídeos por creator` : de === t.ate ? `${de} vídeos por creator` : `${de} a ${t.ate} vídeos por creator`;
                  return <li key={t.ate}><span>{txt}</span><b>{brl(t.valor)}</b></li>;
                })}
              </ul>
            </div>
            <div className="pf-caixa">
              <span className="k">Ajustes</span>
              <ul className="fr-faixas">
                <li><span>Gancho a mais no mesmo vídeo</span><b>+{brl(FR_PRECO.ganchoExtra)}</b></li>
                {FR_PRECO.uso.map((u) => <li key={u.id}><span>Anúncio: {u.rotulo}</span><b>{u.sub}</b></li>)}
                <li><span>Site, e-commerce, marketplace, orgânico</span><b>sem prazo</b></li>
              </ul>
            </div>
          </div>
        </section>

        <section id="calculadora" className="pf-sec">
          <div className="pf-sec-cab"><div><h2>Calculadora</h2><p className="sub">Cada linha é um tipo de ação. Em “clientes”, coloque quantos clientes vão comprar aquele pacote no ano.</p></div></div>

          <div className="fr-linhas">
            {res.porLinha.map(({ l, c }, i) => (
              <div key={l.id} className="pf-caixa fr-linha">
                <div className="fr-linha-topo">
                  <input className="fr-nome" value={l.nome} placeholder={`Ação ${i + 1}`} onChange={(e) => muda(l.id, { nome: e.target.value })} aria-label="Nome da ação" />
                  {linhas.length > 1 && <button type="button" className="fr-x" onClick={() => setLinhas((ls) => ls.filter((x) => x.id !== l.id))} aria-label="Remover linha"><Trash2 className="w-4 h-4" /></button>}
                </div>

                <div className="fr-campos">
                  <label className="fr-c"><span>Feira</span>
                    <select value={l.feira} onChange={(e) => muda(l.id, { feira: e.target.value })}>{FR_FEIRAS.map((f) => <option key={f}>{f}</option>)}</select>
                  </label>
                  <div className="fr-c"><span>Formato</span>
                    <div className="fr-seg">
                      <button type="button" className={l.formato === "ugc" ? "on" : ""} onClick={() => muda(l.id, { formato: "ugc" })}>Envio de produto</button>
                      <button type="button" className={l.formato === "presencial" ? "on" : ""} onClick={() => muda(l.id, { formato: "presencial" })}>Presencial</button>
                    </div>
                  </div>
                  <div className="fr-c"><span>Creators</span><Num v={l.creators} set={(n) => muda(l.id, { creators: n })} rotulo="creators" max={20} /></div>
                  <div className="fr-c"><span>Vídeos por creator</span><Num v={l.videos} set={(n) => muda(l.id, { videos: n })} rotulo="vídeos" max={10} /></div>
                  <div className="fr-c"><span>Ganchos por vídeo</span><Num v={l.ganchos} set={(n) => muda(l.id, { ganchos: n })} rotulo="ganchos" max={5} /></div>
                  <label className="fr-c"><span>Uso em anúncio</span>
                    <select value={l.uso} onChange={(e) => muda(l.id, { uso: e.target.value })}>{FR_PRECO.uso.map((u) => <option key={u.id} value={u.id}>{u.curto} ({u.sub})</option>)}</select>
                  </label>
                  <div className="fr-c"><span>Clientes no ano</span><Num v={l.clientes} set={(n) => muda(l.id, { clientes: n })} rotulo="clientes" max={99} /></div>
                </div>

                <div className="fr-res">
                  <div><span>Entrega por cliente</span><b>{c.videos} vídeo{c.videos > 1 ? "s" : ""} · {c.versoes} versõe{c.versoes > 1 ? "s" : ""}</b></div>
                  <div><span>Custo por versão</span><b>{brl(c.porVersao)}</b></div>
                  <div><span>Por cliente</span><b>{brl(c.porCliente)}</b></div>
                  <div className="tot"><span>Total da linha</span><b>{brl(c.total)}</b></div>
                </div>
              </div>
            ))}
          </div>

          <div className="fr-add">
            <button type="button" className="pf-btn borda" onClick={() => setLinhas((ls) => [...ls, nova()])} data-track="francal_add_linha"><Plus className="w-4 h-4" /> Adicionar ação</button>
            <button type="button" className="pf-btn" onClick={() => setLinhas((ls) => [...ls, nova({ nome: "Pacote 2 vídeos × 3 ganchos", creators: 1, videos: 2, ganchos: 3 })])}>+ Pacote 2 × 3 ganchos</button>
          </div>

          <div className="fr-total pf-caixa">
            <div className="fr-total-num">
              <span className="k">Previsão total 2027</span>
              <div className="v">{brl(res.total)}</div>
              <p>{res.videos} vídeos · {res.versoes} versões com gancho · média de {brl(res.versoes ? res.total / res.versoes : 0)} por versão</p>
            </div>
            <div className="fr-barras">
              {Object.entries(res.porFeira).sort((a, b) => b[1] - a[1]).map(([f, v]) => (
                <div key={f} className="fr-barra">
                  <span>{f}</span>
                  <div className="b"><i style={{ width: `${(v / maxFeira) * 100}%` }} /></div>
                  <b>{brl(v)}</b>
                </div>
              ))}
            </div>
            <div className="fr-total-cta">
              <a href={zap} target="_blank" rel="noopener" className="pf-btn azul" data-track="francal_enviar_simulacao">💬 Mandar essa simulação pra Lara</a>
              <button type="button" className="pf-btn borda" onClick={copiar} data-track="francal_copiar">{copiado ? <><Check className="w-4 h-4" /> Copiado</> : <><Copy className="w-4 h-4" /> Copiar resumo</>}</button>
            </div>
            <p className="fr-obs">Valores brutos por vídeo, base 2027. Pacotes maiores ou fechados por evento podem ter condição melhor: a calculadora mostra o teto, não o mínimo.</p>
          </div>
        </section>

        <section id="incluso" className="pf-sec">
          <div className="pf-sec-cab"><div><h2>O que já vem incluso</h2><p className="sub">Em qualquer formato, sem custo extra.</p></div></div>
          <ul className="fr-incluso">{FR_INCLUSO.map((x) => <li key={x}>✅ {x}</li>)}</ul>
        </section>

        <Rodape zap={zap} zapRotulo="💬 Falar com a Lara" track="francal_zap_fixo" />
      </main>
    </div>
  );
}
