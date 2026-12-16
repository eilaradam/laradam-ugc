import type { Metadata } from "next";

// Página inicial do app "Postagem Lara" (a auditoria da API do YouTube pede uma home com o link da política).
export const metadata: Metadata = { title: "Postagem Lara", robots: { index: false } };

function YouTubeMarca() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold text-neutral-900">
      <svg width="34" height="24" viewBox="0 0 34 24" aria-hidden="true">
        <rect width="34" height="24" rx="6" fill="#FF0000" />
        <path d="M13.5 7v10l9-5z" fill="#fff" />
      </svg>
      YouTube
    </span>
  );
}

export default function Page() {
  return (
    <main className="mx-auto flex min-h-[85vh] max-w-xl flex-col justify-center px-5 py-12 text-neutral-800">
      <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">Ferramenta particular</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Postagem Lara</h1>
      <p className="mt-4 text-lg leading-relaxed">
        Envia os Reels que eu publico no meu Instagram para o meu canal no YouTube, como Shorts. Só eu uso, só no meu
        canal.
      </p>

      <div className="mt-8 flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5">
        <span className="font-semibold">Instagram @eilaradam</span>
        <span aria-hidden="true">→</span>
        <YouTubeMarca />
      </div>

      <ol className="mt-8 list-decimal space-y-2 pl-5 leading-relaxed">
        <li>Conecto meu canal uma vez pelo login do Google.</li>
        <li>A cada 15 minutos, o servidor confere se publiquei um Reel novo no Instagram.</li>
        <li>O Reel novo vai para o meu canal do YouTube com o título e a legenda do post.</li>
      </ol>

      <p className="mt-6 text-sm text-neutral-600">
        Usa os Serviços de API do YouTube. Ao usar, você concorda com os{" "}
        <a className="underline" href="https://www.youtube.com/t/terms">Termos de Serviço do YouTube</a>.
      </p>

      <nav className="mt-10 flex gap-6 text-sm font-semibold">
        <a className="underline" href="/privacidade">Política de Privacidade</a>
        <a className="underline" href="/termos">Termos de uso</a>
      </nav>
    </main>
  );
}
