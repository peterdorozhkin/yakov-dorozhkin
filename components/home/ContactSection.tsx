import { ArrowRightIcon, PhoneIcon } from "@/components/Icons";
import { BookingForm } from "@/components/BookingForm";
import { yandexBookingForm } from "@/lib/booking-form";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="contact-panel rounded-[2rem] border border-white/70 p-6 shadow-[0_32px_85px_-58px_rgba(100,90,180,0.4)] md:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
            <div>
              <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                07 — Запись
              </p>
              <h2 id="contact-heading" className="mt-4 text-[2.3rem] font-bold leading-[1.0] tracking-[-0.035em] text-ink md:text-[3.1rem]">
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
  );
}
