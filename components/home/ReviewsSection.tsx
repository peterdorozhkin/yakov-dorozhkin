import { ArrowRightIcon } from "@/components/Icons";
import { Reviews } from "@/components/Reviews";
import { site } from "@/lib/site";
import { SectionHead } from "./SectionHead";

export function ReviewsSection() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead headingId="reviews-heading"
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
                {site.rating}
              </p>
              <p className="mt-2 text-[18px] tracking-[0.16em] text-ink" aria-hidden>
                ★★★★★
              </p>
              <p className="mt-4 text-[14px] leading-[1.55] text-ink/75">
                Средняя оценка по {site.reviewCount} отзывам пациентов.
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
  );
}
