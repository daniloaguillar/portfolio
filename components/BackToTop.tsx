"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "@/components/icons";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 md:right-12 z-50 w-11 h-11 hidden md:flex items-center justify-center rounded-full bg-offwhite text-black transition-[opacity,background-color] duration-200 hover:bg-accent ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <ArrowUp />
    </button>
  );
}
