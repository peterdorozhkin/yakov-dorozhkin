import { ArrowRightIcon } from "@/components/Icons";
import { BookingLink } from "@/components/BookingForm";
import { formats } from "@/lib/site";
import { SectionHead } from "./SectionHead";

export function FormatsSection() {
  return (
    <section id="formats" aria-labelledby="formats-heading" className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
      <SectionHead headingId="formats-heading"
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
  );
}
