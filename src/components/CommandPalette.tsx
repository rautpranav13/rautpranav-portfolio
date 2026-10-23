import React, { useEffect, useRef, useState, useMemo } from 'react';
import { 
  Search, 
  FileText, 
  Copy, 
  Check, 
  Code2, 
  Terminal, 
  Sun, 
  Moon, 
  Layers,
  Award,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';

interface CommandItem {
  id: string;
  title: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  };

  const commands: CommandItem[] = useMemo(() => [
    {
      id: 'resume',
      title: 'View / Download Resume (PDF)',
      category: 'Primary Actions',
      icon: <FileText className="w-4 h-4 text-emerald-500" />,
      action: () => {
        triggerConfetti();
        window.open(portfolioData.personal.resumeUrl, '_blank', 'noopener,noreferrer');
      },
      shortcut: '↵',
    },
    {
      id: 'copy-email',
      title: `Copy Email (${portfolioData.personal.email})`,
      category: 'Contact',
      icon: copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-blue-500" />,
      action: () => {
        navigator.clipboard.writeText(portfolioData.personal.email);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      },
      shortcut: 'C',
    },
    {
      id: 'section-projects',
      title: 'Jump to Featured Projects',
      category: 'Navigation',
      icon: <Layers className="w-4 h-4 text-violet-500" />,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'section-dsa',
      title: 'Jump to Competitive Programming & DSA',
      category: 'Navigation',
      icon: <Code2 className="w-4 h-4 text-amber-500" />,
      action: () => {
        document.getElementById('problem-solving')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'section-awards',
      title: 'Jump to Awards & DIPEX Wins',
      category: 'Navigation',
      icon: <Award className="w-4 h-4 text-amber-500" />,
      action: () => {
        document.getElementById('awards')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'section-skills',
      title: 'Jump to Technical Stack Matrix',
      category: 'Navigation',
      icon: <Sparkles className="w-4 h-4 text-cyan-500" />,
      action: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'github',
      title: 'Open GitHub Profile (@rautpranav13)',
      category: 'External Links',
      icon: <GithubIcon className="w-4 h-4 text-neutral-400" />,
      action: () => window.open(portfolioData.personal.socialLinks.github, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'linkedin',
      title: 'Open LinkedIn Profile',
      category: 'External Links',
      icon: <LinkedinIcon className="w-4 h-4 text-blue-400" />,
      action: () => window.open(portfolioData.personal.socialLinks.linkedin, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'leetcode',
      title: 'Open LeetCode Profile',
      category: 'External Links',
      icon: <LeetCodeIcon className="w-4 h-4 text-amber-500" />,
      action: () => window.open(portfolioData.personal.socialLinks.leetcode, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'codeforces',
      title: 'Open Codeforces Profile',
      category: 'External Links',
      icon: <Terminal className="w-4 h-4 text-red-400" />,
      action: () => window.open(portfolioData.personal.socialLinks.codeforces, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'toggle-theme',
      title: 'Toggle Color Theme (Dark / Light)',
      category: 'Preferences',
      icon: document.documentElement.classList.contains('dark') ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-600" />,
      action: () => {
        const root = document.documentElement;
        if (root.classList.contains('dark')) {
          root.classList.remove('dark');
          localStorage.setItem('theme', 'light');
        } else {
          root.classList.add('dark');
          localStorage.setItem('theme', 'dark');
        }
      },
    },
  ], [copiedEmail]);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const lower = query.toLowerCase();
    return commands.filter(
      (cmd) =>
        cmd.title.toLowerCase().includes(lower) ||
        cmd.category.toLowerCase().includes(lower)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Open/close dialog via native HTMLDialogElement API
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        inputRef.current?.focus();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [isOpen]);

  // Handle native close event (e.g. Esc)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // Fallback for light-dismiss on backdrop click according to modern web guidance
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isInside = (
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width
    );

    if (!isInside) {
      dialog.close();
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const current = filteredCommands[selectedIndex];
      if (current) {
        current.action();
        onClose();
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      className="p-0 bg-transparent max-w-xl w-[92vw] rounded-2xl shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm m-auto border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 overflow-hidden"
      aria-labelledby="command-palette-title"
    >
      <div className="bg-white dark:bg-neutral-900 flex flex-col max-h-[80vh] divide-y divide-neutral-100 dark:divide-neutral-800">
        {/* Header / Input */}
        <div className="flex items-center px-4 py-3 gap-3">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            id="command-palette-title"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or search sections..."
            className="w-full bg-transparent outline-none text-sm placeholder:text-neutral-400 dark:placeholder:text-neutral-500 font-sans"
            autoComplete="off"
            spellCheck="false"
          />
          <kbd className="hidden sm:inline-block text-[11px] font-mono-code px-2 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800">
            ESC
          </kbd>
        </div>

        {/* Command list */}
        <div className="overflow-y-auto p-2 max-h-[60vh] space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
              No matching commands found for <span className="font-mono-code text-neutral-800 dark:text-neutral-200">"{query}"</span>
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-medium'
                      : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <span className="shrink-0 p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/50 dark:border-neutral-700/50">
                      {cmd.icon}
                    </span>
                    <span className="truncate">{cmd.title}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono-code tracking-wider uppercase px-1.5 py-0.5 rounded text-neutral-400 dark:text-neutral-500 bg-neutral-100/50 dark:bg-neutral-800/50">
                      {cmd.category}
                    </span>
                    {cmd.shortcut && (
                      <kbd className="text-[11px] font-mono-code px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400">
                        {cmd.shortcut}
                      </kbd>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-950/50 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-mono-code">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="text-neutral-400 dark:text-neutral-600">rautpranav.dev</span>
        </div>
      </div>
    </dialog>
  );
};
