import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Dampak Media Sosial pada Opini Publik & Demokrasi",
  description: "Situs artikel pribadi bertema reformasi digital, opini publik, dan demokrasi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans bg-paper text-primary antialiased`}>
        {children}
      </body>
    </html>
  );
}
