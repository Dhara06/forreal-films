"use client";

import { motion } from "framer-motion";
import SplitReveal from "@/hooks/useSplitTextReveal";

const BRAND_WORKS = [
  { name: "Maison Verre", category: "Glassware" },
  { name: "Sable & Co.", category: "Leather Goods" },
  { name: "Lumen Studio", category: "Lighting" },
];

export default function Branding() {
  return (
    <section id="branding" className="relative bg-ink text-ivory overflow-hidden">
      <div className="grain" />
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-36 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <p className="eyebrow text-gold mb-5">02 — Branding</p>
          <SplitReveal
            as="h2"
            className="font-display font-light text-balance leading-[1.05] text-4xl md:text-5xl"
          >
            Product photography that feels like a portrait
          </SplitReveal>
          <p className="mt-6 text-ivory/60 font-light leading-relaxed md:text-lg max-w-md">
            We treat objects the way we treat people — with patience, with
            light, and with an eye for the one detail that makes a brand
            unmistakably itself.
          </p>

          <div className="mt-10 divide-y divide-ivory/10 border-t border-b border-ivory/10">
            {BRAND_WORKS.map((work, i) => (
              <motion.div
                key={work.name}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline justify-between py-4 group cursor-default"
              >
                <span className="font-display italic text-xl md:text-2xl group-hover:text-gold transition-colors duration-500">
                  {work.name}
                </span>
                <span className="eyebrow text-ivory/40">{work.category}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="frame-corners relative aspect-[4/5] overflow-hidden border border-ivory/10">
            <span className="fc-tl" />
            <span className="fc-br" />
            <div className="absolute inset-0 bg-gradient-to-tl from-gold/30 via-[#1a1610] to-ink" />
            <div className="absolute inset-10 border border-gold/30" />
            <p className="absolute bottom-6 left-6 eyebrow text-ivory/70">
              Maison Verre — Spring 2025
            </p>
          </div>
          <div className="absolute -bottom-8 -left-8 hidden md:block w-44 aspect-[3/4] border border-gold/30 bg-gradient-to-br from-[#2a2218] to-ink">
            <p className="absolute bottom-4 left-4 text-[0.6rem] eyebrow text-ivory/50">
              Detail Study
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
