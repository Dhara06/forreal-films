"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SplitReveal from "@/hooks/useSplitTextReveal";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative bg-ink text-ivory overflow-hidden">
      <div className="grain" />
      <div className="absolute -bottom-1/3 left-1/2 -translate-x-1/2 h-[60vh] w-[60vh] rounded-full bg-gold/10 blur-[160px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pt-24 md:pt-36 pb-16 text-center">
        <p className="eyebrow text-gold mb-6">05 — Contact</p>
        <SplitReveal
          as="h2"
          className="font-display font-light text-balance leading-[1.05] text-4xl md:text-6xl mb-6"
        >
          Tell us your story
        </SplitReveal>
        <p className="text-ivory/60 font-light md:text-lg max-w-lg mx-auto">
          Whether it&apos;s a wedding date or a brand campaign, we&apos;d love
          to hear about it. We reply personally within two days.
        </p>
      </div>

      <div className="relative z-10 max-w-xl mx-auto px-6 md:px-10 pb-28 md:pb-36">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 border border-gold/30"
          >
            <p className="font-display italic text-2xl text-gold">
              Thank you.
            </p>
            <p className="mt-2 text-ivory/60 font-light">
              Your note has been received — we&apos;ll be in touch shortly.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-9">
            <div className="grid md:grid-cols-2 gap-9">
              <FormField label="Your Name" name="name" type="text" required />
              <FormField label="Email" name="email" type="email" required />
            </div>
            <div className="grid md:grid-cols-2 gap-9">
              <FormField label="Event / Project Type" name="type" type="text" />
              <FormField label="Date (if known)" name="date" type="text" />
            </div>
            <FormField label="Tell us about it" name="message" type="textarea" required />

            <motion.button
              type="submit"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group inline-flex items-center gap-3 eyebrow text-ivory mt-4"
            >
              <span className="h-px w-10 bg-gold transition-all duration-500 group-hover:w-16" />
              Send Inquiry
            </motion.button>
          </form>
        )}
      </div>

      <div className="relative z-10 border-t border-ivory/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-ivory/40 text-sm">
          <p>© {new Date().getFullYear()} Atelier Noir. All rights reserved.</p>
          <div className="flex gap-6 eyebrow">
            <a href="#" className="hover:text-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-gold transition-colors">Pinterest</a>
            <a href="#" className="hover:text-gold transition-colors">Journal</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: "text" | "email" | "textarea";
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="eyebrow text-ivory/50">{label}</span>
      {type === "textarea" ? (
        <textarea
          name={name}
          required={required}
          rows={3}
          className="mt-3 w-full bg-transparent border-b border-ivory/25 focus:border-gold outline-none py-2 font-light placeholder:text-ivory/30 transition-colors duration-300 resize-none"
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          className="mt-3 w-full bg-transparent border-b border-ivory/25 focus:border-gold outline-none py-2 font-light placeholder:text-ivory/30 transition-colors duration-300"
        />
      )}
    </label>
  );
}
