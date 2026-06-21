"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SplitReveal from "@/hooks/useSplitTextReveal";

const CHAPTERS = [
  {
    numeral: "I",
    title: "Wedding Films & Portraits",
    desc: "Full-day coverage, a same-week preview gallery, and a heirloom album designed by hand.",
    duration: "8–12 hr coverage",
  },
  {
    numeral: "II",
    title: "Brand & Product Stories",
    desc: "Studio or on-location shoots for catalogues, campaigns, and editorial lookbooks.",
    duration: "1–3 day shoots",
  },
  {
    numeral: "III",
    title: "Engagement Sessions",
    desc: "An unhurried evening together, used to ease nerves before the wedding day itself.",
    duration: "2 hr session",
  },
  {
    numeral: "IV",
    title: "Elopements & Intimate Ceremonies",
    desc: "For the couples who chose few guests and one photographer who feels like a friend.",
    duration: "4–6 hr coverage",
  },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="relative bg-ivory text-ink">
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-24 md:py-36">
        <p className="eyebrow text-gold mb-5">03 — Services</p>
        <SplitReveal
          as="h2"
          className="font-display font-light text-balance leading-[1.05] text-4xl md:text-5xl mb-14 md:mb-20"
        >
          Four chapters, one studio
        </SplitReveal>

        <div className="border-t border-ink/15">
          {CHAPTERS.map((chapter, i) => (
            <motion.div
              key={chapter.numeral}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="group relative border-b border-ink/15 py-7 md:py-9 grid grid-cols-[auto_1fr_auto] md:grid-cols-[80px_1fr_220px] items-baseline gap-4 md:gap-8 cursor-default"
            >
              <span className="font-display italic text-gold text-xl md:text-2xl">
                {chapter.numeral}
              </span>

              <div>
                <h3 className="font-display text-2xl md:text-3xl transition-transform duration-500 ease-cinematic group-hover:translate-x-2">
                  {chapter.title}
                </h3>
                <motion.p
                  initial={false}
                  animate={{
                    height: active === i ? "auto" : 0,
                    opacity: active === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden text-ink/55 font-light leading-relaxed max-w-md text-sm md:text-base"
                >
                  <span className="block pt-2">{chapter.desc}</span>
                </motion.p>
              </div>

              <span className="eyebrow text-ink/40 text-right">
                {chapter.duration}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-ink/50 font-light text-sm md:text-base">
          Every chapter is offered worldwide, with travel arranged on request.
          Pricing is shared privately after an introductory call.
        </p>
      </div>
    </section>
  );
}
