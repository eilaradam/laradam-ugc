import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, DM_Sans } from "next/font/google";
import Lateral from "./Lateral";

// Painel estreito pra ficar fixo na lateral do navegador (Opera Air): vídeos pra entregar,
// vindos do admin, e um checklist de coisas pra fazer. Privado (mesma chave da rotina) e fora do Google.
export const metadata: Metadata = {
  title: "Meu dia · Lara Dam",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const titulo = Be_Vietnam_Pro({ subsets: ["latin"], weight: ["700", "800"], variable: "--lat-titulo" });
const corpo = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--lat-corpo" });

export default function Page() {
  return (
    <div className={`${titulo.variable} ${corpo.variable}`}>
      <Lateral />
    </div>
  );
}
