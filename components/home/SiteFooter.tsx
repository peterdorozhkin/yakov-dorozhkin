import { LogoMark } from "@/components/Icons";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink pb-28 text-white md:pb-0">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-5 py-12 text-[13.5px] text-white/60 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark inverse className="h-8 w-auto" />
            <p className="text-[16px] font-bold tracking-[-0.02em] text-white">Яков Дорожкин</p>
          </div>
          <p className="mt-3 text-white/65">{site.title}</p>
          <p className="mt-3 max-w-md leading-relaxed text-white/55">
            Информация на сайте не заменяет очную консультацию и не является публичной офертой.
            Имеются противопоказания — необходима консультация специалиста.
          </p>
          <p className="font-label mt-4 text-[10px] uppercase tracking-[0.12em] text-white/55">
            © 2026 Частная практика
          </p>
        </div>
        <div className="flex flex-col gap-2.5 md:items-end">
          <a href="/privacy/" className="transition-colors hover:text-link-light">
            Конфиденциальность
          </a>
          <a
            href={site.onTheRoad}
            className="transition-colors hover:text-link-light"
            rel="noreferrer"
            target="_blank"
          >
            Программа On the Road
          </a>
          <a
            href={site.sberUrl}
            className="transition-colors hover:text-link-light"
            rel="noreferrer"
            target="_blank"
          >
            Профиль на СберЗдоровье
          </a>
          <a
            href={`tel:${site.phone}`}
            className="mt-1 text-[14px] font-bold text-accent transition-colors hover:text-white"
          >
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
