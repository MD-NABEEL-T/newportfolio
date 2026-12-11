import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, GitCommitHorizontal } from "lucide-react";
import GaugeChart from "@/components/animata/graphs/gauge-chart";
import BarChart from "@/components/animata/graphs/bar-chart";
import AnimatedFollowButton from "@/components/animata/button/animated-follow-button";
import { AnimatedGitHubIcon } from "@/components/ui/AnimatedIcons";
import SectionHeader from "@/components/ui/SectionHeader";
import { GITHUB_FALLBACK, LEETCODE_STATS } from "@/data/statsData";

export default function StatsSection() {
  const [githubStats, setGithubStats] = useState({
    publicRepos: GITHUB_FALLBACK.publicRepos,
    followers: GITHUB_FALLBACK.followers,
    contributionsLastYear: GITHUB_FALLBACK.contributionsLastYear,
    isLive: false,
  });

  useEffect(() => {
    let active = true;

    async function loadGitHub() {
      try {
        const [userRes, contribRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${GITHUB_FALLBACK.username}`),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${GITHUB_FALLBACK.username}?y=last`
          ),
        ]);

        if (!active) return;

        let publicRepos = GITHUB_FALLBACK.publicRepos;
        let followers = GITHUB_FALLBACK.followers;
        let contributionsLastYear = GITHUB_FALLBACK.contributionsLastYear;
        let gotLive = false;

        if (userRes.status === "fulfilled" && userRes.value.ok) {
          const userData = await userRes.value.json();
          if (typeof userData.public_repos === "number") {
            publicRepos = userData.public_repos;
            gotLive = true;
          }
          if (typeof userData.followers === "number") {
            followers = userData.followers;
          }
        }

        if (contribRes.status === "fulfilled" && contribRes.value.ok) {
          const contribData = await contribRes.value.json();
          if (typeof contribData?.total?.lastYear === "number") {
            contributionsLastYear = contribData.total.lastYear;
            gotLive = true;
          }
        }

        setGithubStats({
          publicRepos,
          followers,
          contributionsLastYear,
          isLive: gotLive,
        });
      } catch {
        // Keep static snapshot fallback cleanly
      }
    }

    loadGitHub();
    return () => {
      active = false;
    };
  }, []);

  const leetcodeTotal = LEETCODE_STATS.totalSolved || 1;
  const barItems = [
    {
      label: `Easy (${LEETCODE_STATS.easy})`,
      progress: Math.round((LEETCODE_STATS.easy / leetcodeTotal) * 100),
      className: "bg-[#17594a] rounded-t-md",
    },
    {
      label: `Medium (${LEETCODE_STATS.medium})`,
      progress: Math.round((LEETCODE_STATS.medium / leetcodeTotal) * 100),
      className: "bg-[#b85d3b] rounded-t-md",
    },
    {
      label: `Hard (${LEETCODE_STATS.hard})`,
      progress: Math.max(8, Math.round((LEETCODE_STATS.hard / leetcodeTotal) * 100)),
      className: "bg-[#8c2f39] rounded-t-md",
    },
  ];

  const leetcodeGaugePercent = Math.min(100, Math.round((LEETCODE_STATS.totalSolved / 100) * 100));
  const githubGaugePercent = Math.min(
    100,
    Math.round((githubStats.contributionsLastYear / 1000) * 100)
  );

  return (
    <section
      id="stats"
      className="border-t border-[#141619]/8 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Activity"
          title="GitHub & LeetCode"
          subtitle="Live GitHub data with static fallback, plus verified Java DSA counts."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* LeetCode Card */}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-[#141619]/10 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#b85d3b]">
                  <Code2 className="h-4 w-4" />
                  LeetCode · @{LEETCODE_STATS.username}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#141619]">
                  {LEETCODE_STATS.totalSolved} Problems Solved
                </h3>
                <p className="mt-1 text-xs text-[#5a6270]">
                  {LEETCODE_STATS.language} · Updated {LEETCODE_STATS.lastUpdated}
                </p>
              </div>

              <a
                href={LEETCODE_STATS.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-[#141619]/12 bg-[#f4f1ea] px-3 py-2 text-xs font-semibold text-[#141619] hover:border-[#b85d3b]"
              >
                Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-6 grid items-center gap-6 sm:grid-cols-2">
              <div className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-[#141619]/8 bg-[#faf8f4] p-5">
                <GaugeChart
                  size={136}
                  gap={70}
                  progress={leetcodeGaugePercent}
                  circleWidth={12}
                  progressWidth={12}
                  trackClassName="text-[#141619]/10"
                  progressClassName="text-[#17594a]"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="font-display text-3xl font-bold text-[#141619]">
                      {LEETCODE_STATS.totalSolved}
                    </span>
                    <span className="block font-mono text-[10px] text-[#5a6270] uppercase">
                      Solved
                    </span>
                  </div>
                </GaugeChart>
                <p className="mt-2 font-mono text-[11px] text-[#5a6270]">
                  Java DSA Practice
                </p>
              </div>

              <div className="min-w-0 space-y-4">
                <BarChart items={barItems} height={105} className="gap-3" />
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                  <div className="rounded-lg border border-[#141619]/8 bg-[#faf8f4] py-2">
                    <span className="block font-bold text-[#17594a]">
                      {LEETCODE_STATS.easy}
                    </span>
                    <span className="text-[10px] text-[#5a6270]">Easy</span>
                  </div>
                  <div className="rounded-lg border border-[#141619]/8 bg-[#faf8f4] py-2">
                    <span className="block font-bold text-[#b85d3b]">
                      {LEETCODE_STATS.medium}
                    </span>
                    <span className="text-[10px] text-[#5a6270]">Medium</span>
                  </div>
                  <div className="rounded-lg border border-[#141619]/8 bg-[#faf8f4] py-2">
                    <span className="block font-bold text-[#8c2f39]">
                      {LEETCODE_STATS.hard}
                    </span>
                    <span className="text-[10px] text-[#5a6270]">Hard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-[#141619]/10 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#17594a]">
                  <AnimatedGitHubIcon className="h-4 w-4" />
                  GitHub · @{GITHUB_FALLBACK.username}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#141619]">
                  {githubStats.contributionsLastYear} Contributions
                </h3>
                <p className="mt-1 text-xs text-[#5a6270]">
                  Last 12 months · {githubStats.isLive ? "Live API" : "Static snapshot"}
                </p>
              </div>

              <a
                href={GITHUB_FALLBACK.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-[#141619]/12 bg-[#f4f1ea] px-3 py-2 text-xs font-semibold text-[#141619] hover:border-[#17594a]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-6 grid items-center gap-6 sm:grid-cols-2">
              <div className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-[#141619]/8 bg-[#faf8f4] p-5">
                <GaugeChart
                  size={136}
                  gap={70}
                  progress={githubGaugePercent}
                  circleWidth={12}
                  progressWidth={12}
                  trackClassName="text-[#141619]/10"
                  progressClassName="text-[#b85d3b]"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="font-display text-2xl font-bold text-[#141619]">
                      {githubStats.contributionsLastYear}
                    </span>
                    <span className="block font-mono text-[10px] text-[#5a6270] uppercase">
                      Last Year
                    </span>
                  </div>
                </GaugeChart>
                <p className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[#5a6270]">
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-[#b85d3b]" />
                  Past year activity
                </p>
              </div>

              <div className="flex min-w-0 flex-col justify-between gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#141619]/8 bg-[#faf8f4] p-4">
                    <p className="font-mono text-[10px] text-[#5a6270] uppercase">
                      Public Repos
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#141619]">
                      {githubStats.publicRepos}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#141619]/8 bg-[#faf8f4] p-4">
                    <p className="font-mono text-[10px] text-[#5a6270] uppercase">
                      Followers
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#141619]">
                      {githubStats.followers}
                    </p>
                  </div>
                </div>

                <a
                  href={GITHUB_FALLBACK.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <AnimatedFollowButton
                    initialText="Follow on GitHub"
                    changeText="Opening @MD-NABEEL-T"
                    className="h-11 w-full rounded-xl border border-[#17594a]/30 bg-[#17594a]/10 text-xs text-[#17594a]"
                    changeTextClassName="bg-[#17594a] text-white"
                    animationType="down-to-up"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
