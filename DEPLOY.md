# Deploy Tropea live — free (Netlify)

Recommended free route for this site: **Netlify Free**.
Why not Vercel free? Vercel's Hobby plan is for personal / non-commercial
use only, and Tropea is a business site. Netlify's free plan allows
commercial projects (300 credits/month; a production deploy costs
15 credits and bandwidth 20 credits/GB, so don't redeploy 20 times a day).

## Step 0 — details already filled in

The WhatsApp number (074 119 3166), call number (076 447 9628) and
prices (750 ml Rs. 1,260 / 500 ml Rs. 860) were taken from Tropea's
public Facebook profile on 16 Dec 2026 and live in `lib/site.ts`.
Check the prices are still current before sharing the link publicly.

## Step 1 — put the code on GitHub (free)

1. Create a free account at https://github.com if you don't have one.
2. Click **New repository**, name it `tropea-website`, keep it **Private**,
   and create it (don't add a README — the project already has one).
3. On the empty repo page, click **uploading an existing file**.
4. Unzip `tropea-nextjs-website.zip` on your PC, open the `tropea-nextjs`
   folder, select **everything inside it** and drag it into GitHub.
   - `package.json` must end up at the **top level** of the repo.
   - Do **not** upload `node_modules` or `.next` if they exist locally.
5. Click **Commit changes**.

Prefer the terminal? Inside the unzipped folder:

```bash
git init
git add .
git commit -m "Tropea website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/tropea-website.git
git push -u origin main
```

## Step 2 — deploy on Netlify (free)

1. Go to https://app.netlify.com and sign up **with GitHub**.
2. **Add new site → Import an existing project → GitHub**.
3. Pick the `tropea-website` repo and allow access if asked.
4. Netlify detects Next.js automatically. Check:
   - Build command: `npm run build`
   - Leave the publish directory as Netlify sets it.
   - If `package.json` is inside a subfolder in your repo, set
     **Base directory** to that folder name.
5. Click **Deploy**. Wait 1–3 minutes.
6. You get a live link like `https://random-name-123.netlify.app`.
7. Rename it: **Site configuration → Change site name** →
   try `tropea` or `tropea-oil` → your link becomes
   `https://tropea-oil.netlify.app` (if the name is free).

## Step 3 — test like a customer

- Open the link on your phone.
- Scroll the hero, drag-spin the 3D bottle.
- Fill the order form and send — it should open WhatsApp with the
  order already written (needs the number from Step 0).

## Updating the site later

Edit files on GitHub (or push from your PC) → Netlify rebuilds and
redeploys automatically. Every production deploy uses credits, so
batch your changes instead of deploying after every tiny edit.

## Custom domain later (optional, domain itself costs money)

Netlify → **Domain management → Add a domain** → follow the DNS steps.
Free SSL (https) is included automatically.

## Quick alternative: Vercel (preview only)

Vercel is the easiest Next.js host and great for showing the client a
preview link: https://vercel.com/new → import the same GitHub repo →
Deploy. But its free Hobby plan is personal/non-commercial only, so
keep the real business site on Netlify Free (or Vercel Pro).

---
Website crafted by NebultaX · nebultax.com
