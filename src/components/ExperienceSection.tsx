import React from 'react';
import { Award, Users, GraduationCap, ArrowUpRight, Check, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="awards" className="py-16 sm:py-24 border-t border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-10">
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              03 // Honors & Leadership
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Awards & Community
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl">
            State-level competitive championships, technical hackathons, and developer community leadership.
          </p>
        </div>

        {/* Awards Grid */}
        <div className="space-y-4 mb-12">
          <h3 className="text-xs font-mono-code font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Honors & Competition Victories</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portfolioData.awards.map((award, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400 font-semibold">
                      {award.badge}
                    </span>
                    <span className="text-xs font-mono-code text-neutral-400 dark:text-neutral-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {award.year}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-neutral-900 dark:text-white mt-1">
                    {award.title}
                  </h4>
                  <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
                    {award.event}
                  </p>
                  <p className="text-[11px] font-mono-code text-neutral-500 dark:text-neutral-500 mt-1">
                    {award.organizer}
                  </p>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-3 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 leading-relaxed">
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Community */}
        <div className="space-y-4 mb-12">
          <h3 className="text-xs font-mono-code font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-500" />
            <span>Developer Leadership</span>
          </h3>

          {portfolioData.leadership.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
                      {item.role}
                    </h4>
                    {item.badge && (
                      <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-700 dark:text-blue-400 font-semibold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mt-0.5">
                    {item.organization}
                  </p>
                </div>

                <span className="text-xs font-mono-code text-neutral-500 dark:text-neutral-400">
                  {item.period}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                {item.description}
              </p>

              <ul className="space-y-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                    <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {item.link && (
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono-code text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>View Club Repository & Platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Education Timeline */}
        <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/40 dark:bg-neutral-900/30 flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-bold text-neutral-900 dark:text-white">
                {portfolioData.personal.education.degree}
              </h4>
              <span className="text-xs font-mono-code text-neutral-500">
                {portfolioData.personal.education.period}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              {portfolioData.personal.education.institution}
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 font-mono-code">
              Relevant Coursework: Data Structures & Algorithms, Object-Oriented Analysis & Design, Operating Systems, Database Management Systems, Computer Networks, Software Engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
