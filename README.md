# AI Dev Compass

A free, zero-login web app that helps developers decide **which AI tool or model to use for each task** and **set up projects cleanly** (websites, full-stack apps, games, mobile apps, Chrome extensions, and AI APIs) without hitting the usual first-time snags.

## Features
- **Stack Matcher:** Pick what you are building, your monthly budget (`$0` free tier, budget, or pro), and experience level to get a recommended 3-part AI stack.
- **AI Tool & Model Directory:** 12 curated tools/models with search, category/task/pricing filters, honest **Watch out** callouts, and a side-by-side comparison tray (up to 3 tools).
- **Interactive Setup Blueprints (7 Tracks):** Modern Website (React + Vite), Full-Stack Web App, Game Dev (Godot / Roblox), Unity (C#), Mobile App (Flutter), AI App / Automation & APIs, and Chrome Extension (Manifest V3) — with **Windows / macOS / Linux** commands, copy buttons, downloadable starter templates (`AGENTS.md`, `.env.example`, `GAME_RULES.md`, `FLUTTER_RULES.md`, `UNITY_RULES.md`, `manifest.json`), and `localStorage` progress tracking.
- **First-Timer Fixes & Prompt Playbook:** Copyable Golden Prompt Template + 6 common pitfalls with *Instead of / Do this* examples.
- **Ship Safely (Field-Tested Lessons):** 7 real-world post-mortem lessons + an interactive **Pre-Launch Gate Checklist** persisted in `localStorage`.

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```

## Free Deployment Options ($0)
### Option 1: GitHub Pages (Included Workflow)
1. Push this folder to a new public GitHub repository.
2. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` automatically builds and publishes your site on every push to `main`.

### Option 2: Vercel (Free Hobby Tier)
- Import the GitHub repo at [vercel.com/new](https://vercel.com/new). Vite is auto-detected (`npm run build` → `dist`).

### Option 3: Cloudflare Pages (Free Unlimited Bandwidth)
- Connect the GitHub repo in Cloudflare Dashboard → **Workers & Pages → Create → Pages**.
- Build command: `npm run build`, Output directory: `dist`.

## Contributing
Found an outdated command, broken link, or a great free AI tool worth adding? Open an issue or submit a pull request editing `src/data/aiTools.js`, `src/data/setupGuides.js`, `src/data/pitfalls.js`, or `src/data/realLessons.js`.

## License
MIT — free to use, fork, and share.
