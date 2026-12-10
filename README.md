# Sierra Madre Canyon — Community Fire Safety & Resilience

Static website ready for GitHub Pages. All files, including `assets/`, must be uploaded while preserving folder paths. `index.html` is the entry point.

## Publishing
1. In GitHub, open your `Community-Fire-Wise-Site` repository.
2. Delete or replace the existing 2-byte `index.html`.
3. Upload `index.html`, `styles.css`, `app.js`, `.nojekyll` and the entire `assets/` folder at the **repository root**.
4. GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
5. Visit https://rjbanks.github.io/Community-Fire-Wise-Site/ after deployment.

## Notes
- Uses relative file paths so it works at GitHub Pages project URLs.
- For contact form delivery and Google Calendar, configure the two public settings at the top of `app.js`. No private API keys should go in a public repository.
- The contact form is not connected until configured. The calendar uses sample events until configured.
- The existing webpage layout, text, images, and logic have been preserved.
