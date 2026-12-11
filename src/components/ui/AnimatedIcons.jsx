import { motion } from "motion/react";

/**
 * Animated GitHub mark (outline draw + subtle hover lift) inspired by wired-flat style.
 */
export function AnimatedGitHubIcon({ className = "h-4 w-4" }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      whileHover={{ scale: 1.12, rotate: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </motion.svg>
  );
}

/**
 * Animated Desktop outline icon inspired by doodle-outline style.
 */
export function AnimatedDesktopIcon({ className = "h-5 w-5" }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      whileHover={{ y: -2, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      aria-hidden="true"
    >
      <rect x="2.5" y="3.5" width="19" height="13" rx="2.5" />
      <motion.path
        d="M6.5 9.5h5M6.5 12.5h8"
        initial={{ pathLength: 0.7 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
      <path d="M8.5 20.5h7M12 16.5v4" />
    </motion.svg>
  );
}
