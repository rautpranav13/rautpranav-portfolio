import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Terminal, Layers, Wrench, BookOpen } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-10">
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              04 // Technical Capabilities
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Technical Stack
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl">
            Battle-tested languages, frameworks, and foundational computer science principles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Languages */}
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <Terminal className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider font-mono-code text-neutral-900 dark:text-white">
                Programming Languages
              </h3>
            </div>

            <div className="space-y-3">
              {portfolioData.skills.languages.map((lang) => (
                <div key={lang.name} className="flex items-start justify-between text-xs">
                  <div>
                    <span className="font-semibold text-neutral-900 dark:text-white font-mono-code">
                      {lang.name}
                    </span>
                    <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {lang.detail}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 shrink-0">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & UI */}
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <Layers className="w-4 h-4 text-blue-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider font-mono-code text-neutral-900 dark:text-white">
                Frameworks & Libraries
              </h3>
            </div>

            <div className="space-y-3">
              {portfolioData.skills.frameworks.map((fw) => (
                <div key={fw.name} className="text-xs">
                  <span className="font-semibold text-neutral-900 dark:text-white font-mono-code">
                    {fw.name}
                  </span>
                  <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {fw.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Infrastructure */}
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <Wrench className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider font-mono-code text-neutral-900 dark:text-white">
                Tools & Cloud Infrastructure
              </h3>
            </div>

            <div className="space-y-3">
              {portfolioData.skills.toolsAndInfra.map((tool) => (
                <div key={tool.name} className="text-xs">
                  <span className="font-semibold text-neutral-900 dark:text-white font-mono-code">
                    {tool.name}
                  </span>
                  <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {tool.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CS Core Fundamentals */}
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <BookOpen className="w-4 h-4 text-violet-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider font-mono-code text-neutral-900 dark:text-white">
                CS Core Fundamentals
              </h3>
            </div>

            <ul className="space-y-2.5">
              {portfolioData.skills.csFundamentals.map((concept, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs font-mono-code text-neutral-700 dark:text-neutral-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0"></span>
                  <span>{concept}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
