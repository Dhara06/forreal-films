"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Service {
  name: string;
  image: string;
}

const services: Service[] = [
  { name: "Brand Identity", image: "/images/ChatGPT Image May 16, 2025, 03_43_44 PM.png" },
  { name: "Photography", image: "/images/services/photography.jpg" },
  { name: "Commercial Films", image: "/images/services/commercial-films.jpg" },
  { name: "Creative Direction", image: "/images/services/creative-direction.jpg" },
  { name: "Social Media Content", image: "/images/services/social-media.jpg" },
  { name: "Packaging & Marketing", image: "/images/services/packaging.jpg" },
];

export default function WhatWeDo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F7F3EA] px-6 py-24 md:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-xs uppercase tracking-[0.3em] text-black/50">
          What we do
        </p>
        <h2 className="mb-16 text-center font-serif text-3xl text-black md:text-5xl">
          Services
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.name}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="group [perspective:1500px] rounded-lg"
            >
              <div className="relative h-80 w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front */}
                <div className="absolute inset-0 overflow-hidden border border-black/10 bg-white [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    className="object-cover opacity-20"
                  />
                  <div className="absolute inset-0 bg-white/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="px-6 text-center font-serif text-xl tracking-wide text-black">
                      {service.name}
                    </span>
                  </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/35" />
                  <div className="absolute inset-0 flex items-end p-5">
                    <span className="font-serif text-lg tracking-wide text-[#F7F3EA]">
                      {service.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}