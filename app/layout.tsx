import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geração IA — Prompts prontos pra quem quer usar IA hoje",
  description:
    "Repositório gratuito de prompts de IA organizados por nicho. Copia, ajusta e usa hoje. Sem código, sem cartão. Novos prompts toda semana.",
  icons: {
    icon: "/brand/favicon-16.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
