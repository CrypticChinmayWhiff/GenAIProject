# Shareable links — Evaluation Companion

**Repository:** https://github.com/CrypticChinmayWhiff/GenAIProject

### Live preview (no GitHub Pages setup) — share with friends

| Page | Preview link |
|------|----------------|
| Lo-fi | https://htmlpreview.github.io/?https://raw.githubusercontent.com/CrypticChinmayWhiff/GenAIProject/main/evaluation-companion/balsamiq/index.html |
| Hi-fi | https://htmlpreview.github.io/?https://raw.githubusercontent.com/CrypticChinmayWhiff/GenAIProject/main/evaluation-companion/hifi/index.html |
| Prototype | https://htmlpreview.github.io/?https://raw.githubusercontent.com/CrypticChinmayWhiff/GenAIProject/main/evaluation-companion/prototype/index.html |

### GitHub Pages (optional, cleaner URLs)

Repo **Settings → Pages →** Deploy from branch `main`, folder `/` (root).  
Then use: `https://crypticchinmaywhiff.github.io/GenAIProject/evaluation-companion/prototype/index.html`

---

## Important

Links that start with `file://` **only work on your computer** (same path). Friends cannot open them unless you **host the folder on the web**.

---

## Option A — Local preview (you only)

| Page | Link |
|------|------|
| Lo-fi wireframes | `file:///Users/chinmayanand/GenAI/GenAIProject/evaluation-companion/balsamiq/index.html` |
| Hi-fi screens | `file:///Users/chinmayanand/GenAI/GenAIProject/evaluation-companion/hifi/index.html` |
| Interactive prototype | `file:///Users/chinmayanand/GenAI/GenAIProject/evaluation-companion/prototype/index.html` |

---

## Option B — Local server (same Wi‑Fi / your machine)

From the project root, run:

```bash
cd /Users/chinmayanand/GenAI/GenAIProject/evaluation-companion
python3 -m http.server 8765
```

Then share these with anyone on **your network** (replace `YOUR_IP` with your LAN IP, e.g. `192.168.1.5`):

| Page | URL |
|------|-----|
| Lo-fi | `http://YOUR_IP:8765/balsamiq/index.html` |
| Hi-fi | `http://YOUR_IP:8765/hifi/index.html` |
| Prototype | `http://YOUR_IP:8765/prototype/index.html` |

On your Mac only:

| Page | URL |
|------|-----|
| Lo-fi | http://localhost:8765/balsamiq/index.html |
| Hi-fi | http://localhost:8765/hifi/index.html |
| Prototype | http://localhost:8765/prototype/index.html |

Stop server: `Ctrl+C` in the terminal.

---

## Option C — Share on the internet (friends anywhere)

### GitHub Pages (recommended if repo is on GitHub)

1. Push `evaluation-companion/` to GitHub.
2. Repo **Settings → Pages** → Source: deploy from branch, folder `/evaluation-companion` or move assets to `/docs`.
3. Links look like:  
   `https://YOUR_USERNAME.github.io/YOUR_REPO/prototype/index.html`

### Netlify Drop

1. Zip the `evaluation-companion` folder.
2. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and drop the zip.
3. Use the URL Netlify gives you + path, e.g. `https://random-name.netlify.app/prototype/index.html`.

### Vercel / Cloudflare Pages

Same idea: deploy the `evaluation-companion` folder as a static site.

---

## Direct links to every HTML screen (after hosting)

Base URL = `https://YOUR_HOST/` (or `http://localhost:8765/`)

### Hubs
- `/balsamiq/index.html`
- `/balsamiq/review-grid.html`
- `/hifi/index.html`
- `/prototype/index.html`

### Lo-fi core
- `/balsamiq/screens/01-companion-collapsed.html`
- `/balsamiq/screens/02-companion-overview.html`
- `/balsamiq/screens/03-companion-deep-dive.html`
- `/balsamiq/screens/04-calibration-modal.html`

### Hi-fi core
- `/hifi/screens/core-01-collapsed.html`
- `/hifi/screens/core-02-overview.html`
- `/hifi/screens/core-03-deep-dive.html`

### Prototype assets (no need to share separately)
- Uses `styles.css`, `app.js`, `edge-scenarios.js`, `edge-renderer.js` in `/prototype/`
