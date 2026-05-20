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
  description: "High-efficiency outdoor solutions, infrastructure maintenance, and sustainable landcare engineered for commercial spaces, developers, and property managers in Orange County and Los Angeles.",
  keywords: ["commercial landcare", "landscape maintenance", "day porting", "landscape construction", "property management", "Orange County", "Los Angeles", "irrigation"],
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
