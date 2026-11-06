import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/context/SiteContext";
import AmbientInteractiveBackground from "@/components/ui/AmbientInteractiveBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FBCOM – Video Production, Événementiel & Communication",
  description: "FBCOM Sarl AU – Événementiel, Communication institutionnelle et Production audiovisuelle au Maroc. « Le plaisir de communiquer »",
  icons: {
    icon: "/logo-fbcom.png",
    shortcut: "/logo-fbcom.png",
    apple: "/logo-fbcom.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('fbcom_theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}var l=localStorage.getItem('fbcom_lang');if(l){document.documentElement.lang=l;}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-800 dark:bg-[#06080F] dark:text-slate-100 transition-colors duration-300 relative">
        <SiteProvider>
          <AmbientInteractiveBackground />
          <div className="relative z-10 flex-1 flex flex-col">
            {children}
          </div>
        </SiteProvider>
      </body>
    </html>
  );
}
