import { faqs } from "@/lib/site";

export function FaqList() {
  return (
    <div className="divide-y divide-line">
      {faqs.map((item, index) => (
        <details key={item.q} name="faq" open={index === 0} className="group">
          <summary className="flex w-full items-center justify-between gap-5 py-5 text-left">
            <span className="text-[15.5px] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-link-hover md:text-[17px]">
              {item.q}
            </span>
            <span
              aria-hidden
              className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-transparent bg-accent-soft text-lg font-medium leading-none text-accent-deep transition-all duration-200"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-2 text-[14.5px] leading-[1.6] text-muted md:pr-12">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
