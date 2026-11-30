"use client";

import { useId, useState } from "react";
import Link from "next/link";
import type { FaqItem } from "@/lib/types";

function renderAnswer(text: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      return (
        <Link key={i} href={match[2]} className="font-medium text-air hover:underline">
          {match[1]}
        </Link>
      );
    }
    return part;
  });
}

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/10 rounded-2xl border border-black/5 bg-white">
      {items.map((item, i) => {
        const id = `${baseId}-faq-${i}`;
        const expanded = open === i;
        return (
          <div key={item.question} className="px-4 sm:px-6">
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-heading text-base font-semibold text-charcoal sm:text-lg"
                aria-expanded={expanded}
                aria-controls={`${id}-panel`}
                id={`${id}-button`}
                onClick={() => setOpen(expanded ? null : i)}
              >
                {item.question}
                <span className="text-leaf" aria-hidden>
                  {expanded ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={`${id}-panel`}
              role="region"
              aria-labelledby={`${id}-button`}
              hidden={!expanded}
              className={expanded ? "pb-5 text-sm leading-relaxed text-charcoal/75 sm:text-base" : "hidden"}
            >
              <p className="whitespace-pre-line">{renderAnswer(item.answer)}</p>
              {item.ctaLabel && item.ctaHref ? (
                <a
                  href={item.ctaHref}
                  className="mt-4 inline-flex items-center justify-center rounded-lg border border-compost/25 bg-white px-4 py-2.5 text-sm font-semibold text-compost transition hover:border-compost hover:bg-mist"
                  target={item.ctaExternal ? "_blank" : undefined}
                  rel={item.ctaExternal ? "noopener noreferrer" : undefined}
                >
                  {item.ctaLabel}
                </a>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
