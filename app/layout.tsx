import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Hemarūpa Caitanya Dāsa | Monk, Educator & Speaker",
  description:
    "Official website of Hemarūpa Caitanya Dāsa — ISKCON Govardhan Ecovillage, Vedic wisdom, youth guidance, and rural education.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#1C1917] selection:bg-[#9A6B3E]/20">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[#E7E2D8] py-10 text-center text-sm text-[#78716C]">
          <p className="font-serif-editorial text-lg text-[#1C1917]">
            Hemarūpa Caitanya Dāsa
          </p>
          <p className="mt-1">
            ISKCON Govardhan Ecovillage &bull; Palghar, Maharashtra, India
          </p>
          <p className="mt-4 text-xs text-[#A8A29E]">
            &copy; 2026 All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}