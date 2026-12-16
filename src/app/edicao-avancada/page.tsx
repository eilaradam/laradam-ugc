import type { Metadata, Viewport } from "next";
import Ebook from "./Ebook";

// Ebook "Edição avançada: como eu gravo na sala e o vídeo parece de estúdio" (isca do reels do Higgsfield).
// Cadastro de 3 campos (lista_espera, interesse ebook-edicao-avancada) e depois o botão do PDF.
export const metadata: Metadata = {
  title: "Ebook Edição avançada · Lara Dam",
  description: "Como eu gravo na sala e o vídeo parece de estúdio: o passo a passo com IA.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F8F4EA", width: "device-width", initialScale: 1 };

export default function Page() {
  return <Ebook />;
}
