import type { Metadata } from "next";

// Política de privacidade das automações da Lara (direct do Instagram e publicação automática
// no YouTube, TikTok e Pinterest). O Google e o TikTok pedem esta página no domínio dela.
export const metadata: Metadata = {
  title: "Política de Privacidade · Lara Dam",
  description: "Como as automações de @eilaradam usam os dados das plataformas.",
};

const S = "mt-8 text-lg font-bold";

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 text-[15.5px] leading-relaxed text-neutral-800">
      <h1 className="text-3xl font-extrabold tracking-tight">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-neutral-500">Última atualização: 16 de dezembro de 2026</p>
      <p className="mt-6">
        Esta política descreve como as automações operadas por Lara Damasceno (@eilaradam, Lara Dam LTDA) usam dados
        das plataformas Instagram, YouTube, TikTok e Pinterest.
      </p>

      <h2 className={S}>1. Publicação automática nas minhas próprias contas</h2>
      <p className="mt-2">
        O aplicativo &ldquo;Postagem Lara&rdquo; publica os conteúdos da própria Lara (vídeos, fotos e legendas já publicados
        no Instagram dela) nas contas dela no YouTube, TikTok e Pinterest. Ele só acessa as contas que a própria Lara
        conectou e autorizou, e só usa as permissões de publicar e ler as informações básicas do perfil. Os tokens de
        acesso ficam guardados com segurança e nunca são compartilhados. A autorização pode ser revogada a qualquer
        momento nas configurações de cada plataforma.
      </p>

      <h2 className={S}>2. Automação do direct do Instagram</h2>
      <p className="mt-2">
        Quando você comenta numa publicação ou manda mensagem para @eilaradam, podemos receber, pela API oficial do
        Instagram, seu nome de usuário, o identificador da conta, o conteúdo do comentário ou mensagem e se você segue o
        perfil. Usamos isso só para responder a interação que você começou, por exemplo enviando o link que você pediu.
        Não mandamos mensagem para quem não interagiu primeiro.
      </p>

      <h2 className={S}>3. Compartilhamento</h2>
      <p className="mt-2">Não vendemos nem compartilhamos dados com terceiros para marketing.</p>

      <h2 className={S}>4. Uso dos dados do Google</h2>
      <p className="mt-2">
        O uso e a transferência de informações recebidas das APIs do Google seguem a Política de Dados do Usuário dos
        Serviços de API do Google, incluindo os requisitos de uso limitado.
      </p>

      <h2 className={S} id="youtube">5. Serviços de API do YouTube</h2>
      <p className="mt-2">
        O &ldquo;Postagem Lara&rdquo; usa os Serviços de API do YouTube para enviar os vídeos da Lara ao canal dela no
        YouTube. Ao usar este aplicativo, você concorda com os{" "}
        <a className="underline" href="https://www.youtube.com/t/terms">Termos de Serviço do YouTube</a>. Os dados do
        Google também são tratados conforme a{" "}
        <a className="underline" href="https://policies.google.com/privacy">Política de Privacidade do Google</a>.
      </p>
      <ul className="mt-2 list-disc pl-5">
        <li>Dados acessados: nome do canal conectado e permissão para enviar vídeos (youtube.upload, youtube.readonly).</li>
        <li>Dados guardados: só o token de autorização do canal e o nome do canal, num banco privado que apenas o servidor lê. Não guardamos vídeos, comentários, estatísticas nem dados de espectadores.</li>
        <li>Uso: enviar ao YouTube os vídeos que a própria Lara já publicou no Instagram. Nada é compartilhado com terceiros.</li>
        <li>Cookies: este aplicativo não usa cookies nem coleta dados no aparelho de quem visita.</li>
        <li>
          Revogar e apagar: a autorização pode ser revogada a qualquer momento em{" "}
          <a className="underline" href="https://security.google.com/settings/security/permissions">
            security.google.com/settings/security/permissions
          </a>
          . Ao revogar, ou a pedido pelo e-mail abaixo, os dados guardados são apagados em até 7 dias.
        </li>
      </ul>

      <h2 className={S}>6. Seus direitos (LGPD)</h2>
      <p className="mt-2">
        Você pode pedir acesso, correção ou exclusão dos seus dados e revogar o consentimento a qualquer momento pelo
        e-mail abaixo.
      </p>

      <h2 className={S}>7. Contato</h2>
      <p className="mt-2">laradam.ugc@gmail.com</p>

      <h2 className={S} id="en">English summary</h2>
      <p className="mt-2">
        &ldquo;Postagem Lara&rdquo; is a private tool used only by Lara Damasceno to upload her own Instagram Reels to her own
        YouTube channel. It uses YouTube API Services; by using it you agree to the{" "}
        <a className="underline" href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>, and Google data is
        handled under the <a className="underline" href="https://policies.google.com/privacy">Google Privacy Policy</a>.
        It stores only the OAuth token and channel name of the connected channel, uses no cookies, and shares nothing
        with third parties. Access can be revoked at{" "}
        <a className="underline" href="https://security.google.com/settings/security/permissions">
          security.google.com/settings/security/permissions
        </a>
        ; stored data is deleted within 7 days after revocation or on request to laradam.ugc@gmail.com.
      </p>

      <p className="mt-10 text-sm text-neutral-500">
        <a className="underline" href="/postagem">Postagem Lara</a> · <a className="underline" href="/termos">Termos de uso</a>
      </p>
    </main>
  );
}
