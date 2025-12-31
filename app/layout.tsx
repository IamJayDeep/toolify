import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/common";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toolify",
  description: "Open-source calculators and utilities",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background text-foreground">
      <body className={`${inter.variable} antialiased font-sans`}>
        <Header />
        <main className="container pt-18 md:pt-22 mx-auto px-4">
          {children}
        </main>
      </body>
    </html>
  );
}