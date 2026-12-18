"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconPlus } from "./icons";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({
  items,
  defaultOpen = -1,
  startIndex = 0,
}: {
  items: FaqItem[];
  defaultOpen?: number;
  startIndex?: number;
}) {
  const [open, setOpen] = useState<number>(defaultOpen);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel/50">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${startIndex + i}`}
              className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-white/[0.02] sm:px-6"
            >
              <span className="hidden font-mono text-xs text-gold/80 sm:block">
                {String(startIndex + i + 1).padStart(2, "0")}
              </span>
              <span className={`flex-1 text-[0.98rem] font-semibold transition-colors ${isOpen ? "text-gold" : "text-cream"}`}>
                {item.q}
              </span>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                  isOpen ? "rotate-45 border-gold bg-gold text-ink" : "border-line text-muted"
                }`}
              >
                <IconPlus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${startIndex + i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 pr-12 text-sm leading-relaxed text-muted sm:px-6 sm:pl-[3.4rem]">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
