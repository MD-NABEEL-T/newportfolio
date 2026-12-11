import { ArrowUpRight, FileDown, Mail, MapPin } from "lucide-react";
import MaskRevealUp from "@/components/animata/text/mask-reveal-up";
import StatusButton from "@/components/animata/button/status-button";
import { PROFILE } from "@/data/portfolioData";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(77,182,172,0.12)_0%,rgba(214,178,132,0.05)_45%,transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="mb-6">
            <StatusButton
              text={PROFILE.statusText}
              copyValue={PROFILE.email}
            />
          </div>

          <h1 className="sr-only">
            {PROFILE.name} — {PROFILE.role}
          </h1>

          <MaskRevealUp
            text={`${PROFILE.name}\n${PROFILE.role}`}
            once
            className="min-h-[112px] sm:min-h-[150px]"
            stageClassName="place-items-start text-left"
            titleClassName="font-display text-[2.1rem] font-bold tracking-tight text-[#f3f2ee] leading-[1.08] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#98a0ac] sm:text-lg">
            {PROFILE.pitch}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#98a0ac]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#4db6ac]" />
              {PROFILE.location}
            </span>
            <span className="text-white/20">•</span>
            <span>B.E. CSE (2023–2027) · CGPA 8.5</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f3f2ee] px-5 py-3 text-sm font-semibold text-[#0b0d10] transition-colors hover:bg-[#4db6ac]"
            >
              Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Mohammed-Nabeel-T-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#12151b] px-5 py-3 text-sm font-semibold text-[#f3f2ee] transition-colors hover:border-[#4db6ac]/50"
            >
              <FileDown className="h-4 w-4 text-[#4db6ac]" />
              Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-3 text-sm font-semibold text-[#d5d7dc] transition-colors hover:border-white/25 hover:text-[#f3f2ee]"
            >
              <Mail className="h-4 w-4 text-[#d6b284]" />
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
