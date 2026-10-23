import React, { useState } from 'react';
import { 
  FileText, 
  Copy, 
  Check, 
  ArrowDown, 
  Code2, 
  Terminal, 
  ArrowUpRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';

export const Hero: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleResumeClick = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch {
      // ignore
    }
  };

  return (
    <section id="about" className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono-code mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Open for SDE Intern Roles (Immediate & 2025/2026)</span>
        </div>

        {/* Main Pitch */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
            Pranav Raut
          </h1>
          <p className="text-xl sm:text-2xl text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed">
            Software Development Engineer targeting <span className="text-neutral-950 dark:text-white font-semibold underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4">SDE Intern</span> opportunities. Specializing in C++, systems programming, Flutter architecture, and competitive algorithmic problem solving.
          </p>
        </div>

        {/* Short Bio & Institution */}
        <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono-code text-neutral-500 dark:text-neutral-400 border-l-2 border-neutral-300 dark:border-neutral-700 pl-4 py-1">
          <span>🎓 Sipna College of Engg & Tech, Amravati (B.Tech CSE, 2022–2026)</span>
          <span>•</span>
          <span>🏆 2× DIPEX State Winner ('24 Open Innovation, '25 Healthcare)</span>
        </div>

        {/* Primary CTA Row */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleResumeClick}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-neutral-950 text-sm font-semibold tracking-tight transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <FileText className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
            <span>View Resume (PDF)</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 text-sm font-medium transition-all active:scale-95 cursor-pointer"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400">Email Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-neutral-500" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-sm font-medium transition-colors"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Social & Coding Profiles Dock */}
        <div className="mt-10 pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono-code text-neutral-400 dark:text-neutral-500 mr-1">Profiles:</span>
          
          <a
            href={portfolioData.personal.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono-code border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-950 dark:hover:text-white transition-all"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={portfolioData.personal.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono-code border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-950 dark:hover:text-white transition-all"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>LinkedIn</span>
          </a>

          <a
            href={portfolioData.personal.socialLinks.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono-code border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-950 dark:hover:text-white transition-all"
          >
            <LeetCodeIcon className="w-3.5 h-3.5 text-amber-500" />
            <span>LeetCode</span>
          </a>

          <a
            href={portfolioData.personal.socialLinks.codeforces}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono-code border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-950 dark:hover:text-white transition-all"
          >
            <Terminal className="w-3.5 h-3.5 text-red-500" />
            <span>Codeforces</span>
          </a>

          <a
            href={portfolioData.personal.socialLinks.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono-code border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-950 dark:hover:text-white transition-all"
          >
            <Code2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>HackerRank</span>
          </a>

          <a
            href={portfolioData.personal.socialLinks.geeksforgeeks}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono-code border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-950 dark:hover:text-white transition-all"
          >
            <span>GFG</span>
          </a>
        </div>
      </div>
    </section>
  );
};
