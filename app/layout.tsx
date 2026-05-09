import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// 1. Importamos tus piezas
import ProviderTrivia from "./providers/TriviaProvider";
import PuntajeHeader from "./components/PuntajeHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trivia CEUTEC",
  description: "Ejercicio de Trivia con Contexto",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-900 text-white">
        {/* 2. Envolvemos TODO con el Provider */}
        <ProviderTrivia>
          {/* 3. Ponemos el Header arriba */}
          <PuntajeHeader />
          
          {/* 4. El contenido de la página va aquí adentro */}
          <main className="flex-grow">
            {children}
          </main>
        </ProviderTrivia>
      </body>
    </html>
  );
}