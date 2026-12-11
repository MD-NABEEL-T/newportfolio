"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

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
  const scale = useTransform(springValue, [0, 1], [1, 1.05]);

  const cardInner = (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#12151b] p-5 shadow-2xl shadow-black/50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: item.accent }}
      />

      <div>
        <span
          className="inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium"
          style={{
            borderColor: `${item.accent}40`,
            backgroundColor: `${item.accent}14`,
            color: item.accent,
          }}
        >
          {item.category}
        </span>
        <h3 className="mt-4 font-display text-xl font-bold text-[#f3f2ee]">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#98a0ac]">
          {item.description}
        </p>
      </div>

      {/* Concise terminal/system log snapshot */}
      <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#0b0d10] p-3 font-mono text-[11px] leading-relaxed text-[#98a0ac]">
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
            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#d5d7dc]"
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
        viewport={{ once: true, amount: 0.25 }}
        className={cn(
          "hidden h-[340px] w-[285px] lg:flex",
          className
        )}
      >
        {cardInner}
      </motion.div>

      <div className="flex w-full lg:hidden">{cardInner}</div>
    </>
  );
}

export default function ProductFeatures({ items }: { items: FeatureItem[] }) {
  const angle = 4;

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-5 py-6 lg:flex-row lg:gap-0">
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
              x: isLeft ? 80 : isRight ? -80 : 0,
              y: 28,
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
                delay: idx * 0.1,
              },
            }}
          />
        );
      })}
    </div>
  );
}
