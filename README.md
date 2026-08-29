# Never Sleep — website

Static one-page site for **Never Sleep Convenience Store**, SCF 9, Phase 5,
Sahibzada Ajit Singh Nagar (Mohali), Punjab 160059 — open 24×7.

No build step, no dependencies — plain HTML, CSS and one small JS file.

```
index.html                 the whole page
styles.css                 design system + layout
script.js                  nav, mobile menu, scroll reveals, the 24-hour clock
.nojekyll                  tells GitHub Pages to serve every file as-is
assets/                    logo, photos, favicon, social image, brochure PDF
.github/workflows/pages.yml  deploys the site to GitHub Pages on every push to main
```

---

## Publishing on GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository root
(where `index.html` lives) on every push to `main`.

**One-time setup —** in this repo go to **Settings → Pages → Build and
deployment → Source** and choose **GitHub Actions**. The next push to `main`
puts the site live at:

```
https://dakshmehtaaa.github.io/Neversleepstore/
```

If you would rather not use the workflow at all, pick **Deploy from a branch**
instead (branch `main`, folder `/ (root)`) — the site is plain static files, so
that works just as well and the workflow can be deleted.

### Using the neversleepstore.in domain

Add a file named `CNAME` (no extension) at the repo root containing exactly:

```
neversleepstore.in
```

Then point the domain at GitHub with these DNS records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `dakshmehtaaa.github.io` |

Finally tick **Enforce HTTPS** in Settings → Pages.

**If you are NOT using the custom domain,** open `index.html` and change the two
social-preview URLs near the top to your Pages address — otherwise WhatsApp and
Facebook previews will show nothing:

```html
<meta property="og:image" content="https://neversleepstore.in/assets/og.jpg">
<meta property="og:url"   content="https://neversleepstore.in/">
```

---

## Editing the common things

| What | Where |
|---|---|
| Franchise numbers (investment, size, fee, timeline) | `index.html` — the `<dl class="stats">` block |
| Address | `index.html` — the `<address class="addr">` block |
| Email | `index.html` — search for `neversleepstore247` (appears twice) |
| Social + Maps links | `index.html` — the `<div class="socials">` block |
| Founder / father copy | `index.html` — the `founder` section |
| Brand colours | `styles.css` — the `:root` block at the top |

### Replacing the brochure

Overwrite `assets/Never-Sleep-Franchise-Partner-Kit.pdf` with the new file,
keeping the same name. Then update the size shown on the page (`index.html`,
the `<li>3.4 MB</li>` chip) and regenerate the cover thumbnail if the cover
changed.

### Replacing the store photos ⚠️

`assets/store-wide.jpg`, `store-shelves.jpg`, `store-fridges.jpg` and
`store-counter.jpg` are the **AI renders** carried over from the brochure
concepts — the packaging text in them is gibberish under close inspection, and
page 14 of the Partner Kit tells prospects you don't use images of stores that
don't exist. **Swap in real photos of the Phase 5 store before sharing this
widely.** Keep the same filenames and roughly the same shapes and nothing else
needs changing:

| File | Used for | Shape |
|---|---|---|
| `store-wide.jpg` | hero background | landscape, ~1800px wide |
| `store-fridges.jpg` | tall left tile | portrait, ~3:5 |
| `store-counter.jpg` | top-right tile | landscape, ~4:3 |
| `store-shelves.jpg` | bottom-right tile | landscape, ~4:3 |

---

## Previewing locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

---

## Notes

- **No phone number appears anywhere on the site**, by request. Contact is email
  plus the Instagram, Facebook and Google Maps links.
- The type is Avenir Next where available (Apple devices), falling back to
  Jost from Google Fonts elsewhere — the same pairing used in the brochure.
- The page is dark-only by design; it does not follow the visitor's light/dark
  setting.
- Everything respects `prefers-reduced-motion`: the marquee, the reveals and the
  glow animations all stop for visitors who ask for less movement.
