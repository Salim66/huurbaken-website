"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { easeOutSoft } from "@/lib/motion";
import { cn } from "@/lib/cn";

type FaqItem = { q: string; a: string };

export default function FaqAccordion({
  items,
  initiallyOpen = 0,
}: {
  items: FaqItem[];
  initiallyOpen?: number;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const reduce = useReducedMotion();

  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-white">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-cream/60 md:px-6"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span className="font-display text-base font-semibold text-forest md:text-lg">
                {item.q}
              </span>
              <ChevronDown
                className={cn(
                  "shrink-0 text-gold-deep transition-transform duration-300 ease-out",
                  isOpen && "rotate-180",
                )}
                size={20}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: 0.28, ease: easeOutSoft }
                  }
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-sm leading-relaxed text-body md:px-6">
                    {item.a}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
