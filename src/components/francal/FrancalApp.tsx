"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { FR_PRESENCIAL, FR_TRADICIONAL, FR_WHATS_NUM } from "@/data/francal";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function Step({ v, set, label }: { v: number; set: (n: number) => void; label: string }) {
  return (
    <div className="fx-step">
      <button type="button" aria-label={`menos ${label}`} onClick={() => set(Math.max(0, v - 1))}><Minus className="w-4 h-4" /></button>
      <b>{v}</b>
      <button type="button" aria-label={`mais ${label}`} onClick={() => set(Math.min(999, v + 1))}><Plus className="w-4 h-4" /></button>
    </div>
  );
}

export default function FrancalApp() {
  const [videos, setVideos] = useState(2);
  const [ganchos, setGanchos] = useState(4);
  const [pacote, setPacote] = useState(FR_PRESENCIAL[0].id);
  const [eventos, setEventos] = useState(1);

  const pac = FR_PRESENCIAL.find((p) => p.id === pacote)!;
  const tTrad = videos * FR_TRADICIONAL.video + ganchos * FR_TRADICIONAL.gancho;
  const tPres = eventos * pac.preco;
  const total = tTrad + tPres;

  const resumo = `Oi Lara! Fiz a conta na página da Francal:\n\n• UGC tradicional: ${videos} vídeo(s) + ${ganchos} gancho(s) extra(s) = ${brl(tTrad)}\n• UGC presencial: ${eventos} evento(s) no pacote ${pac.nome} = ${brl(tPres)}\n\nTotal: ${brl(total)}`;
  const zap = `https://wa.me/${FR_WHATS_NUM}?text=${encodeURIComponent(resumo)}`;

  return (
    <div className="fx">
      <header className="fx-wrap fx-topo">
        <span className="fx-logo font-display">LARA DAM.</span>
        <span className="fx-para">Proposta para Francal · 2027</span>
      </header>

      <section className="fx-wrap fx-cab">
        <h1 className="font-display">Valores de UGC</h1>
        <p>Vídeos gravados por creators pros clientes de vocês. São dois jeitos de contratar:</p>
      </section>

      {/* DOIS CARTÕES */}
      <section className="fx-wrap fx-cards">
        <article className="fx-card">
          <span className="fx-k">Tradicional</span>
          <p className="fx-d">A creator recebe o produto e grava em casa.</p>
          <div className="fx-preco font-display">{brl(FR_TRADICIONAL.video)}</div>
          <span className="fx-por">por vídeo</span>
          <ul>
            <li><Check className="w-4 h-4" />Gancho extra: <b>{brl(FR_TRADICIONAL.gancho)}</b></li>
            <li><Check className="w-4 h-4" />{FR_TRADICIONAL.usoInicial} de anúncio inclusos</li>
          </ul>
        </article>

        <article className="fx-card escuro">
          <span className="fx-k">Presencial</span>
          <p className="fx-d">Creators gravam no stand ou na feira.</p>
          <div className="fx-preco font-display">{brl(FR_PRESENCIAL[0].preco)}</div>
          <span className="fx-por">por evento, a partir de</span>
          <table className="fx-mini">
            <tbody>
              {FR_PRESENCIAL.map((p) => (
                <tr key={p.id}><td>{p.creators} creators · {p.conteudos} vídeos</td><td>{brl(p.preco)}</td></tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>

      <p className="fx-wrap fx-incl">
        <b>Sempre incluso:</b> seleção das creators, roteiro, edição, 1 ajuste e uso sem prazo no site e nas redes.
      </p>

      {/* CONTA */}
      <section className="fx-conta-sec">
        <div className="fx-wrap">
          <h2 className="font-display">Faça a conta</h2>
          <div className="fx-conta">
            <div className="fx-linhas">
              <div className="fx-linha">
                <span>Vídeos tradicionais</span>
                <Step v={videos} set={setVideos} label="vídeos" />
              </div>
              <div className="fx-linha">
                <span>Ganchos extras</span>
                <Step v={ganchos} set={setGanchos} label="ganchos" />
              </div>
              <div className="fx-linha">
                <span>Eventos presenciais
                  <select value={pacote} onChange={(e) => setPacote(e.target.value)} aria-label="pacote presencial">
                    {FR_PRESENCIAL.map((p) => <option key={p.id} value={p.id}>{p.creators} creators · {brl(p.preco)}</option>)}
                  </select>
                </span>
                <Step v={eventos} set={setEventos} label="eventos" />
              </div>
            </div>
            <div className="fx-total">
              <span>Total</span>
              <div className="font-display">{brl(total)}</div>
              <a href={zap} target="_blank" rel="noopener" className="fx-btn" data-track="francal_enviar_simulacao">Enviar pra Lara</a>
            </div>
          </div>
          <p className="fx-obs">Mais tempo de anúncio: +40% a cada 3 meses. No presencial, evento fora de São Paulo ou com mais dias é sob consulta.</p>
        </div>
      </section>

      <footer className="fx-wrap fx-rod">
        <span>Lara Dam · ugc.laradam.com</span>
        <a href={`https://wa.me/${FR_WHATS_NUM}`} target="_blank" rel="noopener" data-track="francal_rodape_whatsapp">Falar no WhatsApp →</a>
      </footer>
    </div>
  );
}
