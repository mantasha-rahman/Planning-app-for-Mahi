# AI engineer roadmap — hard mode tracker

A self-contained progress tracker for a 6-month, 8-phase AI engineering curriculum: 77 skills, 650 target hours, a countdown clock, and an hours log — all saved locally in your browser. No backend, no build step, no dependencies beyond two Google Fonts.

## What's in here

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | All visual design |
| `data.js` | The curriculum itself — phases, topics, projects |
| `app.js` | Tracking logic: checkboxes, hour log, countdown, export/import |
| `CURRICULUM.md` | The same curriculum in readable markdown, with rationale and resource pointers per phase |

## Run it locally

No build step needed — it's plain HTML/CSS/JS. Two options:

**Just open it**: double-click `index.html`. It works directly from disk in any modern browser.

**Or serve it** (avoids occasional browser file:// quirks):
```bash
python3 -m http.server 8000
```
then visit `http://localhost:8000`.

## Host it on GitHub Pages

1. Create a new repository on GitHub (public or private — Pages works for both on free accounts, though private repos need GitHub Pro/Team/Enterprise for Pages).
2. Push these files to the repo root:
   ```bash
   git init
   git add .
   git commit -m "Initial roadmap tracker"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`.
5. Save. GitHub gives you a URL like `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## How your progress is stored

Everything lives in `localStorage` under the key `ai-roadmap-state-v1`, scoped to whichever browser and domain you're using. That means:

- Progress made on `localhost` won't show up on the GitHub Pages URL, and vice versa — they're different origins as far as the browser is concerned.
- Clearing site data/cookies for that domain wipes your progress.
- It does not sync across devices or browsers on its own.

Use the **Export progress** button regularly to download a JSON snapshot, and **Import** to restore it (on the same device, a new device, or after clearing browser data). Treat the exported file the way you'd treat any backup — keep a copy somewhere outside the browser.

## Customizing the curriculum

Everything the page renders comes from the `ROADMAP` array in `data.js`. To adjust the plan:

- Edit a topic label, or add/remove topics from a phase's `topics` array.
- Adjust `hours` or `weeks` on a phase.
- Add a whole new phase by copying the object shape (`id`, `number`, `title`, `weeks`, `hours`, `blurb`, `project`, `topics`).

Topic `id` values must stay unique across the whole file — they're what your saved progress is keyed against. If you rename a topic's `id` after you've already checked it off, that checkbox will appear unchecked again, since the saved progress no longer matches.

If you change the plan's total length, also update `TOTAL_DAYS` in `app.js` (currently `182`, i.e. 26 weeks) so the countdown matches.

## Notes on previewing this in Claude.ai

If you preview this site inside Claude's artifact pane rather than a real browser tab, `localStorage` may not persist between reloads — that's a constraint of the artifact sandbox, not a bug in the code. It works correctly once opened directly in a browser or hosted on GitHub Pages.
