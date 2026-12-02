"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { getProjectBySlug, allProjects } from "@/lib/projects";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from "@/components/icons";

function ImageLightbox({
  src,
  onClose,
  pages,
  page,
  onPageChange,
}: {
  src: string;
  onClose: () => void;
  pages?: string[];
  page?: number;
  onPageChange?: (p: number) => void;
}) {
  const current = page ?? 0;
  const total = pages?.length ?? 1;
  const activeSrc = pages ? pages[current] : src;
  const isCarousel = !!(pages && onPageChange);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (isCarousel && e.key === "ArrowRight") onPageChange!(Math.min(total - 1, current + 1));
      if (isCarousel && e.key === "ArrowLeft") onPageChange!(Math.max(0, current - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, total, isCarousel, onClose, onPageChange]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-offwhite/95 flex flex-col items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-3 text-black/70 hover:text-black z-10 transition-colors"
        aria-label="Fechar"
      >
        <Close />
      </button>

      <div
        className="relative flex items-center justify-center"
        style={{ maxHeight: isCarousel ? "calc(100vh - 120px)" : "calc(100vh - 32px)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {isCarousel && (
          <button
            onClick={() => onPageChange!(Math.max(0, current - 1))}
            disabled={current === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full border border-black/25 text-black/75 hover:text-black hover:border-black/60 disabled:opacity-30 disabled:cursor-not-allowed transition-colors bg-offwhite/40 shrink-0"
            aria-label="Anterior"
          >
            <ArrowLeft />
          </button>
        )}

        <motion.img
          key={activeSrc}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.12 }}
          src={activeSrc}
          alt=""
          className="max-w-full object-contain rounded-lg"
          style={{
            maxHeight: isCarousel ? "calc(100vh - 120px)" : "calc(100vh - 32px)",
            paddingLeft: isCarousel ? "56px" : "0",
            paddingRight: isCarousel ? "56px" : "0",
          }}
        />

        {isCarousel && (
          <button
            onClick={() => onPageChange!(Math.min(total - 1, current + 1))}
            disabled={current === total - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full border border-black/25 text-black/75 hover:text-black hover:border-black/60 disabled:opacity-30 disabled:cursor-not-allowed transition-colors bg-offwhite/40 shrink-0"
            aria-label="Próximo"
          >
            <ArrowRight />
          </button>
        )}
      </div>

      {isCarousel && (
        <div
          className="mt-4 text-sm text-black/70 font-sans tabular-nums"
          onClick={(e) => e.stopPropagation()}
        >
          {current + 1} de {total}
        </div>
      )}
    </motion.div>
  );
}

/* Auto-sliding carousel for brand manual pages */
function ManualCarousel({
  pages,
  onOpenLightbox,
  expandLabel,
}: {
  pages: string[];
  onOpenLightbox: (page: number) => void;
  expandLabel: string;
}) {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);

  const isRunning = autoPlay && !hoverPaused;

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % pages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isRunning, pages.length]);

  const goTo = (i: number) => {
    setCurrent(i);
    setAutoPlay(false); // stop permanently on manual interaction
  };

  const prev = () => goTo((current - 1 + pages.length) % pages.length);
  const next = () => goTo((current + 1) % pages.length);

  return (
    <div className="relative w-full">
      {/* Image stage, responsive height */}
      <div
        className="relative w-full rounded-2xl overflow-hidden h-[260px] md:h-[72vh]"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        {/* Images */}
        <div className="absolute inset-0 flex items-center justify-center p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={pages[current]}
              alt={`Página ${current + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl cursor-pointer"
              onClick={() => { setAutoPlay(false); onOpenLightbox(current); }}
            />
          </AnimatePresence>
        </div>

        {/* Expand hint */}
        <div className="absolute bottom-4 right-4 text-xs font-sans select-none pointer-events-none text-offwhite/65">
          {expandLabel}
        </div>

        {/* Progress bar */}
        {isRunning && (
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-offwhite/10">
            <motion.div
              key={`${current}-${isRunning}`}
              className="h-full bg-accent origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 5, ease: "linear" }}
            />
          </div>
        )}
      </div>

      {/* Controls below the stage */}
      <div className="flex items-center justify-center gap-4 md:gap-6 mt-5">
        <button onClick={prev} className="flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-offwhite/25 text-offwhite hover:bg-offwhite/10 hover:border-offwhite/50 transition-colors duration-200" aria-label="Página anterior">
          <ArrowLeft />
        </button>
        <span className="text-xs text-offwhite/65 font-sans tabular-nums">
          {current + 1} de {pages.length}
        </span>
        <div className="hidden sm:flex gap-1.5">
          {pages.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                i === current ? "bg-accent w-4" : "bg-offwhite/25 hover:bg-offwhite/50 w-1.5"
              }`}
              aria-label={`Página ${i + 1}`}
            />
          ))}
        </div>
        <button onClick={next} className="flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-offwhite/25 text-offwhite hover:bg-offwhite/10 hover:border-offwhite/50 transition-colors duration-200" aria-label="Próxima página">
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}

function NextProjectBar({ currentSlug, label }: { currentSlug: string; label: string }) {
  const { locale } = useLanguage();
  const idx = allProjects.findIndex((p) => p.key === currentSlug);
  const next = allProjects[(idx + 1) % allProjects.length];

  return (
    <section className="border-t border-offwhite/10 bg-black">
      <Link
        href={`/projetos/${next.key}`}
        className="group w-full px-6 md:px-12 py-12 md:py-16 flex items-center justify-between gap-6 max-w-7xl mx-auto"
      >
        <div>
          <p className="text-sm text-offwhite/65 font-sans mb-2">{label}</p>
          <p className="font-display text-2xl md:text-4xl font-light text-offwhite group-hover:text-accent transition-colors duration-200">
            {next.name}
          </p>
          <p className="text-sm text-offwhite/65 font-sans mt-1">{next.type[locale]}</p>
        </div>
        <ArrowRight size={32} className="shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-2" />
      </Link>
    </section>
  );
}

export default function ProjectPageContent({ slug }: { slug: string }) {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const project = getProjectBySlug(slug);

  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxIsCarousel, setLightboxIsCarousel] = useState(false);
  const [lightboxPage, setLightboxPage] = useState(0);

  useEffect(() => {
    if (project?.manualPages) {
      project.manualPages.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }
  }, [project]);

  if (!project) {
    return (
      <main className="min-h-svh bg-black flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-offwhite/75 font-sans mb-6">Esse projeto não existe ou mudou de endereço.</p>
          <button
            onClick={() => router.push("/#projetos")}
            className="inline-flex items-center gap-2 text-accent font-sans text-sm hover:underline"
          >
            <ArrowLeft />
            Voltar ao portfólio
          </button>
        </div>
      </main>
    );
  }

  const tp = t.projects;
  const desc = tp.items[project.key];

  const isBrandingWithManualPages = !!project.manualPages;
  const isBrandingWithSingleManual = !!project.manual && !project.manualPages;

  const openLightboxCarousel = (page: number) => {
    setLightboxPage(page);
    setLightboxIsCarousel(true);
    setLightboxSrc(project.manualPages![page]);
  };

  const openLightboxSingle = () => {
    setLightboxIsCarousel(false);
    setLightboxSrc(project.manual!);
  };

  return (
    <>
      <main className="min-h-svh bg-black pt-20 md:pt-24">
        <section className="bg-black">
          <div>
            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-6">
              <Link
                href="/#projetos"
                className="inline-flex items-center gap-2 py-3 text-offwhite/70 hover:text-offwhite text-sm font-sans transition-colors duration-200 group"
              >
                <ArrowLeft className="transition-transform duration-200 group-hover:-translate-x-1" />
                {tp.backBtn}
              </Link>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 pb-10">
              <h1 className="font-display text-5xl md:text-7xl font-light text-offwhite leading-tight [overflow-wrap:break-word]">
                {project.name}
              </h1>
              <p className="mt-4 text-base font-sans text-offwhite/70">
                {project.type[locale]}, {project.year}
              </p>
            </div>

            {/* ── Hero visual ── */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
              {/* Site preview */}
              {project.siteImage && (
                <>
                  <div
                    className="site-scroll-frame hidden md:block relative w-full rounded-2xl overflow-hidden border border-offwhite/10"
                    style={{ height: "min(70vh, 760px)", ["--frame-h" as string]: "min(70vh, 760px)" }}
                  >
                    <img
                      src={project.siteImage}
                      alt={`${project.name}, site completo`}
                      className="w-full site-scroll-anim"
                      style={{ display: "block", willChange: "transform" }}
                    />
                  </div>
                  <div
                    className="site-scroll-frame block md:hidden relative w-full rounded-2xl overflow-hidden border border-offwhite/10"
                    style={{ height: "70svh", ["--frame-h" as string]: "70svh" }}
                  >
                    <img
                      src={project.siteImageMobile ?? project.siteImage}
                      alt={`${project.name}, site mobile`}
                      className="w-full site-scroll-anim"
                      style={{ display: "block", willChange: "transform" }}
                    />
                  </div>
                </>
              )}

              {/* Brand manual, auto-sliding carousel (capitalconsorcio) */}
              {isBrandingWithManualPages && (
                <ManualCarousel
                  pages={project.manualPages!}
                  onOpenLightbox={openLightboxCarousel}
                  expandLabel={tp.expandBtn}
                />
              )}

              {/* Brand manual, single image (traumaid, continente) */}
              {isBrandingWithSingleManual && (
                <div className="relative max-w-3xl mx-auto">
                  <button
                    onClick={openLightboxSingle}
                    className="relative group/img w-full rounded-2xl overflow-hidden border border-offwhite/10 block cursor-zoom-in"
                  >
                    <img
                      src={project.manual!}
                      alt={`${project.name}, identidade visual`}
                      className="w-full block"
                    />
                    <div className="absolute inset-0 bg-offwhite/0 group-hover/img:bg-offwhite/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover/img:opacity-100 group-focus-visible/img:opacity-100 transition-opacity duration-300 bg-offwhite/85 text-black text-sm px-4 py-2 rounded-full font-sans">
                        {tp.expandBtn}
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="bg-nearblack border-t border-offwhite/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 md:grid-cols-[repeat(2,minmax(0,1fr))] gap-12 md:gap-24">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-light text-offwhite mb-4">{tp.aboutLabel}</h2>
              <p className="max-w-[60ch] text-offwhite/80 font-sans leading-relaxed text-base md:text-lg">
                {desc.description}
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-light text-offwhite mb-4">{tp.deliveredLabel}</h2>
              <p className="max-w-[60ch] text-offwhite/80 font-sans leading-relaxed text-base md:text-lg">
                {desc.deliverables}
              </p>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-accent text-black text-sm font-medium hover:bg-offwhite transition-colors duration-200 rounded-lg"
                >
                  {tp.visitBtn}
                  <ArrowUpRight />
                </a>
              )}
              {!project.siteImage && project.image && (
                <div className="mt-10 rounded-xl overflow-hidden">
                  <img src={project.image} alt={`${project.name}, capa`} className="w-full block" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Next project nav */}
        <NextProjectBar currentSlug={slug} label={tp.nextLabel} />
      </main>

      <AnimatePresence>
        {lightboxSrc && (
          <ImageLightbox
            src={lightboxSrc}
            onClose={() => { setLightboxSrc(null); setLightboxIsCarousel(false); }}
            pages={lightboxIsCarousel ? project.manualPages : undefined}
            page={lightboxIsCarousel ? lightboxPage : undefined}
            onPageChange={lightboxIsCarousel ? (p) => { setLightboxPage(p); setLightboxSrc(project.manualPages![p]); } : undefined}
          />
        )}
      </AnimatePresence>
    </>
  );
}
