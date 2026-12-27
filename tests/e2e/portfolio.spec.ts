import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// External providers are not contacted during automated tests. The form fixture
// checks iframe rendering/focus only; no patient data is created or submitted.
test.beforeEach(async ({ page }) => {
  await page.context().route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === "http://127.0.0.1:3303") return route.continue();
    if (url.origin === "https://forms.yandex.ru") return route.fulfill({ contentType: "text/html; charset=utf-8", body: `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Тестовая форма</title><style>body{margin:8px;font:16px sans-serif}input{display:block;width:94%;margin:12px 0;padding:8px;box-sizing:border-box}</style></head><body><label>Имя<input name="name"></label><label>Телефон<input name="phone" type="tel"></label><label><input type="checkbox" style="display:inline;width:auto">Согласие</label><button>Отправить заявку</button></body></html>` });
    return route.abort();
  });
});

test("correct landmarks, FAQ and review disclosure", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.locator("main > section[aria-labelledby]")).toHaveCount(8);
  const faq = page.locator("#faq details");
  await expect(faq.first()).toHaveAttribute("open", "");
  await faq.nth(1).locator("summary").click();
  await expect(faq.nth(1)).toHaveAttribute("open", "");
  await expect(faq.first()).not.toHaveAttribute("open", "");
  await expect(page.locator("#reviews-list article")).toHaveCount(6);
  const expand = page.getByRole("button", { name: /Показать ещё/ });
  await expand.click();
  await expect(page.locator("#reviews-list article")).toHaveCount(16);
  await page.getByRole("button", { name: "Свернуть отзывы" }).click();
  await expect(page.locator("#reviews-list article")).toHaveCount(6);
});

test("responsive navigation and booking embed remains within card", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const menu = page.getByRole("button", { name: "Открыть меню" });
    await menu.click();
    await expect(page.getByRole("button", { name: "Закрыть меню" })).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("navigation", { name: "Мобильная навигация" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Открыть меню" })).toBeFocused();
    await expect(page.getByRole("navigation", { name: "Мобильная навигация" })).toBeHidden();
  }
  await page.locator("#contact").scrollIntoViewIfNeeded();
  const iframe = page.locator('iframe[title="Форма обратного звонка"]');
  await iframe.scrollIntoViewIfNeeded();
  await expect(iframe).toBeInViewport();
  await expect(iframe).toBeVisible();
  await expect(iframe).toHaveAttribute("referrerpolicy", "no-referrer");
  await expect(iframe).toHaveAttribute("src", /^https:\/\/forms\.yandex\.ru\/u\/[a-f0-9]+\/\?iframe=1$/);
  const box = await iframe.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  const form = page.frameLocator('iframe[title="Форма обратного звонка"]');
  await form.getByLabel("Имя").fill("Тест");
  await form.getByLabel("Телефон").fill("+70000000000");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Отправить заявку" }).click({ trial: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("SEO metadata, privacy and consent pages", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('html')).toHaveAttribute("lang", "ru");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://yakovdorozhkin.ru/");
  await page.getByRole("link", { name: "Конфиденциальность", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Конфиденциальность");
  await expect(page.getByText("Аналитика выключена.")).toBeVisible();
  await page.getByRole("link", { name: "согласие на обработку персональных данных" }).click();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://yakovdorozhkin.ru/privacy/");
  expect(sitemap).not.toContain("/consent/");
  expect((await request.get("/robots.txt")).ok()).toBe(true);
  expect((await request.get("/api/booking")).status()).toBe(404);
});

test("WCAG A/AA automated scan", async ({ page }) => {
  for (const path of ["/", "/privacy/", "/consent/"]) {
    await page.goto(path);
    // Third-party iframe internals are outside this repository's control.
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .exclude("iframe")
      .analyze();
    expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
  }
});
