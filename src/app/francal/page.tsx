// Proposta + calculadora de creators pra Francal (Jackson, reunião de 18/11/2026).
import type { Metadata } from "next";
import FrancalApp from "@/components/francal/FrancalApp";

export const metadata: Metadata = {
  title: "Proposta Francal · Tabela de valores de UGC",
  description: "Tabela de valores de UGC tradicional e presencial, com simulador, pro planejamento de 2027.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <FrancalApp />;
}
