import assert from "node:assert/strict";
import { test } from "node:test";
import { parseYandexBookingForm } from "../../lib/booking-form.ts";
import { readBookingRequest } from "../../lib/booking-request.ts";

const formId = "0123456789abcdef01234567";
const formUrl = `https://forms.yandex.ru/u/${formId}/`;
const formats = ["Онлайн"];
const sample = { name: " Тест ", phone: "+7 000 000-00-00", message: "", format: "Онлайн", website: "", consent: "on" };
const request = (body, headers = {}) => new Request("https://example.test/api/booking", {
  method: "POST",
  headers: { "content-type": "application/json", ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body),
});

test("normalizes published form URL and strips query and fragment", () => {
  assert.deepEqual(parseYandexBookingForm(`${formUrl}?answer=not-preserved#preview`), {
    href: formUrl, embed: `${formUrl}?iframe=1`,
  });
  assert.equal(parseYandexBookingForm(""), null);
});

test("rejects admin, private, spoofed, HTTP and credential-bearing form URLs", () => {
  for (const url of [
    `http://forms.yandex.ru/u/${formId}/`, `https://forms.yandex.ru.evil.test/u/${formId}/`,
    `https://formes:test@forms.yandex.ru/u/${formId}/`, `https://forms.yandex.ru/admin/${formId}/edit`,
    `https://forms.yandex.ru:444/u/${formId}/`, "javascript:alert(1)",
  ]) assert.throws(() => parseYandexBookingForm(url));
});

test("accepts and normalizes a valid synthetic booking", async () => {
  assert.deepEqual(await readBookingRequest(request(sample, { origin: "https://example.test" }), formats), {
    ok: true, booking: { name: "Тест", phone: sample.phone, message: "", format: "Онлайн" },
  });
});

test("rejects missing consent, honeypot, malformed phone, newline name, unknown format and incorrect types", async () => {
  for (const patch of [
    { consent: "" }, { website: "spam" }, { phone: "123" }, { name: "Test\nTest" },
    { format: "unknown" }, { name: 7 }, { message: "x".repeat(501) }, { name: "   " },
  ]) assert.deepEqual(await readBookingRequest(request({ ...sample, ...patch }), formats), { ok: false, status: 400 });
  assert.deepEqual(await readBookingRequest(request("broken json"), formats), { ok: false, status: 400 });
});

test("enforces same-site origin and JSON media type", async () => {
  assert.deepEqual(await readBookingRequest(request(sample, { origin: "https://evil.test" }), formats), { ok: false, status: 403 });
  assert.deepEqual(await readBookingRequest(request(sample, { "sec-fetch-site": "cross-site" }), formats), { ok: false, status: 403 });
  assert.deepEqual(await readBookingRequest(request(sample, { "content-type": "text/plain" }), formats), { ok: false, status: 415 });
});

test("limits bytes independently of Content-Length", async () => {
  const body = JSON.stringify({ ...sample, message: "Я".repeat(5_000) });
  assert.deepEqual(await readBookingRequest(request(body), formats), { ok: false, status: 413 });
  assert.deepEqual(await readBookingRequest(request(body, { "content-length": "1" }), formats), { ok: false, status: 413 });
  assert.deepEqual(await readBookingRequest(request(sample, { "content-length": "8193" }), formats), { ok: false, status: 413 });
});
