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

      <h2 className={S}>5. Seus direitos (LGPD)</h2>
      <p className="mt-2">
        Você pode pedir acesso, correção ou exclusão dos seus dados e revogar o consentimento a qualquer momento pelo
        e-mail abaixo.
      </p>

      <h2 className={S}>6. Contato</h2>
      <p className="mt-2">laradam.ugc@gmail.com</p>
    </main>
  );
}
