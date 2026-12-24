import type { Metadata } from "next";
import {
  Host_Grotesk,
  Playpen_Sans,
  Playwrite_US_Modern,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playpenSans = Playpen_Sans({
  variable: "--font-playpen-sans",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const playwrite = Playwrite_US_Modern({
  variable: "--font-playwrite",
  weight: ["400"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PawCare — Refuge & Adoption d'animaux",
  description:
    "Application de gestion et d'adoption responsable des animaux abandonnés. Offrez un foyer chaleureux à un compagnon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${hostGrotesk.variable} ${playpenSans.variable} ${playwrite.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#e6e6e2] text-[#121212] scrawl-paper">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t-[1.5px] border-[#121212] bg-[#e6e6e2] py-8 text-sm text-[#4a4a46]">
          <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-bold text-[#121212] uppercase tracking-wide" style={{ fontFamily: "var(--font-playpen-sans)" }}>
              PawCare — Protection &amp; Adoption Animale
            </p>
            <p>Architecture ASP.NET Core 10 · Next.js 16 · SQL Server</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
