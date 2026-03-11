import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://directya.example"),
  title: {
    default: "Direct Ya",
    template: "%s | Direct Ya",
  },
  description:
    "Compra acceso a oportunidades reales de trabajo para profesionales de oficios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${inter.variable} ${montserrat.variable} bg-background text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
