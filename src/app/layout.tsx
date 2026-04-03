import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import "./globals.css";
import FloatingContactWidget from "@/components/FloatingContactWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Valan Travels - Premier Corporate & Outstation Travel from Chennai",
  description: "Chennai's trusted hybrid mobility partner. Professional corporate transportation and premium all-India outstation services with background-verified chauffeurs.",
  keywords: "Chennai taxi, corporate car rental, outstation travel, Chennai to Bangalore cab, professional chauffeur, business travel",
  authors: [{ name: "Valan Travels" }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: { url: '/favicon.svg', type: 'image/svg+xml' }
  },
  openGraph: {
    title: "Valan Travels - Premier Corporate & Outstation Travel",
    description: "Professional, safe, punctual transportation with background-verified chauffeurs and tech-enabled service.",
    url: "https://valantravels.in",
    siteName: "Valan Travels",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${openSans.variable} font-body antialiased`}>
        {children}
        <FloatingContactWidget />
      </body>
    </html>
  );
}
