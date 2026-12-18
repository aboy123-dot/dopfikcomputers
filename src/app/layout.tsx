import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dopfik Computer Center | Cyber Café, Typesetting, Graphics & Tech — DSC Warri",
  description:
    "One of the longest-running business centers in DSC Township, White Steel Town, Warri, Delta State. Cyber café services, typesetting, documentations, graphics design, software engineering, and QR-verified staff ID cards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-zinc-950 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
