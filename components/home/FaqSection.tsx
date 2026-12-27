import { ChatIcon } from "@/components/Icons";
import { FaqList } from "@/components/FaqList";
import { site } from "@/lib/site";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              06 — Вопросы
            </p>
            <h2 id="faq-heading" className="mt-4 text-[2.1rem] font-bold leading-[1.04] tracking-[-0.03em] text-ink md:text-[2.9rem] lg:text-[3.05rem]">
              Частые вопросы
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-[1.6] text-muted">
              Не нашли ответ? Напишите в WhatsApp — отвечу лично.
            </p>
            <a
              href={site.whatsapp}
              className="font-label mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition hover:bg-black hover:text-white"
              rel="noreferrer"
              target="_blank"
            >
              <ChatIcon className="h-4 w-4" />
              Задать вопрос
            </a>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
            <FaqList />
          </div>
        </div>
      </div>
    </section>
  );
}
