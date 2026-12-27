import { CheckIcon } from "@/components/Icons";
import { credentials, education, experience, site } from "@/lib/site";
import { SectionHead } from "./SectionHead";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
      <SectionHead headingId="about-heading" index="05" eyebrow="О враче" title="Путь в профессии" />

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
  );
}
