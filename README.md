# Sierra Home Studio – lead form website

Plain HTML/CSS/JS, hosted free on GitHub Pages. No build step.

| File | What it is |
|---|---|
| `index.html` | Page structure (welcome, thank-you) |
| `styles.css` | Colours and layout |
| `app.js` | **CONFIG at the top** (WhatsApp number, Web3Forms key, colours, budgets, locations, move-in options), then the questions for each service |

## Change something
1. On GitHub, open `app.js` → click the pencil ✏️ → edit a value inside the CONFIG block.
2. Click **Commit changes**. The live site updates in about a minute.

## Add a custom domain later (sierrahomestudio.com)
1. Repo **Settings → Pages → Custom domain** → type `sierrahomestudio.com` → Save (GitHub adds a `CNAME` file).
2. At your domain seller, add the DNS records GitHub shows (four `A` records to 185.199.108–111.153 and a `CNAME` for `www` → `affy-odek.github.io`).
3. Tick **Enforce HTTPS** once it appears. All links in the site are relative, so nothing needs rebuilding.

## Air-cond shop later
Add products to `CONFIG.airconProducts` in `app.js`; they show on the Air-cond page as selectable options and are included in the lead.
