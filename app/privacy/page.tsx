import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRightIcon, LogoMark } from "@/components/Icons";
import { site } from "@/lib/site";
import { yandexBookingForm } from "@/lib/booking-form";
import { AnalyticsSettings } from "@/components/Metrika";

export const metadata: Metadata = {
  title: "Конфиденциальность",
  description: "Как обрабатываются обращения на сайте частной практики Якова Дорожкина.",
  openGraph: { type: "website", locale: "ru_RU", url: "/privacy/", title: "Конфиденциальность — Яков Дорожкин" },
  twitter: { card: "summary", title: "Конфиденциальность — Яков Дорожкин" },
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/6 bg-white/88 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark className="h-8 w-auto sm:h-9" />
            <span className="leading-none">
              <span className="block text-[1.05rem] font-bold tracking-[-0.025em] text-ink">
                Яков Дорожкин
              </span>
              <span className="mt-1.5 hidden text-[10.5px] font-medium tracking-[0.01em] text-muted sm:block">
                психиатр · нарколог · психотерапевт
              </span>
            </span>
          <span className="sr-only"> — на главную</span>
          </Link>
          <Link
            href="/"
            className="font-label inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            На главную
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-5 py-14 md:px-8 md:py-20">
        <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
          Документы
        </p>
        <h1 className="mt-4 text-[2.3rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-ink md:text-[3.2rem]">
          Конфиденциальность
        </h1>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-6 md:p-9">
          <div className="space-y-5 text-[15.5px] leading-[1.65] text-muted">
            <p>
              Сайт носит информационный характер и не заменяет очную консультацию врача. Материалы
              сайта не являются медицинским заключением, рекомендацией по лечению или публичной
              офертой.
            </p>
            <p>
              {yandexBookingForm ? <>
                Для обратной связи в форме собираются только имя, номер телефона и подтверждение согласия.
                Форма размещена с помощью Яндекс Форм; сведения передаются сервису в соответствии с его
                {" "}<a href="https://yandex.ru/legal/forms_termsofuse/ru/" className="underline" target="_blank" rel="noreferrer">условиями</a>
                {" "}и <a href="https://yandex.ru/legal/confidential/ru/" className="underline" target="_blank" rel="noreferrer">политикой конфиденциальности</a>.
                Врач получает имя и телефон в своём закрытом почтовом ящике Яндекс Почты для обратного звонка. Заявка также доступна ему в закрытом кабинете Яндекс Форм. Отдельное уведомление на Gmail содержит только ссылку на кабинет, без ваших ответов.
                Не указывайте диагнозы, симптомы, сведения о здоровье или данные других людей.
                {" "}Перед отправкой необходимо подтвердить отдельное <a href="/consent/" className="underline">согласие на обработку персональных данных</a>.
              </> : process.env.NEXT_PUBLIC_STATIC_BOOKING === "1" ? "Форма записи готовит черновик письма в вашей почтовой программе. Имя, телефон и формат приёма остаются в браузере до открытия черновика; сайт не сохраняет их и не отправляет на сервер. Письмо отправляете вы сами. Не указывайте диагнозы и другие сведения о здоровье." : <>После нажатия кнопки «Отправить заявку» сервер сайта отправляет имя, телефон,
              формат приёма и комментарий на электронную почту врача через Resend.
              Копия заявки отправляется врачу через Telegram-бота.
              Не указывайте диагнозы и другие сведения о здоровье.</>}
            </p>
            <p>
              Сведения, которые вы сообщаете врачу при обращении, составляют врачебную тайну и
              защищаются законодательством РФ. Они не передаются третьим лицам без вашего согласия,
              кроме случаев, прямо предусмотренных законом.
            </p>
            <p>
              С вашего разрешения сайт использует Яндекс Метрику для статистики посещений.
              Сервис может использовать файлы cookie и технические данные браузера.
              Вебвизор, карты кликов, отслеживание ссылок и аналитика форм отключены; содержимое
              полей не передаётся счётчику. Без согласия счётчик не загружается. Согласие можно
              изменить в любое время: <AnalyticsSettings />.
            </p>
            <p>
              Контактные
              данные врача:{" "}
              <a
                className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-link-hover"
                href={`tel:${site.phone}`}
              >
                {site.phoneDisplay}
              </a>
              ,{" "}
              <a
                className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-link-hover"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
              .
            </p>
            <p className="font-label border-t border-line pt-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/60">
              Редакция от 24 декабря 2026 года
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
