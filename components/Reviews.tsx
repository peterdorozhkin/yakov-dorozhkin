"use client";

import { useState } from "react";
import { reviews } from "@/lib/site";

const INITIAL_COUNT = 6;

export function Reviews() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? reviews : reviews.slice(0, INITIAL_COUNT);

  return (
    <div>
      <div id="reviews-list" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visible.map((review, index) => (
          <article
            key={`${review.name}-${review.date}-${index}`}
            className="flex flex-col rounded-2xl border border-line bg-white p-6 transition duration-200 hover:border-link-light hover:shadow-[0_18px_40px_-28px_rgba(0,0,0,0.28)]"
          >
            <header className="flex items-start justify-between gap-4">
              <h3 className="text-[16px] font-bold leading-tight tracking-[-0.02em] text-ink">
                {review.name}
              </h3>
              <time dateTime={review.dateTime} className="font-label shrink-0 pt-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/60">
                {review.date}
              </time>
            </header>
            <p
              className="mt-2 text-[13px] tracking-[0.18em] text-accent-deep"
              aria-label="Оценка 5 из 5"
            >
              ★★★★★
            </p>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-ink/75">{review.text}</p>
          </article>
        ))}
      </div>

      {reviews.length > INITIAL_COUNT ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="reviews-list"
          className="font-label mt-6 rounded-full border border-ink/15 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition-colors hover:border-black hover:bg-black hover:text-white"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Свернуть отзывы" : `Показать ещё ${reviews.length - INITIAL_COUNT}`}
        </button>
      ) : null}
    </div>
  );
}
