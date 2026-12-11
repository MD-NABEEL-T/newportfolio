import { ArrowUpRight, Github, Lock, RotateCw } from "lucide-react";
import StackedSections from "@/components/animata/scroll/stacked-sections";
import FlipCard from "@/components/animata/card/flip-card";
import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselItem,
  CarouselNavigation,
} from "@/components/motion-primitives/carousel";
import SectionHeader from "@/components/ui/SectionHeader";
import { FEATURED_PROJECTS, OTHER_PROJECTS } from "@/data/portfolioData";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Selected Projects"
          title="Shipped Production Apps & Backends"
          subtitle="Four flagship systems with code, architecture previews, and live deployments where public."
        />

        {/* Top 4 Large Cards using Animata StackedSections */}
        <StackedSections stackOffset={28} paneGap="gap-8" scrollRunway="40px">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl border border-white/10 bg-[#12151b] p-6 shadow-2xl shadow-black/60 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Project Info */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#4db6ac]">
                      {project.index}
                    </span>
                    <span className="h-px w-8 bg-white/15" />
                    <span className="font-mono text-[11px] text-[#98a0ac] uppercase">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[#f3f2ee] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#98a0ac] sm:text-[15px]">
                    {project.description}
                  </p>

                  {project.note && (
                    <p className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#d6b284]/25 bg-[#d6b284]/10 px-3 py-1.5 font-mono text-[11px] text-[#d6b284]">
                      <Lock className="h-3.5 w-3.5 shrink-0" />
                      {project.note}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-[#0b0d10] px-2.5 py-1 font-mono text-[11px] text-[#d5d7dc]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b0d10] px-4 py-2.5 text-xs font-semibold text-[#f3f2ee] transition-colors hover:border-[#4db6ac]/50"
                    >
                      <Github className="h-4 w-4 text-[#4db6ac]" />
                      GitHub Repo
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#4db6ac] px-4 py-2.5 text-xs font-semibold text-[#0b0d10] transition-colors hover:bg-[#66c7be]"
                      >
                        Live Site
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Preview Carousel (Motion-Primitives) */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-[#0b0d10] p-4">
                    <Carousel>
                      <CarouselContent>
                        {project.slides.map((slide) => (
                          <CarouselItem key={slide.label} className="p-1">
                            <div className="flex min-h-[210px] flex-col justify-between rounded-xl border border-white/[0.06] bg-[#141820] p-5">
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] tracking-wider text-[#4db6ac] uppercase">
                                    {slide.label}
                                  </span>
                                  <div className="flex gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-white/15" />
                                    <span className="h-2 w-2 rounded-full bg-white/15" />
                                    <span className="h-2 w-2 rounded-full bg-[#4db6ac]/60" />
                                  </div>
                                </div>

                                <h4 className="mt-3 font-display text-base font-semibold text-[#f3f2ee]">
                                  {slide.title}
                                </h4>
                                <p className="mt-2 text-xs leading-relaxed text-[#98a0ac]">
                                  {slide.summary}
                                </p>
                              </div>

                              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                                {slide.metrics.map((metric) => (
                                  <span
                                    key={metric}
                                    className="rounded-md bg-[#0b0d10] px-2 py-1 font-mono text-[10px] text-[#d6b284]"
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
                        classNameButton="border border-white/10 bg-[#0b0d10]/90 text-[#f3f2ee] hover:bg-[#171b23]"
                      />
                      <CarouselIndicator
                        className="relative bottom-0 mt-3"
                        classNameButton="bg-white/25 data-[active=true]:bg-[#4db6ac]"
                      />
                    </Carousel>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </StackedSections>

        {/* Compact Projects & Hackathons (Flip Cards) */}
        <div className="mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#4db6ac] uppercase">
                More Shipped Work &amp; Hackathons
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#f3f2ee]">
                Event Sites, Canteen App &amp; Sprint Builds
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#98a0ac]">
              <RotateCw className="h-3.5 w-3.5 text-[#d6b284]" />
              Hover or tap cards to flip
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OTHER_PROJECTS.map((item) => (
              <FlipCard
                key={item.id}
                rotate="y"
                className="aspect-auto h-[310px] w-full"
              >
                <FlipCard.Front className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#12151b] p-5">
                  <div>
                    <span className="inline-block rounded-md border border-[#4db6ac]/30 bg-[#4db6ac]/10 px-2.5 py-1 font-mono text-[10px] text-[#4db6ac]">
                      {item.badge}
                    </span>
                    <h4 className="mt-4 font-display text-xl font-bold text-[#f3f2ee]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs font-medium text-[#d6b284]">
                      {item.roleNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#0b0d10] px-2 py-0.5 font-mono text-[10px] text-[#98a0ac]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </FlipCard.Front>

                <FlipCard.Back className="flex flex-col justify-between rounded-2xl border border-[#4db6ac]/35 bg-[#151922] p-5">
                  <div>
                    <h4 className="font-display text-base font-bold text-[#f3f2ee]">
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#d5d7dc]">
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
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b0d10] px-3 py-1.5 text-xs font-semibold text-[#f3f2ee] hover:border-[#4db6ac]/50"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#4db6ac] px-3 py-1.5 text-xs font-semibold text-[#0b0d10]"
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
