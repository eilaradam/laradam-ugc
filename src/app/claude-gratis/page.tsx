import type { Metadata, Viewport } from "next";
import ClaudeGratis from "./ClaudeGratis";

// Isca do carrossel "precisa pagar o Claude?" (18/12/2026): quem comenta CLAUDE recebe este link no direct.
export const metadata: Metadata = {
  title: "7 pedidos pro Claude grátis · Lara Dam",
  description: "Os 7 pedidos prontos que eu uso no Claude, pra copiar e colar no plano grátis.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F6F4F0", width: "device-width", initialScale: 1 };

export default function Page() {
  return <ClaudeGratis />;
}
