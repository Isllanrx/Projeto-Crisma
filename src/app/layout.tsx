import type { Metadata } from "next";
import { Lora, Inter, Cinzel } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Crisma — Formação para a Confirmação",
  description: "Material de estudo para os catequizandos da Crisma. Acompanhe os 21 encontros de formação para o Sacramento da Confirmação.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${inter.variable} ${cinzel.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
