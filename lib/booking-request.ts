/** Validate the optional server booking fallback without retaining submissions.
 * The static production site uses the published Yandex form instead. */
const MAX_BODY_BYTES = 8_192;

type Booking = { name: string; phone: string; format: string; message: string };
type Result = { ok: true; booking: Booking } | { ok: false; status: 400 | 403 | 413 | 415 };
const bad = (status: 400 | 403 | 413 | 415): Result => ({ ok: false, status });

export async function readBookingRequest(request: Request, allowedFormats: readonly string[]): Promise<Result> {
  const origin = request.headers.get("origin");
  if (origin) {
    const parsedOrigin = URL.parse(origin);
    if (!parsedOrigin || !["https:", "http:"].includes(parsedOrigin.protocol) ||
      (new URL(request.url).host !== parsedOrigin.host && request.headers.get("host") !== parsedOrigin.host)) return bad(403);
  }
  if (request.headers.get("sec-fetch-site") === "cross-site") return bad(403);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return bad(415);
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return bad(413);

  // Content-Length is optional and cannot be trusted. Bound the streamed body.
  const reader = request.body?.getReader();
  if (!reader) return bad(400);
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let body = "";
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel().catch(() => undefined);
        return bad(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return bad(400);
  } finally {
    reader.releaseLock();
  }

  let payload: unknown;
  try { payload = JSON.parse(body); } catch { return bad(400); }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return bad(400);
  const data = payload as Record<string, unknown>;
  if (typeof data.name !== "string" || typeof data.phone !== "string" || typeof data.message !== "string" ||
    typeof data.format !== "string" || !allowedFormats.includes(data.format) || data.consent !== "on" || data.website) return bad(400);

  const name = data.name.trim();
  const phone = data.phone.trim();
  const message = data.message.trim();
  if (!name || name.length > 80 || /[\r\n]/.test(name) ||
    !/^\+?[0-9 ()-]{7,30}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")) ||
    message.length > 500) return bad(400);
  return { ok: true, booking: { name, phone, message, format: data.format } };
}
