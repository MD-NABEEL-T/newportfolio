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
      className="group relative inline-flex h-9 cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-white/10 bg-[#12151b] px-3.5 text-xs font-medium text-[#d5d7dc] transition-colors hover:border-[#4db6ac]/40 hover:text-[#f3f2ee]"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4db6ac] opacity-65" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4db6ac]" />
      </span>

      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-1.5 text-[#4db6ac]"
          >
            <Check className="h-3.5 w-3.5" />
            Email copied to clipboard
          </motion.span>
        ) : (
          <motion.span
            key="status"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2"
          >
            <span>{text}</span>
            {copyValue && (
              <Copy className="h-3 w-3 text-[#98a0ac] opacity-60 transition-opacity group-hover:opacity-100" />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
