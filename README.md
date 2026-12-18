# ProRegas Car Air Conditioning

Website for **ProRegas Car Air Conditioning**: mobile car air conditioning regas and repairs in Harare, Zimbabwe.

- Domain: [proregascaraircon.co.zw](https://proregascaraircon.co.zw)
- Phone: 0771371600 (the site also links this number to WhatsApp)

Built with Next.js (App Router), React and Tailwind CSS. The build produces plain static files, so the site needs no server.

## What's on the site

| Page | Address |
| --- | --- |
| Home: a short summary of everything below, with Call and WhatsApp buttons and the quote form | `/` |
| Services, and a page for each of the 7 services (signs, common causes, what we do, questions) | `/services/`, `/services/car-aircon-regas/` and so on |
| Pricing: R134a regas from $30, what we need for a quote, repairs | `/pricing/` |
| Areas, and a page for each of the 55 Harare suburbs and nearby towns | `/areas/`, `/areas/borrowdale/` and so on |
| Car brands we regas, grouped by where the make comes from | `/car-brands/` |
| FAQ | `/faq/` |
| Contact, with the quote form | `/contact/` |
| Guide: "Which aircon gas does my car use?" (R134a or R1234yf, with example cars from Honda and Toyota data sheets) | `/which-aircon-gas/` |
| Guides, and 15 guide pages (5 from November 2026, 10 from December 2026) | `/guides/`, `/guides/car-aircon-not-cold/` and so on |

The quote form opens WhatsApp with the customer's details filled in. It still opens WhatsApp, with a short message, if the page's JavaScript fails to load. A floating WhatsApp button shows on every page.

The site also has `sitemap.xml` (every page), `robots.txt`, `llms.txt` (a plain-text summary for AI assistants, built from the same data as the pages), `manifest.webmanifest`, a share image for WhatsApp and Facebook links (`/og.png`, drawn by `app/og.png/route.tsx`), icons, and structured data: AutoRepair (with the `@id` `https://proregascaraircon.co.zw/#business`, which other pages point to) and WebSite on every page, Service on the service, suburb and brand pages, BreadcrumbList on inner pages, Article on the guides, and FAQPage on `/faq/`, the service pages and the guides.

## Editing content

| What | Where |
| --- | --- |
| Phone, domain, price, gas type, services (names, card text, page addresses), steps, car brands, suburbs, FAQ | `lib/site.ts` |
| Service page text (signs, causes, what we do, questions, sources) | `lib/service-pages.ts` |
| The short description on each suburb's page, with its sources | `lib/area-facts.ts` |
| Home page sections and the parts shared with other pages | `components/sections.tsx` |
| Page banner, breadcrumbs and booking box used on inner pages | `components/page.tsx` |
| Each page's layout | `app/<page>/page.tsx`, e.g. `app/pricing/page.tsx`, `app/services/[slug]/page.tsx`, `app/areas/[slug]/page.tsx` |
| Quote form fields and options | `components/quote-form.tsx` |
| Gas guide page (text, example cars and sources) | `app/which-aircon-gas/page.tsx` |
| Footer | `components/footer.tsx` |
| Header menu | `components/header.tsx` |
| "Page not found" page | `app/not-found.tsx` |
| Search and share titles and descriptions | `lib/metadata.ts` (home page), and the top of each page's file |
| Pages listed in `sitemap.xml` (add any new page here) | `app/sitemap.ts` |
| Guide text (the first five guides, and the shared types) | `lib/guides.ts` |
| The ten December 2026 guides | `lib/guides-2026-12.ts` |
| Which guides each service page links to, and the six on the home page | `serviceGuideSlugs` and `problemGuideSlugs` in `lib/guides.ts` |
| `llms.txt` | `app/llms.txt/route.ts` |
| Web app manifest | `app/manifest.ts` |
| Caching and `www`/`http` redirects for cPanel hosts | `public/.htaccess` (Netlify and Cloudflare Pages: `public/_headers`; Vercel: `vercel.json`) |
| Share image layout (its text comes from `lib/site.ts`) | `app/og.png/route.tsx` |
| Logo and icons | `components/icons.tsx`, `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` |

Adding a suburb to `lib/site.ts` adds its page, its link on the Areas and home pages and its sitemap entry. The same goes for a service, which also needs its text in `lib/service-pages.ts`.

The price is set once, as `regasFromUsd` in `lib/site.ts`. Every price on the site, the share image and the structured data use it.

Before launch, the owner should confirm that 0771371600 is on WhatsApp (every WhatsApp button and the quote form use it), and check the car brand list, the evaporator, fan and check-up services (the owner asked for the others on 2026-11-08), the suburb list and the FAQ answers, which are draft copy.

## Search Console and analytics

The site has places for these, but they stay empty until you add your own codes. Set them as environment variables in your host's build settings (on Vercel: Project → Settings → Environment Variables, then redeploy):

| Variable | What it does | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Adds Google Search Console's verification tag to every page | [Search Console](https://search.google.com/search-console) → Add property → URL prefix `https://proregascaraircon.co.zw/` → HTML tag. Copy only the `content="..."` value. (A Domain property, verified with a DNS TXT record at your registrar, needs no variable and also covers `www`.) |
| `NEXT_PUBLIC_GA_ID` | Loads Google Analytics 4 on every page | [Google Analytics](https://analytics.google.com) → Admin → Create property → Web data stream for `https://proregascaraircon.co.zw`. The ID looks like `G-XXXXXXXXXX`. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Adds Bing Webmaster Tools' verification tag | [Bing Webmaster Tools](https://www.bing.com/webmasters) → Add site → HTML meta tag. You can also import the site from Search Console instead. |

After verifying in Search Console, submit `https://proregascaraircon.co.zw/sitemap.xml` under Sitemaps.

## Keyword map

One main search phrase per page, so pages don't compete with each other. Search volumes are estimates: Semrush's Zimbabwe database shows almost no data for these phrases (about 10 to 20 searches a month for "car aircon regas", "aircon regas", "car aircon repair" and "car air conditioning harare" in December 2026), so South African volumes, where people use the same words, were used as a guide: "car aircon gas" 210, "car aircon regas price" 140, "aircon regas kit" 110, "car aircon service" 90, "how does car aircon work" 50, "car aircon blowing hot air" 30, and about 20 each for "car aircon not cold", "car aircon smell", "car aircon cold then warm" and "how often should you regas car aircon". All have low difficulty.

| Page | Main phrase | Related phrases | Intent |
| --- | --- | --- | --- |
| `/` | mobile car aircon regas Harare | car aircon Harare, car air conditioning Harare | Local, transactional |
| `/services/` | car aircon services Harare | car aircon repairs Harare | Local, commercial |
| `/services/car-aircon-regas/` | car aircon regas Harare | R134a regas, aircon gas refill Harare | Local, transactional |
| `/services/aircon-leak-repairs/` | car aircon gas leak repair Harare | aircon gas keeps running out | Local, transactional |
| `/services/cabin-filter-replacement/` | cabin filter replacement Harare | pollen filter, weak airflow | Local, transactional |
| `/services/aircon-compressor-repairs/` | aircon compressor repair Harare | compressor replacement, clutch not engaging | Local, transactional |
| `/services/condenser-evaporator-repairs/` | aircon condenser repair Harare | evaporator, condenser replacement | Local, transactional |
| `/services/aircon-electrical-fan-faults/` | car aircon fan not working Harare | blower resistor, aircon electrical fault | Local, transactional |
| `/services/aircon-check-ups/` | car aircon check-up Harare | aircon diagnosis | Local, transactional |
| `/pricing/` | car aircon regas price Harare | regas cost, aircon regas $30 | Commercial |
| `/areas/` and `/areas/<suburb>/` | car aircon regas in <suburb> | mobile aircon <suburb> | Local |
| `/car-brands/` and `/car-brands/<make>/` | <make> aircon regas Harare | <make> aircon gas | Local, commercial |
| `/faq/` | car aircon regas questions | aircon regas FAQ | Informational |
| `/contact/` | book car aircon regas Harare | ProRegas phone, WhatsApp | Navigational |
| `/which-aircon-gas/` | which aircon gas does my car use | R134a or R1234yf, car aircon gas | Informational |
| `/guides/does-car-aircon-use-more-fuel/` | does car aircon use more fuel | aircon vs windows down | Informational |
| `/guides/how-to-cool-down-a-hot-car/` | how to cool down a hot car | hot car safety | Informational |
| `/guides/recirculation-vs-fresh-air/` | car aircon recirculation | recirculation or fresh air | Informational |
| `/guides/car-aircon-maintenance-tips/` | car aircon maintenance tips | look after car aircon | Informational |
| `/guides/check-aircon-before-buying-used-car/` | check aircon used car | used car aircon test | Informational |
| `/guides/car-aircon-not-cold/` (new) | car aircon not blowing cold air | blowing hot air, not cold, not working | Informational, then transactional |
| `/guides/aircon-cold-then-warm/` (new) | car aircon cold then warm | goes warm in traffic, cuts out | Informational |
| `/guides/car-aircon-smell/` (new) | car aircon smell | musty smell, bad smell from vents | Informational |
| `/guides/car-aircon-noises/` (new) | car aircon making noise | rattle, squeal, clicking | Informational |
| `/guides/aircon-water-leaking-inside-car/` (new) | car aircon leaking water inside | water in footwell, blocked aircon drain | Informational |
| `/guides/demist-car-windows/` (new) | how to demist car windows | demist windscreen with aircon | Informational |
| `/guides/diy-aircon-regas-kits/` (new) | aircon regas kit | DIY regas, top-up can | Commercial comparison |
| `/guides/how-often-regas-car-aircon/` (new) | how often to regas car aircon | regas every 2 years | Informational |
| `/guides/how-car-aircon-works/` (new) | how does car aircon work | car aircon parts | Informational |
| `/guides/aircon-service-vs-regas/` (new) | car aircon service vs regas | car aircon service | Commercial comparison |

Pages that overlap and how they're kept apart: the home page and the regas service page both mention regas in Harare. The home page targets "mobile" and the business as a whole; the service page targets the regas itself. The 55 area pages and 44 brand pages share one template, so each needs more unique text over time (only 13 area pages have their own description so far).

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes the finished site to out/
```

To preview the built site, run `npm start`, which serves the `out/` folder at http://localhost:3000.

## Deploy

The site is currently deployed on Vercel at https://proregas-car-airconditioning.vercel.app, which rebuilds it every time `main` changes.

`npm run build` creates an `out/` folder of plain HTML, CSS, JS and images. You can host it anywhere:

- **Any web host with cPanel or FTP** (common for `.co.zw` domains): upload the contents of `out/` to `public_html`, including its folders (each page is a folder with its own `index.html`, such as `which-aircon-gas/index.html`) and the hidden `.htaccess` file, which makes the host show the site's own "Page not found" page. cPanel's File Manager hides files starting with a dot unless you turn on "Show Hidden Files" in its settings. Set up the `www` redirect in cPanel under Domains → Redirects.
- **Netlify or Cloudflare Pages**: connect this repository, set the build command to `npm run build` and the output folder to `out`.
- **Vercel**: import the repository and keep the default Next.js settings. Vercel's free Hobby plan is for non-commercial use only, so a business website needs a Pro plan.

Whichever host you use, make `proregascaraircon.co.zw` (without `www`) the main domain and redirect `www` to it. If you would rather use `www.proregascaraircon.co.zw` as the main domain, change `url` in `lib/site.ts` to match. The canonical links, sitemap and share links are all built from that value.
