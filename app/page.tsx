import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import { BookingForm, BookingLink } from "@/components/BookingForm";
import { yandexBookingForm } from "@/lib/booking-form";
import { FaqList } from "@/components/FaqList";
import { Header } from "@/components/Header";
import {
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  ConditionIcon,
  LogoMark,
  PhoneIcon,
  VisitIcon,
} from "@/components/Icons";
import { Reviews } from "@/components/Reviews";
import {
  approaches,
  conditions,
  credentials,
  education,
  experience,
  formats,
  site,
} from "@/lib/site";

const conditionTags = ["Тревога", "Настроение", "Зависимость", "Фобии", "Кризис", "8–15 лет"];

const approachMeta = [
  "40–60 минут",
  "КПТ · ACT · SST",
  "Минимальная достаточная доза",
  "Врачебная тайна",
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#content">
        К содержанию
      </a>
      <JsonLd />
      <Header />

      <main id="content">
        {/* HERO */}
        <section id="top" className="hero-glow relative overflow-hidden border-b border-line">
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

                <h1 className="mt-4 text-[clamp(2.65rem,13.2vw,3.1rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.045em] text-black sm:text-[4.1rem] lg:text-[4.5rem] xl:text-[4.95rem]">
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

        {/* 01 / CONDITIONS */}
        <section id="help" className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
          <SectionHead
            index="01"
            eyebrow="Направления"
            title="С чем я работаю"
            lead="Если трудно объяснить, что происходит, начните с того, что изменилось. Например, когда вы стали хуже спать или чего начали избегать из-за тревоги."
          />

          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {conditions.map((item, index) => (
              <li
                key={item.title}
                className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition duration-200 hover:border-link-light md:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent-deep">
                    <ConditionIcon index={index} className="h-5 w-5" />
                  </span>
                  <span className="font-label rounded-full bg-accent-soft px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-accent-deep">
                    {conditionTags[index]}
                  </span>
                </div>

                <h3 className="mt-6 text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-muted">{item.text}</p>

                <div className="font-label mt-6 flex items-center justify-between border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                  <span>0{index + 1} / 06</span>
                  <span className="transition-colors group-hover:text-link-hover">
                    Кабинет · онлайн
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 02 / APPROACH */}
        <section id="approach" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                  02 — Подход
                </p>
                <h2 className="mt-4 text-[2.1rem] font-bold leading-[1.04] tracking-[-0.03em] text-ink md:text-[2.9rem] lg:text-[3.05rem]">
                  Как проходит лечение
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-[1.6] text-muted">
                  На первой встрече расспрошу, что вас беспокоит и что вы уже пробовали.
                  Обсудим, чем может помочь психотерапия и есть ли смысл назначать лекарства.
                </p>

                <div className="mt-7 max-w-md rounded-2xl border border-line bg-white p-5">
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                    В работе использую
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {["КПТ", "ACT", "SST", "Фармакотерапия по показаниям"].map((method) => (
                      <li
                        key={method}
                        className="font-label rounded-full bg-accent-soft px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-accent-deep"
                      >
                        {method}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {approaches.map((item, index) => (
                  <li
                    key={item.title}
                    className="flex flex-col rounded-2xl border border-line bg-white p-6 transition duration-200 hover:border-link-light md:p-7"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-label flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/75">
                        0{index + 1} / 04
                      </span>
                    </div>
                    <h3 className="mt-5 text-[22px] font-bold leading-[1.14] tracking-[-0.025em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-muted">{item.text}</p>
                    <p className="font-label mt-6 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                      {approachMeta[index]}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 03 / FORMATS */}
        <section id="formats" className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
          <SectionHead
            index="03"
            eyebrow="Стоимость"
            title="Форматы приёма"
            lead="Первый приём в Королёве длится 40–60 минут. Повторно можно встретиться по видеосвязи. Если сложно приехать в кабинет, обсудим выезд на дом."
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {formats.map((item) => {
              const featured = item.featured;
              return (
                <article
                  key={item.title}
                  className={`relative flex flex-col overflow-hidden rounded-[1.5rem] border border-neutral-300 p-6 text-ink shadow-[0_8px_32px_-12px_rgba(47,45,86,0.16)] md:p-8 ${
                    featured
                      ? "pastel-card"
                      : "bg-[#fafafd]"
                  }`}
                >
                  <div className="relative flex items-center justify-between gap-3 lg:min-h-8">
                    <p
                      className={`font-label text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        featured ? "text-black" : "text-ink/60"
                      }`}
                    >
                      {item.meta}
                    </p>
                    {featured ? (
                      <span className="font-label shrink-0 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-ink">
                        Основной
                      </span>
                    ) : null}
                  </div>

                  <h3 className="relative mt-5 text-[24px] font-bold leading-none tracking-[-0.03em] text-ink">
                    {item.title}
                  </h3>

                  <p
                    className={`font-label relative mt-7 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                      featured ? "text-black" : "text-ink/60"
                    }`}
                  >
                    Стоимость
                  </p>
                  <p
                    className={`relative mt-2 font-extrabold leading-[1.05] tracking-[-0.04em] ${
                      item.price.length > 10
                        ? "text-[26px] sm:text-[28px] lg:text-[25px] xl:text-[30px]"
                        : "text-[38px] sm:text-[40px]"
                    } ${featured ? "text-black" : "text-ink"}`}
                  >
                    {item.price}
                  </p>
                  <p
                    className={`relative mt-3 flex-1 text-[14.5px] leading-[1.6] ${
                      featured ? "text-ink/75" : "text-muted"
                    }`}
                  >
                    {item.text}
                  </p>

                  <BookingLink
                    format={item.bookingFormat}
                    className={`font-label relative mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                      featured
                        ? "bg-black text-white hover:bg-black"
                        : "bg-accent text-black hover:bg-black hover:text-white"
                    }`}
                  >
                    Записаться
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </BookingLink>
                </article>
              );
            })}
          </div>
        </section>

        {/* 04 / REVIEWS */}
        <section id="reviews" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
            <SectionHead
              index="04"
              eyebrow="Отзывы"
              title="Отзывы пациентов"
              lead="Отзывы пациентов с сайта СберЗдоровье (DocDoc)."
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[310px_1fr] lg:gap-7">
              <aside className="pastel-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/70 p-7 text-ink shadow-[0_28px_60px_-42px_rgba(110,100,170,0.45)] md:p-8 lg:sticky lg:top-28 lg:self-start">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full border-[22px] border-ink/5"
                />
                <div className="relative">
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-ink/70">
                    Рейтинг на СберЗдоровье
                  </p>
                  <p className="mt-4 text-[64px] font-extrabold leading-none tracking-[-0.055em] text-ink">
                    4.9
                  </p>
                  <p className="mt-2 text-[18px] tracking-[0.16em] text-ink" aria-hidden>
                    ★★★★★
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.55] text-ink/75">
                    Средняя оценка по 49 отзывам пациентов.
                  </p>
                </div>
                <a
                  href={site.sberUrl}
                  className="font-label relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-black"
                  rel="noreferrer"
                  target="_blank"
                >
                  Все отзывы
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
              </aside>

              <Reviews />
            </div>
          </div>
        </section>

        {/* 05 / ABOUT */}
        <section id="about" className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
          <SectionHead index="05" eyebrow="О враче" title="Путь в профессии" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
            <div>
              <p className="max-w-xl text-[24px] font-bold leading-[1.25] tracking-[-0.03em] text-ink md:text-[30px]">
                В медицине с 1987 года. Начинал врачом скорой помощи, затем — психиатрия,
                наркология, психоанализ и когнитивно-поведенческая терапия.{" "}
                <span className="accent-underline">Частный приём веду с 1990 года.</span>
              </p>

              <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-[1.65] text-muted">
                <p>
                  В 2006 году вышла книга «Синдром менеджера» — о выгорании у людей с высокой
                  нагрузкой. Часть пациентов приходит с этим запросом до сих пор.
                </p>
                <p>
                  С 1998 года развиваю отдельное направление — терапевтические и реабилитационные
                  программы в поездках. Оно защищено патентом РФ и известно как{" "}
                  <a
                    className="font-semibold text-accent-deep underline decoration-accent/60 underline-offset-4 transition-colors hover:text-link-hover hover:decoration-link-hover"
                    href={site.onTheRoad}
                    rel="noreferrer"
                    target="_blank"
                  >
                    On the Road
                  </a>
                  . Этот сайт — о регулярном амбулаторном приёме.
                </p>
              </div>

              <ul className="mt-8 grid max-w-xl grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {credentials.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-line pb-4 text-[13.5px] font-medium leading-snug text-ink/85"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent text-ink">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
              <div className="flex items-center gap-2.5">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                <h3 className="text-[20px] font-bold tracking-[-0.025em] text-ink">Опыт</h3>
              </div>
              <ul className="mt-5 space-y-4">
                {experience.map((item) => (
                  <li key={item.title} className="grid grid-cols-[auto_1fr] items-start gap-3">
                    <span className="font-label whitespace-nowrap rounded-md border border-line bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-accent-deep">
                      {item.years}
                    </span>
                    <span className="pt-0.5 text-[14.5px] font-medium leading-snug text-ink/85">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="my-7 h-px bg-line" />

              <div className="flex items-center gap-2.5">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                <h3 className="text-[20px] font-bold tracking-[-0.025em] text-ink">Образование</h3>
              </div>
              <ul className="mt-5 space-y-5">
                {education.map((item) => (
                  <li key={`${item.year}-${item.title}`}>
                    <span className="font-label inline-flex rounded-md border border-line bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-accent-deep">
                      {item.year}
                    </span>
                    <p className="mt-2 text-[14.5px] font-semibold leading-snug text-ink">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-muted">{item.place}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 06 / FAQ */}
        <section id="faq" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                  06 — Вопросы
                </p>
                <h2 className="mt-4 text-[2.1rem] font-bold leading-[1.04] tracking-[-0.03em] text-ink md:text-[2.9rem] lg:text-[3.05rem]">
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

        {/* 07 / CONTACT */}
        <section id="contact" className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8">
            <div className="contact-panel rounded-[2rem] border border-white/70 p-6 shadow-[0_32px_85px_-58px_rgba(100,90,180,0.4)] md:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
                <div>
                  <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                    07 — Запись
                  </p>
                  <h2 className="mt-4 text-[2.3rem] font-bold leading-[1.0] tracking-[-0.035em] text-ink md:text-[3.1rem]">
                    Записаться на приём
                  </h2>
                  <p className="mt-5 max-w-md text-[15px] leading-[1.6] text-muted md:text-[16px]">
                    Позвоните, напишите в Telegram или WhatsApp либо заполните форму. Если не отвечаю — идёт
                    приём, перезвоню.
                  </p>

                  <div className="mt-9 space-y-7">
                    <p>
                      <span className="font-label block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                        Телефон
                      </span>
                      <a
                        href={`tel:${site.phone}`}
                        className="mt-1.5 inline-flex items-center gap-3 text-[34px] font-extrabold leading-tight tracking-[-0.04em] text-ink transition-colors hover:text-link-hover md:text-[42px]"
                      >
                        <PhoneIcon className="hidden h-6 w-6 shrink-0 text-accent-deep sm:block" />
                        {site.phoneDisplay}
                      </a>
                    </p>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <p>
                        <span className="font-label block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                          Telegram
                        </span>
                        <a
                          href={site.telegram}
                          className="mt-2 inline-block text-[15px] font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-link-hover hover:decoration-link-hover"
                          rel="noreferrer"
                          target="_blank"
                        >
                          @yakovdorozhkin
                        </a>
                      </p>
                      <p>
                        <span className="font-label block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                          WhatsApp
                        </span>
                        <a
                          href={site.whatsapp}
                          className="mt-2 inline-block text-[15px] font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-link-hover hover:decoration-link-hover"
                          rel="noreferrer"
                          target="_blank"
                        >
                          Написать сообщение
                        </a>
                      </p>
                      <p>
                        <span className="font-label block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                          Почта
                        </span>
                        <a
                          href={`mailto:${site.email}`}
                          className="mt-2 inline-block break-all text-[15px] font-semibold text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-link-hover hover:decoration-link-hover"
                        >
                          {site.email}
                        </a>
                      </p>
                    </div>

                    <p>
                      <span className="font-label block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                        Адрес
                      </span>
                      <span className="mt-2 block text-[15px] font-medium text-ink/85">
                        {site.address}
                      </span>
                      <a
                        href={site.mapUrl}
                        className="font-label mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-accent-deep underline underline-offset-4 transition-colors hover:text-ink"
                        rel="noreferrer"
                        target="_blank"
                      >
                        Открыть на карте
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </a>
                    </p>
                  </div>


                </div>

                <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_32px_75px_-52px_rgba(0,0,0,0.35)] md:p-8">
                  <h3 className="text-[24px] font-bold tracking-[-0.03em] text-ink">
                    {yandexBookingForm ? "Заказать обратный звонок" : "Оставить заявку"}
                  </h3>
                  <p className="mt-2 text-[14px] text-muted">
                    {yandexBookingForm ? "Укажите только имя и телефон. Перезвоню в рабочее время." : "Напишу в мессенджере или перезвоню в рабочее время."}
                  </p>
                  <div className="mt-6">
                    <BookingForm />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-28 text-white md:pb-0">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-5 py-12 text-[13.5px] text-white/60 md:flex-row md:items-start md:justify-between md:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark inverse className="h-8 w-auto" />
              <p className="text-[16px] font-bold tracking-[-0.02em] text-white">Яков Дорожкин</p>
            </div>
            <p className="mt-3 text-white/65">{site.title}</p>
            <p className="mt-3 max-w-md leading-relaxed text-white/55">
              Информация на сайте не заменяет очную консультацию и не является публичной офертой.
              Имеются противопоказания — необходима консультация специалиста.
            </p>
            <p className="font-label mt-4 text-[10px] uppercase tracking-[0.12em] text-white/55">
              © 2026 Частная практика
            </p>
          </div>
          <div className="flex flex-col gap-2.5 md:items-end">
            <a href="/privacy/" className="transition-colors hover:text-link-light">
              Конфиденциальность
            </a>
            <a
              href={site.onTheRoad}
              className="transition-colors hover:text-link-light"
              rel="noreferrer"
              target="_blank"
            >
              Программа On the Road
            </a>
            <a
              href={site.sberUrl}
              className="transition-colors hover:text-link-light"
              rel="noreferrer"
              target="_blank"
            >
              Профиль на СберЗдоровье
            </a>
            <a
              href={`tel:${site.phone}`}
              className="mt-1 text-[14px] font-bold text-accent transition-colors hover:text-white"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 md:hidden">
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-ink/8 bg-white/92 p-2 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <a
            href={`tel:${site.phone}`}
            className="font-label flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-center text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-black hover:text-white"
          >
            <PhoneIcon className="h-4 w-4" />
            Позвонить
          </a>
          <a
            href={site.telegram}
            className="font-label flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-center text-[11px] font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-black hover:text-white"
            rel="noreferrer"
            target="_blank"
          >
            <ChatIcon className="h-4 w-4" />
            Telegram
          </a>
        </div>
      </div>
    </>
  );
}

function SectionHead({
  index,
  eyebrow,
  title,
  lead,
}: {
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-11 md:mb-14">
      <div className="font-label mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
        <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        {index} — {eyebrow}
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
        <h2 className="max-w-3xl text-[2rem] font-bold leading-[1.04] tracking-[-0.03em] text-ink md:text-[2.9rem] lg:text-[3.15rem]">
          {title}
        </h2>
        {lead ? (
          <p className="max-w-md text-[15px] leading-[1.6] text-muted md:justify-self-end md:pb-1.5">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
