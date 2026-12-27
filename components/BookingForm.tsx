import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { yandexBookingForm } from "@/lib/booking-form";
import { ExistingBookingForm, ExistingBookingLink } from "./ExistingBookingForm";

export function BookingLink({ format, className, children }: {
  format: string;
  className: string;
  children: ReactNode;
}) {
  return yandexBookingForm
    ? <a href="#contact" className={className}>{children}</a>
    : <ExistingBookingLink format={format} className={className}>{children}</ExistingBookingLink>;
}

/** Match the existing booking card; the official provider renders the real
 * fields and confirms the submission. A link is available if embedding fails. */
function YandexCallbackForm({ href, embed }: { href: string; embed: string }) {
  return (
    <div className="ym-hide-content ym-disable-keys space-y-3">
      <div className="booking-form-viewport">
        <iframe
          title="Форма обратного звонка"
          src={embed}
          width="100%"
          height="480"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="block w-full border-0 bg-white"
          style={{ colorScheme: "light" }}
        />
      </div>
      <p className="text-xs leading-relaxed text-muted">
        Если форма не открылась, <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent-deep underline hover:text-link-hover">откройте её в новой вкладке</a> или <a href={`tel:${site.phone}`} className="text-accent-deep underline hover:text-link-hover">позвоните</a>.
      </p>
    </div>
  );
}

export function BookingForm() {
  return yandexBookingForm ? <YandexCallbackForm {...yandexBookingForm} /> : <ExistingBookingForm />;
}
