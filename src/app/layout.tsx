import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "دليل إسفير الرقمي - الميثاق الإنساني والمعايير الدنيا",
  description:
    "دليل إسفير الرقمي: أداة مجانية تفاعلية للميثاق الإنساني والمعايير الدنيا في الاستجابة الإنسانية. يشمل حاسبة المعايير وشات بوت إسفيركم.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.className} antialiased min-h-screen flex flex-col transition-colors duration-300`}
      >
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
