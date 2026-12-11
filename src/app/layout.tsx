import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import "./globals.scss";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  style: ["normal", "italic"],
});

const description =
  "Software sob medida, apps e automações com IA para startups e empresas. Você fala direto com os sócios que escrevem o seu código, e tudo fica no seu nome.";

export const metadata: Metadata = {
  title: "Forge Software | Software sob medida em Belo Horizonte",
  description,
  keywords: [
    "software house",
    "software sob medida",
    "desenvolvimento de aplicativos",
    "automação com IA",
    "consultoria em TI",
    "Belo Horizonte",
    "Forge Software",
  ],
  openGraph: {
    title: "Forge Software | Software sob medida em Belo Horizonte",
    description,
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
