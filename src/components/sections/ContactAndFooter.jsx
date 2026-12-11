import { useState } from "react";
import {
  Check,
  Code2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import ToolbarExpandable from "@/components/motion-primitives/toolbar-expandable";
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
        <div className="space-y-3">
          <p className="font-mono text-[11px] text-[#98a0ac] uppercase">
            Direct Email
          </p>
          <p className="truncate font-mono text-xs text-[#f3f2ee]">
            {PROFILE.email}
          </p>
          <div className="flex gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#4db6ac] px-3 py-2 text-xs font-semibold text-[#0b0d10]"
            >
              <Send className="h-3.5 w-3.5" />
              Mail
            </a>
            <button
              type="button"
              onClick={() => copyText(PROFILE.email, "tb-email")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#0b0d10] px-3 py-2 text-xs font-semibold text-[#f3f2ee]"
            >
              {copied === "tb-email" ? (
                <Check className="h-3.5 w-3.5 text-[#4db6ac]" />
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
      label: "Phone",
      title: <Phone className="h-4 w-4" />,
      content: (
        <div className="space-y-3">
          <p className="font-mono text-[11px] text-[#98a0ac] uppercase">
            Phone
          </p>
          <p className="font-mono text-sm text-[#f3f2ee]">
            {PROFILE.phoneDisplay}
          </p>
          <div className="flex gap-2">
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#d6b284] px-3 py-2 text-xs font-semibold text-[#0b0d10]"
            >
              Call
            </a>
            <button
              type="button"
              onClick={() => copyText(PROFILE.phone, "tb-phone")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#0b0d10] px-3 py-2 text-xs font-semibold text-[#f3f2ee]"
            >
              {copied === "tb-phone" ? (
                <Check className="h-3.5 w-3.5 text-[#4db6ac]" />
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
      title: <Github className="h-4 w-4" />,
      content: (
        <div className="space-y-2">
          <p className="font-mono text-[11px] text-[#98a0ac] uppercase">
            Profiles
          </p>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0b0d10] px-3 py-2 text-xs text-[#f3f2ee] hover:border-[#4db6ac]/40"
          >
            <span>GitHub</span>
            <span className="font-mono text-[#98a0ac]">@MD-NABEEL-T</span>
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0b0d10] px-3 py-2 text-xs text-[#f3f2ee] hover:border-[#4db6ac]/40"
          >
            <span>LinkedIn</span>
            <span className="font-mono text-[#98a0ac]">mohammed-nabeel-t</span>
          </a>
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0b0d10] px-3 py-2 text-xs text-[#f3f2ee] hover:border-[#d6b284]/40"
          >
            <span>LeetCode</span>
            <span className="font-mono text-[#98a0ac]">mdnabeelt</span>
          </a>
        </div>
      ),
    },
    {
      id: "resume",
      label: "Resume",
      title: <FileDown className="h-4 w-4" />,
      content: (
        <div className="space-y-3">
          <p className="font-mono text-[11px] text-[#98a0ac] uppercase">
            Resume PDF
          </p>
          <a
            href={PROFILE.resumeUrl}
            download="Mohammed-Nabeel-T-Resume.pdf"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4db6ac] px-3 py-2.5 text-xs font-semibold text-[#0b0d10]"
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
        className="border-t border-white/[0.06] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Contact"
            title="Get In Touch"
            subtitle="Looking for backend and full-stack developer roles in Bangalore, across India, or internationally."
          />

          <div className="rounded-3xl border border-white/10 bg-[#12151b] p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-bold text-[#f3f2ee] sm:text-3xl">
                  Let&apos;s talk engineering, roles, or builds.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#98a0ac] sm:text-base">
                  No contact forms — reach out directly via email or phone, or
                  grab my resume PDF below.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#f3f2ee] px-5 py-3 text-sm font-semibold text-[#0b0d10] transition-colors hover:bg-[#4db6ac]"
                  >
                    <Send className="h-4 w-4" />
                    Send Email
                  </a>

                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.email, "email")}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b0d10] px-5 py-3 text-sm font-semibold text-[#f3f2ee] transition-colors hover:border-[#4db6ac]/50"
                  >
                    {copied === "email" ? (
                      <>
                        <Check className="h-4 w-4 text-[#4db6ac]" />
                        <span className="text-[#4db6ac]">Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#4db6ac]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE.resumeUrl}
                    download="Mohammed-Nabeel-T-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#4db6ac]/35 bg-[#4db6ac]/12 px-5 py-3 text-sm font-semibold text-[#4db6ac] transition-colors hover:bg-[#4db6ac]/20"
                  >
                    <FileDown className="h-4 w-4" />
                    Resume PDF
                  </a>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0b0d10] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#4db6ac]" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate font-mono text-xs text-[#f3f2ee] hover:text-[#4db6ac] sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy email"
                    onClick={() => copyText(PROFILE.email, "email-row")}
                    className="shrink-0 rounded-lg border border-white/10 p-2 text-[#98a0ac] hover:text-white"
                  >
                    {copied === "email-row" ? (
                      <Check className="h-4 w-4 text-[#4db6ac]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0b0d10] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#d6b284]" />
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="font-mono text-xs text-[#f3f2ee] hover:text-[#d6b284] sm:text-sm"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy phone"
                    onClick={() => copyText(PROFILE.phone, "phone-row")}
                    className="shrink-0 rounded-lg border border-white/10 p-2 text-[#98a0ac] hover:text-white"
                  >
                    {copied === "phone-row" ? (
                      <Check className="h-4 w-4 text-[#4db6ac]" />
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
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#0b0d10] py-3 text-xs font-semibold text-[#d5d7dc] hover:border-[#4db6ac]/40 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#0b0d10] py-3 text-xs font-semibold text-[#d5d7dc] hover:border-[#4db6ac]/40 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#0b0d10] py-3 text-xs font-semibold text-[#d5d7dc] hover:border-[#d6b284]/40 hover:text-white"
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

      <footer className="border-t border-white/[0.06] pb-28 pt-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#98a0ac] sm:flex-row sm:px-6">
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
