## Публикация и поиск

Основной адрес production-сборки — https://yakovdorozhkin.ru. Для другого адреса задайте `NEXT_PUBLIC_SITE_URL` перед сборкой. Для перенаправления с яковдорожкин.рф и вариантов с www подключите все четыре имени к одному серверу Next.js и выпустите для них TLS-сертификаты. После изменения адреса пересоберите сайт.

После публикации проверьте `/robots.txt`, `/sitemap.xml` и canonical обеих страниц. Подтвердите сайт в Яндекс Вебмастере и Google Search Console, отправьте карту сайта и проверьте индексацию главной. Сверьте адрес кабинета, телефон и регион в Яндекс Бизнесе с данными на сайте.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Заявки

В настройках хостинга или в .env.local задайте серверные переменные и пересоберите приложение.

- TELEGRAM_BOT_TOKEN — токен бота из @BotFather.
- TELEGRAM_CHAT_ID — идентификатор закрытого чата получателя. Врач должен сначала запустить бота в Telegram. Проверьте принадлежность чата перед приёмом заявок.
- RESEND_API_KEY — ключ отправки Resend.
- BOOKING_FROM — почтовый адрес отправителя на подтверждённом домене Resend. Получатель указан в lib/site.ts.

Для отправки заявки нужны обе настройки Resend. После приёма письма сервисом Resend сервер отправляет копию в Telegram. Если бот недоступен, письмо остаётся отправленным, а предупреждение записывается в журнал сервера. Прямые сообщения в личный чат не копируются. Секреты нельзя добавлять в Git или переменные NEXT_PUBLIC_.

### Статическая сборка для GitHub Pages

`bash scripts/build-pages.sh` создаёт `out/` с доменом, robots.txt и sitemap.xml. Сборка не публикует серверный API: форма обратного звонка работает через официальный встроенный интерфейс Яндекс Форм. Для публикации синхронизируйте только `out/` в репозиторий [`yakov-dorozhkin-static`](https://github.com/peterdorozhkin/yakov-dorozhkin-static), сохраняя `CNAME`.

### Обратный звонок через Яндекс Формы (без backend)

Подключена и проверена бесплатная личная форма с обязательными именем, телефоном и отдельным согласием. Публичный URL по умолчанию задан в `lib/booking-form.ts`; для смены формы при сборке используйте `NEXT_PUBLIC_YANDEX_FORM_URL=https://forms.yandex.ru/u/<ID>/`. Не публикуйте фиктивный ID.

В кабинете Яндекс Форм настройте уведомление на существующий Gmail **без имени, телефона, данных ответа или медицинских сведений** — только нейтральное сообщение и фиксированная ссылка на закрытый кабинет ответов. Не добавляйте переменные с ответами в уведомление Gmail, вложения, публичную статистику или передачу в мессенджеры. Для новых заявок с подтверждённым согласием настройте отдельное письмо в указанный владельцем закрытый ящик Яндекс Почты: только имя и телефон. Старые ответы не пересылайте. Подтвердите возможность анонимного заполнения без регистрации и отдельное обязательное согласие со ссылкой на `/consent/`. Настройте CAPTCHA, если она доступна, и приватный доступ к ответам. Включите светлую пользовательскую тему в фирменных цветах: белая карточка без внутренних отступов, поля на всю ширину (фон #F4F6FA), основной акцент #141416, кнопка на всю ширину с фоном #E1EDFF, скругление 32 px, обычное начертание вопросов. Не скрывайте обязательное согласие и атрибуцию Яндекса. Настройки темы сохраняются в Яндекс Формах и применяются к уже опубликованному iframe.

До публикации проверьте правовые основания обработки и необходимость уведомления Роскомнадзора, согласуйте документ согласия и порядок удаления обработанных заявок с владельцем сайта. При необходимости тестируйте только явно искусственные значения. Не отправляйте реальные контакты пациентов при проверке.

## Local quality checks

Use Node.js 22.x (`nvm use`) and `npm ci`. This project keeps the public page
as Server Components, with narrowly scoped client components for interactive
navigation, review disclosure, analytics consent and the optional booking fallback.

```bash
npm run check          # strict lint, generated route types, unit tests, dependency audit
npm run build:pages    # verified static export; no publication
npx playwright install chromium
npm run test:e2e       # desktop/mobile navigation, form fixture, WCAG, SEO
python3 -m http.server 3002 --bind 127.0.0.1 --directory out
```

The browser suite uses a synthetic Yandex form response and blocks other external
requests. It checks placement and input focus, never submits a real application
and cannot certify accessibility or availability of the external form itself.
The fallback server booking endpoint validates request origin, media type,
streamed body size, consent, format and field limits; it returns no-store replies
and only keeps short-lived keyed rate-limit digests in memory. Multi-instance
server deployment would require a shared rate-limit backend. It is not shipped
with the static production export. Server mode includes security response
headers; HTTP header configuration on GitHub Pages is controlled by the host.

The GitHub Actions **Quality gates** workflow produces a tested static artifact
only after the checks pass. Production deployment remains an explicit separate
approval through the existing GitHub Pages publishing repository; CI never pushes
production files or uses booking secrets. Lighthouse scores are device- and
network-dependent; they are measurements, not guaranteed percentages.
