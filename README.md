# Amenallah Arfaoui | Portfolio

Static portfolio site: plain HTML, CSS and JavaScript. No build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Before publishing

The files in `assets/` are placeholders. Replace them with your own, keeping the same names:

- `assets/photo.jpg` – your portrait (square, at least 300x300)
- `assets/transitiq-live-dark.png` – TransitIQ live dashboard screenshot (1400x800)
- `assets/transitiq-planner.png` – TransitIQ journey planner screenshot (1400x800)

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. In the repository, go to Settings > Pages and set Source to "GitHub Actions".
3. Each push to `main` redeploys the site.

Tip: name the repository `<username>.github.io` for a root URL.
