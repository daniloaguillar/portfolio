"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Locale } from "@/lib/translations";
import { siteProjects, brandingProjects } from "@/lib/projects";
import { ChevronDown } from "@/components/icons";

const locales: { code: Locale; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

function LocaleSwitch({ locale, setLocale }: { locale: Locale; setLocale: (l: Locale) => void }) {
  return (
    <div className="flex items-center gap-3" role="group" aria-label="Idioma">
      {locales.map((l) => (
        <button
          key={l.code}
          onClick={() => setLocale(l.code)}
          aria-pressed={locale === l.code}
          className={`text-xs font-sans font-medium py-2 transition-colors duration-200 ${
            locale === l.code ? "text-accent" : "text-offwhite/70 hover:text-offwhite"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { t, locale, setLocale } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (href: string) => {
    setMenuOpen(false);
    if (pathname === "/") {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${href}`);
    }
  };

  const openDropdown = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen(true);
  };

  const closeDropdown = () => {
    dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  const navLink =
    "text-sm font-medium text-offwhite/75 hover:text-offwhite underline-offset-[6px] decoration-accent hover:underline transition-colors duration-200";
  const menuItem =
    "block py-1.5 text-sm font-sans text-black/75 hover:text-black transition-colors duration-200";
  const mobileItem =
    "block text-sm font-sans py-1.5 text-offwhite/75 hover:text-accent transition-colors duration-200";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "bg-black/95 backdrop-blur-sm border-offwhite/10" : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
              else router.push("/");
            }}
            className="font-display text-lg md:text-xl font-normal tracking-tight text-offwhite hover:text-accent transition-colors duration-200"
          >
            Danilo Aguillar
          </a>

          {/* Desktop */}
          <nav className="hidden md:flex items-center gap-10">
            <div className="relative" onMouseEnter={openDropdown} onMouseLeave={closeDropdown}>
              <button
                onClick={() => handleLink("#projetos")}
                onFocus={openDropdown}
                aria-expanded={dropdownOpen}
                className={`${navLink} flex items-center gap-1.5`}
              >
                {t.nav.projects}
                <ChevronDown className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdown}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[480px] rounded-xl bg-offwhite shadow-[0_12px_32px_-8px_rgba(37,37,37,0.35)]"
                  >
                    <div className="p-6 grid grid-cols-2 gap-x-8">
                      <div>
                        <p className="text-xs font-sans mb-2 text-black/60">{t.projects.sectionSites}</p>
                        {siteProjects.map((p) => (
                          <Link key={p.key} href={`/projetos/${p.key}`} onClick={() => setDropdownOpen(false)} className={menuItem}>
                            {p.name}
                          </Link>
                        ))}
                      </div>
                      <div>
                        <p className="text-xs font-sans mb-2 text-black/60">{t.projects.sectionBranding}</p>
                        {brandingProjects.map((p) => (
                          <Link key={p.key} href={`/projetos/${p.key}`} onClick={() => setDropdownOpen(false)} className={menuItem}>
                            {p.name}
                          </Link>
                        ))}
                        <button
                          onClick={() => { setDropdownOpen(false); handleLink("#criativos"); }}
                          className={`${menuItem} mt-3 text-left`}
                        >
                          {t.projects.sectionCreatives}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => handleLink("#sobre")} className={navLink}>
              {t.nav.about}
            </button>

            <a
              href="https://wa.me/5535998069450"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium px-5 py-2.5 rounded-lg bg-accent text-black hover:bg-offwhite transition-colors duration-200"
            >
              {t.nav.contact}
            </a>

            <div className="border-l border-offwhite/15 pl-6">
              <LocaleSwitch locale={locale} setLocale={setLocale} />
            </div>
          </nav>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-4">
            <LocaleSwitch locale={locale} setLocale={setLocale} />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 p-3 -mr-3 z-50"
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <span className={`block w-6 h-px bg-offwhite transition-transform duration-200 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block w-6 h-px bg-offwhite transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-px bg-offwhite transition-transform duration-200 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-10 overflow-y-auto py-24 px-8"
          >
            <div className="text-center w-full">
              <button
                onClick={() => handleLink("#projetos")}
                className="font-display text-4xl font-normal text-offwhite hover:text-accent transition-colors duration-200 mb-5 block mx-auto"
              >
                {t.nav.projects}
              </button>
              <div className="flex justify-center gap-10">
                <div className="text-left">
                  <p className="text-xs font-sans mb-2 text-offwhite/60">{t.projects.sectionSites}</p>
                  {siteProjects.map((p) => (
                    <Link key={p.key} href={`/projetos/${p.key}`} onClick={() => setMenuOpen(false)} className={mobileItem}>
                      {p.name}
                    </Link>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-xs font-sans mb-2 text-offwhite/60">{t.projects.sectionBranding}</p>
                  {brandingProjects.map((p) => (
                    <Link key={p.key} href={`/projetos/${p.key}`} onClick={() => setMenuOpen(false)} className={mobileItem}>
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
              <button onClick={() => handleLink("#criativos")} className={`${mobileItem} mx-auto mt-4`}>
                {t.projects.sectionCreatives}
              </button>
            </div>

            <button
              onClick={() => handleLink("#sobre")}
              className="font-display text-4xl font-normal text-offwhite hover:text-accent transition-colors duration-200"
            >
              {t.nav.about}
            </button>
            <a
              href="https://wa.me/5535998069450"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="font-display text-4xl font-normal text-offwhite hover:text-accent transition-colors duration-200"
            >
              {t.nav.contact}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
