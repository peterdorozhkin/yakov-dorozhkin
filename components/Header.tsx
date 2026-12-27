"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChatIcon, LogoMark } from "@/components/Icons";
import { site } from "@/lib/site";

const links = [
  { href: "#help", label: "Направления" },
  { href: "#approach", label: "Подход" },
  { href: "#formats", label: "Стоимость" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#about", label: "О враче" },
  { href: "#faq", label: "Вопросы" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/6 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-3">
          <LogoMark className="h-8 w-auto sm:h-9" />
          <span className="leading-none">
            <span className="block whitespace-nowrap text-[1.05rem] font-bold tracking-[-0.025em] text-ink">
              Яков Дорожкин
            </span>
            <span className="mt-1.5 hidden whitespace-nowrap text-[10.5px] font-medium tracking-[0.01em] text-muted sm:block">
              психиатр · нарколог · психотерапевт
            </span>
          </span>
        <span className="sr-only"> — на главную</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Разделы сайта">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/60 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={`tel:${site.phone}`}
            className="hidden whitespace-nowrap text-[12.5px] font-semibold tracking-[-0.01em] text-ink/80 transition-colors hover:text-link-hover xl:inline-flex"
          >
            {site.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="font-label hidden items-center gap-2 whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition hover:bg-black hover:text-white sm:inline-flex"
          >
            Записаться
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/10 bg-white text-ink transition-colors hover:border-black hover:bg-black hover:text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Закрыть меню" : "Открыть меню"}</span>
            <span aria-hidden className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-5 rounded-full bg-current transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-current transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
          id="mobile-nav"
          hidden={!open}
          className="border-t border-ink/6 bg-white shadow-[0_24px_50px_-30px_rgba(0,0,0,0.3)] lg:hidden"
          aria-label="Мобильная навигация"
        >
          <ul className="mx-auto grid max-w-[1180px] gap-0.5 px-5 py-4 md:px-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold tracking-[-0.01em] text-ink transition-colors hover:bg-link-pale"
                >
                  {link.label}
                  <span aria-hidden className="text-ink/55">
                    →
                  </span>
                </a>
              </li>
            ))}
            <li className="mt-2 flex flex-wrap gap-2.5 border-t border-ink/8 px-1 pt-4">
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-black hover:text-white"
              >
                {site.phoneDisplay}
              </a>
              <a
                href={site.telegram}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[12px] font-bold text-ink transition-colors hover:bg-black hover:text-white"
                rel="noreferrer"
                target="_blank"
                onClick={() => setOpen(false)}
              >
                <ChatIcon className="h-4 w-4" />
                Telegram
              </a>
            </li>
          </ul>
        </nav>
    </header>
  );
}
