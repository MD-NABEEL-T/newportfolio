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
      className="border-t border-[#141619]/8 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Skills"
          title="Stack & Infrastructure"
          subtitle="MERN, real-time sync, cloud deployment, and Java DSA."
        />
      </div>

      {/* Motion-Primitives InfiniteSlider Marquee */}
      <div className="space-y-3 py-2">
        <InfiniteSlider gap={12} speed={45} speedOnHover={18}>
          {rowOne.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-[#141619]/10 bg-white px-4 py-2 font-mono text-xs font-medium whitespace-nowrap text-[#141619] shadow-xs"
            >
              {skill}
            </span>
          ))}
        </InfiniteSlider>

        <InfiniteSlider gap={12} speed={40} speedOnHover={18} reverse>
          {rowTwo.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-[#141619]/10 bg-white px-4 py-2 font-mono text-xs font-medium whitespace-nowrap text-[#5a6270] shadow-xs"
            >
              {skill}
            </span>
          ))}
        </InfiniteSlider>
      </div>

      {/* Compact grouped grid */}
      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="min-w-0 rounded-2xl border border-[#141619]/10 bg-white p-5 shadow-xs"
            >
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[#17594a] uppercase">
                {group.label}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#141619]/8 bg-[#f4f1ea] px-2.5 py-1 text-xs text-[#141619]"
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
