import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Weddings from "@/components/Weddings";
import Branding from "@/components/Branding";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import WhatWEDo from "@/components/WhatWEDo";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <WhatWEDo />
      {/* <Branding /> */}
      {/* <About /> */}
      <Contact />
    </main>
  );
}
