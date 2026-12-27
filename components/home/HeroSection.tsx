import Image from "next/image";
import { ArrowRightIcon, ChatIcon, VisitIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="top-heading" className="hero-glow relative overflow-hidden border-b border-line">
      <div className="relative mx-auto max-w-[1180px] px-5 pb-16 pt-12 md:px-8 md:pb-20 md:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-semibold tracking-[-0.01em] text-ink sm:text-[13px]">
              <span>{site.experienceYears} лет врачебного стажа</span>
              <span aria-hidden className="hidden h-4 w-px bg-ink/15 sm:block" />
              <span className="text-muted">Частная практика · Королёв / Москва</span>
            </p>

            <p className="font-label mt-8 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-hero-dot" />
              Психиатр · нарколог · психотерапевт
            </p>

            <h1 id="top-heading" className="mt-4 text-[clamp(2.65rem,13.2vw,3.1rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.045em] text-black sm:text-[4.1rem] lg:text-[4.5rem] xl:text-[4.95rem]">
              Яков
              <br />
              Дорожкин
            </h1>

            <p className="mt-6 max-w-lg text-[16px] font-medium leading-[1.6] text-ink/75 md:text-[17px]">
              Я психиатр-нарколог и психотерапевт. Принимаю в Королёве взрослых и детей с 8 лет.
              Ко мне обращаются с тревогой, паническими атаками, депрессией, бессонницей и зависимостями.
            </p>

            <div className="mt-8 grid max-w-[530px] grid-cols-2 gap-2 sm:grid-cols-[1.65fr_1fr_1fr]">
              <a
                href="#contact"
                className="col-span-2 sm:col-span-1 font-label inline-flex items-center justify-center whitespace-nowrap gap-1.5 rounded-full bg-accent px-2 py-3.5 text-[11px] font-bold uppercase tracking-[0.055em] text-ink transition hover:bg-black hover:text-white"
              >
                Записаться на приём
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href={site.telegram}
                className="font-label inline-flex items-center justify-center whitespace-nowrap gap-1.5 rounded-full border border-ink/15 bg-white px-2 py-3.5 text-[11px] font-bold uppercase tracking-[0.055em] text-ink transition hover:border-black hover:bg-black hover:text-white"
                rel="noreferrer"
                target="_blank"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M21 3 2 11l7 2 9-7-7 8v6l3-4 5 4 3-16q0-1-1-1Z" />
                </svg>
                Telegram
              </a>
              <a
                href={site.whatsapp}
                className="font-label inline-flex items-center justify-center whitespace-nowrap gap-1.5 rounded-full border border-ink/15 bg-white px-2 py-3.5 text-[11px] font-bold uppercase tracking-[0.055em] text-ink transition hover:border-black hover:bg-black hover:text-white"
                rel="noreferrer"
                target="_blank"
              >
                <ChatIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            <ul aria-label="Форматы приёма" className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-ink/80 sm:gap-x-6 sm:text-[13px]">
              {(["Кабинет", "Онлайн", "Выезд"] as const).map((format) => (
                <li key={format} className="flex items-center gap-1.5 sm:gap-2">
                  <span className="grid size-6 place-items-center rounded-full bg-ink text-white sm:size-7">
                    <VisitIcon format={format} />
                  </span>
                  {format}
                </li>
              ))}
            </ul>
          </div>

          <figure
            className="relative mx-auto w-full max-w-[335px] sm:max-w-[365px] lg:mr-2 lg:max-w-[390px]"
          >
            <Image
              src="/dorozhkin-portrait.webp"
              alt="Яков Николаевич Дорожкин"
              width={454}
              height={634}
              unoptimized
              preload
              className="h-auto w-full rounded-[1.7rem]"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
