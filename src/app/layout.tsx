import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "@/_css/globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-raw",
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body-raw",
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-raw",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "WDTL — Wave Data Transformation Language",
  description:
    "WDTL é uma DSL para construir pipelines de dados (ETL), distribuída como um único binário nativo — LOAD, FILTER, JOIN, GROUPBY e mais, em uma sintaxe que se lê de cima para baixo.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} 
    ${body.variable} ${mono.variable}`}
    data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
