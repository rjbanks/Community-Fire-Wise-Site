
/* Public settings. Add only a public HTTPS form endpoint and a public calendar ID. */
const COMMUNITY_CONFIG = {
  contactEndpoint: "",
  googleCalendarId: ""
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

// Show the original example calendar until a public calendar is configured.
const calendarId = COMMUNITY_CONFIG.googleCalendarId.trim();
const exampleCalendar = document.getElementById('example-calendar');

if (calendarId) {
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
    { day: 10, title: 'Canyon community meeting', type: 'Meetings', description: 'Example discussion of neighborhood preparedness.' },
    { day: 15, title: 'Neighborhood cleanup day', type: 'Volunteer', description: 'Example volunteer activity for shared spaces.' },
    { day: 21, title: 'Home hardening workshop', type: 'Workshops', description: 'Example educational session on ember protection.' }
  ];
  let selection = null;
  let filter = 'All';
  const monthHeading = document.getElementById('month');
  const dayGrid = document.getElementById('days');
  const filterButtons = [...document.querySelectorAll('#filters button')];
  const agenda = document.getElementById('agenda');
  const agendaTitle = document.getElementById('agendaTitle');
  const localDate = day => new Date(month.getFullYear(), month.getMonth(), day);

  function renderCalendar() {
    const showingCurrentMonth = month.getMonth() === today.getMonth() && month.getFullYear() === today.getFullYear();
    const events = showingCurrentMonth ? examples.filter(event => filter === 'All' || event.type === filter) : [];
    monthHeading.textContent = monthLabel.format(month);
    for (const button of filterButtons) button.setAttribute('aria-pressed', String(button.textContent === filter));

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
      tag.textContent = label.format(localDate(event.day)) + ' · ' + event.type + ' · Example only';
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
  for (const button of filterButtons) button.addEventListener('click', () => {
    filter = button.textContent;
    renderCalendar();
  });
  renderCalendar();
}


const contact = document.getElementById('community-contact');
const contactStatus = document.getElementById('contact-status');
const send = document.getElementById('contact-send');
const endpoint = COMMUNITY_CONFIG.contactEndpoint.trim();
const accountConnected = /^https:\/\//i.test(endpoint);
if (accountConnected) contactStatus.textContent = 'Messages go to the neighborhood organizers.';
contact.addEventListener('submit', async event => {
  event.preventDefault();
  if (!accountConnected) {
    contactStatus.textContent = 'Preview only. The form is awaiting setup.';
    return;
  }
  if (send.disabled) return;
  const payload = new FormData(contact);
  if (payload.get('_gotcha')) return;
  send.disabled = true;
  contactStatus.textContent = 'Sending…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('Delivery failed');
    contact.reset();
    contactStatus.textContent = 'Thank you. Your message was sent.';
  } catch {
    contactStatus.textContent = 'Your message could not be sent. Please try again later.';
  } finally {
    send.disabled = false;
  }
});
