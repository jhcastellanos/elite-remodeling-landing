import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Elite Remodeling & Construction | West Palm Beach, FL",
  description: "Servicios profesionales de remodelación y construcción en West Palm Beach, Florida. Especialistas en pisos, paredes, plomería y más. Cotización gratuita.",
  keywords: ["remodelación", "construcción", "West Palm Beach", "Florida", "pisos", "paredes", "plomería"],
  authors: [{ name: "Elite Remodeling & Construction" }],
  openGraph: {
    title: "Elite Remodeling & Construction",
    description: "Transformamos tu hogar con servicios profesionales de remodelación",
    type: "website",
    locale: "es_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
