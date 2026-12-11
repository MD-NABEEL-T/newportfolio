import { InfiniteSlider } from "@/components/motion-primitives/infinite-slider";
import SectionHeader from "@/components/ui/SectionHeader";
import { SKILL_GROUPS, SKILLS_MARQUEE } from "@/data/portfolioData";

export default function SkillsSection() {
  const half = Math.ceil(SKILLS_MARQUEE.length / 2);
  const rowOne = SKILLS_MARQUEE.slice(0, half);
  const rowTwo = SKILLS_MARQUEE.slice(half);

  return (
    <section
      id="skills"
      className="border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Skills"
          title="Stack & Infrastructure"
          subtitle="Tools I use across full-stack MERN builds, real-time apps, cloud deployments, and Java DSA."
        />
      </div>

      {/* Motion-Primitives InfiniteSlider Marquee */}
      <div className="space-y-4 py-2">
        <InfiniteSlider gap={16} speed={45} speedOnHover={18}>
          {rowOne.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-white/10 bg-[#12151b] px-4 py-2.5 font-mono text-xs font-medium whitespace-nowrap text-[#f3f2ee]"
            >
              {skill}
            </span>
          ))}
        </InfiniteSlider>

        <InfiniteSlider gap={16} speed={40} speedOnHover={18} reverse>
          {rowTwo.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-white/10 bg-[#12151b] px-4 py-2.5 font-mono text-xs font-medium whitespace-nowrap text-[#d5d7dc]"
            >
              {skill}
            </span>
          ))}
        </InfiniteSlider>
      </div>

      {/* Clear scannable grid below marquee */}
      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-white/[0.08] bg-[#12151b] p-5"
            >
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[#4db6ac] uppercase">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-[#0b0d10] px-2.5 py-1 text-xs text-[#d5d7dc]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
