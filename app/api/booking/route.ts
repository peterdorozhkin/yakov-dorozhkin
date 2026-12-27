import { createHmac, randomBytes } from "node:crypto";
import { bookingFormats, site } from "@/lib/site";
import { readBookingRequest } from "@/lib/booking-request";

const recent = new Map<string, number>();
const rateLimitSecret = randomBytes(32);
const responseHeaders = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ accepted: false }, { status, headers: responseHeaders });
  const result = await readBookingRequest(request, bookingFormats);
  if (!result.ok) return fail(result.status);
  const { name, phone, message, format } = result.booking;

  const { RESEND_API_KEY, BOOKING_FROM, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!RESEND_API_KEY || !BOOKING_FROM) return fail(503);

  const now = Date.now();
  for (const [key, until] of recent) if (until <= now) recent.delete(key);
  // Keep only a process-local keyed digest, never the number itself.
  const key = createHmac("sha256", rateLimitSecret).update(phone.replace(/\D/g, "")).digest("hex");
  if (recent.has(key) || recent.size >= 50) return fail(429);
  recent.set(key, now + 60000);

  const text = ["Заявка на приём", "Имя: " + name, "Телефон: " + phone,
    "Формат: " + format, message && "Комментарий: " + message].filter(Boolean).join("\n");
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
  return Response.json({ accepted: true }, { headers: responseHeaders });
}
