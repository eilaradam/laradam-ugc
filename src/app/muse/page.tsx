import type { Metadata, Viewport } from "next";
import Pedidos from "./Pedidos";

// Isca do carrossel "coisas que o Muse faz" (17/12/2026): quem comenta MUSE recebe este link no direct.
export const metadata: Metadata = {
  title: "Pedidos pro Muse · Lara Dam",
  description: "O pedido exato do óculos voando e mais ideias pra testar no Muse.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F6F4F0", width: "device-width", initialScale: 1 };

export default function Page() {
  return <Pedidos />;
}
