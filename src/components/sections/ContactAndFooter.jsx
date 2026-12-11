import { useState } from "react";
import {
  Check,
  Code2,
  Copy,
  FileDown,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import ToolbarExpandable from "@/components/motion-primitives/toolbar-expandable";
import { AnimatedGitHubIcon } from "@/components/ui/AnimatedIcons";
import SectionHeader from "@/components/ui/SectionHeader";
import { PROFILE } from "@/data/portfolioData";

export default function ContactAndFooter() {
  const [copied, setCopied] = useState(null);

  const copyText = async (value, id) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const toolbarItems = [
    {
      id: "email",
      label: "Email",
      title: <Mail className="h-4 w-4" />,
      content: (
        <div className="space-y-2.5">
          <p className="font-mono text-[10px] text-[#5a6270] uppercase">
            Email
          </p>
          <p className="truncate font-mono text-xs text-[#141619]">
            {PROFILE.email}
          </p>
          <div className="flex gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#17594a] px-3 py-2 text-xs font-semibold text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
            <button
              type="button"
              onClick={() => copyText(PROFILE.email, "tb-email")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#141619]/15 bg-[#f4f1ea] px-3 py-2 text-xs font-semibold text-[#141619]"
            >
              {copied === "tb-email" ? (
                <Check className="h-3.5 w-3.5 text-[#17594a]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied === "tb-email" ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      ),
    },
    {
      id: "phone",
      label: "WhatsApp",
      title: <MessageCircle className="h-4 w-4" />,
      content: (
        <div className="space-y-2.5">
          <p className="font-mono text-[10px] text-[#5a6270] uppercase">
            WhatsApp &amp; Phone
          </p>
          <p className="font-mono text-sm text-[#141619]">
            {PROFILE.phoneDisplay}
          </p>
          <div className="flex gap-2">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#17594a] px-3 py-2 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => copyText(PROFILE.phone, "tb-phone")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#141619]/15 bg-[#f4f1ea] px-3 py-2 text-xs font-semibold text-[#141619]"
            >
              {copied === "tb-phone" ? (
                <Check className="h-3.5 w-3.5 text-[#17594a]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied === "tb-phone" ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      ),
    },
    {
      id: "links",
      label: "Links",
      title: <AnimatedGitHubIcon className="h-4 w-4" />,
      content: (
        <div className="space-y-2">
          <p className="font-mono text-[10px] text-[#5a6270] uppercase">
            Profiles
          </p>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[#141619]/10 bg-[#f4f1ea] px-3 py-2 text-xs text-[#141619] hover:border-[#17594a]"
          >
            <span>GitHub</span>
            <span className="font-mono text-[#5a6270]">@MD-NABEEL-T</span>
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[#141619]/10 bg-[#f4f1ea] px-3 py-2 text-xs text-[#141619] hover:border-[#17594a]"
          >
            <span>LinkedIn</span>
            <span className="font-mono text-[#5a6270]">mohammed-nabeel-t</span>
          </a>
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[#141619]/10 bg-[#f4f1ea] px-3 py-2 text-xs text-[#141619] hover:border-[#b85d3b]"
          >
            <span>LeetCode</span>
            <span className="font-mono text-[#5a6270]">mdnabeelt</span>
          </a>
        </div>
      ),
    },
    {
      id: "resume",
      label: "Resume",
      title: <FileDown className="h-4 w-4" />,
      content: (
        <div className="space-y-2.5">
          <p className="font-mono text-[10px] text-[#5a6270] uppercase">
            Resume PDF
          </p>
          <a
            href={PROFILE.resumeUrl}
            download="Mohammed-Nabeel-T-Resume.pdf"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#17594a] px-3 py-2.5 text-xs font-semibold text-white"
          >
            <FileDown className="h-4 w-4" />
            Download PDF
          </a>
        </div>
      ),
    },
  ];

  return (
    <>
      <section
        id="contact"
        className="border-t border-[#141619]/8 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Contact"
            title="Get In Touch"
            subtitle="Open to backend and full-stack roles in Bangalore, across India, or internationally."
          />

          <div className="rounded-3xl border border-[#141619]/10 bg-white p-5 shadow-sm sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <h3 className="font-display text-2xl font-bold text-[#141619] sm:text-3xl">
                  Let&apos;s talk engineering, roles, or builds.
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5a6270] sm:text-base">
                  Message me directly on WhatsApp, copy my email, or download my
                  resume PDF.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#17594a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#12483c]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message on WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.email, "email")}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#141619]/15 bg-[#f4f1ea] px-5 py-3 text-sm font-semibold text-[#141619] transition-colors hover:border-[#17594a]"
                  >
                    {copied === "email" ? (
                      <>
                        <Check className="h-4 w-4 text-[#17594a]" />
                        <span className="text-[#17594a]">Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#17594a]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE.resumeUrl}
                    download="Mohammed-Nabeel-T-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#17594a]/30 bg-[#17594a]/10 px-5 py-3 text-sm font-semibold text-[#17594a] transition-colors hover:bg-[#17594a] hover:text-white"
                  >
                    <FileDown className="h-4 w-4" />
                    Resume PDF
                  </a>
                </div>
              </div>

              <div className="min-w-0 space-y-3 lg:col-span-5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#141619]/10 bg-[#faf8f4] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#17594a]" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate font-mono text-xs text-[#141619] hover:text-[#17594a] sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy email"
                    onClick={() => copyText(PROFILE.email, "email-row")}
                    className="shrink-0 rounded-lg border border-[#141619]/12 bg-white p-2 text-[#5a6270] hover:text-[#141619]"
                  >
                    {copied === "email-row" ? (
                      <Check className="h-4 w-4 text-[#17594a]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#141619]/10 bg-[#faf8f4] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#b85d3b]" />
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="font-mono text-xs text-[#141619] hover:text-[#b85d3b] sm:text-sm"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy phone"
                    onClick={() => copyText(PROFILE.phone, "phone-row")}
                    className="shrink-0 rounded-lg border border-[#141619]/12 bg-white p-2 text-[#5a6270] hover:text-[#141619]"
                  >
                    {copied === "phone-row" ? (
                      <Check className="h-4 w-4 text-[#17594a]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#141619]/10 bg-[#faf8f4] py-3 text-xs font-semibold text-[#141619] hover:border-[#17594a]"
                  >
                    <AnimatedGitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#141619]/10 bg-[#faf8f4] py-3 text-xs font-semibold text-[#141619] hover:border-[#17594a]"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#141619]/10 bg-[#faf8f4] py-3 text-xs font-semibold text-[#141619] hover:border-[#b85d3b]"
                  >
                    <Code2 className="h-4 w-4" />
                    LeetCode
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#141619]/8 pb-28 pt-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#5a6270] sm:flex-row sm:px-6">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React,
            Vite &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px]">{PROFILE.location}</p>
        </div>
      </footer>

      <ToolbarExpandable items={toolbarItems} />
    </>
  );
}
