import React from 'react';
import { Code2, Terminal, Cpu, Binary, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const DsaSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-amber-500" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-red-500" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-emerald-500" />;
      case 'Binary':
      default:
        return <Binary className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <section id="problem-solving" className="py-16 sm:py-24 border-t border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-10">
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              01 // Algorithmic Proficiency
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Problem Solving & DSA
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
            Active competitive programmer focusing on clean time-space trade-offs, standard data structures, and optimal algorithmic implementations in C++.
          </p>
        </div>

        {/* DSA Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {portfolioData.dsaProfiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/60 dark:border-neutral-700/60">
                      {getIcon(profile.iconName)}
                    </span>
                    <div>
                      <h3 className="font-semibold text-sm text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                        {profile.platform}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>
                      <span className="font-mono-code text-xs text-neutral-500 dark:text-neutral-400">
                        @{profile.handle}
                      </span>
                    </div>
                  </div>

                  {profile.badgeText && (
                    <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                      {profile.badgeText}
                    </span>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
                  {profile.stats.map((stat, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="text-neutral-500 dark:text-neutral-400 font-mono-code">{stat.label}</span>
                      <span className="font-medium text-neutral-800 dark:text-neutral-200 font-mono-code">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 flex items-center justify-between text-xs font-mono-code text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white">
                <span>View verified profile</span>
                <span className="text-neutral-400">↗</span>
              </div>
            </a>
          ))}
        </div>

        {/* CS Foundations Pill Card */}
        <div className="mt-6 p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/50 dark:bg-neutral-900/30">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-semibold tracking-tight text-neutral-900 dark:text-white uppercase font-mono-code">
              Core DSA Patterns & Strengths
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono-code">
            {[
              "Dynamic Programming",
              "Graph Algorithms (BFS/DFS, Dijkstra)",
              "Binary Search & Two Pointers",
              "Trees & Segment Trees",
              "C++ Standard Template Library (STL)",
              "Complexity Analysis (Big-O)",
              "Bit Manipulation",
              "Recursion & Backtracking"
            ].map((topic) => (
              <span
                key={topic}
                className="px-2.5 py-1 rounded-md bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 text-neutral-700 dark:text-neutral-300"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
