import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './Icons';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>('opticals-erp');

  const categories = ['All', 'Flagship', 'Systems & Tools', 'Web & Platforms', 'Hackathon & AI'];

  const filteredProjects = portfolioData.projects.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  const toggleExpand = (id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-8">
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              02 // Engineering Work
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                Featured Projects
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mt-1">
                Production-grade applications, developer productivity tools, university platforms, and award-winning systems.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800/80 shrink-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-xs font-semibold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Cards List */}
        <div className="space-y-6">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <article
                key={project.id}
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 overflow-hidden transition-all hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                {/* Header Row */}
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight">
                          {project.title}
                        </h3>
                        {project.badge && (
                          <span className="text-[11px] font-mono-code font-semibold px-2 py-0.5 rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                            {project.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-2 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-mono-code hover:text-neutral-950 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-600 transition-all"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mt-3">
                    {project.description}
                  </p>

                  {/* Highlights preview */}
                  <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono-code uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold">
                        Key Architectural Outcomes:
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        className="text-xs font-mono-code text-neutral-500 hover:text-neutral-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <span>Hide Details</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <span>View Breakdown</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>

                    <ul className="space-y-1.5">
                      {project.highlights.slice(0, isExpanded ? undefined : 2).map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expanded Problem & Solution Block */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 grid grid-cols-1 md:grid-cols-2 gap-4 bg-neutral-50/60 dark:bg-neutral-950/40 p-4 rounded-xl">
                      <div>
                        <span className="text-[11px] font-mono-code font-bold uppercase text-red-600 dark:text-red-400 tracking-wider">
                          Problem & Friction:
                        </span>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <span className="text-[11px] font-mono-code font-bold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                          Technical Solution:
                        </span>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Tech stack tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono-code bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/50 dark:border-neutral-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
