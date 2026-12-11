import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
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
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-[#141619]/12 bg-white/88 shadow-lg shadow-[#141619]/[0.06] backdrop-blur-xl"
            : "border-[#141619]/8 bg-white/65 backdrop-blur-md"
        }`}
      >
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight text-[#141619] hover:text-[#17594a]"
        >
          Mohammed Nabeel T
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#5a6270] transition-colors hover:bg-[#141619]/[0.05] hover:text-[#141619]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={PROFILE.resumeUrl}
            download="Mohammed-Nabeel-T-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#17594a]/25 bg-[#17594a]/10 px-3.5 py-2 text-xs font-semibold text-[#17594a] transition-colors hover:bg-[#17594a] hover:text-white"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#141619]/12 bg-white text-[#141619] lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#141619]/12 bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#141619] hover:bg-[#f4f1ea]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Mohammed-Nabeel-T-Resume.pdf"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#17594a] px-4 py-2.5 text-sm font-semibold text-white"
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
