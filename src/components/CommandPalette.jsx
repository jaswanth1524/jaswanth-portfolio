import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { buildSearchIndex, filterSearchIndex } from "../lib/consoleIndex.js";

const FOCUSABLE = 'input, a[href], button:not([disabled])';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const rowRefs = useRef([]);

  const index = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(() => filterSearchIndex(index, query), [index, query]);

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    setQuery("");
    setHighlight(0);
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open]);

  useEffect(() => {
    setHighlight(0);
  }, [query]);

  if (!open) return null;

  const move = (delta) => {
    if (!results.length) return;
    setHighlight((current) => (current + delta + results.length) % results.length);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      rowRefs.current[highlight]?.click();
      return;
    }

    if (event.key === "Tab") {
      const focusable = dialogRef.current?.querySelectorAll(FOCUSABLE);
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-overlay/[0.72] px-4 pt-[110px] backdrop-blur-[4px]"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search the portfolio"
        className="dialog-in w-[640px] max-w-[92vw] overflow-hidden rounded-[14px] border border-moss/[0.28] bg-surface shadow-panel-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-[11px] border-b border-moss/[0.16] px-[18px] py-[15px]">
          <span className="font-mono text-[13px] font-bold text-clay" aria-hidden="true">
            ›
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Query the portfolio — projects, skills, employers, certs…"
            aria-label="Search query"
            className="flex-1 border-0 bg-transparent text-[14px] text-ink outline-none placeholder:text-muted3"
          />
          <kbd className="rounded border border-moss/[0.22] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted3">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-auto p-2">
          {results.length ? (
            results.map((row, rowIndex) => (
              <a
                key={`${row.kind}-${row.title}`}
                ref={(node) => {
                  rowRefs.current[rowIndex] = node;
                }}
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noreferrer" : undefined}
                onClick={onClose}
                onMouseEnter={() => setHighlight(rowIndex)}
                className={`flex items-center gap-[13px] rounded-lg px-3 py-[11px] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-moss ${
                  rowIndex === highlight ? "bg-moss/[0.09]" : ""
                }`}
              >
                <span className="min-w-16 shrink-0 rounded border border-clay/30 px-1.5 py-[3px] text-center font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-clay">
                  {row.kind}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-medium text-ink">{row.title}</span>
                  <span className="block truncate text-[12px] text-muted2">{row.sub}</span>
                </span>
                <ArrowRight aria-hidden="true" className="shrink-0 text-muted3" size={14} />
              </a>
            ))
          ) : (
            <p className="px-3 py-6 text-center text-[13px] text-muted2">
              No matches for “{query}”.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
