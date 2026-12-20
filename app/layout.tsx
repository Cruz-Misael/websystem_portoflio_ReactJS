import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Misael Cruz — Tech Lead de Dados, Automação e IA",
  description:
    "Lidero o time de Desenvolvimento e Inteligência da Sebratel. Casos reais, blog e vídeos sobre dados, automação e IA em produção.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        {/* Aplica o tema salvo antes da pintura, evitando flash de tema errado.
            Padrão: claro (só ativa escuro se o visitante escolheu). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}",
          }}
        />
      </head>
      <body className="bg-zinc-950 text-zinc-100 antialiased selection:bg-accent-500/30">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
