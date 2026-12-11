import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BookOpen, Briefcase } from "lucide-react";
import nabeelCampus from "@/assets/nabeel-campus.jpeg";
import { AnimatedGitHubIcon } from "@/components/ui/AnimatedIcons";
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
    height: 330,
    width: 54,
    blurb: "Small daily systems compound faster than short bursts of motivation.",
    content: (
      <>
        <P first>
          Most progress in engineering and fitness comes from showing up on ordinary days. Instead of vague goals, I rely on repeatable daily habits — Java DSA practice, steady commits, and clean codebases.
        </P>
        <H>Applied to code</H>
        <P>
          In production apps like Khansa Invoices and SyncPad, steady iteration beat rewrites: verify one edge case, simplify one module, and ship cleanly.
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
    height: 308,
    width: 46,
    blurb: "Focused craft with patience and clear purpose.",
    content: (
      <>
        <P first>
          Building software that solves an immediate problem — whether a supplier's GST billing or a club portal — keeps engineering grounded.
        </P>
        <H>Steady focus</H>
        <P>
          Stay curious, keep fundamentals sharp, and treat every user-facing detail with care.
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
    height: 324,
    width: 50,
    blurb: "National-level presentation on RO purifier water wastage and reuse.",
    content: (
      <>
        <P first>
          Participated in Pen to Podium, a national-level online article and solution presentation on water conservation.
        </P>
        <H>The Hidden Truth</H>
        <P>
          Proposed "RO Purifier Water Wastage: The Hidden Truth" — examining domestic reverse-osmosis reject water volumes and practical household reuse loops.
        </P>
      </>
    ),
  },
  {
    id: "discipline",
    title: "Gym & Craft",
    author: "Off the Keyboard",
    label: "Notes",
    cloth: "#8a6232",
    foil: "#f3ead4",
    height: 294,
    width: 44,
    blurb: "Strength training, steady routines, and clean UI craft.",
    content: (
      <>
        <P first>
          Outside the terminal, I train regularly at the gym. Lifting teaches patience: never skip form for heavier weight, and track progress honestly over months.
        </P>
        <H>UI curiosity</H>
        <P>
          I enjoy studying restrained web motion — how GSAP, Lenis, and typography guide attention without cluttering a page.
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
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 84%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      className="border-t border-[#141619]/8 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Experience & Leadership"
          title="Internships, Lead Roles & Campus"
          subtitle="On-site full-stack engineering, remote event backends, and leading C3 at CAHCET."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div ref={listRef} className="min-w-0 space-y-4 lg:col-span-8">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.org}-${exp.role}`}
                className="exp-card rounded-2xl border border-[#141619]/10 bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#17594a]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.mode}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#141619] sm:text-xl">
                      {exp.role}{" "}
                      <span className="text-[#5a6270]">— {exp.org}</span>
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-medium text-[#b85d3b]">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#5a6270]">
                  {exp.summary}
                </p>

                {(exp.link || exp.repo) && (
                  <div className="mt-4 flex flex-wrap gap-4">
                    {exp.link && (
                      <a
                        href={exp.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17594a] hover:underline"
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
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141619] hover:text-[#17594a]"
                      >
                        <AnimatedGitHubIcon className="h-3.5 w-3.5" />
                        {exp.repo.label}
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CAHCET Campus Photo & Academic Anchor */}
          <div className="min-w-0 lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-[#141619]/10 bg-white shadow-sm">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={nabeelCampus}
                  alt="Mohammed Nabeel T at CAHCET campus"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141619]/90 via-[#141619]/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#141619]/85 p-3.5 text-white backdrop-blur-md">
                  <p className="font-mono text-[10px] tracking-wider text-[#8fd3c5] uppercase">
                    CAHCET · 2023–2027
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold">
                    C. Abdul Hakeem College of Engineering &amp; Technology
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-white/75">
                    B.E. CSE · CGPA 8.5 · C3 Vice President
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Bookshelf (useLayouts) */}
        <div className="mt-16 rounded-3xl border border-[#141619]/10 bg-[#ebe6dc]/60 p-5 sm:p-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#b85d3b] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              Off the Keyboard
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#141619]">
              Books, Presentations &amp; Routine
            </h3>
            <p className="mt-1 text-sm text-[#5a6270]">
              Click any spine to open and flip through pages.
            </p>
          </div>

          <div className="mt-4 flex w-full justify-center overflow-x-clip">
            <Bookshelf books={NABEEL_BOOKS} series="Nabeel's Notes" />
          </div>
        </div>
      </div>
    </section>
  );
}
