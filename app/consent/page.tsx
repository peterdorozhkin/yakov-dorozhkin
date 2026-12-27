import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ArrowRightIcon, LogoMark } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных",
  robots: { index: false, follow: true },
  alternates: { canonical: "/consent/" },
};

export default function ConsentPage() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/6 bg-white/88 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Яков Дорожкин — на главную">
            <LogoMark className="h-8 w-auto sm:h-9" />
            <span className="font-bold text-ink">Яков Дорожкин</span>
          </Link>
          <Link href="/#contact" className="font-label inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
            К форме <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-[820px] px-5 py-14 md:px-8 md:py-20">
        <p className="font-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" /> Документы
        </p>
        <h1 className="mt-4 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink md:text-[2.8rem]">
          Согласие на обработку персональных данных
        </h1>
        <div className="mt-8 space-y-5 rounded-2xl border border-line bg-surface p-6 text-[15.5px] leading-[1.65] text-muted md:p-9">
          <p>Я добровольно даю согласие оператору персональных данных — {site.fullName} — на обработку предоставленных мной имени и номера телефона исключительно для ответа на просьбу об обратном звонке.</p>
          <p>Обработка включает сбор, запись, хранение, уточнение, использование для связи со мной и удаление этих данных. Обработка осуществляется с применением автоматизированных средств, включая Яндекс Формы и Яндекс Почту. Я согласен на передачу указанных мной имени и номера телефона в закрытый почтовый ящик оператора в Яндекс Почте для обратного звонка. Яндекс обрабатывает данные в соответствии со своими <a href="https://yandex.ru/legal/forms_termsofuse/ru/" className="underline">условиями</a> и <a href="https://yandex.ru/legal/confidential/ru/" className="underline">политикой конфиденциальности</a>.</p>
          <p>Я подтверждаю, что указываю свои контактные данные. Форма не предназначена для передачи сведений о здоровье, диагнозах, симптомах или данных других лиц.</p>
          <p>Согласие действует до обработки обращения или его отзыва, если иное не требуется законом. Я могу отозвать согласие и обратиться по вопросам обработки данных к оператору по телефону <a href={`tel:${site.phone}`} className="underline">{site.phoneDisplay}</a> или по адресу <a href={`mailto:${site.email}`} className="break-all underline">{site.email}</a> (не указывайте в письме медицинские сведения).</p>
          <p>Подробнее: <Link href="/privacy/" className="underline">политика конфиденциальности</Link>.</p>
        </div>
      </main>
    </>
  );
}
