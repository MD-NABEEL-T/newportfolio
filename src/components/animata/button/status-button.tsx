"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface StatusButtonProps {
  text: string;
  copyValue?: string;
}

export default function StatusButton({ text, copyValue }: StatusButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    if (!copyValue) return;
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={copyValue ? "Click to copy email" : undefined}
      className="group relative inline-flex min-h-9 max-w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-[#141619]/12 bg-white px-3.5 py-1.5 text-left text-xs font-medium text-[#141619] shadow-xs transition-colors hover:border-[#17594a]/40"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#17594a] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#17594a]" />
      </span>

      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-1.5 text-[#17594a]"
          >
            <Check className="h-3.5 w-3.5 shrink-0" />
            Email copied
          </motion.span>
        ) : (
          <motion.span
            key="status"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="inline-flex flex-wrap items-center gap-1.5 leading-snug"
          >
            <span>{text}</span>
            {copyValue && (
              <Copy className="h-3 w-3 shrink-0 text-[#5a6270] opacity-60 transition-opacity group-hover:opacity-100" />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
