# Deployment

## 1. Push the branch (owner action)
This environment could clone but not push: the Claude GitHub App is not installed for `oorjithareddy`. Either install it (github.com/apps/claude) and ask Claude to push, or apply the bundle yourself:

```bash
git clone https://github.com/oorjithareddy/portfolio && cd portfolio
git pull /path/to/portfolio-redesign.bundle redesign:redesign
git push -u origin redesign --tags
```

## 2. Vercel (free Hobby plan)
1. vercel.com → Add New Project → import `oorjithareddy/portfolio`. The framework is detected as Next.js; no settings or environment variables are needed.
2. Set the Production Branch to `main`. Every push to `redesign` then gets its own Preview URL.
3. Review the preview. When approved, merge `redesign` → `main`.

## 3. Cloudflare domain (after approval)
1. Vercel → Project → Settings → Domains → add `yourdomain.tld` and `www.yourdomain.tld`.
2. Cloudflare DNS: add the records Vercel shows (apex `A` / `www` `CNAME`). Set them to **DNS only (grey cloud)** so Vercel issues the certificate.
3. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.tld` in Vercel → Environment Variables, then redeploy (canonical URLs, sitemap and OG use it).
4. Verify HTTPS and `/sitemap.xml`.

## Resumes
Add `public/resumes/<slug>.pdf` (slugs are in `src/content/profile.ts`) and set that entry's `file: "/resumes/<slug>.pdf"`. The page then shows an inline preview and a download button.
