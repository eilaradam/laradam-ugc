import type { Metadata } from "next";
import Rio from "@/components/rio/Rio";

// Proposta pra hotéis, passeios e restaurantes do Rio (viagem de 29 a 31/01/2027).
// Fora do menu e fora do Google: a Lara manda o link direto, o mesmo pra todos.
export const metadata: Metadata = {
  title: "Lara Dam no Rio · 29 a 31 de janeiro",
  description: "Vídeo pronto pra anúncio + fotos do seu hotel, passeio ou restaurante no Rio.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Lara Dam no Rio · 29 a 31 de janeiro",
    description: "Vídeo pronto pra anúncio + fotos do seu hotel, passeio ou restaurante no Rio.",
  },
};

export default function RioPage() {
  return <Rio />;
}
