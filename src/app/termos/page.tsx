import type { Metadata } from "next";

// Termos de uso do app "Postagem Lara" (pedido pela auditoria da API do YouTube).
export const metadata: Metadata = { title: "Termos de uso · Postagem Lara", robots: { index: false } };

const S = "mt-8 text-lg font-bold";

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 text-[15.5px] leading-relaxed text-neutral-800">
      <h1 className="text-3xl font-extrabold tracking-tight">Termos de uso · Postagem Lara</h1>
      <p className="mt-2 text-sm text-neutral-500">Última atualização: 16 de dezembro de 2026</p>

      <h2 className={S}>1. O que é</h2>
      <p className="mt-2">
        &ldquo;Postagem Lara&rdquo; é uma ferramenta particular de Lara Damasceno que envia os vídeos que ela publica no
        próprio Instagram para o próprio canal dela no YouTube. Não é oferecida ao público e não tem outros usuários.
      </p>

      <h2 className={S}>2. YouTube</h2>
      <p className="mt-2">
        A ferramenta usa os Serviços de API do YouTube. Quem usa concorda com os{" "}
        <a className="underline" href="https://www.youtube.com/t/terms">Termos de Serviço do YouTube</a> e com a{" "}
        <a className="underline" href="https://policies.google.com/privacy">Política de Privacidade do Google</a>.
      </p>

      <h2 className={S}>3. Conteúdo</h2>
      <p className="mt-2">
        Só é enviado conteúdo original da própria Lara, que é a dona dos direitos. A ferramenta não baixa, copia nem
        publica conteúdo de outras pessoas e não altera nem apaga vídeos que já estão no canal.
      </p>

      <h2 className={S}>4. Dados</h2>
      <p className="mt-2">
        O tratamento de dados está descrito na <a className="underline" href="/privacidade">Política de Privacidade</a>.
        A autorização pode ser revogada a qualquer momento em{" "}
        <a className="underline" href="https://security.google.com/settings/security/permissions">
          security.google.com/settings/security/permissions
        </a>
        .
      </p>

      <h2 className={S}>5. Contato</h2>
      <p className="mt-2">laradam.ugc@gmail.com</p>

      <h2 className={S}>English</h2>
      <p className="mt-2">
        &ldquo;Postagem Lara&rdquo; is a private tool that uploads Lara Damasceno&rsquo;s own Instagram videos to her own
        YouTube channel. It has no other users. By using it you agree to the{" "}
        <a className="underline" href="https://www.youtube.com/t/terms">YouTube Terms of Service</a> and the{" "}
        <a className="underline" href="https://policies.google.com/privacy">Google Privacy Policy</a>. Only original
        content owned by Lara is uploaded. See the <a className="underline" href="/privacidade">Privacy Policy</a>.
      </p>
    </main>
  );
}
