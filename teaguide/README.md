# MTC TeaGuide

A small web app for [Misty Tea Clay](https://www.mistyteaclay.com): select or search a tea and see its origin, brewing technique, caffeine and L-theanine notes, and a short description.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output is in `dist/`. Serve that folder with any static host (e.g. Vercel, Netlify, or your own server).

## Deploy at teaguide.mistyteaclay.com

1. **Host the app**  
   Connect this repo (or the `teaguide` folder) to a host such as [Vercel](https://vercel.com) or [Netlify](https://netlify.com).  
   - **Vercel:** Import the repo, set the project root to `teaguide` if the repo is the parent, then deploy.  
   - **Netlify:** Set build command to `npm run build`, publish directory to `dist`, and set the base directory to `teaguide` if needed.

2. **Add the custom subdomain**  
   In the host’s dashboard, add the custom domain **teaguide.mistyteaclay.com**.

3. **Point DNS**  
   In your domain’s DNS (Wix Domains or wherever mistyteaclay.com is managed), add a **CNAME** record:
   - **Name/host:** `teaguide`
   - **Value/target:** the host’s target (e.g. `cname.vercel-dns.com` for Vercel, or the Netlify subdomain they give you).

4. **Link from your main site**  
   On www.mistyteaclay.com, add a link (e.g. in the nav or footer) to `https://teaguide.mistyteaclay.com`.

## Editing tea data

Teas are stored in `src/data/teas.json`. Each entry has: `id`, `name`, `origin` (country + optional region), `brewing` (temperature, time, ratio, steps), `caffeine`, `theanine`, and `demo` (short description). Add or edit entries there; the UI updates after a refresh.

## Stack

- React 18 + TypeScript  
- Vite  
- Static JSON data (no backend)
