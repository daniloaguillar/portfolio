"use client";

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/lib/LanguageContext";
import BackToTop from "./BackToTop";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <BackToTop />
        <Navbar />
        {children}
        <Footer />
      </MotionConfig>
    </LanguageProvider>
  );
}
