import { ChatIcon, PhoneIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 md:hidden">
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-ink/8 bg-white/92 p-2 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <a
          href={`tel:${site.phone}`}
          className="font-label flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-center text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-black hover:text-white"
        >
          <PhoneIcon className="h-4 w-4" />
          Позвонить
        </a>
        <a
          href={site.telegram}
          className="font-label flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-center text-[11px] font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-black hover:text-white"
          rel="noreferrer"
          target="_blank"
        >
          <ChatIcon className="h-4 w-4" />
          Telegram
        </a>
      </div>
    </div>
  );
}
