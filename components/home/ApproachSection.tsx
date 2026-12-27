import { approaches } from "@/lib/site";

export function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              02 — Подход
            </p>
            <h2 id="approach-heading" className="mt-4 text-[2.1rem] font-bold leading-[1.04] tracking-[-0.03em] text-ink md:text-[2.9rem] lg:text-[3.05rem]">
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
                    {String(index + 1).padStart(2, "0")} / {String(approaches.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-[22px] font-bold leading-[1.14] tracking-[-0.025em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-muted">{item.text}</p>
                <p className="font-label mt-6 border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                  {item.meta}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
