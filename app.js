
/* Add public URLs and calendar IDs here. */
const COMMUNITY_CONFIG = {
  communityEmail: "canyonfireready@gmail.com",
  mailingListFormUrl: "",
  mailingListEndpoint: "",
  googleCalendarId: "",
  googleCalendarPublic: false,
  sharedDriveUrl: ""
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
route(false);

const sharedDriveUrl = COMMUNITY_CONFIG.sharedDriveUrl.trim();
if (/^https:\/\/drive\.google\.com\//i.test(sharedDriveUrl)) {
  const sharedDriveLink = document.getElementById('shared-drive-link');
  sharedDriveLink.href = sharedDriveUrl;
  sharedDriveLink.hidden = false;
  document.getElementById('shared-drive-status').hidden = true;
}

// Show the original example calendar until a public calendar is configured.
const calendarId = COMMUNITY_CONFIG.googleCalendarId.trim() || COMMUNITY_CONFIG.communityEmail;
const exampleCalendar = document.getElementById('example-calendar');

if (COMMUNITY_CONFIG.googleCalendarPublic && calendarId) {
  const calendarUrl = 'https://calendar.google.com/calendar/embed?' +
    new URLSearchParams({ src: calendarId, ctz: 'America/Los_Angeles', mode: 'AGENDA' });
  const link = document.createElement('a');
  link.className = 'calendar-link';
  link.href = calendarUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Open the community calendar ↗';
  const frame = document.createElement('iframe');
  frame.className = 'live-calendar';
  frame.title = 'Sierra Madre Canyon community events';
  frame.loading = 'lazy';
  frame.src = calendarUrl;
  exampleCalendar.replaceWith(link, frame);
} else {
  const today = new Date();
  const month = new Date(today.getFullYear(), today.getMonth(), 1);
  const dateKey = date => String(date.getDate());
  const label = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' });
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
  const examples = [
    { day: 10, title: 'Canyon community meeting', description: 'Example discussion of neighborhood preparedness.' },
    { day: 15, title: 'Neighborhood cleanup day', description: 'Example volunteer activity for shared spaces.' },
    { day: 21, title: 'Home hardening workshop', description: 'Example educational session on ember protection.' }
  ];
  let selection = null;
  const monthHeading = document.getElementById('month');
  const dayGrid = document.getElementById('days');
  const agenda = document.getElementById('agenda');
  const agendaTitle = document.getElementById('agendaTitle');
  const localDate = day => new Date(month.getFullYear(), month.getMonth(), day);

  function renderCalendar() {
    const showingCurrentMonth = month.getMonth() === today.getMonth() && month.getFullYear() === today.getFullYear();
    const events = showingCurrentMonth ? examples : [];
    monthHeading.textContent = monthLabel.format(month);

    const activeDay = dayGrid.contains(document.activeElement) && document.activeElement.dataset.day;
    dayGrid.querySelectorAll('.calendar-day, .day-spacer').forEach(cell => cell.remove());
    for (let i = 0; i < month.getDay(); i++) {
      const blank = document.createElement('span');
      blank.className = 'day-spacer';
      blank.setAttribute('aria-hidden', 'true');
      dayGrid.append(blank);
    }
    const lastDay = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let day = 1; day <= lastDay; day++) {
      const button = document.createElement('button');
      const eventCount = events.filter(event => event.day === day).length;
      button.type = 'button';
      button.textContent = day;
      button.dataset.day = day;
      button.className = 'calendar-day';
      button.setAttribute('aria-label', label.format(localDate(day)) + (eventCount ? ', example event' : ''));
      button.setAttribute('aria-pressed', String(selection === day));
      if (showingCurrentMonth && dateKey(today) === button.dataset.day) button.setAttribute('aria-current', 'date');
      if (eventCount) button.classList.add('has-event');
      button.addEventListener('click', () => {
        selection = day;
        renderCalendar();
      });
      dayGrid.append(button);
    }
    if (activeDay) dayGrid.querySelector('[data-day="' + activeDay + '"]')?.focus({ preventScroll: true });

    agendaTitle.textContent = selection ? label.format(localDate(selection)) : 'This month';
    const visibleEvents = selection ? events.filter(event => event.day === selection) : events;
    agenda.replaceChildren();
    if (!visibleEvents.length) agenda.textContent = 'No example events for this selection.';
    for (const event of visibleEvents) {
      const row = document.createElement('article');
      row.className = 'eventrow';
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = label.format(localDate(event.day)) + ' · Example only';
      const title = document.createElement('strong');
      title.textContent = event.title;
      const description = document.createElement('p');
      description.textContent = event.description;
      row.append(tag, title, description);
      agenda.append(row);
    }
  }

  function moveMonth(change) {
    month.setMonth(month.getMonth() + change);
    selection = null;
    renderCalendar();
  }
  document.getElementById('prev').addEventListener('click', () => moveMonth(-1));
  document.getElementById('next').addEventListener('click', () => moveMonth(1));
  document.getElementById('today').addEventListener('click', () => {
    month.setFullYear(today.getFullYear(), today.getMonth(), 1);
    selection = today.getDate();
    renderCalendar();
  });
  document.getElementById('allDates').addEventListener('click', () => {
    selection = null;
    renderCalendar();
  });
  renderCalendar();
}


const signup = document.getElementById('community-signup');
const signupStatus = document.getElementById('signup-status');
const signupSubmit = document.getElementById('signup-submit');
const signupEndpoint = COMMUNITY_CONFIG.mailingListEndpoint.trim();
const googleFormUrl = COMMUNITY_CONFIG.mailingListFormUrl.trim();
const hasGoogleForm = /^https:\/\/(?:forms\.gle\/[a-z0-9]+(?:[?#].*)?$|docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform(?:[?#].*)?$)/i.test(googleFormUrl);
const hasSignupEndpoint = /^https:\/\//i.test(signupEndpoint);

if (hasGoogleForm) {
  const signupLink = document.getElementById('signup-google-form');
  signupLink.href = googleFormUrl;
  signupLink.hidden = false;
  signup.hidden = true;
} else {
  signupSubmit.disabled = false;
  signupStatus.textContent = '';
  if (!hasSignupEndpoint) {
    signupSubmit.textContent = 'Open email draft';
    signupStatus.textContent = 'Send an email to request to join the mailing list.';
  }
}

signup.addEventListener('submit', async event => {
  event.preventDefault();
  if (signupSubmit.disabled) return;

  const subscriber = new FormData(signup);
  if (!hasSignupEndpoint) {
    const firstName = subscriber.get('first_name').trim();
    const lastName = subscriber.get('last_name').trim();
    const email = subscriber.get('email').trim();
    const subject = 'Join the Sierra Madre Canyon mailing list';
    const message = `Please add me to the Sierra Madre Canyon mailing list.\r\n\r\nFirst name: ${firstName}\r\nLast name: ${lastName}\r\nEmail address: ${email}`;
    const draft = `mailto:${COMMUNITY_CONFIG.communityEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    signupStatus.textContent = `Send the draft to ${COMMUNITY_CONFIG.communityEmail} to request to join.`;
    window.location.href = draft;
    return;
  }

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
