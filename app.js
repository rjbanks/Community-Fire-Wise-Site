
/* Add public URLs and calendar IDs here. */
const COMMUNITY_CONFIG = {
  mailingListEndpoint: "",
  googleCalendarId: "7ad4007db83c5429c430331aa9365bb6bd3cccb252138a873c9b8346f7480637@group.calendar.google.com",
  sharedDriveUrl: "https://drive.google.com/drive/folders/1ADK4oOftElWAREZClM9oZhhRJVIHjrfI?usp=sharing"
};

const main = document.querySelector('main');
const home = main.querySelector('#site-home');
const pages = new Map([
  ['home', home],
  ['home-guide', document.getElementById('home-hardening-page')],
  ['landscape-guide', document.getElementById('protect-page')],
  ['together', document.getElementById('together-page')],
  ['resources-guide', document.getElementById('resources-page')]
]);
const pageTitles = {
  'home-guide': 'Protect your home',
  'landscape-guide': 'Prepare your landscaping',
  'together': 'Stronger together',
  'resources-guide': 'Resources'
};
const menu = document.querySelector('.menu-toggle');
const links = document.getElementById('site-links');
const compactNav = matchMedia('(max-width: 930px)');
const compactGuide = matchMedia('(max-width: 700px)');
const guideIndexes = [...document.querySelectorAll('.guide-index')];

function setMenu(expanded) {
  links.hidden = compactNav.matches && !expanded;
  menu.setAttribute('aria-expanded', String(!links.hidden));
}

menu.addEventListener('click', () => setMenu(links.hidden));
links.addEventListener('click', event => {
  if (!compactNav.matches || !event.target.closest('a')) return;
  setMenu(false);
  if (event.target.hash === location.hash) route(true);
});
document.querySelector('.site-nav').addEventListener('keydown', event => {
  if (event.key === 'Escape' && compactNav.matches && !links.hidden) {
    setMenu(false);
    menu.focus();
  }
});
compactNav.addEventListener('change', () => setMenu(false));
setMenu(false);

function setGuideIndexes() {
  guideIndexes.forEach(index => { index.open = !compactGuide.matches; });
}
compactGuide.addEventListener('change', setGuideIndexes);
setGuideIndexes();

function route(moveFocus) {
  const hash = location.hash.slice(1);
  let [name, section] = hash.split('/');
  if (name === 'together' && section === 'events') section = 'hub-events';
  if (!pages.has(name)) {
    section = name;
    const anchor = section && document.getElementById(section);
    name = anchor ? [...pages].find(([, page]) => page.contains(anchor))?.[0] || 'home' : 'home';
  }
  const active = pages.get(name);
  const anchor = section && document.getElementById(section);
  const target = anchor && active.contains(anchor) ? anchor : null;
  for (const page of pages.values()) page.hidden = page !== active;
  for (const link of links.querySelectorAll('a')) {
    if (link.hash === '#' + name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  for (const link of active.querySelectorAll('.guide-index a')) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  document.title = pageTitles[name]
    ? pageTitles[name] + ' | Sierra Madre Canyon'
    : 'Sierra Madre Canyon | Community Fire Safety';
  if (moveFocus) {
    const heading = (target || active).querySelector('h1, h2, h3') || target || active;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  if (target) target.scrollIntoView();
  else window.scrollTo(0, 0);
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => route(true));

const sharedDriveUrl = COMMUNITY_CONFIG.sharedDriveUrl.trim();
if (/^https:\/\/drive\.google\.com\/drive\/folders\/[\w-]+(?:[?#]|$)/i.test(sharedDriveUrl)) {
  document.getElementById('shared-drive-link').href = sharedDriveUrl;
  document.getElementById('community-documents').hidden = false;
}

// Keep one public calendar URL for the embedded agenda and the direct link.
const calendarId = COMMUNITY_CONFIG.googleCalendarId.trim();
if (calendarId) {
  const calendarUrl = 'https://calendar.google.com/calendar/embed?' +
    new URLSearchParams({ src: calendarId, ctz: 'America/Los_Angeles', mode: 'AGENDA' });
  document.getElementById('open-calendar').href = calendarUrl;
  document.getElementById('community-calendar').src = calendarUrl;
} else {
  document.getElementById('hub-events').hidden = true;
  document.querySelector('#together-page a[href="#together/events"]').hidden = true;
}

const signup = document.getElementById('community-signup');
const signupStatus = document.getElementById('signup-status');
const signupSubmit = document.getElementById('signup-submit');
const signupEndpoint = COMMUNITY_CONFIG.mailingListEndpoint.trim();

signup.addEventListener('submit', async event => {
  event.preventDefault();
  if (signupSubmit.disabled) return;

  const subscriber = new FormData(signup);
  signupSubmit.disabled = true;
  signupStatus.textContent = 'Submitting your signup…';
  try {
    const response = await fetch(signupEndpoint, {
      method: 'POST',
      body: subscriber,
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('Signup failed');
    signup.reset();
    signupStatus.textContent = 'Thanks for signing up for neighborhood updates.';
  } catch {
    signupStatus.textContent = 'We couldn’t submit your signup. Please try again.';
  } finally {
    signupSubmit.disabled = false;
  }
});

if (/^https:\/\//i.test(signupEndpoint)) {
  document.getElementById('hub-contact').hidden = false;
  signupSubmit.disabled = false;
}

route(false);
