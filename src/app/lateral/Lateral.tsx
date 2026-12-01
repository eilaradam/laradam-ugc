"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Item = {
  id: string;
  nome: string;
  cliente: string | null;
  status: string;
  tipo: "roteiro" | "conteudo" | "postar" | "espera_roteiro" | "espera_video";
  prazo: string | null;
  desde: string | null;
  valor: number | null;
  destaque: boolean | null;
  observacoes: string | null;
  roteiro_url: string | null;
};
type Tarefa = { id: string; texto: string; feito: boolean };

// Paleta da Lara: fundo cinza clarinho neutro (o bege puxava pro rosa), terracota de ação, cartões brancos e etiquetas pastel.
const CSS = `
.lat{--bg:light-dark(#F4F3EF,#18181a);--card:light-dark(#ffffff,#232326);--ink:light-dark(#1B1B1B,#f1f1f2);--mute:light-dark(#68686b,#a9a9ad);--line:light-dark(#ECEAE5,#343438);--soft:light-dark(#F3F2EE,#2c2c30);
--acao:light-dark(#C8441A,#f08a5d);--acao-forte:light-dark(#A3360F,#f6a380);--acao-leve:light-dark(#FFE9DC,#4a2a1c);--ok:light-dark(#2f7d4f,#7fd0a0);--ok-leve:light-dark(#E4F3E8,#213a2b);
--sombra:0 1px 2px rgba(20,20,20,.04),0 6px 18px rgba(20,20,20,.05);
color-scheme:light dark;min-height:100vh;background:var(--bg);color:var(--ink);font-family:var(--lat-corpo),system-ui,sans-serif;font-size:15px;line-height:1.45;padding:22px 14px 56px;cursor:auto}
.lat *{box-sizing:border-box;min-width:0}
.lat .band{max-width:540px;margin:0 auto}
.lat .data{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--acao);margin:0}
.lat h1{font-family:var(--lat-titulo),system-ui,sans-serif;font-size:30px;line-height:1.08;letter-spacing:-.025em;margin:4px 0 0;font-weight:800;text-wrap:balance}
.lat .resumo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:16px}
.lat .num{background:var(--card);border-radius:16px;padding:12px 10px;box-shadow:var(--sombra)}
.lat .num b{display:block;font-family:var(--lat-titulo),system-ui,sans-serif;font-size:24px;line-height:1;font-weight:800;font-variant-numeric:tabular-nums}
.lat .num span{display:block;font-size:12px;color:var(--mute);margin-top:4px;line-height:1.2}
.lat .num.q b{color:var(--acao)}
.lat .grana{margin:10px 2px 0;font-size:13px;color:var(--mute)}
.lat .grana b{color:var(--ok);font-weight:700;font-variant-numeric:tabular-nums}
.lat h2{font-family:var(--lat-titulo),system-ui,sans-serif;font-size:18px;margin:30px 2px 10px;letter-spacing:-.015em;font-weight:800;display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.lat h2 small{font-family:var(--lat-corpo),system-ui,sans-serif;font-size:12px;font-weight:500;color:var(--mute);letter-spacing:0}
.lat h3{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);margin:16px 4px 8px}
.lat h3.q{color:var(--acao)}
.lat ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.lat .caixa{background:var(--card);border-radius:20px;box-shadow:var(--sombra);padding:10px}
.lat .novo{display:flex;gap:8px;align-items:center;background:var(--soft);border-radius:999px;padding:4px 4px 4px 16px}
.lat .novo:focus-within{outline:2px solid var(--acao);outline-offset:1px}
.lat .novo input{flex:1;font:inherit;color:var(--ink);background:transparent;border:0;outline:0;padding:8px 0}
.lat .novo input::placeholder{color:var(--mute)}
.lat .mais{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:36px;height:36px;border-radius:50%;background:var(--acao);color:#fff;display:grid;place-items:center;font-size:22px;line-height:1;transition:transform .15s ease,background .15s ease}
.lat .mais:hover{background:var(--acao-forte)}
.lat .mais:active{transform:scale(.92)}
.lat .mais:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.lat .lista{margin-top:4px}
.lat .t{display:grid;grid-template-columns:30px minmax(0,1fr) 30px;gap:10px;align-items:center;padding:9px 6px;border-bottom:1px solid var(--line);animation:lat-sobe .25s ease both}
.lat .t:last-child{border-bottom:0}
.lat .chk{all:unset;box-sizing:border-box;cursor:pointer;width:26px;height:26px;border-radius:50%;border:2px solid light-dark(#D9D6CF,#55555a);display:grid;place-items:center;font-size:14px;font-weight:800;color:transparent;transition:background .15s ease,border-color .15s ease,transform .15s ease}
.lat .chk:hover{border-color:var(--acao)}
.lat .chk:active{transform:scale(.88)}
.lat .chk:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.lat .t.feito .chk{background:var(--acao);border-color:var(--acao);color:#fff}
.lat .t.feito .tx{color:var(--mute);text-decoration:line-through}
.lat .tx{overflow-wrap:anywhere}
.lat .x{all:unset;cursor:pointer;width:30px;height:30px;display:grid;place-items:center;color:var(--mute);border-radius:50%;font-size:18px;opacity:.55;transition:opacity .15s ease,background .15s ease}
.lat .x:hover{opacity:1;background:var(--acao-leve);color:var(--acao-forte)}
.lat .x:focus-visible{outline:2px solid var(--ink);opacity:1}
.lat .vazio{color:var(--mute);font-size:14px;margin:10px 8px 6px}
.lat .v{background:var(--card);border-radius:18px;box-shadow:var(--sombra);overflow:hidden;animation:lat-sobe .3s ease both}
.lat .row{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr) 14px;gap:12px;align-items:center;width:100%;padding:12px}
.lat .row:focus-visible{outline:2px solid var(--acao);outline-offset:-2px;border-radius:18px}
.lat .bola{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-family:var(--lat-titulo),system-ui,sans-serif;font-weight:800;font-size:16px;background:var(--b);color:var(--f);overflow:hidden}
.lat .bola.logo{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}
.lat .bola img{width:100%;height:100%;object-fit:contain;display:block}
.lat .marca{font-weight:700;font-size:15px;line-height:1.25;overflow-wrap:anywhere}
.lat .tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
.lat .tag{font-size:12px;font-weight:500;border-radius:999px;padding:2px 9px;background:var(--soft);color:var(--mute);white-space:nowrap}
.lat .tag.urg{background:var(--acao-leve);color:var(--acao-forte);font-weight:700}
.lat .tag.hoje{background:var(--acao);color:#fff;font-weight:700}
.lat .tag.din{background:var(--ok-leve);color:var(--ok);font-weight:700}
.lat .seta{color:var(--mute);font-size:16px;transition:transform .2s ease}
.lat .row[aria-expanded=true] .seta{transform:rotate(90deg)}
.lat .det{padding:2px 14px 14px 64px;font-size:14px}
.lat .det p{margin:0 0 8px;color:var(--mute);white-space:pre-line;overflow-wrap:anywhere}
.lat .det a{display:inline-block;font-weight:700;color:var(--acao);margin-bottom:12px;text-decoration:none}
.lat .det a:hover{text-decoration:underline}
.lat .acoes{display:flex;flex-wrap:wrap;gap:8px}
.lat .btn{all:unset;box-sizing:border-box;cursor:pointer;font-weight:700;font-size:14px;border-radius:999px;padding:9px 16px;background:var(--acao);color:#fff;transition:background .15s ease,transform .15s ease}
.lat .btn:hover{background:var(--acao-forte)}
.lat .btn:active{transform:scale(.97)}
.lat .btn.leve{background:var(--soft);color:var(--mute)}
.lat .btn:disabled{opacity:.5;cursor:default}
.lat .btn:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.lat details{margin-top:14px}
.lat details summary{cursor:pointer;font-weight:700;font-size:13px;color:var(--mute);padding:4px 6px;border-radius:8px}
.lat details summary:focus-visible{outline:2px solid var(--acao)}
.lat details ol{margin-top:8px}
.lat .link{all:unset;cursor:pointer;font-size:12px;font-weight:500;color:var(--mute);text-decoration:underline;margin:6px 8px}
.lat .sync{font-size:12px;color:var(--mute);margin:26px 4px 0;min-height:18px;text-align:center}
.lat.mini{padding:14px 10px 40px}
.lat.mini .band{zoom:.84}
@keyframes lat-sobe{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lat *{animation:none!important;transition:none!important}}
@media (max-width:300px){.lat .resumo{grid-template-columns:1fr 1fr}.lat .det{padding-left:14px}}
`;

const hojeSP = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
const dias = (de: string, ate: string) => Math.round((Date.parse(ate + "T12:00:00Z") - Date.parse(de + "T12:00:00Z")) / 864e5);
const diaMes = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
const reais = (n: number) => "R$ " + Math.round(n).toLocaleString("pt-BR");
const tom = (nome: string) => {
  let h = 0;
  for (const ch of nome) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
};
// Logo de cada marca (arquivos em /public/logos). A regra procura no nome da entrega, sem acento e em minúsculas.
// Marca nova: salva o logo em public/logos/<nome>.png e acrescenta uma linha aqui. Sem logo, fica a inicial.
const LOGOS: [RegExp, string][] = [
  [/acao da cidadania|contra (a )?fome/, "acao-da-cidadania"], [/andorinha/, "andorinha"], [/\barq\b/, "arq"],
  [/bradesco/, "bradesco"], [/brussels/, "brussels"], [/descorcha/, "descorcha"], [/\beos\b/, "eos"],
  [/hinoter/, "hinoter"], [/hoomy/, "hoomy"], [/infinite ?pay/, "infinitepay"], [/i ?wanna ?sleep/, "iwannasleep"],
  [/meta one/, "meta-one"], [/\bolx\b/, "olx"], [/opera air/, "opera"], [/pollo/, "pollo"],
  [/shopping dos lustres/, "shopping-dos-lustres"], [/vb camisetas/, "vb-camisetas"], [/voice cursor/, "voice-cursor"], [/zap imoveis/, "zap"],
  [/brinox/, "brinox"], [/pharmapele/, "pharmapele"], [/chico rei/, "chico-rei"], [/avora/, "avora"],
  [/caixa tomada/, "caixa-tomada"], [/sleepo/, "sleepo"], [/escola da nuvem/, "escola-da-nuvem"],
];
const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const logoDe = (nome: string) => {
  const n = semAcento(nome);
  return LOGOS.find(([re]) => re.test(n))?.[1] ?? null;
};
const inicial = (nome: string) => (nome.replace(/[^\p{L}\p{N}]/gu, "")[0] ?? "•").toUpperCase();
const NOME_TIPO: Record<string, string> = { roteiro: "Roteiro", conteudo: "Vídeo", postar: "Postar", espera_roteiro: "Aprov. roteiro", espera_video: "Aprov. vídeo" };
const BOTAO: Record<string, string> = { roteiro: "✓ Entreguei o roteiro", conteudo: "✓ Entreguei o vídeo", postar: "✓ Postei", espera_roteiro: "✓ Marca aprovou o roteiro", espera_video: "✓ Marca aprovou o vídeo" };

function lerChave(): string {
  const daUrl = new URLSearchParams(window.location.search).get("k");
  try {
    if (daUrl) localStorage.setItem("rotina_k", daUrl);
    return daUrl ?? localStorage.getItem("rotina_k") ?? "";
  } catch {
    return daUrl ?? "";
  }
}

export default function Lateral() {
  const [chave, setChave] = useState("");
  const [itens, setItens] = useState<Item[] | null>(null);
  const [tarefas, setTarefas] = useState<Tarefa[] | null>(null);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const [aberto, setAberto] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [texto, setTexto] = useState("");
  const [agora, setAgora] = useState<{ oi: string; data: string } | null>(null);
  const [mini, setMini] = useState(false);
  const [semLogo, setSemLogo] = useState<Record<string, true>>({});
  const gravando = useRef(0);
  const mudancas = useRef(0);

  const carregar = useCallback(async (k: string) => {
    const antes = mudancas.current;
    try {
      const q = `?k=${encodeURIComponent(k)}`;
      const [e, t] = await Promise.all([fetch(`/api/entregas${q}`), fetch(`/api/lateral${q}`)]);
      if (e.status === 401 || t.status === 401) return setErro("Link sem a chave certa. Abre pelo link que o Claude te mandou.");
      if (!e.ok || !t.ok) return setAviso("Não consegui atualizar agora. Tento de novo sozinho.");
      setItens((await e.json()).itens);
      // não passa por cima do que ela mexeu enquanto essa leitura estava a caminho
      const lista = (await t.json()).tarefas;
      if (gravando.current === 0 && mudancas.current === antes) setTarefas(lista);
      setErro("");
      setAviso("Salvo online: aparece igual no admin e no celular.");
    } catch {
      setAviso("Sem internet agora. Tento de novo sozinho.");
    }
  }, []);

  useEffect(() => {
    const relogioTexto = () => {
      const d = new Date();
      const h = Number(d.toLocaleString("en-US", { timeZone: "America/Sao_Paulo", hour: "numeric", hour12: false })) % 24;
      setAgora({
        oi: h < 5 ? "Boa noite" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite",
        data: d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "long", day: "numeric", month: "long" }),
      });
    };
    const k = lerChave();
    // a chave e a hora vêm do navegador, não do servidor
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChave(k);
    // dentro da lateral do navegador (extensão) o painel fica menorzinho; no celular e na aba, tamanho normal
    setMini(window.self !== window.top);
    relogioTexto();
    if (!k) return setErro("Link sem a chave certa. Abre pelo link que o Claude te mandou.");
    carregar(k);
    const aoVoltar = () => {
      if (document.visibilityState !== "visible") return;
      relogioTexto();
      carregar(k);
    };
    document.addEventListener("visibilitychange", aoVoltar);
    window.addEventListener("focus", aoVoltar);
    const relogio = setInterval(aoVoltar, 60_000);
    return () => {
      document.removeEventListener("visibilitychange", aoVoltar);
      window.removeEventListener("focus", aoVoltar);
      clearInterval(relogio);
    };
  }, [carregar]);

  const avancar = async (id: string) => {
    setSalvando(true);
    const r = await fetch(`/api/entregas?k=${encodeURIComponent(chave)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, acao: "avancar" }),
    }).catch(() => null);
    if (!r?.ok) setAviso("Não salvou. Tenta de novo.");
    setAberto(null);
    await carregar(chave);
    setSalvando(false);
  };

  const salvarTarefas = async (nova: Tarefa[]) => {
    setTarefas(nova);
    mudancas.current += 1;
    gravando.current += 1;
    const r = await fetch(`/api/lateral?k=${encodeURIComponent(chave)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tarefas: nova }),
    }).catch(() => null);
    gravando.current -= 1;
    setAviso(r?.ok ? "Salvo online: aparece igual no admin e no celular." : "Não salvou. Confere a internet e tenta de novo.");
  };

  const adicionar = (ev: React.FormEvent) => {
    ev.preventDefault();
    const t = texto.trim();
    if (!t || !tarefas) return;
    setTexto("");
    salvarTarefas([{ id: crypto.randomUUID(), texto: t.slice(0, 200), feito: false }, ...tarefas]);
  };

  const hoje = hojeSP();
  const g = useMemo(() => {
    const xs = itens ?? [];
    const porPrazo = (a: Item, b: Item) => (a.prazo ?? "9999").localeCompare(b.prazo ?? "9999");
    const fazer = xs.filter((x) => !x.tipo.startsWith("espera")).sort(porPrazo);
    return {
      fazer,
      atrasadas: fazer.filter((x) => x.prazo && x.prazo < hoje),
      hoje: fazer.filter((x) => x.prazo === hoje),
      proximas: fazer.filter((x) => !x.prazo || x.prazo > hoje),
      esperando: xs.filter((x) => x.tipo.startsWith("espera")).sort((a, b) => (a.desde ?? "").localeCompare(b.desde ?? "")),
      emAberto: fazer.reduce((s, x) => s + (x.valor ?? 0), 0),
    };
  }, [itens, hoje]);
  const abertas = (tarefas ?? []).filter((t) => !t.feito);
  const feitas = (tarefas ?? []).filter((t) => t.feito);

  const cartao = (x: Item) => {
    const espera = x.tipo.startsWith("espera");
    const n = x.prazo ? dias(hoje, x.prazo) : null;
    const nome = x.nome.replace(/\s+/g, " ").trim();
    const h = tom(x.cliente || nome);
    const logo = logoDe(nome);
    const comLogo = !!logo && !semLogo[logo];
    return (
      <li key={x.id} className="v">
        <button type="button" className="row" aria-expanded={aberto === x.id} onClick={() => setAberto(aberto === x.id ? null : x.id)}>
          <span className={comLogo ? "bola logo" : "bola"} aria-hidden="true" style={{ ["--b" as string]: `light-dark(hsl(${h} 70% 91%),hsl(${h} 30% 26%))`, ["--f" as string]: `light-dark(hsl(${h} 45% 32%),hsl(${h} 60% 84%))` }}>
            {comLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/logos/${logo}.png`} alt="" loading="lazy" onError={() => setSemLogo((o) => ({ ...o, [logo!]: true }))} />
            ) : x.destaque ? "★" : inicial(nome)}
          </span>
          <span>
            <span className="marca" style={{ display: "block" }}>{nome}</span>
            <span className="tags">
              <span className="tag">{x.status === "gravacao" ? "Gravar" : x.status === "edicao" ? "Editar" : NOME_TIPO[x.tipo]}</span>
              {!espera && x.prazo && n !== null && (
                <span className={`tag${n < 0 ? " urg" : n === 0 ? " hoje" : ""}`}>
                  {n === 0 ? "hoje" : n < 0 ? `era ${diaMes(x.prazo)}` : diaMes(x.prazo)}
                </span>
              )}
              {!espera && !x.prazo && <span className="tag">sem prazo</span>}
              {espera && x.desde && <span className="tag">há {Math.max(0, dias(x.desde, hoje))} d</span>}
              {!!x.valor && <span className="tag din">{reais(x.valor)}</span>}
            </span>
          </span>
          <span className="seta" aria-hidden="true">›</span>
        </button>
        {aberto === x.id && (
          <div className="det">
            {x.cliente && <p>{x.cliente}</p>}
            {x.observacoes && <p>{x.observacoes}</p>}
            {x.roteiro_url && <a href={x.roteiro_url} target="_blank" rel="noreferrer">Abrir o roteiro →</a>}
            <div className="acoes">
              <button type="button" className="btn" disabled={salvando} onClick={() => avancar(x.id)}>{BOTAO[x.tipo]}</button>
              <button type="button" className="btn leve" onClick={() => setAberto(null)}>Fechar</button>
            </div>
          </div>
        )}
      </li>
    );
  };

  const grupo = (nome: string, xs: Item[], quente = false) =>
    xs.length > 0 && (
      <>
        <h3 className={quente ? "q" : ""}>{nome} · {xs.length}</h3>
        <ol>{xs.map(cartao)}</ol>
      </>
    );

  const linha = (t: Tarefa) => (
    <div key={t.id} className={`t${t.feito ? " feito" : ""}`}>
      <button type="button" className="chk" aria-pressed={t.feito} aria-label={t.feito ? `Desmarcar: ${t.texto}` : `Marcar como feito: ${t.texto}`}
        onClick={() => salvarTarefas((tarefas ?? []).map((o) => (o.id === t.id ? { ...o, feito: !o.feito } : o)))}>✓</button>
      <span className="tx">{t.texto}</span>
      <button type="button" className="x" aria-label={`Apagar: ${t.texto}`} onClick={() => salvarTarefas((tarefas ?? []).filter((o) => o.id !== t.id))}>×</button>
    </div>
  );

  return (
    <main className={mini ? "lat mini" : "lat"}>
      <style>{CSS}</style>
      <div className="band">
        <p className="data">{agora?.data ?? " "}</p>
        <h1>{agora ? `${agora.oi}, Lara` : "Meu dia"}</h1>

        {erro && <p className="vazio" style={{ marginTop: 18 }}>{erro}</p>}
        {!erro && !itens && <p className="vazio" style={{ marginTop: 18 }}>Carregando…</p>}

        {!erro && itens && (
          <>
            <div className="resumo">
              <div className="num"><b>{g.fazer.length}</b><span>pra entregar</span></div>
              <div className={`num${g.atrasadas.length ? " q" : ""}`}><b>{g.atrasadas.length}</b><span>atrasadas</span></div>
              <div className="num"><b>{g.esperando.length}</b><span>com a marca</span></div>
            </div>
            {g.emAberto > 0 && <p className="grana"><b>{reais(g.emAberto)}</b> esperando você entregar</p>}
          </>
        )}

        {!erro && tarefas && (
          <>
            <h2>Coisas pra fazer <small>{abertas.length ? `${abertas.length} ${abertas.length === 1 ? "aberta" : "abertas"}` : ""}</small></h2>
            <div className="caixa">
              <form className="novo" onSubmit={adicionar}>
                <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="O que você precisa fazer?" aria-label="Nova coisa pra fazer" maxLength={200} />
                <button type="submit" className="mais" aria-label="Adicionar">+</button>
              </form>
              {abertas.length === 0 && <p className="vazio">{feitas.length ? "Tudo feito por hoje ✨" : "Nada anotado ainda."}</p>}
              {abertas.length > 0 && <div className="lista">{abertas.map(linha)}</div>}
              {feitas.length > 0 && (
                <details>
                  <summary>Feitas · {feitas.length}</summary>
                  <div className="lista">{feitas.map(linha)}</div>
                  <button type="button" className="link" onClick={() => salvarTarefas(abertas)}>Apagar as feitas</button>
                </details>
              )}
            </div>
          </>
        )}

        {!erro && itens && (
          <>
            <h2>Pra entregar <small>{g.fazer.length ? "toque pra abrir" : ""}</small></h2>
            {g.fazer.length === 0 && <p className="vazio">Tudo entregue por aqui ✨</p>}
            {grupo("Atrasadas", g.atrasadas, true)}
            {grupo("Hoje", g.hoje)}
            {grupo("Próximas", g.proximas)}
            {g.esperando.length > 0 && (
              <details>
                <summary>Com a marca, esperando aprovação · {g.esperando.length}</summary>
                <ol>{g.esperando.map(cartao)}</ol>
              </details>
            )}
          </>
        )}

        <p className="sync" role="status">{!erro && aviso}</p>
      </div>
    </main>
  );
}
