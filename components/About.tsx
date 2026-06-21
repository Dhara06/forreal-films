"use client";

import { motion } from "framer-motion";
import SplitReveal from "@/hooks/useSplitTextReveal";

export default function About() {
  return (
    <section id="about" className="relative bg-paper text-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-36 grid md:grid-cols-[0.85fr_1.15fr] gap-12 md:gap-20 items-center">
        <div className="relative order-2 md:order-1">
          <div className="frame-corners relative aspect-[4/5] overflow-hidden border border-ink/10">
            <span className="fc-tl" />
            <span className="fc-br" />
            <div className="absolute inset-0 bg-gradient-to-b from-ivory via-[#e8e1cf] to-gold/50" />
            <p className="absolute bottom-6 left-6 eyebrow text-ink/60">
              Elena &amp; Mateo, Founders
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <p className="eyebrow text-gold mb-5">04 — About Us</p>
          <SplitReveal
            as="h2"
            className="font-display font-light text-balance leading-[1.05] text-4xl md:text-5xl mb-8"
          >
            Two photographers, one shared eye for light
          </SplitReveal>

          <motion.blockquote
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display italic text-2xl md:text-3xl leading-snug text-ink/80 border-l border-gold pl-6 mb-8"
          >
            &ldquo;We don&apos;t direct moments. We just make sure we&apos;re
            standing in the right place when they happen.&rdquo;
          </motion.blockquote>

          <p className="text-ink/60 font-light leading-relaxed md:text-lg max-w-md">
            Atelier Noir was founded in 2014 by Elena Voss and Mateo Rey, two
            photographers who met on a film set and never stopped working
            together. Since then, the studio has covered weddings and brand
            campaigns across twenty countries — always with the same small
            crew, the same film-first instinct, and the same belief that
            elegance is mostly a matter of restraint.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-sm">
            {[
              { value: "11", label: "Years" },
              { value: "240+", label: "Weddings" },
              { value: "20", label: "Countries" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-gold">{stat.value}</p>
                <p className="eyebrow text-ink/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
