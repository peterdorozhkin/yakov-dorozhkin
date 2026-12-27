/** Only a published personal Yandex Forms URL is accepted; never send contact
 * details as URL parameters or use a private, undocumented submit endpoint. */
export function parseYandexBookingForm(value?: string) {
  if (!value?.trim()) return null;
  let url: URL;
  try { url = new URL(value.trim()); } catch { throw new Error("Invalid Yandex Forms URL"); }
  if (url.protocol !== "https:" || url.hostname !== "forms.yandex.ru" ||
      url.username || url.password || url.port || !/^\/u\/[a-fA-F0-9]{24}\/?$/.test(url.pathname)) {
    throw new Error("Use a published https://forms.yandex.ru/u/.../ URL");
  }
  // An embed contains the form ID only, never the contents of a submission.
  url.pathname = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
  url.search = "";
  url.hash = "";
  return { href: url.href, embed: url.href + "?iframe=1" };
}

// This public form was verified end-to-end before deployment; the URL contains
// only the form ID, not response data or administrative credentials.
export const yandexBookingForm = parseYandexBookingForm(process.env.NEXT_PUBLIC_YANDEX_FORM_URL ?? "https://forms.yandex.ru/u/6b2d573d2c4f8954d7dd8cf8/");
