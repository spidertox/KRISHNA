import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { autocompleteCommand, executeTerminalCommand } from '../utils/terminalCommands.js';

const QUICK_COMMANDS = ['help', 'whoami', 'projects', 'stack', 'snapshot', 'connect'];

export function TerminalModal({
  open,
  lang,
  copy,
  onClose,
  onSetLang,
  onSetMode,
}) {
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState(() =>
    copy.terminal.welcome.map((text, idx) => ({ id: `init-${idx}`, kind: 'out', text }))
  );
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, open]);

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = executeTerminalCommand(trimmed, lang);

    if (result.action?.type === 'clear') {
      setEntries([]);
      setInput('');
      setHistory((prev) => [trimmed, ...prev.slice(0, 24)]);
      setHistoryIdx(-1);
      return;
    }

    if (result.action?.type === 'close') {
      setInput('');
      onClose();
      return;
    }

    const stamp = Date.now();
    const nextEntries = [
      { id: `${stamp}-cmd`, kind: 'cmd', text: `$ ${trimmed}` },
      ...result.lines.map((line, idx) => ({
        id: `${stamp}-out-${idx}`,
        kind: 'out',
        text: line,
      })),
    ];

    setEntries((prev) => [...prev, ...nextEntries]);
    setHistory((prev) => [trimmed, ...prev.slice(0, 24)]);
    setHistoryIdx(-1);
    setInput('');

    if (result.action?.type === 'setLang') {
      onSetLang(result.action.payload);
    } else if (result.action?.type === 'setMode') {
      onSetMode(result.action.payload);
    } else if (result.action?.type === 'openUrl') {
      window.open(result.action.payload, '_blank', 'noopener,noreferrer');
    } else if (result.action?.type === 'scroll') {
      const target = document.getElementById(result.action.payload);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      setInput((prev) => autocompleteCommand(prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const quickLangCmd = lang === 'en' ? 'lang hi' : 'lang en';

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={copy.terminal.title}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="card-hairline flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-canvas shadow-glow"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-panel px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-ink">
                <Terminal className="h-4 w-4 text-cyber" />
                <span>{copy.terminal.title}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded-lg p-1 text-muted transition hover:bg-white/10 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-panel/60 px-4 py-2">
              {[...QUICK_COMMANDS, quickLangCmd].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-md border border-white/10 bg-elevated px-2 py-1 font-mono text-[11px] text-muted transition hover:border-cyber/60 hover:text-ink"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div
              ref={scrollRef}
              className="terminal-scanlines flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
            >
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className={
                    entry.kind === 'cmd'
                      ? 'pt-1 font-bold text-cyber'
                      : 'whitespace-pre-wrap text-ink/90'
                  }
                >
                  {entry.text}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="border-t border-white/10 bg-panel/90 px-4 py-3"
            >
              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
                <span className="shrink-0 font-bold text-crimson">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={copy.terminal.placeholder}
                  aria-label="Terminal command input"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-ink placeholder:text-muted/60 focus:outline-none"
                />
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-muted">{copy.terminal.hint}</p>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
