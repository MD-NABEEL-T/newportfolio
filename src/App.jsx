import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import WhatIBuildSection from "@/components/sections/WhatIBuildSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import StatsSection from "@/components/sections/StatsSection";
import ExperienceAndBooksSection from "@/components/sections/ExperienceAndBooksSection";
import ContactAndFooter from "@/components/sections/ContactAndFooter";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const rafTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#f4f1ea] text-[#141619]">
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none fixed inset-0 -z-20 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
        />

        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <WhatIBuildSection />
          <ProjectsSection />
          <SkillsSection />
          <StatsSection />
          <ExperienceAndBooksSection />
          <ContactAndFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
