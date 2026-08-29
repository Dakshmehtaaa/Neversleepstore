# Never Sleep website — pre-launch checklist

Audit of the site on branch `claude/never-sleep-github-hosting-5ctht1`,
checked 29 Aug 2026 in Chromium at 1440×900 and 390×844.

Full report: <https://claude.ai/code/artifact/f3ddf1f6-27a7-4de0-a281-26f3280ef54d>

---

## Blocking launch

- [ ] **Merge the site into `main`.** `.github/workflows/pages.yml` only fires on
      a push to `main`, and `main` still holds nothing but the README — the whole
      site is on an unmerged branch. GitHub Actions has recorded **zero** workflow
      runs for this repository. Nothing is live.
- [ ] **Set Settings → Pages → Source to "GitHub Actions"** (one time). The
      workflow's `enablement: true` handles the rest.
- [ ] **Add the 12 files in `assets/`.** The folder currently holds only a
      placeholder README. The logo is the page's title element and renders as a
      broken image in the nav, hero and footer; all three "Download brochure"
      buttons 404.

      logo.png · favicon.png · bat.png · store-wide.jpg · store-fridges.jpg
      store-counter.jpg · store-shelves.jpg · founder.jpg · founder-family.jpg
      brochure-cover.jpg · og.jpg · Never-Sleep-Franchise-Partner-Kit.pdf

      Copy from Drive `Never sleep / Website / assets/`, keeping filenames exact.
- [ ] **Delete `assets/README.md`** once the assets are in — it is a placeholder
      note that would otherwise ship publicly.

## Fix before sharing widely

- [ ] **Resolve the link-preview domain.** `index.html:15-16` points `og:image`
      and `og:url` at `https://neversleepstore.in/`, but there is no `CNAME` file,
      so the domain isn't wired to Pages. Shared today, WhatsApp and Facebook show
      no image — and it fails silently.
      Either add `CNAME` + the four A records, or change both URLs to
      `https://dakshmehtaaa.github.io/Neversleepstore/`.
- [ ] **Add an `<h1>`.** The page has four `<h2>`s and no `<h1>`; the hero logo
      image is doing that job. Wrap it in an `<h1>`, or add a visually-hidden one
      using the existing `.sr` class.
- [ ] **Replace the AI-rendered store photos** with real photographs of the Phase 5
      store before sharing this widely. Page 14 of the Partner Kit tells prospects
      you don't use images of stores that don't exist.

## Check manually once live

The sandbox network policy blocked these hosts, so they could not be verified here.

- [ ] Instagram profile link
- [ ] Facebook profile link
- [ ] Google Maps short link (appears twice — store section and contact card)
- [ ] `neversleepstore.in` resolving to the site

---

## Verified working — no action needed

Exercised in a real browser, not just read.

| Area | Evidence |
|---|---|
| 24-hour scroll clock | exact at all 9 sampled scroll positions |
| AM/PM drum wraparound | flips correctly at 12:00 PM and 12:00 AM |
| Daylight tint curve | `--sun` 0.98 at midday → 0.017 at midnight |
| Drums and day ticks build | 12 hours / 12 minutes / 4 meridiem / 24 ticks |
| Navigation anchors | all 5 resolve to real sections |
| Mobile menu | opens · `aria-expanded` toggles · Esc closes · scroll-lock released |
| Closed menu keyboard safety | 8 tab stops, never entered `#menu` |
| Nav scroll + breakpoint states | `is-stuck` past 24px · burger hidden ≥761px |
| Scroll reveals | 35 of 35 fire |
| Reduced motion | 35/35 shown at once · `scroll-behavior` → `auto` |
| Horizontal overflow | none at 1440px or 390px |
| Console and fallbacks | 0 JS errors · `no-js` removed · year auto-set · 229/229 CSS braces |

### Testing note

The stylesheet sets `scroll-behavior: smooth` (`styles.css:37`), so a scripted
scroll keeps animating after it is issued. Sampled too early, the clock drums
read wrong and the clock looks broken when it isn't. Override to `auto` before
asserting on scroll position.
