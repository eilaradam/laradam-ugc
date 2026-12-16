import type { Metadata, Viewport } from "next";
import { Caveat } from "next/font/google";
import PortfolioVideos from "./PortfolioVideos";

// Isca do story "o jeito mais legal de subir +40 vídeos pro portfólio": o direct da automação
// PORTFÓLIO manda pra cá. Cadastro curto (lead na lista_espera), depois o prompt com o passo a passo.
const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Escolha os vídeos do portfólio em minutos · Lara Dam",
  description: "O prompt pronto pra colar no Claude e escolher, numa página só, os vídeos que vão pro seu portfólio.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#4A1526", width: "device-width", initialScale: 1 };

export default function Page() {
  return (
    <div className={caveat.variable}>
      <PortfolioVideos />
    </div>
  );
}
