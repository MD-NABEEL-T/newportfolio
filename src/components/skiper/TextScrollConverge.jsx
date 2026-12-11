import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

function ScrollChar({ char, index, centerIndex, scrollYProgress }) {
  const distance = index - centerIndex;
  const x = useTransform(scrollYProgress, [0, 0.7], [distance * 14, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.7], [distance * 24, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [0.35, 1]);

  if (char === " ") {
    return <span className="inline-block w-2 sm:w-3">&nbsp;</span>;
  }

  return (
    <motion.span
      className="inline-block"
      style={{ x, rotateX, opacity }}
    >
      {char}
    </motion.span>
  );
}

/**
 * Compact, mobile-safe scroll-converge heading inspired by Skiper31 (CharacterV1).
 */
export default function TextScrollConverge({ text, eyebrow }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const chars = text.split("");
  const centerIndex = Math.floor(chars.length / 2);

  return (
    <div ref={ref} className="overflow-hidden py-8 text-center sm:py-12">
      {eyebrow && (
        <p className="mb-2 font-mono text-[11px] tracking-[0.18em] text-[#17594a] uppercase">
          {eyebrow}
        </p>
      )}
      {reducedMotion ? (
        <p className="font-display text-2xl font-bold tracking-tight text-[#141619] sm:text-4xl">
          {text}
        </p>
      ) : (
        <div
          className="font-display text-2xl font-bold tracking-tight text-[#141619] sm:text-4xl"
          style={{ perspective: "500px" }}
        >
          {chars.map((char, idx) => (
            <ScrollChar
              key={`${char}-${idx}`}
              char={char}
              index={idx}
              centerIndex={centerIndex}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      )}
    </div>
  );
}
