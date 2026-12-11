import nabeelFormal from "@/assets/nabeel-formal.jpeg";
import ApertureReveal from "@/components/animata/scroll/aperture-reveal";
import { ABOUT, PROFILE } from "@/data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="relative border-t border-white/[0.06]">
      <ApertureReveal
        length={2.1}
        className="[--aperture-accent-ink:#0b0d10] [--aperture-accent:#4db6ac] [--aperture-ground:#0b0d10] [--aperture-ink:#f3f2ee] [--aperture-opening:#171b23]"
      >
        <ApertureReveal.Media>
          <img
            src={nabeelFormal}
            alt="Mohammed Nabeel T portrait"
            loading="lazy"
            decoding="async"
            className="object-cover object-[center_20%]"
          />
        </ApertureReveal.Media>

        <ApertureReveal.Headline as="h2">
          <ApertureReveal.Lead>{ABOUT.headlineLead}</ApertureReveal.Lead>
          <ApertureReveal.Opening>
            <img
              src={nabeelFormal}
              alt=""
              loading="lazy"
              decoding="async"
              className="object-cover object-top"
            />
          </ApertureReveal.Opening>
          <ApertureReveal.Trail>{ABOUT.headlineTrail}</ApertureReveal.Trail>
        </ApertureReveal.Headline>

        <ApertureReveal.Caption>
          <ApertureReveal.Text>{ABOUT.caption}</ApertureReveal.Text>
          <ApertureReveal.Action>
            <a href={PROFILE.resumeUrl} download="Mohammed-Nabeel-T-Resume.pdf">
              Download Resume
            </a>
          </ApertureReveal.Action>
        </ApertureReveal.Caption>

        <ApertureReveal.Hint>Scroll to reveal</ApertureReveal.Hint>
      </ApertureReveal>

      {/* Compact factual strip right beneath ApertureReveal */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {ABOUT.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl border border-white/[0.08] bg-[#12151b] p-4"
            >
              <p className="font-mono text-[11px] tracking-wider text-[#98a0ac] uppercase">
                {fact.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#f3f2ee]">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
