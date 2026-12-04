# Deploy Guide — Flash Green Solar Plan (`publish-v2-multilang-green`)

Static trilingual site (`TH` root, `/en/`, `/zh/`) with internal business plans and import cost data.
Pre-configured with `robots.txt` (blocks all crawlers), `_headers` (`X-Robots-Tag: noindex, nofollow`, security headers, asset caching), and branded `404.html`.

---

## 1. Cloudflare Pages (Recommended — Fast in Thailand & China)

Cloudflare Pages honors `_headers` and `404.html` natively and serves reliably across both Thailand and mainland China.

### One-command deploy (first time prompts browser login if not authenticated)
```bash
cd /Users/thanatos66/Desktop/CLAUDE/solar-dealer-ai-plan/publish-v2-multilang-green
npx wrangler pages deploy . --project-name=flash-green-solar-plan
```

### Non-interactive / CI deploy (using API token)
```bash
export CLOUDFLARE_API_TOKEN="<your-cloudflare-pages-api-token>"
export CLOUDFLARE_ACCOUNT_ID="<your-cloudflare-account-id>"
npx wrangler pages deploy . --project-name=flash-green-solar-plan
```

---

## 2. Protect Confidential Cost Pages (`market-cost.html`) with Cloudflare Access

Because `market-cost.html` (and `/en/market-cost.html`, `/zh/market-cost.html`, `/sheets/*`) contains internal import costs and margin tables, enable **Cloudflare Zero Trust Access** (free up to 50 users):

1. Open **Cloudflare Dashboard** → **Zero Trust** → **Access** → **Applications** → **Add an application** → **Self-hosted**.
2. Set **Application domain** to your Pages domain (e.g. `flash-green-solar-plan.pages.dev` or your custom domain):
   - **Whole site (recommended):** leave **Path** blank to protect every page.
   - **Cost pages only:** add paths `/market-cost.html`, `/en/market-cost.html`, `/zh/market-cost.html`, and `/sheets/*`.
3. Create an **Allow** policy:
   - **Include → Emails** (or **Emails ending in** e.g. `@flashgreen.co.th`) for approved executives/partners.
   - Users sign in via one-time email PIN (no password management required).
4. Save — Cloudflare enforces authentication at the edge before serving any HTML or spreadsheet files.

> **Alternative (Quick Password Gate):** In **Workers & Pages → `<project>` → Settings → Access Policy**, click **Enable Access Policy** for preview/production deployments, or use **Netlify Site Protection** (Pro) if deploying on Netlify.

---

## 3. Alternative Static Hosts (1-Command Deploy)

### Netlify (honors `_headers` & `404.html`)
```bash
cd /Users/thanatos66/Desktop/CLAUDE/solar-dealer-ai-plan/publish-v2-multilang-green
npx netlify-cli deploy --prod --dir=.
```

### Vercel
```bash
cd /Users/thanatos66/Desktop/CLAUDE/solar-dealer-ai-plan/publish-v2-multilang-green
npx vercel --prod
```
*(Note: Vercel does not read `_headers`; if using Vercel, mirror the `X-Robots-Tag` and caching headers in a `vercel.json` file.)*

---

## 4. Pre-Deploy Security & Hygiene Checklist

- [x] `robots.txt` blocks all crawlers (`Disallow: /`)
- [x] `_headers` sets `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`
- [x] `_headers` caches `/assets/*`, `/brand/*`, `/hero/*` for 7 days (`stale-while-revalidate=86400`) and prevents caching of `/sheets/*`
- [x] `404.html` renders with Flash Green Brand CI and links to `/index.html`, `/en/index.html`, `/zh/index.html`
- [ ] Enable Cloudflare Access before sharing the live URL externally
