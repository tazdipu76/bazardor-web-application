import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Serif_Bengali } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Footer from "@/components/ui/shared/Footer/Footer";
import Navbar from "@/components/ui/shared/header/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "বাজারদর | প্রতিদিনের বাজারের সঠিক দামের খোঁজ",
  description:
    "বাজারদরে প্রতিদিনের প্রয়োজনীয় পণ্যের দাম জানুন, বিভিন্ন স্থানীয় বাজারের দামের তুলনা করুন এবং কোন পণ্যের দাম বাড়ছে বা কমছে তা সহজেই যাচাই করুন।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${notoSerifBengali.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
