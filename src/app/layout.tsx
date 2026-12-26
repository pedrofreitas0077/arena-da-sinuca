import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Arena da Sinuca — Sinuca Online Multiplayer",
    template: "%s | Arena da Sinuca",
  },
  description:
    "A plataforma profissional de sinuca online multiplayer. Física realista, torneios, ranking nacional e carteira digital. Jogue com responsabilidade.",
  keywords: [
    "sinuca online",
    "bilhar multiplayer",
    "pool online",
    "torneio de sinuca",
    "arena da sinuca",
  ],
  authors: [{ name: "Arena da Sinuca" }],
  openGraph: {
    title: "Arena da Sinuca",
    description: "Sinuca online multiplayer com física realista e competições.",
    type: "website",
    locale: "pt_BR",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
