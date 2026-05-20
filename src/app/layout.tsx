import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Movie Management",
  description: "Browse and manage your movie library.",
};

const themeBootScript = `(function(){try{var t=localStorage.getItem('nf-theme');var d=document.documentElement;d.classList.remove('theme-dark','theme-light');d.classList.add('theme-'+(t==='light'?'light':'dark'));}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} theme-dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-[var(--nf-canvas)] text-[var(--nf-text)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
