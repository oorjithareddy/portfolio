# Weekly log: how to post

1. On GitHub, open `content/blog/` and choose **Add file → Create new file**.
2. Name it `YYYY-MM-DD-short-title.md`, for example `2026-12-25-auth-and-billing.md`.
3. Copy everything from `_template.md`, fill it in and write the post in Markdown.
4. **Commit to `main`.** Vercel publishes it in about two minutes: a new page at `/blog/<file-name>`, the index, the RSS feed (`/blog/rss.xml`) and the home-page teaser.

Notes:
- `draft: true` keeps a post off the live site. It still shows on Vercel previews, marked DRAFT, so you can proofread it.
- `projects:` takes slugs from `src/content/projects.ts` and links each one to its case study.
- Images: put them in `public/blog/` and use `![alt text](/blog/my-image.png)`.
- The week number and date range are worked out from `date`.
