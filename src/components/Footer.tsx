import React, { useState } from 'react';
import { 
  Copy, 
  Check, 
  ArrowUp, 
  ArrowUpRight 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100/50 dark:bg-neutral-950/50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pb-12 border-b border-neutral-200 dark:border-neutral-800">
          <div className="space-y-2">
            <span className="text-xs font-mono-code uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Get In Touch
            </span>
            <h3 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Let's build something remarkable.
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md">
              Actively seeking SDE Intern opportunities. Whether you want to discuss algorithmic problem solving, C++ systems, Flutter architecture, or university projects, feel free to reach out.
            </p>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-neutral-900 text-sm font-semibold transition-all shadow-xs"
            >
              <span>Send Email</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-mono-code text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{portfolioData.personal.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Metadata & Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span>© {new Date().getFullYear()} Pranav Raut</span>
            <span>•</span>
            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors underline underline-offset-2"
            >
              resume.pdf
            </a>
            <span>•</span>
            <span className="text-neutral-400 dark:text-neutral-600">
              Hosted on Cloudflare (Pages / Workers)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-[11px] text-neutral-400 dark:text-neutral-500">
              Press <kbd className="px-1.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700 bg-neutral-200/50 dark:bg-neutral-800 text-[10px]">⌘K</kbd> to search
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
