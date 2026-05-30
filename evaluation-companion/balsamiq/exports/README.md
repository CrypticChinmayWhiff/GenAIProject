# Balsamiq exports (1366×768)

## PNG files

Generate PNGs with:

```bash
cd ../  # balsamiq/
npm install playwright
npx playwright install chromium
node export-screenshots.mjs
```

Output: `01-companion-collapsed.png`, `02-companion-overview.png`, `03-companion-deep-dive.png`.

## SVG (included)

Vector wireframes at **1366×768** are provided as `.svg` files. Open in a browser or design tool and **Export as PNG** at 1× scale.

| SVG | Screen |
|-----|--------|
| `01-companion-collapsed.svg` | Answer + rail, panel collapsed |
| `02-companion-overview.svg` | Badges + quick question + actions |
| `03-companion-deep-dive.svg` | Provenance + conflict + alternatives |
