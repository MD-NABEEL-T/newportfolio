import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BookOpen, Briefcase, Github } from "lucide-react";
import nabeelCampus from "@/assets/nabeel-campus.jpeg";
import { Bookshelf, H, P } from "@/components/uselayouts/bookshelf";
import SectionHeader from "@/components/ui/SectionHeader";
import { EXPERIENCES } from "@/data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const NABEEL_BOOKS = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    label: "Reading",
    cloth: "#253755",
    foil: "#e9d7a8",
    height: 336,
    width: 56,
    blurb: "Small daily systems compound faster than short bursts of motivation.",
    content: (
      <>
        <P first>
          Most progress in engineering and fitness comes from showing up on ordinary days. Instead of setting vague goals, I rely on repeatable daily checklists — solving DSA problems in Java, shipping small commits, and keeping codebases clean.
        </P>
        <H>Applied to code</H>
        <P>
          In production work like Khansa Invoices and SyncPad, steady iteration beat big rewrites: test one webhook edge case, simplify one component, and ship cleanly.
        </P>
      </>
    ),
  },
  {
    id: "ikigai",
    title: "Ikigai",
    author: "García & Miralles",
    label: "Reading",
    cloth: "#29463b",
    foil: "#e6d9b2",
    height: 312,
    width: 48,
    blurb: "Doing focused craft well, with patience and clear purpose.",
    content: (
      <>
        <P first>
          Finding work that sits at the intersection of what you enjoy building and what people actually use keeps engineering grounded. For me, that means software that solves an immediate problem — whether a supplier's GST workflow or a club portal.
        </P>
        <H>Quiet consistency</H>
        <P>
          Stay curious, keep your tools sharp, and treat every user-facing detail — layout, latency, and error states — with care.
        </P>
      </>
    ),
  },
  {
    id: "pen-to-podium",
    title: "Pen to Podium",
    author: "Mohammed Nabeel T",
    label: "National",
    cloth: "#6f2d2a",
    foil: "#ead6a4",
    height: 328,
    width: 52,
    blurb: "National-level presentation on RO purifier water wastage and practical reuse.",
    content: (
      <>
        <P first>
          Participated in Pen to Podium, a national-level online article and solution presentation focused on water conservation.
        </P>
        <H>The Hidden Truth</H>
        <P>
          Proposed "RO Purifier Water Wastage: The Hidden Truth" — examining domestic reverse-osmosis reject water volumes and practical household reuse loops for non-potable tasks.
        </P>
      </>
    ),
  },
  {
    id: "discipline",
    title: "Training & Craft",
    author: "Off the Keyboard",
    label: "Notes",
    cloth: "#8a6232",
    foil: "#f3ead4",
    height: 298,
    width: 44,
    blurb: "Strength training, steady routines, and building clear interfaces.",
    content: (
      <>
        <P first>
          Outside the terminal, I train regularly at the gym. Lifting teaches patience: you don't skip form for heavier weight, and you track progress honestly over months.
        </P>
        <H>UI curiosity</H>
        <P>
          I also spend time studying restrained, cinematic web motion — how GSAP, Lenis, and typography can guide attention without cluttering a screen.
        </P>
      </>
    ),
  },
];

export default function ExperienceAndBooksSection() {
  const listRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!listRef.current) return;
      const cards = listRef.current.querySelectorAll(".exp-card");
      gsap.from(cards, {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 82%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      className="border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Experience & Leadership"
          title="Internships, Technical Lead & Campus Club"
          subtitle="On-site full-stack engineering, remote event backend delivery, and leading technical initiatives at CAHCET."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div ref={listRef} className="space-y-4 lg:col-span-8">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.org}-${exp.role}`}
                className="exp-card rounded-2xl border border-white/10 bg-[#12151b] p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#4db6ac]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.mode}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#f3f2ee]">
                      {exp.role}{" "}
                      <span className="text-[#98a0ac]">— {exp.org}</span>
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#d6b284]">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#98a0ac]">
                  {exp.summary}
                </p>

                {(exp.link || exp.repo) && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {exp.link && (
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4db6ac] hover:underline"
                      >
                        {exp.link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {exp.repo && (
                      <a
                        href={exp.repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d5d7dc] hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        {exp.repo.label}
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CAHCET Campus Photo & Academic Anchor */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#12151b]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={nabeelCampus}
                  alt="Mohammed Nabeel T at CAHCET campus"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-[#0b0d10]/85 p-3.5 backdrop-blur-md">
                  <p className="font-mono text-[10px] tracking-wider text-[#4db6ac] uppercase">
                    CAHCET · 2023–2027
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#f3f2ee]">
                    C. Abdul Hakeem College of Engineering &amp; Technology
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#98a0ac]">
                    B.E. CSE · CGPA 8.5 · C3 Vice President
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Bookshelf (useLayouts) */}
        <div className="mt-20 rounded-3xl border border-white/[0.08] bg-[#101319] p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#d6b284] uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                Off the Keyboard
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#f3f2ee]">
                Books, Presentations &amp; Daily Routine
              </h3>
              <p className="mt-1 text-sm text-[#98a0ac]">
                Click any spine to pull it off the shelf and flip through pages.
              </p>
            </div>
          </div>

          <div className="mt-4 flex justify-center overflow-x-auto">
            <Bookshelf books={NABEEL_BOOKS} series="Nabeel's Notes" />
          </div>
        </div>
      </div>
    </section>
  );
}
