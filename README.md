# Canyon Fire Ready

**Protect Our Homes. Preserve Our Canyon.**

[Visit the community website — canyonfireready.org](https://canyonfireready.org/)

## About the Initiative

Canyon Fire Ready is a community-led wildfire preparedness and resilience initiative for Sierra Madre Canyon, in the foothills of the San Gabriel Mountains in Sierra Madre, California.

Our goal is to help neighbors develop a safer, more resilient, firewise community through education, practical preparation, shared resources and community participation. By working together, residents can strengthen household preparedness, reduce wildfire vulnerabilities and build a lasting culture of awareness and mutual support.

The website is designed for the general public, with clear, accessible information that helps residents understand ways to prepare their homes, landscapes and households for wildfire.

In working toward a firewise community, the initiative draws on the principles of the [Firewise USA® program](https://www.nfpa.org/education-and-research/wildfire/firewise-usa), including neighbor-to-neighbor collaboration and long-term risk reduction.

## The Community Website

| Section | Purpose |
| --- | --- |
| [Home](https://canyonfireready.org/#home) | Introduces the initiative and directs residents to practical resources. |
| [Protect Your Home](https://canyonfireready.org/#home-guide) | Explains home hardening and common areas of wildfire vulnerability. |
| [Prepare Your Landscaping](https://canyonfireready.org/#landscape-guide) | Covers defensible space, vegetation management, fire-smart landscaping and hillside considerations. |
| [Stronger Together](https://canyonfireready.org/#together) | Connects residents with community announcements, events and opportunities to participate. |
| [Resources](https://canyonfireready.org/#resources-guide) | Brings together official guidance, city alerts, preparedness resources and publicly shared community documents. |

The site is an independent community resource, not an official government or emergency alerting service. During an emergency, follow instructions from the appropriate public safety authorities.

## Project Structure

This repository contains the public-facing website. It is built with HTML, CSS and vanilla JavaScript, with no application server or build step required.

| Path | Purpose |
| --- | --- |
| `index.html` | Page content, navigation, guides and signup form markup. |
| `styles.css` | Responsive layout, typography and visual styling. |
| `app.js` | Section navigation, calendar controls, public document link and signup response behavior. |
| `assets/` | Website illustrations and supporting visual assets. |
| `README.md` | Project overview and maintenance guidance. |

The visual identity draws on historic American WPA and National Park poster artwork, with a welcoming foothill-community aesthetic. The design prioritizes readable typography, clear information hierarchy, responsive layouts and straightforward navigation.

## Community Services

The site uses publicly accessible Google services for community participation and information sharing.

- **Community calendar:** A public calendar is embedded on the Stronger Together page, with Month and List views in Pacific time. Authorized calendar administrators manage event details directly in Google Calendar.
- **Community signup:** The website sends the signup form directly to Google Forms and shows Google's response. The website has no separate database for storing submitted personal information. Form responses must remain accessible only to authorized administrators.
- **Community documents:** The Resources page provides access to a designated public Google Drive folder. Visitors should have viewer access only; authorized administrators manage its contents.

Only material intended for public viewing should be added to the public calendar or documents folder. Configuration values and form fields are maintained in the website source; changes to the corresponding Google services should be coordinated with website maintainers and tested before publication.

## Local Development

Clone this public repository and start a simple local web server:

```sh
git clone https://github.com/rjbanks/Community-Fire-Wise-Site.git
cd Community-Fire-Wise-Site
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. No installation of JavaScript dependencies or compilation is necessary. Python 3 is only used here to serve the local preview; it is not a production dependency.

The site uses hash-based navigation and relative asset paths. Preserve the directory structure when moving files. External services require an internet connection and may still connect to production resources during a local preview; do not submit test entries to the live signup form without coordinating with an authorized administrator.

## Publishing and Maintenance

The production website is hosted on Cloudflare Pages at **[canyonfireready.org](https://canyonfireready.org/)**.

GitHub hosts the source repository; Cloudflare Pages hosts the production website. For ongoing updates:

1. Create a dedicated development branch for the proposed changes.
2. Preview locally and review the pages on both desktop and mobile.
3. Verify navigation, images, official resource links and affected community integrations.
4. Open a pull request and review the changes before merging.
5. After publication, confirm the affected pages at the production domain.

Preserve the existing Cloudflare Pages deployment configuration and custom-domain settings. Routine content and design changes should not require modifying hosting or DNS.

For changes to wildfire preparedness content, refer to current official guidance from the City of Sierra Madre, CAL FIRE and other appropriate authorities. Avoid publishing unverified incident reports or presenting community guidance as an official evacuation instruction.

## Privacy and Public Repository Guidelines

This is a **public repository**, and all committed files and their revision history should be treated as public information.

- Never commit credentials, API keys, access tokens, passwords or private administrative links.
- Do not commit signup responses, resident contact lists, private addresses, internal community records or personal information about volunteers or neighbors.
- Keep public calendars and community documents limited to content approved for public viewing.
- Restrict editing and administration of connected services to authorized maintainers.
- Review proposed changes for unintended disclosure before opening a pull request or committing them.
- Report suspected security or privacy issues privately to an authorized site administrator; do not post sensitive information in a public issue.

## Trusted Resources

- [City of Sierra Madre — Alerts](https://www.sierramadreca.gov/alert)
- [City of Sierra Madre — Emergency and Safety Hub](https://www.sierramadreca.gov/safetyhub)
- [Sierra Madre Fire Prevention](https://www.sierramadreca.gov/safety-resilience/fire-department/fire-prevention/)
- [CAL FIRE — Ready for Wildfire](https://www.readyforwildfire.org/)
- [CAL FIRE — Defensible Space](https://www.fire.ca.gov/dspace/)
- [CAL FIRE — Home Hardening](https://www.fire.ca.gov/home-hardening)
- [NFPA — Firewise USA®](https://www.nfpa.org/education-and-research/wildfire/firewise-usa)

---

Canyon Fire Ready — Neighbors working together for a safer, more resilient foothill community.
