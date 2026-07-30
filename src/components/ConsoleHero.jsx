import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "../data/portfolio.js";
import MonoChip from "./MonoChip.jsx";

// Timing from the design handoff §5.1.
const QUESTION_DELAY = 400;
const QUESTION_SPEED = 34; // ms per character
const ANSWER_PAUSE = 460;
const ANSWER_SPEED = 16; // ms per ANSWER_STEP characters
const ANSWER_STEP = 2;
const HOLD = 5200;

const entries = portfolio.console;
const meta = portfolio.consoleMeta;

/**
 * Scripted analytics console. The answers are hand-written from portfolio.js
 * and there is no free-text input on purpose — the site is static, so a text
 * field would imply inference that never happens.
 */
export default function ConsoleHero() {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [restartToken, setRestartToken] = useState(0);
  const [typedQuery, setTypedQuery] = useState("");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [announced, setAnnounced] = useState("");
  // Auto-rotation must stay silent: announcing every pair would interrupt a
  // screen reader roughly every 10 seconds, forever. Only what the visitor
  // asked for gets announced.
  const userPicked = useRef(false);

  const entry = entries[index];

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedQuery(entry.q);
      setTypedAnswer(entry.a);
      setAnnounced(`${entry.q} ${entry.a}`);
      return undefined;
    }

    let cancelled = false;
    let timer = 0;

    const schedule = (run, delay) => {
      timer = window.setTimeout(() => {
        if (!cancelled) run();
      }, delay);
    };

    const advance = () => {
      userPicked.current = false;
      setIndex((current) => (current + 1) % entries.length);
    };

    const typeAnswer = (position) => {
      if (position > entry.a.length) {
        if (userPicked.current) setAnnounced(`${entry.q} ${entry.a}`);
        schedule(advance, HOLD);
        return;
      }
      setTypedAnswer(entry.a.slice(0, position));
      schedule(() => typeAnswer(position + ANSWER_STEP), ANSWER_SPEED);
    };

    const typeQuery = (position) => {
      if (position > entry.q.length) {
        schedule(() => typeAnswer(0), ANSWER_PAUSE);
        return;
      }
      setTypedQuery(entry.q.slice(0, position));
      schedule(() => typeQuery(position + 1), QUESTION_SPEED);
    };

    setTypedQuery("");
    setTypedAnswer("");
    schedule(() => typeQuery(0), QUESTION_DELAY);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [entry, prefersReducedMotion, restartToken]);

  // Re-picking the current question has to restart it, so bump a token rather
  // than relying on the index alone to re-run the effect.
  const pick = useCallback((next) => {
    userPicked.current = true;
    setIndex(next);
    setRestartToken((token) => token + 1);
  }, []);

  return (
    <div className="overflow-hidden rounded-[13px] border border-moss/20 bg-surface/[0.88] shadow-panel backdrop-blur-[10px]">
      <div className="flex items-center gap-2.5 border-b border-moss/[0.14] bg-panel2/60 px-[17px] py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-clay" />
          <i className="h-2.5 w-2.5 rounded-full bg-moss" />
          <i className="h-2.5 w-2.5 rounded-full bg-ink/25" />
        </span>
        <p className="font-mono text-[11.5px] font-medium text-muted2">{meta.title}</p>
        <span className="ml-auto rounded border border-moss/25 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-moss">
          {entry.ms} ms
        </span>
      </div>

      <div className="flex min-h-[474px] flex-col gap-[15px] px-[19px] pb-[21px] pt-[19px]">
        <div className="flex items-start gap-2.5">
          <span className="font-mono text-[12.5px] font-bold leading-[22px] text-clay" aria-hidden="true">
            ›
          </span>
          <p className="font-mono text-[13.5px] font-medium leading-[22px] text-ink">
            {typedQuery}
            <span
              className="console-caret ml-0.5 inline-block h-4 w-2 bg-moss align-[-2px]"
              aria-hidden="true"
            />
          </p>
        </div>

        <div className="flex flex-wrap gap-[7px] pl-[22px]">
          {meta.stages.map((stage) => (
            <MonoChip key={stage.label} tone={stage.tone} className="text-[10.5px]">
              {stage.label}
            </MonoChip>
          ))}
        </div>

        <div className="flex flex-col gap-[13px] border-t border-moss/[0.14] pt-[15px]">
          <p className="text-[14px] leading-[25px] text-graphite">{typedAnswer}</p>
          <div className="flex flex-wrap gap-2">
            {entry.cites.map((cite) => (
              <a
                key={cite.ref}
                href={cite.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-moss/[0.28] px-[11px] py-[5px] text-[11.5px] font-medium text-moss transition hover:bg-moss/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-pearl"
              >
                {cite.label}
                <ArrowUpRight aria-hidden="true" size={11} strokeWidth={2.4} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted3">
            {meta.suggestionsLabel}
          </p>
          <div className="grid gap-[7px]">
            {entries.map((item, itemIndex) => (
              <button
                key={item.q}
                type="button"
                onClick={() => pick(itemIndex)}
                aria-pressed={itemIndex === index}
                className={`rounded-[7px] border px-3 py-2.5 text-left text-[12.5px] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-pearl ${
                  itemIndex === index
                    ? "border-moss/45 bg-moss/[0.08] text-ink"
                    : "border-moss/[0.16] bg-panel2/50 text-muted hover:border-moss/45"
                }`}
              >
                {item.q.charAt(0).toUpperCase() + item.q.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Announces the finished answer, never the character stream. */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announced}
      </div>
    </div>
  );
}
