import { ConditionIcon } from "@/components/Icons";
import { conditions } from "@/lib/site";
import { SectionHead } from "./SectionHead";

export function ConditionsSection() {
  return (
    <section id="help" aria-labelledby="help-heading" className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
      <SectionHead headingId="help-heading"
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
                {item.tag}
              </span>
            </div>

            <h3 className="mt-6 text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-ink">
              {item.title}
            </h3>
            <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-muted">{item.text}</p>

            <div className="font-label mt-6 flex items-center justify-between border-t border-line pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/60">
              <span>{String(index + 1).padStart(2, "0")} / {String(conditions.length).padStart(2, "0")}</span>
              <span className="transition-colors group-hover:text-link-hover">
                Кабинет · онлайн
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
