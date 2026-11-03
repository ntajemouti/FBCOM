import type { Metadata } from "next";
import "./globals.css";
import Preloader from "@/components/layout/Preloader";

export const metadata: Metadata = {
  title: "FBCOM — Le plaisir de communiquer | Production & Communication",
  description: "Agence globale de communication, événementiel, aménagement de stands et production audiovisuelle & 3D au Maroc.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#060911] text-[#E2E8F0]">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
