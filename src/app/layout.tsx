import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SiteGen AI - Gerador de Sites com Inteligência Artificial",
  description:
    "Crie sites profissionais em minutos usando IA. Landing pages, e-commerce e blogs responsivos com preço dinâmico a partir de R$50.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
