import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ROOTS LANDCARE — Modern Landscapes, Engineered for Commercial Assets",
  description: "High-efficiency property maintenance, dedicated day porting logistics, and sustainable water compliance engineered for developers, property managers, and elite commercial spaces across LA and Orange County.",
  keywords: ["commercial landcare", "landscape maintenance", "day porting", "landscape construction", "property management", "Orange County", "Los Angeles", "irrigation", "commercial assets", "water compliance"],
  authors: [{ name: "ROOTS LANDCARE" }],
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0F1110] text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
