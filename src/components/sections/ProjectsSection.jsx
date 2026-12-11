import { ArrowUpRight, Lock, RotateCw } from "lucide-react";
import StackedSections from "@/components/animata/scroll/stacked-sections";
import FlipCard from "@/components/animata/card/flip-card";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselItem,
  CarouselNavigation,
} from "@/components/motion-primitives/carousel";
import TextScrollConverge from "@/components/skiper/TextScrollConverge";
import { AnimatedGitHubIcon } from "@/components/ui/AnimatedIcons";
import SectionHeader from "@/components/ui/SectionHeader";
import { FEATURED_PROJECTS, OTHER_PROJECTS } from "@/data/portfolioData";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-[#141619]/8 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <TextScrollConverge
          eyebrow="Selected Work"
          text="Production Apps & Backends"
        />

        <SectionHeader
          eyebrow="Featured 01–04"
          title="Built & Shipped"
          subtitle="Four flagship systems with source repositories, architecture notes, and public deployments."
        />

        {/* Top 4 Large Cards using Animata StackedSections */}
        <StackedSections stackOffset={24} paneGap="gap-6" scrollRunway="24px">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl border border-[#141619]/10 bg-white p-5 shadow-xl shadow-[#141619]/[0.05] sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
                {/* Project Info */}
                <div className="min-w-0 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#17594a]">
                      {project.index}
                    </span>
                    <span className="h-px w-6 bg-[#141619]/15" />
                    <span className="font-mono text-[11px] text-[#5a6270] uppercase">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#141619] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5a6270] sm:text-[15px]">
                    {project.description}
                  </p>

                  {project.note && (
                    <p className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border border-[#b85d3b]/25 bg-[#b85d3b]/8 px-3 py-1.5 font-mono text-[11px] text-[#b85d3b]">
                      <Lock className="h-3.5 w-3.5 shrink-0" />
                      <span>{project.note}</span>
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#141619]/10 bg-[#f4f1ea] px-2.5 py-1 font-mono text-[11px] text-[#141619]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#141619]/15 bg-[#faf8f4] px-4 py-2.5 text-xs font-semibold text-[#141619] transition-colors hover:border-[#17594a]"
                    >
                      <AnimatedGitHubIcon className="h-4 w-4 text-[#17594a]" />
                      GitHub Repo
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#17594a] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#12483c]"
                      >
                        Live Site
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Preview Carousel (Motion-Primitives) */}
                <div className="min-w-0 lg:col-span-5">
                  <div className="rounded-2xl border border-[#141619]/10 bg-[#f4f1ea] p-3 sm:p-4">
                    <Carousel>
                      <CarouselContent>
                        {project.slides.map((slide) => (
                          <CarouselItem key={slide.label} className="p-0.5">
                            <div className="flex min-h-[195px] flex-col justify-between rounded-xl border border-[#141619]/8 bg-white p-4 sm:p-5">
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] tracking-wider text-[#17594a] uppercase">
                                    {slide.label}
                                  </span>
                                  <div className="flex gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-[#141619]/15" />
                                    <span className="h-2 w-2 rounded-full bg-[#141619]/15" />
                                    <span className="h-2 w-2 rounded-full bg-[#17594a]/70" />
                                  </div>
                                </div>

                                <h4 className="mt-3 font-display text-base font-semibold text-[#141619]">
                                  {slide.title}
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#5a6270]">
                                  {slide.summary}
                                </p>
                              </div>

                              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#141619]/8 pt-3">
                                {slide.metrics.map((metric) => (
                                  <span
                                    key={metric}
                                    className="rounded-md bg-[#f4f1ea] px-2 py-1 font-mono text-[10px] text-[#b85d3b]"
                                  >
                                    {metric}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselNavigation
                        alwaysShow
                        className="left-1 w-[calc(100%-0.5rem)]"
                        classNameButton="border border-[#141619]/12 bg-white/95 text-[#141619] hover:bg-[#f4f1ea]"
                      />
                      <CarouselIndicator
                        className="relative bottom-0 mt-3"
                        classNameButton="bg-[#141619]/20"
                      />
                    </Carousel>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </StackedSections>

        {/* Compact Projects & Hackathons (Flip Cards) */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#17594a] uppercase">
                More Work &amp; Hackathons
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#141619]">
                Event Sites, Canteen App &amp; Sprints
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5a6270]">
              <RotateCw className="h-3.5 w-3.5 text-[#b85d3b]" />
              Hover or tap cards to flip
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OTHER_PROJECTS.map((item) => (
              <FlipCard
                key={item.id}
                rotate="y"
                className="aspect-auto h-[290px] w-full min-w-0"
              >
                <FlipCard.Front className="flex flex-col justify-between rounded-2xl border border-[#141619]/10 bg-white p-5 shadow-sm">
                  <div>
                    <span className="inline-block rounded-md border border-[#17594a]/25 bg-[#17594a]/8 px-2.5 py-1 font-mono text-[10px] font-medium text-[#17594a]">
                      {item.badge}
                    </span>
                    <h4 className="mt-4 font-display text-xl font-bold text-[#141619]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs font-medium text-[#b85d3b]">
                      {item.roleNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#141619]/10 bg-[#f4f1ea] px-2 py-0.5 font-mono text-[10px] text-[#5a6270]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </FlipCard.Front>

                <FlipCard.Back className="flex flex-col justify-between rounded-2xl border border-[#17594a]/30 bg-[#17594a] p-5 text-white shadow-md">
                  <div>
                    <h4 className="font-display text-base font-bold">
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/90">
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className="flex flex-wrap gap-2 pt-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      <AnimatedGitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#17594a]"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </FlipCard.Back>
              </FlipCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
