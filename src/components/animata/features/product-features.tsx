"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { AnimatedDesktopIcon } from "@/components/ui/AnimatedIcons";

interface FeatureItem {
  id: string;
  category: string;
  title: string;
  description: string;
  accent: string;
  stack: string[];
  previewLines: string[];
}

function FeatureCard({
  item,
  className,
  zIndexOffset = 0,
  initial,
  whileInView,
}: {
  item: FeatureItem;
  className?: string;
  zIndexOffset?: number;
  initial?: Record<string, unknown>;
  whileInView?: Record<string, unknown>;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const springValue = useSpring(0, { bounce: 0 });
  const zIndex = useTransform(
    springValue,
    (value) => Math.floor(value * 10) + 10 + zIndexOffset
  );
  const scale = useTransform(springValue, [0, 1], [1, 1.04]);

  const cardInner = (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#141619]/10 bg-white p-5 shadow-lg shadow-[#141619]/[0.05]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium"
            style={{
              borderColor: `${item.accent}35`,
              backgroundColor: `${item.accent}12`,
              color: item.accent,
            }}
          >
            {item.category}
          </span>
          <AnimatedDesktopIcon className="h-4 w-4 text-[#5a6270]" />
        </div>

        <h3 className="mt-4 font-display text-xl font-bold text-[#141619]">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5a6270]">
          {item.description}
        </p>
      </div>

      <div className="mt-5 rounded-xl border border-[#141619]/8 bg-[#f4f1ea] p-3 font-mono text-[11px] leading-relaxed text-[#5a6270]">
        {item.previewLines.map((line) => (
          <div key={line} className="truncate">
            <span style={{ color: item.accent }}>$</span> {line}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {item.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[#141619]/10 bg-[#faf8f4] px-2 py-0.5 font-mono text-[10px] text-[#141619]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <motion.div
        onMouseEnter={() => !reducedMotion && springValue.set(1)}
        onMouseLeave={() => !reducedMotion && springValue.set(0)}
        style={reducedMotion ? undefined : { zIndex, scale }}
        initial={reducedMotion ? undefined : initial}
        whileInView={reducedMotion ? undefined : whileInView}
        viewport={{ once: true, amount: 0.2 }}
        className={cn("hidden h-[340px] w-[290px] lg:flex", className)}
      >
        {cardInner}
      </motion.div>

      <div className="flex w-full min-w-0 lg:hidden">{cardInner}</div>
    </>
  );
}

export default function ProductFeatures({ items }: { items: FeatureItem[] }) {
  const angle = 4;

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-5 py-4 lg:flex-row lg:gap-0">
      {items.map((item, idx) => {
        const isLeft = idx === 0;
        const isCenter = idx === 1;
        const isRight = idx === 2;

        return (
          <FeatureCard
            key={item.id}
            item={item}
            zIndexOffset={isCenter ? 2 : 0}
            className={isLeft ? "lg:-mr-4" : isRight ? "lg:-ml-4" : ""}
            initial={{
              x: isLeft ? 70 : isRight ? -70 : 0,
              y: 24,
              opacity: 0,
              rotate: 0,
              scale: 0.94,
            }}
            whileInView={{
              x: 0,
              y: isCenter ? -10 : 8,
              opacity: 1,
              rotate: isLeft ? -angle : isRight ? angle : 0,
              scale: isCenter ? 1.02 : 0.96,
              transition: {
                type: "spring",
                stiffness: 160,
                damping: 20,
                delay: idx * 0.08,
              },
            }}
          />
        );
      })}
    </div>
  );
}
