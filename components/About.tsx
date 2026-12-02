"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre" className="py-24 md:py-36 bg-offwhite scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[repeat(2,minmax(0,1fr))] gap-16 md:gap-24 items-center">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-black/10">
            <Image
              src="/danilo.webp"
              alt="Danilo Aguillar"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-black leading-tight mb-8">
              {t.about.title}
            </h2>
            <div className="space-y-5 max-w-[60ch] text-black/80 font-sans text-base md:text-lg leading-relaxed">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
