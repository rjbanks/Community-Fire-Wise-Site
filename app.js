
/* Add public URLs and calendar IDs here. */
const COMMUNITY_CONFIG = {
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
  if (name === 'together' && section === 'contact') section = 'hub-contact';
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

// Use the public calendar only. Pacific dates are carried as UTC civil dates
// so local browser time and daylight-saving changes never shift the selected day.
const calendarId = COMMUNITY_CONFIG.googleCalendarId.trim();
if (calendarId) {
  const calendar = document.getElementById('community-calendar');
  const period = document.getElementById('calendar-period');
  const month = document.getElementById('calendar-month');
  const list = document.getElementById('calendar-list');
  const timeZone = 'America/Los_Angeles';
  const pacific = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: 'numeric', day: 'numeric'
  });

  function todayPacific() {
    const parts = Object.fromEntries(pacific.formatToParts(new Date()).map(p => [p.type, p.value]));
    return new Date(Date.UTC(+parts.year, parts.month - 1, +parts.day));
  }
  function monthStart(date, offset = 0) {
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1));
  }
  const dateKey = date => date.toISOString().slice(0, 10).replaceAll('-', '');
  let start = monthStart(todayPacific());
  let mode = 'MONTH';

  function displayCalendar() {
    const today = todayPacific();
    const isList = mode === 'AGENDA';
    // List view starts today for the current month, or on the first of any other month.
    const from = isList && +start === +monthStart(today) ? today : start;
    const label = from.toLocaleDateString('en-US', isList
      ? { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
      : { month: 'long', year: 'numeric', timeZone: 'UTC' });
    period.textContent = isList ? 'From ' + label : label;
    month.setAttribute('aria-pressed', String(!isList));
    list.setAttribute('aria-pressed', String(isList));
    calendar.title = 'Community events ' + (isList ? 'from ' : 'in ') + label;
    const params = new URLSearchParams({
      src: calendarId, ctz: timeZone, mode,
      dates: dateKey(from) + '/' + dateKey(monthStart(start, 1)),
      showTitle: '0', showPrint: '0', showTabs: '0', showDate: '0', showNav: '0',
      showCalendars: '0', showTz: '0', color: '#29463b', bgcolor: '#fffaf0'
    });
    calendar.src = 'https://calendar.google.com/calendar/embed?' + params;
  }

  for (const [button, view] of [[month, 'MONTH'], [list, 'AGENDA']]) {
    button.addEventListener('click', () => {
      if (mode === view) return;
      mode = view;
      displayCalendar();
    });
  }
  for (const [id, offset] of [['calendar-prev', -1], ['calendar-next', 1]]) {
    document.getElementById(id).addEventListener('click', () => {
      start = monthStart(start, offset);
      displayCalendar();
    });
  }
  document.getElementById('calendar-today').addEventListener('click', () => {
    start = monthStart(todayPacific());
    displayCalendar();
  });
  displayCalendar();
} else {
  document.getElementById('hub-events').hidden = true;
  document.querySelector('#together-page a[href="#together/events"]').hidden = true;
}

// The team question is optional. Clear only that answer, preserving the contact fields.
const team = document.querySelector('.team-choice');
const clearTeam = team.querySelector('.reset-team');
function syncTeamChoice() {
  clearTeam.hidden = !team.querySelector('input:checked');
}
team.addEventListener('change', syncTeamChoice);
window.addEventListener('pageshow', syncTeamChoice);
clearTeam.addEventListener('click', () => {
  const choice = team.querySelector('input:checked');
  if (choice) {
    choice.checked = false;
    choice.focus();
  }
  syncTeamChoice();
});

// Render the actual response in place. Never infer success from a cross-origin load.
const signupForm = document.querySelector('.contact-form');
const signupReply = document.getElementById('signup-reply');
signupForm.addEventListener('submit', () => {
  signupReply.hidden = false;
  signupForm.hidden = true;
  document.getElementById('signup-reply-title').focus();
});
document.getElementById('signup-return').addEventListener('click', () => {
  signupReply.hidden = true;
  signupReply.querySelector('iframe').src = 'about:blank';
  signupForm.hidden = false;
  signupForm.querySelector('input').focus();
});

route(false);
