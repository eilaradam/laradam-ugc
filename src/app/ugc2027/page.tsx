import type { Metadata, Viewport } from "next";
import { Poppins, Courier_Prime } from "next/font/google";
import Checklist from "./Checklist";

// Checklist Glow up de creator UGC (isca do carrossel "UGC 2027"; o direct da automação UGC 2027 manda pra cá).
// Cadastro de 4 campos (lista_espera, interesse ugc-2027) e depois o checklist com os 15 itens.
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-poppins" });
const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier" });

export const metadata: Metadata = {
  title: "Checklist Glow up de creator UGC · 2027 · Lara Dam",
  description: "O passo a passo dos 15 itens do carrossel, com modelos prontos pra você aplicar hoje.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F4EDE1", width: "device-width", initialScale: 1 };

export default function Page() {
  return (
    <div className={`${poppins.variable} ${courier.variable}`}>
      <Checklist />
    </div>
  );
}
