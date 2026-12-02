"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { WhatsApp } from "@/components/icons";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contato" className="py-24 md:py-36 bg-black scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-5xl md:text-7xl font-light text-offwhite leading-tight [overflow-wrap:break-word]">
            {t.contact.title}
          </h2>
          <p className="mt-6 max-w-[48ch] font-sans text-lg leading-relaxed text-offwhite/75">
            {t.contact.sub}
          </p>
          <a
            href="https://wa.me/5535998069450"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 px-8 py-5 bg-accent text-black font-medium rounded-lg transition-colors duration-200 hover:bg-offwhite active:translate-y-px"
          >
            <WhatsApp size={20} />
            <span>{t.contact.cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
