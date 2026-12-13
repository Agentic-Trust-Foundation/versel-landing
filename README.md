# Agentic Hub — Archived Landing Page Versions

این ریپازیتوری برای حفظ مستقل تمامی نسخه‌های قابل بازیابی **دو مسیر طراحی Agentic Hub** است. هر شناسهٔ deployment یک پوشهٔ ثابت دارد و هیچ نسخه‌ای جای نسخه دیگری را نمی‌گیرد.

## نسخهٔ مبنای اصلی — Canonical V5

**تنها نسخهٔ منتخب برای ادامه توسعه:** [Agentic Hub V5](https://agentic-hub-website.vercel.app) — Deployment `dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB`.

سورس ثابت و قابل بازیابی: [GitHub V5 snapshot](archive/agentic-hub-website/deployments/dpl_4Es2M7afdyDPDAbyrWBpSFv6UkXB/index.html).

این نسخه اکنون به دامنه اصلی Vercel وصل شده است. نسخه Lumen و سایر نسخه‌ها فقط تاریخچه/آرشیو هستند. پاک‌سازی نسخه‌های اضافی از Vercel **هنوز انجام نشده** و نیاز به اقدام مجاز در داشبورد Vercel دارد: [cleanup manifest](archive/VERCEL_CLEANUP.md).

## دو طراحی مستقل

| طراحی | آخرین سایت | تاریخچه کد |
|---|---|---|
| A — Agentic Hub Website (طراحی اولیه، تا V5) | [Agentic Hub Website](https://agentic-hub-website.vercel.app) | [archive/agentic-hub-website](archive/agentic-hub-website/) |
| B — Agentic Hub × Lumen (طرح مرجع اصلی با انیمیشن‌های Lumen) | [Agentic Hub × Lumen](https://agentic-hub-lumen-concept.vercel.app) | [archive/agentic-hub-lumen-concept](archive/agentic-hub-lumen-concept/) |

## وضعیت پشتیبان‌گیری

- **35 رکورد استقرار** از دو پروژه Vercel، شامل **33 نسخه READY** و **2 استقرار ERROR**.
- **34 استقرار با سورس ذخیره‌شده**، شامل یکی از استقرارهای ERROR که با UID کاملاً یکسان فایل Vercel بازیابی شده.
- **1 استقرار ERROR با فقط اطلاعات شناسایی**: پاسخ سورس API ناقص بود و نمی‌توان آن را منبع کامل نامید.
- **91 فایل سورس** در snapshotها نگهداری شده است (فارغ از فایل‌های metadata).
- تاریخچه کامل: [archive/INDEX.md](archive/INDEX.md) | [archive/deployments.json](archive/deployments.json)

## نحوه بازیابی

1. در [فهرست نسخه‌ها](archive/INDEX.md) پروژه، تاریخ و deployment موردنظر را پیدا کنید.
2. پوشه `archive/<project>/deployments/<deployment-id>/` را باز کنید.
3. برای Lumen پنج فایل اصلی `index.html`, `css/style.css`, `js/main.js`, `js/scene.js` و `LICENSE` به شکل مستقل محفوظ‌اند.
4. طراحی اولیه تک‌فایلی بوده است. در بعضی deployهای تاریخی سورس زیر `src/index.html` بوده و ریشه سایت به آن redirect می‌کرده؛ همان ساختار واقعی نیز ثبت شده است.
5. برای نسخه‌های خراب و ناموفق، `deployment.json` را بخوانید؛ وضعیت و عدم امکان بازیابی سورس به‌صراحت نوشته شده است.

**قاعده:** هیچ snapshot تاریخی را برای ویرایش نسخه جدید overwrite نکنید؛ هر deployment جدید، پوشه جدید. بکاپ‌ها وابسته به باقی‌ماندن لینک‌های Vercel نیستند.

## مرجع طراحی

Lumen اصلی توسط Vantle / MiddleSugar7000 و با مجوز MIT ارائه شده است: [source repository](https://github.com/MiddleSugar7000/lumen-saas-landing-page-template). حقوق و مجوز اصلی در هر snapshot Lumen حفظ شده‌اند.

> این آرشیو استقرارهای قابل مشاهده و فایل‌های مرتبط با دو پروژه Vercel را در بر می‌گیرد. نسخه‌های محلی که هرگز deploy نشده‌اند نیاز به بازیابی از فایل یا مخزن اصلی دارند. این آرشیو به‌خودی‌خود انتشار آینده را به GitHub خودکار نمی‌کند.

## Agentic Systems — سورس نسخه جاری

[سورس کامل Agentic Systems Visual](sites/agentic-systems-visual/) از نسخه Production `0.18.7` در Vercel بازیابی و با چک‌سام فایل‌ها تأیید شده است. این پروژه مستقل از آرشیو تاریخی Agentic Hub است. هیچ کلید API یا پیام مشتری در مخزن ذخیره نشده است.
