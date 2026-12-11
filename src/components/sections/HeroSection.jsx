import { ArrowUpRight, FileDown, Mail, MapPin } from "lucide-react";
import MaskRevealUp from "@/components/animata/text/mask-reveal-up";
import StatusButton from "@/components/animata/button/status-button";
import { PROFILE } from "@/data/portfolioData";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[380px] w-full max-w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(23,89,74,0.09)_0%,rgba(184,93,59,0.05)_48%,transparent_72%)] blur-3xl"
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
            className="min-h-[100px] sm:min-h-[146px]"
            stageClassName="place-items-start text-left"
            titleClassName="font-display text-[clamp(1.65rem,7vw,3.75rem)] font-bold tracking-tight text-[#141619] leading-[1.1]"
          />

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5a6270] sm:text-lg">
            {PROFILE.pitch}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#5a6270]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#17594a]" />
              {PROFILE.location}
            </span>
            <span className="text-[#141619]/20">•</span>
            <span>B.E. CSE (2023–2027) · CGPA 8.5</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#141619] px-5 py-3 text-sm font-semibold text-[#f4f1ea] transition-colors hover:bg-[#17594a]"
            >
              Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Mohammed-Nabeel-T-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[#141619]/15 bg-white px-5 py-3 text-sm font-semibold text-[#141619] transition-colors hover:border-[#17594a]/50"
            >
              <FileDown className="h-4 w-4 text-[#17594a]" />
              Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#141619]/12 bg-transparent px-5 py-3 text-sm font-semibold text-[#141619] transition-colors hover:bg-white"
            >
              <Mail className="h-4 w-4 text-[#b85d3b]" />
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
