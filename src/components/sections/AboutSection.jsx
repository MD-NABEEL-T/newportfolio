import nabeelFormal from "@/assets/nabeel-formal.jpeg";
import ApertureReveal from "@/components/animata/scroll/aperture-reveal";
import { ABOUT, PROFILE } from "@/data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="relative border-t border-[#141619]/8">
      <ApertureReveal
        length={2.1}
        className="[--aperture-accent-ink:#ffffff] [--aperture-accent:#17594a] [--aperture-ground:#f4f1ea] [--aperture-ink:#141619] [--aperture-opening:#ded8cb]"
      >
        <ApertureReveal.Media>
          <img
            src={nabeelFormal}
            alt="Mohammed Nabeel T portrait"
            loading="lazy"
            decoding="async"
            className="object-cover object-[center_18%]"
          />
        </ApertureReveal.Media>

        <ApertureReveal.Headline as="h2">
          <ApertureReveal.Lead>{ABOUT.headlineLead}</ApertureReveal.Lead>
          <ApertureReveal.Opening />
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
    </section>
  );
}
