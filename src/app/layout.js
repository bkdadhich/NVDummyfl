import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/Component/common/Footer.jsx";
import Navbar from "@/Component/common/Navbar.jsx";
import BackToTop from "@/Component/common/BackToTop.jsx";
import AriaAssistant from "@/Component/common/AriaAssistant.jsx";
import ReadingProgress from "@/Component/common/ReadingProgress.jsx";
import GoogleTranslate from "@/Component/common/GoogleTranslate.jsx";
import CookieConsent from "@/Component/common/CookieConsent.jsx";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Freevance",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <GoogleTranslate/>
        <ReadingProgress />
        <Navbar />
        {children}
        <Footer />
        <BackToTop />
        <AriaAssistant />
        <CookieConsent />
      </body>
    </html>
  );
}
