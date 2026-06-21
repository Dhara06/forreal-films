"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";

interface SplitRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** "load" animates immediately (hero headline), "scroll" waits for viewport entry */
  trigger?: "load" | "scroll";
  delay?: number;
  type?: "lines" | "words";
}

/**
 * Splits text into lines (via SplitType) and reveals them with a
 * mask-wipe + slight rise, the recurring "title card" motif used
 * across every section heading on the site.
 */
export default function SplitReveal({
  children,
  as = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
  type = "lines",
}: SplitRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();
    if (!ref.current) return;

    const split = new SplitType(ref.current, {
      types: type === "lines" ? "lines" : "lines,words",
      tagName: "span",
    });

    const targets = type === "lines" ? split.lines : split.words;
    if (!targets || targets.length === 0) return;

    targets.forEach((el) => {
      el.style.display = "block";
      el.style.overflow = "hidden";
    });

    const inner = targets.map((el) => {
      const wrapper = document.createElement("span");
      wrapper.style.display = "block";
      wrapper.style.willChange = "transform";
      while (el.firstChild) wrapper.appendChild(el.firstChild);
      el.appendChild(wrapper);
      return wrapper;
    });

    gsap.set(inner, { yPercent: 110 });

    const animation = gsap.to(inner, {
      yPercent: 0,
      duration: 1.1,
      ease: "power4.out",
      stagger: 0.09,
      delay,
      scrollTrigger:
        trigger === "scroll"
          ? {
              trigger: ref.current,
              start: "top 85%",
              once: true,
            }
          : undefined,
    });

    return () => {
      animation.kill();
      split.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
