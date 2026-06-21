"use client";

import { useEffect, useRef } from "react";
import SplitReveal from "@/hooks/useSplitTextReveal";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";

const FILMSTRIP = [
  { title: "The First Look", note: "Florence, Italy" },
  { title: "Vows at Dusk", note: "Lake Como" },
  { title: "The Long Table", note: "Provence, France" },
  { title: "Confetti & Quiet", note: "Amalfi Coast" },
  { title: "Last Dance", note: "Tuscany" },
];

export default function Weddings() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();
    if (!trackRef.current || !sectionRef.current) return;

    const track = trackRef.current;
    const ctx = gsap.context(() => {
      const scrollDistance = track.scrollWidth - window.innerWidth;
      if (scrollDistance <= 0) return;

      gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollDistance}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="weddings" className="relative bg-ivory text-ink">
      {/* Intro block */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-28 md:pt-36 pb-16 md:pb-20">
        <p className="eyebrow text-gold mb-5">01 — Weddings</p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-end">
          <SplitReveal
            as="h2"
            className="font-display font-light text-balance leading-[1.05] text-4xl md:text-5xl lg:text-6xl"
          >
            Every wedding is a story we get to film once
          </SplitReveal>
          <p className="text-ink/60 font-light leading-relaxed md:text-lg">
            From the quiet of getting-ready rooms to the last song of the
            night, we document the day as it actually happens — so the
            photographs feel less like portraits, and more like memory.
          </p>
        </div>
      </div>

      {/* Asymmetric editorial grid — a contact sheet, not a gallery wall */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 pb-24 md:pb-32">
        <Frame className="md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto md:h-[640px]" tone="warm" label="The Ceremony" />
        <Frame className="aspect-[4/5] md:h-[310px]" tone="cool" label="Getting Ready" />
        <Frame className="aspect-[4/5] md:h-[310px]" tone="deep" label="Golden Hour" />
      </div>

      {/* Pinned horizontal filmstrip — scroll becomes a reel */}
      <div ref={sectionRef} className="relative h-screen overflow-hidden bg-ink text-ivory">
        <div className="grain" />
        <div className="absolute top-10 md:top-14 left-6 md:left-10 z-10">
          <p className="eyebrow text-gold">The Filmstrip</p>
          <p className="font-display italic text-2xl md:text-3xl mt-1">
            Scroll to keep rolling
          </p>
        </div>
        <div
          ref={trackRef}
          className="flex h-full items-center gap-6 md:gap-10 pl-6 md:pl-10 pr-[20vw] will-change-transform"
        >
          {FILMSTRIP.map((frame, i) => (
            <div
              key={frame.title}
              className="frame-corners relative flex-shrink-0 w-[78vw] md:w-[34vw] h-[64vh] border border-ivory/15"
            >
              <span className="fc-tl" />
              <span className="fc-br" />
              <div
                className={`absolute inset-0 ${
                  i % 2 === 0
                    ? "bg-gradient-to-br from-[#2a2218] via-ink to-[#1c1712]"
                    : "bg-gradient-to-br from-[#332a1c] via-ink to-[#161310]"
                }`}
              />
              <div className="absolute bottom-0 left-0 p-6 z-10">
                <p className="text-xs text-gold/80 eyebrow mb-1">
                  {String(i + 1).padStart(2, "0")} / {String(FILMSTRIP.length).padStart(2, "0")}
                </p>
                <p className="font-display text-2xl md:text-3xl">{frame.title}</p>
                <p className="text-ivory/50 text-sm mt-1">{frame.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Frame({
  className = "",
  tone = "warm",
  label,
}: {
  className?: string;
  tone?: "warm" | "cool" | "deep";
  label: string;
}) {
  const tones: Record<string, string> = {
    warm: "from-[#d9c7a4] via-[#c9b48a] to-[#a68b5b]",
    cool: "from-[#ece6d8] via-[#d9c7a4] to-[#bfa37a]",
    deep: "from-[#0a0a0a] via-[#2a2218] to-[#bfa37a]/40",
  };
  return (
    <div className={`frame-corners relative overflow-hidden ${className}`}>
      <span className="fc-tl" />
      <span className="fc-br" />
      <div className={`absolute inset-0 bg-gradient-to-br ${tones[tone]}`} />
      <div className="absolute inset-0 bg-ink/10" />
      <p className="absolute bottom-5 left-5 text-paper eyebrow drop-shadow">
        {label}
      </p>
    </div>
  );
}
