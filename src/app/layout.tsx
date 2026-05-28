import type { Metadata } from "next";
import { Inter, Playfair_Display, Montserrat, Alfa_Slab_One } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { ThemeProvider } from "@/components/layout/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const alfaSlabOne = Alfa_Slab_One({
  weight: "400",
  variable: "--font-alfa",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inkeshagitaramo | Premium Music & Dance Platform",
  description: "Experience the elite luxury of Rwandan music and dance performances with Inkeshagitaramo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${montserrat.variable} ${alfaSlabOne.variable} h-full antialiased`}
    >
      <body className="h-dvh overflow-hidden flex flex-col">
        <ThemeProvider>
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
