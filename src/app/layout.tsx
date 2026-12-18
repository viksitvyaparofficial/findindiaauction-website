import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FIND INDIA AUCTION | Bank Auction Property All Category & All State",
  description:
    "Find India Auction - India's leading platform for bank foreclosed properties, SARFAESI auctions, repossessed vehicles, flats, houses, and commercial plots.",
  keywords: [
    "Bank Auction India",
    "SARFAESI property auction",
    "Bank auction flat Mumbai",
    "Bank auction Delhi",
    "Bank car auction",
    "Find India Auction",
    "e-Bikray",
    "Physical possession auctions"
  ],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
