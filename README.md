# Sierra Madre Canyon — Community Fire Safety & Resilience

Static website ready for GitHub Pages. All files, including `assets/`, must be uploaded while preserving folder paths. `index.html` is the entry point.

## Publishing
Set GitHub Pages to deploy from `main` at `/ (root)`. Keep `index.html`, `styles.css`, `app.js`, and `assets/` at the repository root.

## Google setup for the Firewise site

Use **canyonfireready@gmail.com** to own the calendar, signup form, and resource folder. The website maintainer needs only the public links and calendar ID. Until the online signup is connected, the site opens an email draft for residents to request to join the list.

### Public events calendar

1. In Google Calendar on a computer, create a separate calendar called **Sierra Madre Canyon Firewise Events**. Add events intended for the public.
2. Open the new calendar’s **Settings and sharing**. Under **Access permissions for events**, select **Make available to public** and **See all event details**. This gives guests read access.
3. Under **Integrate calendar**, copy the **Calendar ID** and **Public URL to this calendar**. Open the public URL in a signed-out browser and check that you can see an event’s title and details.

[Google Calendar sharing instructions](https://support.google.com/calendar/answer/37083) · [Embedding a calendar](https://support.google.com/calendar/answer/41207)

### Mailing-list signup

1. In Google Forms, create **Sierra Madre Canyon Mailing List** with three required fields for first name, last name, and email. Set **Collect email addresses** to **Responder input** to get the email field without requiring a Google sign-in.
2. Leave **Limit to 1 response**, **Allow response editing**, and **View results summary** off. Publish the form with **Anyone with the link** as the responder audience.
3. In **Responses**, link responses to a private Google Sheet in Drive. To receive an alert in the client inbox, choose **Get email notifications for new responses** from the **Responses** menu.
4. Copy the **responder link**. Open it in a signed-out browser, submit a test response, and check that it appears in the private response sheet.

[Publish a form](https://support.google.com/docs/answer/2839588) · [Save responses to a spreadsheet](https://support.google.com/docs/answer/2917686) · [Turn on new-response notifications](https://support.google.com/docs/answer/139706)

### Shared Drive resources

1. In Google Drive, create a separate folder called **Sierra Madre Canyon Firewise Resources**. Add public handouts and documents there. Keep the mailing-list response sheet and other private files in a separate, restricted folder.
2. Open the resource folder’s **Share** settings. Under **General access**, select **Anyone with the link** and set the role to **Viewer**. Leave downloads enabled for the files you want guests to download.
3. Copy the **folder link**. Open it in a signed-out browser and verify that you can open and download a sample file.

[Google Drive sharing instructions](https://support.google.com/drive/answer/7166529)

Public links can be forwarded. A public calendar may also appear in search results. Use them for material you’re comfortable making public.

### Send back to the website maintainer

- The Calendar ID and public calendar URL
- The Google Form responder link
- The Google Drive resource folder link

### Website settings

In `app.js`, set `googleCalendarId` to the verified public calendar ID and `googleCalendarPublic` to `true`. If the ID is left empty, it defaults to the client Gmail address. Set `mailingListFormUrl` to the public responder link and `sharedDriveUrl` to the resource folder link. The site uses sample calendar events, email signup drafts, and a “Coming soon” Drive card until the corresponding settings are enabled.

An existing signup backend can use `mailingListEndpoint` instead of a Google Form. The site posts `first_name`, `last_name`, and `email` as multipart form data to that HTTPS endpoint. It must allow requests from the site origin and return a 2xx status when it accepts a signup.
