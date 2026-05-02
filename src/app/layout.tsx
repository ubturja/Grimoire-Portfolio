import type { Metadata } from "next";
import { Cinzel, Crimson_Text } from "next/font/google";
import "./globals.css";
import AntiMagicParticles from "@/components/AntiMagicParticles";
import GlobalClickAudio from "@/components/GlobalClickAudio";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const crimsonText = Crimson_Text({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Grimoire Portfolio",
  description: "A magical portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${crimsonText.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col text-gray-200 relative bg-[url('/background.jpg')] bg-cover bg-center bg-fixed bg-no-repeat"
      >
        <GlobalClickAudio />
        <AntiMagicParticles />
        <main className="flex-1 flex flex-col z-10 relative">{children}</main>
      </body>
    </html>
  );
}


