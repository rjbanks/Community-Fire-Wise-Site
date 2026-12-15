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
- Set `mailingListEndpoint` in `app.js` to a public HTTPS signup endpoint that subscribes residents to the neighborhood list. The site sends `first_name`, `last_name`, and `email` as multipart form data. Enable requests from the site's origin and return a 2xx status when the provider accepts the signup. The signup section stays hidden until an HTTPS endpoint is configured. Use server-side storage for any private credentials.
- Set `googleCalendarId` in `app.js` to display a public neighborhood calendar. The public calendar on Stronger Together uses Pacific time and includes an agenda and direct link. Maintain the events in Google Calendar. Use the public calendar ID only.
- The Community documents button on Resources links to the Sierra Madre Canyon Public Share folder. Keep `sharedDriveUrl` in `app.js` pointed at this folder. Clear it to hide the section.
- Google Drive controls access. Keep general access set to **Anyone with the link → Viewer** and allow viewers to download files. New files and subfolders inherit access by default. Check for limited access, separate editor grants and file download restrictions before sharing. Keep private material outside this folder.
