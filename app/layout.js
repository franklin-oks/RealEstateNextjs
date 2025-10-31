import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Whatsapp from "@/components/whatsapp/Whatsapp";
import Footer from "@/components/footer/Footer";

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Beauty Homes — Real Estate",
  description: "Modern real estate listings built with Next.js and Supabase",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head />
      <body className="min-h-screen bg-gray-50 text-slate-900 selection:bg-sky-300 selection:text-white">
        <Navbar />
        {children}
        <Whatsapp phone="2348103919717" />
        <Footer />
      </body>
    </html>
  );
}
