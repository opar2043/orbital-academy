"use client";

import * as m from "framer-motion/m";
import { ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";

// Closed answers stay in the HTML for search engines, but `visibility: hidden`
// keeps them away from the keyboard and screen readers.
const panel = {
  open: { height: "auto", visibility: "visible" as const },
  closed: { height: 0, transitionEnd: { visibility: "hidden" as const } },
};

export function Accordion({ items }: { items: { question: string; answer: ReactNode }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const open = index === openIndex;
        return (
          <div key={item.question} className="accordion-item">
            <h3>
              <button
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {item.question}
                <ChevronDown size={22} aria-hidden="true" />
              </button>
            </h3>
            <m.div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              className="accordion-panel"
              variants={panel}
              initial={false}
              animate={open ? "open" : "closed"}
              transition={{ duration: 0.24, ease: "easeOut", visibility: { duration: 0 } }}
            >
              <div className="accordion-answer">{item.answer}</div>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
