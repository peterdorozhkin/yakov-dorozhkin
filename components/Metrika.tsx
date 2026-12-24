"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

const COUNTER = 115546252;
const KEY = "yd-analytics-consent-v1";
type Choice = "yes" | "no";
const CONSENT_EVENT = "yd-analytics-consent";
let sessionChoice: Choice | null = null;
type MetrikaFn = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };
const browser = () => window as Window & { ym?: MetrikaFn };

function readChoice(): Choice | null {
  try { const value = localStorage.getItem(KEY); return value === "yes" || value === "no" ? value : null; }
  catch { return sessionChoice; }
}
function saveChoice(value: Choice) {
  sessionChoice = value;
  try { localStorage.setItem(KEY, value); } catch { /* use current session only */ }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function subscribe(listener: () => void) {
  window.addEventListener(CONSENT_EVENT, listener);
  return () => window.removeEventListener(CONSENT_EVENT, listener);
}
function snapshot() {
  return location.origin === "https://yakovdorozhkin.ru" ? readChoice() : "disabled";
}
function serverSnapshot() { return "disabled"; }

function startCounter() {
  const w = browser();
  if (w.ym) return;
  const queue: MetrikaFn = (...args) => { (queue.a ||= []).push(args); };
  queue.l = Date.now();
  w.ym = queue;
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://mc.yandex.ru/metrika/tag.js?id=${COUNTER}`;
  tag.referrerPolicy = "no-referrer";
  document.head.appendChild(tag);
  queue(COUNTER, "init", { defer: true, ssr: true, clickmap: false, trackLinks: false, webvisor: false, ecommerce: false, accurateTrackBounce: false, sendTitle: false });
}

export function Metrika() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (choice !== "yes" || !pathname || lastPath.current === pathname) return;
    startCounter();
    const path = pathname === "/privacy" || pathname === "/privacy/" ? "/privacy/" : "/";
    browser().ym?.(COUNTER, "hit", `${location.origin}${path}`, { title: "", referer: "" });
    lastPath.current = pathname;
  }, [choice, pathname]);

  if (choice !== null) return null;
  function choose(value: Choice) { saveChoice(value); }
  return (
    <aside aria-label="Настройки аналитики" className="fixed inset-x-4 bottom-24 z-[70] mx-auto max-w-[410px] rounded-2xl border border-line bg-white p-4 text-ink shadow-lg md:inset-x-auto md:bottom-5 md:right-5">
      <p className="text-sm font-bold">Помогите улучшить сайт</p>
      <p className="mt-1 text-xs leading-relaxed text-muted">Яндекс Метрика собирает статистику посещений с вашего разрешения. Запись действий и аналитика форм отключены. <a href="/privacy/" className="underline">Подробнее</a>.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold" onClick={() => choose("no")}>Не разрешать</button>
        <button type="button" className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white" onClick={() => choose("yes")}>Разрешить аналитику</button>
      </div>
    </aside>
  );
}

export function AnalyticsSettings() {
  function reset() {
    try { localStorage.removeItem(KEY); } catch { /* browser blocks storage */ }
    window.location.reload();
  }
  return <button type="button" onClick={reset} className="font-semibold text-ink underline underline-offset-4">Изменить настройки аналитики</button>;
}
