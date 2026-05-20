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
  title: "ROOTS LANDCARE — Modern Landscapes, Rooted in Care",
  description: "High-efficiency property maintenance, day porting logistics, and sustainable water compliance engineered specifically for developers, property managers, and elite commercial spaces in LA and Orange County.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-[#1D1D1F]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
