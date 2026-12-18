import { bookingFormats, site } from "@/lib/site";

const recent = new Map<string, number>();

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ accepted: false }, { status });
  const origin = request.headers.get("origin");
  if (origin && new URL(request.url).host !== URL.parse(origin)?.host &&
      URL.parse(origin)?.host !== request.headers.get("host")) return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415);
  if (Number(request.headers.get("content-length")) > 8192) return fail(413);
  const data = await request.json().catch(() => null);
  if (!data || typeof data.name !== "string" || typeof data.phone !== "string" ||
      typeof data.message !== "string" || !bookingFormats.includes(data.format) ||
      data.consent !== "on" || data.website) return fail(400);

  const name = data.name.trim();
  const phone = data.phone.trim();
  const message = data.message.trim();
  if (!name || name.length > 80 || /[\r\n]/.test(name) ||
      !/^\+?[0-9 ()-]{7,30}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")) ||
      message.length > 500) return fail(400);

  const { RESEND_API_KEY, BOOKING_FROM, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!RESEND_API_KEY || !BOOKING_FROM) return fail(503);

  const now = Date.now();
  for (const [key, until] of recent) if (until <= now) recent.delete(key);
  const key = phone.replace(/\D/g, "");
  if (recent.has(key) || recent.size >= 50) return fail(429);
  recent.set(key, now + 60000);

  const text = ["Заявка на приём", "Имя: " + name, "Телефон: " + phone,
    "Формат: " + data.format, message && "Комментарий: " + message].filter(Boolean).join("\n");
  const post = (url: string, body: object, headers: Record<string, string> = {}) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    }).then(response => response.ok).catch(() => false);

  const email = await post("https://api.resend.com/emails", {
    from: BOOKING_FROM, to: [site.email], subject: "Заявка на приём", text,
  }, { Authorization: "Bearer " + RESEND_API_KEY });
  if (!email) {
    recent.delete(key);
    return fail(502);
  }

  // A failed copy must not prompt the patient to send a second email.
  const telegram = Boolean(TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) && await post(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
    { chat_id: TELEGRAM_CHAT_ID, text, protect_content: true,
      link_preview_options: { is_disabled: true } },
  );
  if (!telegram) console.warn("Booking email accepted, Telegram copy unavailable");
  return Response.json({ accepted: true });
}
