"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Branding", href: "#branding" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-700 ease-cinematic ${
        scrolled
          ? "bg-ivory/90 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex items-center justify-between px-6 md:px-10 py-5 md:py-6">
        <a
          href="#"
          className={`font-display text-xl md:text-2xl tracking-wide transition-colors duration-500 ${
            scrolled ? "text-ink" : "text-ivory"
          }`}
        >
          FORREAL FILMS
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`eyebrow relative pb-1 group ${
                scrolled ? "text-ink" : "text-ivory"
              }`}
            >
              {link.label}
              <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-gold transition-all duration-500 ease-cinematic group-hover:w-full" />
            </a>
          ))}
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 w-7"
        >
          <span
            className={`h-px w-full transition-transform duration-300 ${
              scrolled ? "bg-ink" : "bg-ivory"
            } ${open ? "translate-y-1.5 rotate-45" : ""}`}
          />
          <span
            className={`h-px w-full transition-transform duration-300 ${
              scrolled ? "bg-ink" : "bg-ivory"
            } ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-ink"
          >
            <nav className="flex flex-col px-6 py-6 gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="eyebrow text-ivory"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
