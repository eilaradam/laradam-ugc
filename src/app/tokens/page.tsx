import type { Metadata, Viewport } from "next";
import Tokens from "./Tokens";

// Isca do Reels do assalto (17/12/2026): quem comenta TOKENS recebe este link no direct.
export const metadata: Metadata = {
  title: "1 bilhão de tokens no Muse · Lara Dam",
  description: "Meu código de convite do Muse: você e eu ganhamos 1 bilhão de tokens.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F6F4F0", width: "device-width", initialScale: 1 };

export default function Page() {
  return <Tokens />;
}
