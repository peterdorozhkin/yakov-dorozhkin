"use client";

import { FormEvent, useState } from "react";
import { bookingFormats, site } from "@/lib/site";
import { yandexBookingForm } from "@/lib/booking-form";

const inputClass =
  "min-w-0 w-full rounded-xl border border-ink/12 bg-surface px-3.5 py-3 text-[15px] text-ink placeholder:text-muted/80 transition duration-200 focus:border-accent-deep focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/25";

const labelClass =
  "font-label grid grid-cols-1 gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/65";

export function BookingLink({ format, className, children }: {
  format: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const select = document.querySelector<HTMLSelectElement>('#contact select[name="format"]');
        if (select) select.value = format;
      }}
    >
      {children}
    </a>
  );
}

const staticBooking = process.env.NEXT_PUBLIC_STATIC_BOOKING === "1";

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

function ExistingBookingForm() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "failed">("ready");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (staticBooking) {
      if (data.website) return;
      const body = ["Здравствуйте! Хотел(а) бы записаться на приём.", "Имя: " + data.name, "Телефон: " + data.phone, "Формат: " + data.format].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Заявка на приём")}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      setStatus(response.ok && result.accepted ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent" && !staticBooking) {
    return <p role="status" className="rounded-2xl bg-accent-soft p-5">
      Заявка отправлена врачу. Дождитесь подтверждения времени приёма.
    </p>;
  }

  return (
    <form method="post" className="ym-hide-content ym-disable-keys grid grid-cols-1 gap-5" onSubmit={onSubmit}>
      <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Имя
          <input
            name="name" maxLength={80} pattern=".*\S.*"
            required
            autoComplete="name"
            placeholder="Как к вам обращаться"
            className={`${inputClass} font-sans text-[15px] font-normal normal-case tracking-normal placeholder:font-normal`}
          />
        </label>
        <label className={labelClass}>
          Телефон
          <input
            name="phone" maxLength={30} pattern="[+]?(?:[ \(\)\-]*[0-9]){7,15}[ \(\)\-]*" title="Введите от 7 до 15 цифр"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7"
            className={`${inputClass} font-sans text-[15px] font-normal normal-case tracking-normal placeholder:font-normal`}
          />
        </label>
      </div>
      <label className={labelClass}>
        Формат приёма
        <select
          name="format"
          className={`${inputClass} font-sans text-[15px] font-normal normal-case tracking-normal`}
          defaultValue={bookingFormats[0]}
        >
          {bookingFormats.map(format => <option key={format}>{format}</option>)}
        </select>
      </label>
      {!staticBooking && <label className={labelClass}>
        Комментарий
        <textarea
          name="message"
          rows={3} maxLength={500}
          className={`${inputClass} resize-y font-sans text-[15px] font-normal normal-case tracking-normal placeholder:font-normal`}
          placeholder="Удобное время для связи. Не указывайте медицинские сведения."
        />
      </label>}
      {staticBooking && status === "sent" && <p role="status" className="rounded-xl bg-accent-soft p-3 text-sm">Откроется черновик письма. Проверьте его и нажмите «Отправить» в почтовой программе. Если она не открылась, <a className="underline" href={`mailto:${site.email}`}>напишите врачу</a> или позвоните.</p>}
      {status === "failed" && (
        <p role="alert">Не удалось подтвердить отправку. Напишите на <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> или позвоните врачу.</p>
      )}
      <label className="flex items-start gap-2 text-xs leading-relaxed text-muted">
        <input type="checkbox" name="consent" required className="mt-1 accent-accent-deep" />
        <span>
          {staticBooking ? "Согласен подготовить письмо врачу для записи. Данные не отправляются с сайта. Подробнее в " : "Согласен на передачу данных врачу по электронной почте и через Telegram для записи согласно "}
          <a href="/privacy/" className="text-accent-deep underline hover:text-link-hover">политике конфиденциальности</a>.
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="font-label w-full rounded-full bg-accent px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-ink transition hover:bg-black hover:text-white disabled:opacity-60"
      >
        {staticBooking ? "Подготовить письмо" : status === "sending" ? "Отправляем…" : "Отправить заявку"}
      </button>
    </form>
  );
}
