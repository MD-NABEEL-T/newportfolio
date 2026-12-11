"use client";

import { useState } from "react";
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

function CardBody({
  item,
  compact = false,
}: {
  item: FeatureItem;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#141619]/12 bg-white shadow-lg shadow-[#141619]/[0.07]",
        compact ? "p-3.5 sm:p-4" : "p-5"
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center rounded-md border px-2 py-0.5 font-mono font-medium",
              compact ? "text-[10px]" : "px-2.5 py-1 text-[11px]"
            )}
            style={{
              borderColor: `${item.accent}35`,
              backgroundColor: `${item.accent}12`,
              color: item.accent,
            }}
          >
            {item.category}
          </span>
          <AnimatedDesktopIcon
            className={cn("text-[#5a6270]", compact ? "h-3.5 w-3.5" : "h-4 w-4")}
          />
        </div>

        <h3
          className={cn(
            "mt-3 font-display font-bold text-[#141619]",
            compact ? "text-base leading-snug sm:text-lg" : "mt-4 text-xl"
          )}
        >
          {item.title}
        </h3>
        <p
          className={cn(
            "mt-1.5 leading-relaxed text-[#5a6270]",
            compact ? "text-[11px] sm:text-xs" : "mt-2 text-sm"
          )}
        >
          {item.description}
        </p>
      </div>

      <div
        className={cn(
          "rounded-xl border border-[#141619]/8 bg-[#f4f1ea] font-mono leading-relaxed text-[#5a6270]",
          compact ? "mt-3 p-2 text-[9px] sm:text-[10px]" : "mt-5 p-3 text-[11px]"
        )}
      >
        {item.previewLines.map((line) => (
          <div key={line} className="truncate">
            <span style={{ color: item.accent }}>$</span> {line}
          </div>
        ))}
      </div>

      <div className={cn("flex flex-wrap gap-1", compact ? "mt-2.5" : "mt-4 gap-1.5")}>
        {item.stack.map((tech) => (
          <span
            key={tech}
            className={cn(
              "rounded-md border border-[#141619]/10 bg-[#faf8f4] font-mono text-[#141619]",
              compact ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[10px]"
            )}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function DesktopFeatureCard({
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

  return (
    <motion.div
      onMouseEnter={() => !reducedMotion && springValue.set(1)}
      onMouseLeave={() => !reducedMotion && springValue.set(0)}
      style={reducedMotion ? undefined : { zIndex, scale }}
      initial={reducedMotion ? undefined : initial}
      whileInView={reducedMotion ? undefined : whileInView}
      viewport={{ once: true, amount: 0.2 }}
      className={cn("hidden h-[340px] w-[290px] lg:flex", className)}
    >
      <CardBody item={item} />
    </motion.div>
  );
}

function MobileFannedDeck({ items }: { items: FeatureItem[] }) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <div className="flex w-full flex-col items-center lg:hidden">
      <div className="relative flex h-[320px] w-full max-w-[340px] items-center justify-center sm:h-[340px] sm:max-w-[540px]">
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          const rel = idx - activeIdx;
          // Wrap relative slot into -1, 0, +1 so left/right cards stay symmetrically fanned
          const slot = rel === 2 ? -1 : rel === -2 ? 1 : rel;

          const xOffset = slot * 46;
          const rotateDeg = slot * 5;
          const yOffset = isActive ? -6 : 10;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Focus ${item.title}`}
              aria-pressed={isActive}
              animate={{
                x: xOffset,
                y: yOffset,
                rotate: rotateDeg,
                scale: isActive ? 1.02 : 0.92,
                zIndex: isActive ? 30 : 20 - Math.abs(slot),
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 240, damping: 24 }
              }
              className="absolute h-[292px] w-[196px] cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-[#17594a] sm:h-[310px] sm:w-[240px]"
            >
              <CardBody item={item} compact />
            </motion.button>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-2">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={cn(
              "rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors",
              idx === activeIdx
                ? "bg-[#17594a] text-white"
                : "border border-[#141619]/12 bg-white text-[#5a6270]"
            )}
          >
            0{idx + 1}
          </button>
        ))}
        <span className="ml-1 font-mono text-[10px] text-[#5a6270]">
          Tap a card
        </span>
      </div>
    </div>
  );
}

export default function ProductFeatures({ items }: { items: FeatureItem[] }) {
  const angle = 4;

  return (
    <div className="relative flex w-full flex-col items-center justify-center py-4 lg:flex-row">
      <MobileFannedDeck items={items} />

      {items.map((item, idx) => {
        const isLeft = idx === 0;
        const isCenter = idx === 1;
        const isRight = idx === 2;

        return (
          <DesktopFeatureCard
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
