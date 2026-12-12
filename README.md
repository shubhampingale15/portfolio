# Instagram-Style Personal Portfolio — Shubham Pingale

A responsive, zero-cost, Instagram-inspired personal portfolio built with **React + Vite + Tailwind CSS + Lucide React**. All content lives in JSON files under `public/data/`, so you can update your profile, CV highlights, stories, projects, feed notes, and playful recruiter DMs without editing React components.

## 1. Local Setup

Make sure you have [Node.js 18+](https://nodejs.org/) installed, then download this `Portfolio` folder from Google Drive and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To test the production build locally:

```bash
npm run build
npm run preview
```

## 2. How to Edit Content (No Code Changes Needed)

| File | What It Controls |
| :--- | :--- |
| `public/data/profile.json` | Name, handle, headline, bio, stats, CV URL, contact links, and CV Highlights (Experience, Internships, Education, Awards, Leadership). |
| `public/data/projects.json` | Project grid tiles, carousel slides (`media[]`), impact metrics, `#techStack` tags, and GitHub/Demo/Case Study links. |
| `public/data/stories.json` | Top story rings ("Current Work", "Building", "Learning", "Say Hi") and slide sequences (`text`, `image`, or `video`). |
| `public/data/feed.json` | Chronological Home feed entries (reflections, teardowns, tech notes). |
| `public/data/messages.json` | Playful recruiter DM inbox threads (Google, Meta with a Reel pitch card, Truecaller, Stealth AI Founders). |

### Adding Your Images & Updated CV
- **Profile picture:** Save as `public/assets/avatar.jpg`.
- **CV PDF:** Replace `public/assets/cv/Shubham_Pingale_V0.pdf` (and update `links.cvUrl` in `profile.json` if the filename changes).
- **Project / Story / Feed images:** Drop compressed `.webp` or `.jpg` files into `public/assets/projects/`, `public/assets/stories/`, or `public/assets/feed/` and point the matching JSON `thumbnail` / `url` / `mediaUrl` field to `./assets/projects/your-image.webp`.

## 3. Deploy for Free on Vercel ($0/month)

This project requires **zero paid services, databases, or APIs** (all likes, bookmarks, seen stories, and local notes use browser `localStorage`, and contact uses `mailto:`).

### Option A — GitHub + Vercel (Recommended, Auto-Deploys on Every Push)
1. Create a free GitHub repository (e.g., `portfolio`) and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial Instagram-style portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Sign in to [vercel.com](https://vercel.com) with your GitHub account (choose the free **Hobby** plan).
3. Click **Add New → Project**, select your `portfolio` repository, and keep the auto-detected **Vite** defaults:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. You'll get a free permanent `https://<project-name>.vercel.app` URL with automatic HTTPS.

### Option B — Deploy Directly from Your Laptop via Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts (accept defaults) and run `vercel --prod` to publish live.
