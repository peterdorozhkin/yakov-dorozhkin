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

  return null;
}

export function AnalyticsSettings() {
  const choice = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  function choose(value: Choice) {
    saveChoice(value);
    if (value === "no") window.location.reload();
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
      <span>{choice === "yes" ? "Аналитика включена." : "Аналитика выключена."}</span>
      <button type="button" className="font-semibold text-ink underline underline-offset-4" onClick={() => choose(choice === "yes" ? "no" : "yes")}>
        {choice === "yes" ? "Отключить аналитику" : "Разрешить аналитику"}
      </button>
    </span>
  );
}
