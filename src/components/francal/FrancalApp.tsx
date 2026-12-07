"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Minus, Plus, Printer } from "lucide-react";
import {
  FR_EXTENSAO, FR_GLOSSARIO, FR_INCLUSO, FR_PRESENCIAL, FR_STORIES, FR_TRADICIONAL, FR_WHATS_NUM,
} from "@/data/francal";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

type Linha = { id: string; grupo: "Tradicional" | "Presencial"; item: string; unidade: string; valor: number; estende: boolean };

const LINHAS: Linha[] = [
  { id: "video", grupo: "Tradicional", item: "Vídeo UGC", unidade: "por vídeo", valor: FR_TRADICIONAL.video, estende: true },
  { id: "gancho", grupo: "Tradicional", item: "Gancho extra", unidade: "por gancho", valor: FR_TRADICIONAL.gancho, estende: true },
  ...FR_PRESENCIAL.map((p): Linha => ({
    id: p.id, grupo: "Presencial", item: `Pacote ${p.nome}`, unidade: `${p.creators} creators · ${p.conteudos} vídeos`, valor: p.preco, estende: true,
  })),
  { id: "stories", grupo: "Presencial", item: "Stories no perfil da creator", unidade: "por creator, por dia", valor: FR_STORIES, estende: false },
];

const INICIAL: Record<string, number> = { video: 2, gancho: 4, destaque: 1 };

function Sec({ n, t, children }: { n: string; t: string; children: React.ReactNode }) {
  return (
    <div className="fx-sec-cab">
      <span className="fx-num">{n}</span>
      <div><h2 className="font-display">{t}</h2>{children}</div>
    </div>
  );
}

const Sim = ({ v }: { v: boolean }) => (v ? <Check className="w-4 h-4 fx-ok" aria-label="sim" /> : <span className="fx-nao" aria-label="não">—</span>);

export default function FrancalApp() {
  const [qtd, setQtd] = useState<Record<string, number>>(INICIAL);
  const [ext, setExt] = useState(0);
  const [copiado, setCopiado] = useState(false);
  const muda = (id: string, d: number) => setQtd((q) => ({ ...q, [id]: Math.max(0, Math.min(999, (q[id] ?? 0) + d)) }));

  const calc = useMemo(() => {
    const rows = LINHAS.map((l) => ({ ...l, q: qtd[l.id] ?? 0, sub: (qtd[l.id] ?? 0) * l.valor }));
    const subtotal = rows.reduce((s, r) => s + r.sub, 0);
    const baseExt = rows.filter((r) => r.estende).reduce((s, r) => s + r.sub, 0);
    const extensao = Math.round(baseExt * FR_EXTENSAO.pct * ext);
    const tradicional = rows.filter((r) => r.grupo === "Tradicional").reduce((s, r) => s + r.sub, 0);
    const presencial = rows.filter((r) => r.grupo === "Presencial").reduce((s, r) => s + r.sub, 0);
    return { rows, subtotal, extensao, total: subtotal + extensao, tradicional, presencial };
  }, [qtd, ext]);

  const usadas = calc.rows.filter((r) => r.q > 0);
  const extTxt = ext ? `Extensão de anúncio (${ext} × 3 meses, +40% cada)` : "";

  const tsv = [
    ["Item", "Unidade", "Valor unitário", "Quantidade", "Subtotal"].join("\t"),
    ...usadas.map((r) => [`${r.grupo} · ${r.item}`, r.unidade, r.valor, r.q, r.sub].join("\t")),
    ...(ext ? [[extTxt, "", "", "", calc.extensao].join("\t")] : []),
    ["Total", "", "", "", calc.total].join("\t"),
  ].join("\n");

  const resumo = `Oi Lara! Simulei os valores de UGC:\n\n${usadas.map((r) => `• ${r.item}: ${r.q} × ${brl(r.valor)} = ${brl(r.sub)}`).join("\n")}${ext ? `\n• ${extTxt}: ${brl(calc.extensao)}` : ""}\n\nTotal: ${brl(calc.total)}`;
  const zap = `https://wa.me/${FR_WHATS_NUM}?text=${encodeURIComponent(resumo)}`;

  async function copiar() {
    try { await navigator.clipboard.writeText(tsv); setCopiado(true); setTimeout(() => setCopiado(false), 2200); } catch { /* sem permissão */ }
  }

  return (
    <div className="fx">
      <header className="fx-topo">
        <div className="fx-wrap fx-topo-in">
          <span className="fx-logo font-display">LARA DAM.</span>
          <nav><a href="#tradicional">Tradicional</a><a href="#presencial">Presencial</a><a href="#simulador">Simulador</a><a href="#incluso">Incluso</a></nav>
          <a href={zap} target="_blank" rel="noopener" className="fx-btn navy sm" data-track="francal_topo_whatsapp">Falar com a Lara</a>
        </div>
      </header>

      {/* CABEÇALHO */}
      <section className="fx-wrap fx-cab">
        <span className="fx-kicker">Proposta comercial · Planejamento 2027</span>
        <h1 className="font-display">Tabela de valores de <em>UGC</em> para a Francal</h1>
        <p>Valores de referência pra montar o orçamento de creators dos expositores. São dois formatos: o <b>tradicional</b>, com o produto enviado pra creator, e o <b>presencial</b>, com creators gravando no local. Embaixo tem um simulador em formato de planilha.</p>
        <dl className="fx-meta">
          <div><dt>Preparado para</dt><dd>Francal · Produtos digitais</dd></div>
          <div><dt>Referência</dt><dd>Reunião de 18/11/2026</dd></div>
          <div><dt>Valores</dt><dd>Brutos, por marca atendida</dd></div>
        </dl>
      </section>

      {/* RESUMO */}
      <section className="fx-wrap">
        <div className="fx-resumo">
          <a href="#tradicional" className="fx-res">
            <span className="fx-res-k">01 · UGC tradicional</span>
            <div className="fx-res-v font-display">{brl(FR_TRADICIONAL.video)}<small> por vídeo</small></div>
            <p>A creator recebe o produto e grava em casa. Bom pra lançamento, catálogo e anúncio do dia a dia.</p>
          </a>
          <a href="#presencial" className="fx-res">
            <span className="fx-res-k">02 · UGC presencial</span>
            <div className="fx-res-v font-display">{brl(FR_PRESENCIAL[0].preco)}<small> por evento, a partir de</small></div>
            <p>Creators gravam no stand, na feira ou no showroom. Bom pra feira e ativação de marca.</p>
          </a>
        </div>
      </section>

      {/* 01 TRADICIONAL */}
      <section id="tradicional" className="fx-sec">
        <div className="fx-wrap">
          <Sec n="01" t="UGC tradicional"><p className="fx-sub">O produto vai pra casa da creator. Ela grava seguindo o roteiro aprovado e a gente entrega o vídeo editado.</p></Sec>
          <div className="fx-tab-wrap">
            <table className="fx-tab">
              <thead><tr><th>Item</th><th>Como funciona</th><th className="r">Valor</th></tr></thead>
              <tbody>
                <tr><td><b>Vídeo UGC</b></td><td>1 vídeo vertical, gravado e editado, com 1 gancho</td><td className="r"><b>{brl(FR_TRADICIONAL.video)}</b></td></tr>
                <tr><td><b>Gancho extra</b></td><td>Outra abertura pro mesmo vídeo, pra testar no anúncio</td><td className="r"><b>{brl(FR_TRADICIONAL.gancho)}</b></td></tr>
                <tr><td><b>Uso em anúncio</b></td><td>{FR_TRADICIONAL.usoInicial} de mídia paga, contados a partir da veiculação</td><td className="r">Incluso</td></tr>
                <tr><td><b>Extensão</b></td><td>Cada 3 meses a mais de anúncio</td><td className="r">+40%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="fx-exemplo">
            <b>Exemplo</b>
            <span>2 vídeos com 3 ganchos cada = 2 vídeos ({brl(2 * FR_TRADICIONAL.video)}) + 4 ganchos extras ({brl(4 * FR_TRADICIONAL.gancho)}) = <b>{brl(2 * FR_TRADICIONAL.video + 4 * FR_TRADICIONAL.gancho)}</b>, com 6 versões pra testar.</span>
          </div>
        </div>
      </section>

      {/* 02 PRESENCIAL */}
      <section id="presencial" className="fx-sec alt">
        <div className="fx-wrap">
          <Sec n="02" t="UGC presencial"><p className="fx-sub">Creators da cidade gravando no evento, com direção no local. Valores por evento, os mesmos da proposta de eventos.</p></Sec>
          <div className="fx-tab-wrap">
            <table className="fx-tab fx-comp">
              <thead>
                <tr><th>Item</th>{FR_PRESENCIAL.map((p) => <th key={p.id} className={`c ${p.destaque ? "dest" : ""}`}>{p.nome}{p.destaque && <small>mais pedido</small>}</th>)}</tr>
              </thead>
              <tbody>
                <tr><td>Creators</td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c">{p.creators}</td>)}</tr>
                <tr><td>Vídeos</td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c">{p.conteudos}</td>)}</tr>
                <tr><td>Dias de evento</td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c">{p.dias}</td>)}</tr>
                <tr><td>Casting local e roteiro</td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c"><Sim v /></td>)}</tr>
                <tr><td>Captação de stories</td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c"><Sim v={p.stories} /></td>)}</tr>
                <tr><td>Várias marcas no mesmo evento</td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c"><Sim v={p.variasMarcas} /></td>)}</tr>
                <tr><td>Uso em anúncio</td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c">{p.anuncio}</td>)}</tr>
                <tr className="tot"><td>Investimento <small>a partir de</small></td>{FR_PRESENCIAL.map((p) => <td key={p.id} className="c">{brl(p.preco)}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <div className="fx-tab-wrap mt">
            <table className="fx-tab">
              <thead><tr><th>Adicional</th><th>Como funciona</th><th className="r">Valor</th></tr></thead>
              <tbody>
                <tr><td><b>Stories no perfil da creator</b></td><td>Por creator, por dia de evento</td><td className="r"><b>{brl(FR_STORIES)}</b></td></tr>
                <tr><td><b>Mais tempo de anúncio</b></td><td>Cada 3 meses a mais</td><td className="r">+40% do pacote</td></tr>
                <tr><td><b>Dia extra e deslocamento</b></td><td>Evento fora de São Paulo ou com mais dias</td><td className="r">Sob consulta</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 03 SIMULADOR */}
      <section id="simulador" className="fx-sec">
        <div className="fx-wrap">
          <Sec n="03" t="Simulador"><p className="fx-sub">Coloque a quantidade de cada item. O total atualiza na hora. O botão “Copiar pra planilha” cola direto no Excel ou no Google Sheets.</p></Sec>
          <div className="fx-tab-wrap">
            <table className="fx-tab fx-sim">
              <thead><tr><th>Item</th><th className="r">Valor unitário</th><th className="c">Quantidade</th><th className="r">Subtotal</th></tr></thead>
              <tbody>
                {(["Tradicional", "Presencial"] as const).map((g) => (
                  <FragmentGrupo key={g} g={g}>
                    {calc.rows.filter((r) => r.grupo === g).map((r) => (
                      <tr key={r.id} className={r.q ? "" : "zero"}>
                        <td><b>{r.item}</b><small>{r.unidade}</small></td>
                        <td className="r">{brl(r.valor)}</td>
                        <td className="c">
                          <div className="fx-step">
                            <button type="button" aria-label={`menos ${r.item}`} onClick={() => muda(r.id, -1)}><Minus className="w-3.5 h-3.5" /></button>
                            <input inputMode="numeric" aria-label={`quantidade ${r.item}`} value={r.q}
                              onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, "") || "0", 10); setQtd((q) => ({ ...q, [r.id]: Math.min(999, n) })); }} />
                            <button type="button" aria-label={`mais ${r.item}`} onClick={() => muda(r.id, 1)}><Plus className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                        <td className="r"><b>{r.q ? brl(r.sub) : "—"}</b></td>
                      </tr>
                    ))}
                  </FragmentGrupo>
                ))}
                <tr className="sub"><td colSpan={3}>Subtotal</td><td className="r">{brl(calc.subtotal)}</td></tr>
                <tr>
                  <td><b>Extensão de anúncio</b><small>+40% a cada 3 meses extras · não vale pros stories</small></td>
                  <td className="r">+40%</td>
                  <td className="c">
                    <select value={ext} onChange={(e) => setExt(Number(e.target.value))} aria-label="meses extras de anúncio">
                      <option value={0}>Sem extensão</option>
                      <option value={1}>+3 meses</option>
                      <option value={2}>+6 meses</option>
                      <option value={3}>+9 meses</option>
                    </select>
                  </td>
                  <td className="r"><b>{ext ? brl(calc.extensao) : "—"}</b></td>
                </tr>
              </tbody>
              <tfoot>
                <tr><td colSpan={3}>Total previsto</td><td className="r font-display">{brl(calc.total)}</td></tr>
              </tfoot>
            </table>
          </div>
          <div className="fx-acoes">
            <button type="button" className="fx-btn teal" onClick={copiar} data-track="francal_copiar_planilha">{copiado ? <><Check className="w-4 h-4" /> Copiado</> : <><Copy className="w-4 h-4" /> Copiar pra planilha</>}</button>
            <button type="button" className="fx-btn linha" onClick={() => window.print()} data-track="francal_imprimir"><Printer className="w-4 h-4" /> Salvar em PDF</button>
            <a href={zap} target="_blank" rel="noopener" className="fx-link" data-track="francal_enviar_simulacao">Mandar a simulação pra Lara →</a>
          </div>
          <p className="fx-nota">Tradicional {brl(calc.tradicional)} · Presencial {brl(calc.presencial)}. No presencial os valores são “a partir de”: o final depende da cidade, dos dias e do deslocamento.</p>
        </div>
      </section>

      {/* 04 INCLUSO + GLOSSÁRIO */}
      <section id="incluso" className="fx-sec alt">
        <div className="fx-wrap fx-duas">
          <div>
            <Sec n="04" t="Incluso em tudo"><p className="fx-sub">Vale pros dois formatos, sem custo extra.</p></Sec>
            <ul className="fx-lista">{FR_INCLUSO.map((x) => <li key={x}><Check className="w-4 h-4" />{x}</li>)}</ul>
          </div>
          <div>
            <Sec n="05" t="Como ler a tabela"><p className="fx-sub">O que cada termo quer dizer.</p></Sec>
            <dl className="fx-glos">{FR_GLOSSARIO.map((g) => <div key={g.t}><dt>{g.t}</dt><dd>{g.d}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <footer className="fx-rod">
        <div className="fx-wrap fx-rod-in">
          <div><span className="fx-logo font-display">LARA DAM.</span><small>UGC e creators · ugc.laradam.com</small></div>
          <a href={zap} target="_blank" rel="noopener" className="fx-btn claro" data-track="francal_rodape_whatsapp">Falar com a Lara no WhatsApp</a>
        </div>
      </footer>
    </div>
  );
}

function FragmentGrupo({ g, children }: { g: string; children: React.ReactNode }) {
  return (
    <>
      <tr className="grp"><td colSpan={4}>UGC {g.toLowerCase()}</td></tr>
      {children}
    </>
  );
}
