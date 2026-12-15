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
- The contact section at `#together/contact` submits a standard HTTPS POST to the public Canyon Wildfire Readiness form. The site displays Google’s actual result in a separate frame after submission, including any required verification. The website does not store contact details. Keep the response summary off and private editor URLs and response spreadsheets out of the site.
- The site fields live in `index.html`. If Google questions, required fields or team options change, check the field names and exact answer values against a Google Forms prefilled link. The field mapping and submission URL are specific to this form. Changes in Google Forms do not automatically update the site layout.
- `#together/events` shows the public community calendar in Month or List view. Use the calendar owner account to add and manage events. Keep public access at **See event details** and set auto-accept to **Do not show invitations**. Only publish information suitable for public viewing. The site uses the public `googleCalendarId` in `app.js` and Pacific time. Removing a link does not make this public calendar private.
- The Community documents button on Resources links to the Sierra Madre Canyon Public Share folder. Keep `sharedDriveUrl` in `app.js` pointed at this folder. Clear it to hide the section.
- Google Drive controls access. Keep general access set to **Anyone with the link → Viewer** and allow viewers to download files. New files and subfolders inherit access by default. Check for limited access, separate editor grants and file download restrictions before sharing. Keep private material outside this folder.
