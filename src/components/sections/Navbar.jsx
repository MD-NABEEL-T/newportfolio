import { useEffect, useState } from "react";
import { FileDown, Menu, Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "What I Build", href: "#what-i-build" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Stats", href: "#stats" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-white/12 bg-[#0b0d10]/85 shadow-2xl shadow-black/60 backdrop-blur-xl"
            : "border-white/[0.06] bg-[#0b0d10]/55 backdrop-blur-md"
        }`}
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#f3f2ee]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4db6ac]/35 bg-[#4db6ac]/10 text-[#4db6ac]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-display text-base tracking-tight">
            nabeel<span className="text-[#4db6ac]">.dev</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#98a0ac] transition-colors hover:bg-white/[0.05] hover:text-[#f3f2ee]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={PROFILE.resumeUrl}
            download="Mohammed-Nabeel-T-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#4db6ac]/35 bg-[#4db6ac]/12 px-3.5 py-2 text-xs font-semibold text-[#4db6ac] transition-colors hover:bg-[#4db6ac]/20"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#12151b] text-[#d5d7dc] lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#12151b]/95 p-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#d5d7dc] hover:bg-white/[0.06]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Mohammed-Nabeel-T-Resume.pdf"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#4db6ac]/35 bg-[#4db6ac]/12 px-4 py-2.5 text-sm font-semibold text-[#4db6ac]"
            >
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
