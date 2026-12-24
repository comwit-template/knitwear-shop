---
name: open-shop
description: Turn the sample shop into the owner's own shop. Fits the name, colors, copy, products, contact details, shipping fee, tab titles and icons to the business, connects database and storage, copies the products, detail pages, photos, stock, banners and home sections into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their shop, connect a database or storage, edit products in the admin, start selling, take real orders or logins, or asks why the admin is empty or an order was not received.
---

# Open the shop

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-shop`, and
their cart and orders stay in their own browser. This skill makes that sample the
owner's shop, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 가게에 맞게 바꿔 줘": fit the shop first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Fitted to the business | `src/lib/shop-info.ts` and `src/lib/sample-shop/items.ts` hold the owner's details and products |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:catalog` succeeds with 0 new products (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SHOP_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/shop-info.ts`. Note what is filled in, what is blank and what is still a
   placeholder. If the shop is already live, change it in the admin instead of the
   sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, legal details for the footer (대표, 사업자등록번호, 통신판매업 번호), the
   fibre content and origin of each knit as the owner has confirmed them, a logo and photos
   (front in each color, worn, the knit up close from straight above) if they have any, and the admin login ID and password (step 9). Do not
   ask again for what was given. If the owner says to decide or leaves something open,
   keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the shop to the business.** Change every place in the table below, then open the
   home, the product list, one product, `/yarn`, `/looks`, `/care`, the cart and the order sheet at
   1440px and 390px. `grep -rn "Teasel\|TEASEL\|티즐" src docs/brand` must find nothing but
   comments and font names.
   No sample name, product or placeholder may remain where the owner gave a real one.
4. **Say what will happen.** A database and a public photo storage will be created, the
   shop copied in, and the site switched to the real shop at the end. The setup message or
   a request to connect is the approval for the remaining steps, migration included: go
   on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Follow `docs/shop-resources.md`: `setup_database`, then
   `setup_storage` with `"public": true`, and run every returned `nextSteps`. Keep
   the existing schema and storage client; do not install a generic scaffold.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the shop.** Run `pnpm seed:catalog`. It uploads the photos and registers the
   categories, products with their detail pages, options and stock, banners and home
   sections. It never overwrites a product the owner edited or a saved home, so fitting
   the shop (step 3) comes before this step.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SHOP_MODE=live`, `APP_URL` and `SITE_URL` (the deployed address in
   `upsert_envs`, see Deploy step 1 in `AGENTS.md`; the local one in `.env`, without
   `SITE_URL`), `SHOP_NAME`, `SHOP_SHIPPING_FEE` and `SHOP_FREE_SHIPPING_THRESHOLD`
   when the owner gave them, and
   different long random values for `APP_AUTH_SECRET` and `ADMIN_AUTH_SECRET` if
   missing. Keep existing secrets, since changing them signs everyone out. Set the admin
   path with `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too.
9. **Admin account.** The owner chooses the login ID and password. Follow
   `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one product and the admin product
    list with what you checked in step 3 (or the sample). Run `pnpm run validate` and
    `pnpm test`, commit, push, publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards,
certifications, origins or ingredients; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name, one-line intro, contact, address, opening hours, business numbers | `src/lib/shop-info.ts`. The wordmark, footer, app name, tab titles and share text follow it. |
| Knits, prices, colors, sizes, stock | `items` in `src/lib/sample-shop/items.ts`. Replace the sample knits; do not mix them with real ones. A sold-out color or size goes in `soldOut`. |
| Yarn colors | `yarnColors` in `items.ts`. The name is the color option, the strip title and the choice in "실로 고르기", so it must be the same everywhere; `id` is only used in photo file names. |
| Thickness | `TEXTURE` in `items.ts`: `weight` (`thin`, `mid`, `thick`), `gauge`, and `widthCm`, the real width of the knit that the close-up photo covers. "실물 크기로 보기" draws the photo at that width, so ask the owner how wide the photographed piece was. |
| Measurements | `sizes` and `measures` (cm) of each knit |
| Fibre content and origin | `fiber` and `TO_CONFIRM` in `knit()`. Remove "(견본)" only after the owner confirmed the value. Never write 캐시미어, 울 or a country on your own. |
| Washing | `CARE` in `items.ts` picks four marks per thickness; names and sentences are `CARE_MARKS` in `src/lib/commerce/yarn.ts`. Follow the care label the owner gave. Never promise that a knit will not pill or shrink. |
| Categories | `categories` in `items.ts` |
| Home strips, stories, looks, home sections | `banners`, `stories`, `looks`, `sections` in `items.ts`. Strips are built from `yarnColors`; eight fill the first screen best, with the dark colors in the middle where the large name stands. They point at product ids, so change them with the products. |
| Shipping fee and free-shipping threshold | `SHIPPING_FEE` and `FREE_SHIPPING_FROM` in `src/lib/sample-shop/visitor.ts` now, the two `SHOP_` settings in step 8 once live |
| Dispatch day | A line in `facts` of `knit()`, only when the owner gave it |
| Menu, page titles and words such as 니트, 룩, 관리법 | `storefrontText` in `src/lib/ui-text.ts`, bottom tabs in `src/services/app/page/layout/app-tabs.ts`, `title` in `src/lib/seo/site-config.ts` |
| Colors | "TEASEL 테마" `:root` in `src/app/globals.css` (`--canvas`, `--ink`, `--brand`, `--tz-table`), `backgroundColor` and `themeColor` in `src/lib/pwa/config.ts`. Keep text contrast at 4.5:1 or more. The screen itself stays white and ink; colors come from the yarn photos. |
| Photos | `public/sample/`. `{knit}-{color}.webp` 4:5 for each color, `tex-{texture}-{color}.webp` for the knit up close, `look-{color}.webp` 4:5 worn, `still-*.webp` 4:5, each with a small `-s.webp`. `pictureSize` in `items.ts` holds the sizes. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Favicon and app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

Tests and stories read the sample, so they follow these changes. If one fails after the
change, the sample broke a rule (a link to a missing product, a missing photo, a swatch
without its option); fix the sample, not the test.

## If something fails

| Problem | Do |
| --- | --- |
| `seed:catalog` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any product is registered. |
| The shop is empty after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SHOP_MODE` out, publish, finish step 7, then switch again. |
| The home or a product did not change on a rerun | Intended: saved homes and existing products are never overwritten. Edit them in the admin. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live shop looks like the one just checked. Give the full admin address and say where things are:
  상품과 SKU → 수정 for photos, options, prices and 상세페이지; 상품과 SKU → 카테고리 관리 for
  category names and photos; 재고 for stock; 연결 설정 for color strips, stories, looks and
  home sections. Thickness, real width and washing marks: 상품 수정 → 상세페이지 → 실과 세탁.
  The close-up photo of each color: 상세페이지 → 옵션별 색과 사진.
- Whatever is still a sample (prices, facts, stock, business details) must be replaced
  before selling. Each detail page says so at the bottom until the owner clears
  "맨 아래 안내".
- Orders open only after payment is set up. Until then checkout says payment is being
  prepared. When asked, continue with "Payment continuation" in `AGENTS.md`.

## Do not

- Do not switch to live before step 7 succeeds: an empty database shows an empty shop.
- Do not edit `src/lib/sample-shop` to change a live shop. Use the admin.
- Do not delete `src/lib/sample-shop` or `public/sample`: stories and tests use them.
