"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { WhatsApp, ArrowRight } from "@/components/icons";

function scrollToProjects() {
  const el = document.querySelector("#projetos");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// Peças reais que passam na faixa. `ratio` = largura / altura da imagem.
const PIECES = [
  { href: "/projetos/evida", src: "/evida.webp", alt: "Evida, loja Shopify", ratio: 1680 / 802 },
  { href: "/projetos/capitalconsorcio", src: "/hero-capital.webp", alt: "Capital Consórcio, papelaria", ratio: 1400 / 788 },
  { href: "/#criativos", src: "/criativos/open-your-eyes-thumb.webp", alt: "Open your eyes, arte autoral", ratio: 4 / 5 },
  { href: "/projetos/fagulha", src: "/fagulha.webp", alt: "Estúdio Fagulha, site", ratio: 1680 / 802 },
  { href: "/projetos/traumaid", src: "/trauma-id.webp", alt: "Trauma e Regulação, identidade visual", ratio: 600 / 440 },
  { href: "/#criativos", src: "/criativos/pacoca-confete-thumb.webp", alt: "Paçoca com confete, post", ratio: 1 },
  { href: "/projetos/maison", src: "/maison.webp", alt: "Maison Aura Beauty, landing page", ratio: 1903 / 909 },
  { href: "/projetos/bathaus", src: "/bathaus.webp", alt: "Bathaus Engenharia, identidade visual", ratio: 1200 / 880 },
  { href: "/#criativos", src: "/criativos/procure-thumb.webp", alt: "Procure, arte autoral", ratio: 4 / 5 },
  { href: "/projetos/juliana", src: "/juliana-goes.webp", alt: "Juliana Goes, site", ratio: 1903 / 909 },
  { href: "/projetos/continente", src: "/continente.webp", alt: "Continente Emocional, identidade visual", ratio: 1200 / 880 },
  { href: "/#criativos", src: "/criativos/sunrize-black-november-thumb.webp", alt: "Sunrize, Black November", ratio: 1 },
];

function Piece({ p, hidden }: { p: (typeof PIECES)[number]; hidden?: boolean }) {
  return (
    <Link
      href={p.href}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group relative shrink-0 h-[200px] md:h-[280px] rounded-xl overflow-hidden bg-nearblack"
      style={{ aspectRatio: String(p.ratio) }}
    >
      <img
        src={p.src}
        alt={hidden ? "" : p.alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </Link>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-svh bg-black flex flex-col justify-center pt-28 pb-14 md:pt-32 md:pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <h1 className="font-display text-[12vw] md:text-[7vw] lg:text-[80px] font-light leading-[1.02] tracking-[-0.02em] text-offwhite max-w-[18ch] [overflow-wrap:break-word]">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-[42ch] font-sans text-lg leading-relaxed text-offwhite/75">{t.hero.sub}</p>

        <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="https://wa.me/5535998069450"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-4 bg-accent text-black text-sm font-medium rounded-lg transition-colors duration-200 hover:bg-offwhite active:translate-y-px"
          >
            <WhatsApp />
            <span>{t.contact.cta}</span>
          </a>
          <button
            onClick={scrollToProjects}
            className="inline-flex items-center gap-2 py-2 text-sm font-medium text-offwhite underline underline-offset-[6px] decoration-offwhite/30 transition-colors duration-200 hover:decoration-accent hover:text-accent"
          >
            {t.hero.cta}
            <ArrowRight />
          </button>
        </div>
      </div>

      {/* Faixa de trabalhos: roda da direita para a esquerda, pausa com o mouse ou o foco em cima */}
      <div className="marquee mt-12 md:mt-16" aria-label="Alguns trabalhos">
        <div className="marquee-track">
          <div className="marquee-set">
            {PIECES.map((p) => (
              <Piece key={p.src} p={p} />
            ))}
          </div>
          <div className="marquee-set" aria-hidden>
            {PIECES.map((p) => (
              <Piece key={`dup-${p.src}`} p={p} hidden />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
