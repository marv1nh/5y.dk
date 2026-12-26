# 5y.dk

CTF writeups and portfolio. Next.js, React and TypeScript, exported as static
files and served by Cloudflare Workers.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run preview    # serve it with the Workers runtime
```

Pushing to `main` deploys. `wrangler.jsonc` runs the build as part of the deploy.

## Adding a writeup

Create `content/writeups/<slug>.md`. It is published at `/writeups/<slug>`.

```yaml
---
title: "Challenge name"
date: "2026-12-26"
category: "Web"
event: "Some CTF 2026" # optional
description: "One sentence shown in lists and search results."
---
```

Projects go in `content/projects/` with `title`, `description` and an optional
`repo`, `image` (16:9, in `public/images/`) and `imageAlt`. Experience, education and links are in `src/lib/site.ts`.
