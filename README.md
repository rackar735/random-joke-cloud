# Random Joke Cloud

A tiny full‑stack Next.js app ready for Vercel. Frontend calls a serverless API route (`/api/joke`) which returns a random, family‑friendly joke—no external APIs or keys required.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab/Bitbucket).
2. Import to Vercel -> Framework: **Next.js**.
3. No env vars needed. Build command: `next build` (default). Output: `.next`.
4. Deploy.

## Project structure

- `app/page.jsx` — UI
- `app/api/joke/route.js` — Serverless API (Edge runtime)
- `public/manifest.json`, `public/robots.txt`, `public/favicon.png` — static assets
- `next.config.js`, `package.json` — config

## 👨‍💻 Author

**Kartik Tyagi**

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!

