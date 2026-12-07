// Team fundraiser: builds the shared header/sidebar/footer and renders each page from data.json.
// Volunteers should only need to edit data.json (content) and theme.css (colors).
// Nothing in this file is team-specific, so it can be copied unchanged to another team's site.


const DEFAULT_NAV = [
  { label: 'Home', href: 'index.html', icon: 'home' },
  { label: 'Players', href: 'players.html', icon: 'users' },
];

// Inline SVG icons (24x24 viewBox) so no external icon library is needed.
const ICONS = {
  instagram: { rule: 'evenodd', d: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 5.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z' },
  facebook: { d: 'M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7h3l.5-4h-3.5V9c0-.6.4-1 1-1z' },
  tiktok: { d: 'M16.6 2h-3.4v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.4 1.4V6.6a4.5 4.5 0 0 1-4.4-4.6z' },
  youtube: { rule: 'evenodd', d: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z' },
  x: { d: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z' },
  venmo: { d: 'M19.5 3c.7 1.1 1 2.3 1 3.8 0 4.7-4 10.8-7.3 15.2H5.7L2.7 4.4l6.6-.6 1.6 12.8c1.5-2.4 3.3-6.2 3.3-8.8 0-1.4-.2-2.4-.6-3.2L19.5 3z' },
  paypal: { rule: 'evenodd', d: 'M7 21H3.5L6.3 3h7.2c3.6 0 5.8 1.9 5.3 5.3-.6 3.9-3.3 5.9-7 5.9H9.4L8.3 21H7zm3-9.8h1.7c1.8 0 3-.8 3.3-2.7.2-1.5-.7-2.3-2.3-2.3h-1.7L10 11.2z' },
  zelle: { d: 'M6 4h12v3l-8 10h8v3H6v-3l8-10H6V4z' },
  heart: { d: 'M12 21s-7.5-4.6-9.6-9.2C.9 8.5 2.9 4.5 6.6 4.5c2.2 0 3.6 1.2 5.4 3.2 1.8-2 3.2-3.2 5.4-3.2 3.7 0 5.7 4 4.2 7.3C19.5 16.4 12 21 12 21z' },
  home: { d: 'M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z' },
  users: { d: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3.3 3.1-6 7-6s7 2.7 7 6v1H2v-1zm15.3-5.9c2.7.3 4.7 2.3 4.7 4.9v2h-4v-1c0-2.3-.2-4.3-.7-5.9z' },
  calendar: { rule: 'evenodd', d: 'M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V2zM5 9v11h14V9H5z' },
  shirt: { d: 'M8.5 3 3 5.5 1.5 10.5l3.5 1.3L6 10.5V21h12V10.5l1 1.3 3.5-1.3L21 5.5 15.5 3a3.5 3.5 0 0 1-7 0z' },
  chart: { d: 'M3 3h2v16h16v2H3V3zm4 9h3v6H7v-6zm5-5h3v11h-3V7zm5 3h3v8h-3v-8z' },
  list: { d: 'M3 5h3v3H3V5zm5 .5h13v2H8v-2zM3 10.5h3v3H3v-3zm5 .5h13v2H8v-2zM3 16h3v3H3v-3zm5 .5h13v2H8v-2z' },
  skate: { d: 'M6 2h5v7.5l5.6 2.2a4 4 0 0 1 2.4 3.7V17H5V3a1 1 0 0 1 1-1zM3 19h17v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1z' },
  ticket: { d: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a3 3 0 0 0 0 6v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a3 3 0 0 0 0-6V6zm11 0v2h2V6h-2zm0 5v2h2v-2h-2zm0 5v2h2v-2h-2z' },
  crown: { d: 'M2 7l5 4 5-7 5 7 5-4-2 11H4L2 7zm2 13h16v2H4v-2z' },
  pin: { rule: 'evenodd', d: 'M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z' },
  wave: { d: 'M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2v3c-2.5 0-2.5-2-5-2s-2.5 2-5 2-2.5-2-5-2-2.5 2-5 2v-3zm0-6c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2v3c-2.5 0-2.5-2-5-2s-2.5 2-5 2-2.5-2-5-2-2.5 2-5 2V9z' },
  link: { d: 'M10.6 13.4a1 1 0 0 1 0-1.4l3-3a1 1 0 1 1 1.4 1.4l-3 3a1 1 0 0 1-1.4 0zM8.5 20a4.5 4.5 0 0 1-3.2-7.7l2.5-2.5 1.4 1.4-2.5 2.5a2.5 2.5 0 0 0 3.5 3.5l2.5-2.5 1.4 1.4-2.5 2.5A4.5 4.5 0 0 1 8.5 20zm7.7-5.8-1.4-1.4 2.5-2.5a2.5 2.5 0 0 0-3.5-3.5l-2.5 2.5-1.4-1.4 2.5-2.5a4.5 4.5 0 0 1 6.4 6.4l-2.6 2.4z' },
};
ICONS.bag = { d: 'M8 7V6a4 4 0 0 1 8 0v1h3.2l1 15H3.8l1-15H8zm2 0h4V6a2 2 0 0 0-4 0v1zM8 10v2h2v-2H8zm6 0v2h2v-2h-2z' };
ICONS.twitter = ICONS.x;

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const $ = (id) => document.getElementById(id);

// ---------- helpers ----------

// Parse "YYYY-MM-DD" as a local date (new Date("2026-10-11") would be UTC and can shift a day).
function parseDate(str) {
  const [y, m, d] = String(str).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function today() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function daysBetween(a, b) {
  return Math.round((b - a) / 86400000);
}

// Only allow web and email links from data.json.
function safeUrl(url) {
  if (!url) return '';
  try {
    const u = new URL(url, location.href);
    return ['http:', 'https:', 'mailto:'].includes(u.protocol) ? u.href : '';
  } catch {
    return '';
  }
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function externalLink(url, className, text) {
  const a = el('a', className, text);
  a.href = url;
  if (!url.startsWith('mailto:')) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
  return a;
}

function icon(name) {
  const def = ICONS[String(name).toLowerCase()] || ICONS.heart;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', def.d);
  if (def.rule) path.setAttribute('fill-rule', def.rule);
  svg.appendChild(path);
  return svg;
}

function initials(name) {
  return String(name).replace(/^SAMPLE\s*-\s*/i, '').split(/\s+/).filter(Boolean)
    .slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?';
}

function empty(container, message) {
  container.appendChild(el(container.tagName === 'UL' ? 'li' : 'p', 'empty', message));
}

// True when a menu link points at the page being viewed. Links are resolved against the page's base URL,
// so this also works for pages in a subfolder (e.g. finances/, whose <base href="../"> is the site root).
// "folder/" and "folder/index.html" count as the same page.
function isCurrentPage(href) {
  const path = (p) => p.replace(/\/index\.html$/, '/');
  try {
    const url = new URL(href.split('#')[0], document.baseURI);
    return url.origin === location.origin && path(url.pathname) === path(location.pathname);
  } catch {
    return false;
  }
}

// ---------- shared shell (header, sidebar, footer) ----------
// These templates are static markup only; all data is inserted afterwards with textContent.

const HEADER_HTML = `
  <div class="header-inner">
    <a class="brand" href="index.html">
      <img id="team-logo" class="logo" src="Images/logo.png" alt="Team logo">
      <div>
        <p id="team-name" class="team-name"></p>
        <p id="team-tagline" class="tagline"></p>
      </div>
    </a>
    <div class="progress-block">
      <div class="progress-stats">
        <span><strong id="raised">$0</strong> raised<span id="planned-text" hidden> + <strong id="planned" class="planned-amount">$0</strong> planned</span> of <span id="target">$0</span></span>
        <span class="progress-meta"><strong id="percent">0%</strong> · <span id="days-left"></span></span>
      </div>
      <div id="progress" class="progress-track" role="progressbar" aria-label="Fundraising progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <div id="progress-fill" class="progress-fill"></div>
        <div id="progress-planned" class="progress-planned"></div>
      </div>
      <p id="progress-key" class="progress-key" hidden><span><i></i>Raised</span><span><i class="planned"></i>Planned, not yet received</span></p>
      <p id="goal-purpose" class="goal-purpose"></p>
    </div>
    <div id="header-social" class="header-social" aria-label="Follow the team"></div>
  </div>`;

const SIDEBAR_HTML = `
  <ul id="nav-list" class="nav-list"></ul>`;

const FOOTER_HTML = `
  <img id="footer-logo" class="footer-logo" src="Images/logo.png" alt="">
  <p>Questions? Email <a id="contact-email" href="#"></a></p>
  <p id="tax-note" class="tax-note"></p>
  <div id="footer-social" class="footer-social"></div>`;

function buildShell() {
  $('site-header').innerHTML = HEADER_HTML;
  $('sidebar').innerHTML = SIDEBAR_HTML;
  $('site-footer').innerHTML = FOOTER_HTML;

  // Keep --header-h in sync so the sticky sidebar and anchor scrolling sit below the header.
  const header = $('site-header');
  const setHeight = () => document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  setHeight();
  new ResizeObserver(setHeight).observe(header);
}

function navLink(item) {
  const href = item.href || '#';
  const a = el('a', 'nav-link');
  a.href = href;
  a.append(icon(item.icon || 'link'), el('span', '', item.label));
  // Links to another site (the merch store) open in a new tab so visitors keep their place here.
  if (/^https?:\/\//i.test(href)) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
  // Links to a spot on a page (index.html#fifty-fifty) never count as the current page.
  if (!href.includes('#') && isCurrentPage(href)) a.setAttribute('aria-current', 'page');
  return a;
}

// A nav item with "children" is a group: its label is a small heading with its links listed underneath.
function renderNav(nav) {
  const list = $('nav-list');
  const items = Array.isArray(nav) && nav.length ? nav : DEFAULT_NAV;
  list.replaceChildren();

  for (const item of items) {
    const li = el('li');
    if (Array.isArray(item.children)) {
      li.className = 'nav-group';
      const heading = el('span', 'nav-group-title', item.label);
      heading.id = `nav-group-${String(item.label).toLowerCase().replace(/\W+/g, '-')}`;
      const sub = el('ul', 'nav-sublist');
      sub.setAttribute('aria-labelledby', heading.id);
      for (const child of item.children) {
        const subLi = el('li');
        subLi.appendChild(navLink(child));
        sub.appendChild(subLi);
      }
      li.append(heading, sub);
    } else {
      li.appendChild(navLink(item));
    }
    list.appendChild(li);
  }
}

function renderHeader(team = {}) {
  if (team.name) {
    $('team-name').textContent = team.name;
    $('team-logo').alt = `${team.name} logo`;
    const page = document.title.split('·')[0].trim();
    document.title = document.body.dataset.page === 'home' ? `${team.name} Fundraiser` : `${page} · ${team.name}`;
  }
  if (team.logo) {
    $('team-logo').src = team.logo;
    $('footer-logo').src = team.logo;
  }
  $('team-tagline').textContent = team.tagline || '';

  const email = team.contactEmail || '';
  const emailLink = $('contact-email');
  emailLink.textContent = email;
  emailLink.href = email ? `mailto:${email}` : '#';
  emailLink.parentElement.hidden = !email;
  $('tax-note').textContent = team.taxNote || '';
}

function renderProgress(goal = {}) {
  const target = Number(goal.target) || 0;
  const raised = Number(goal.raised) || 0;
  // Income the team expects but hasn't banked yet, net of planned payouts (set when the finances are published).
  const planned = Math.max(Number(goal.planned) || 0, 0);
  const pct = target > 0 ? Math.round((raised / target) * 100) : 0;
  const pctWithPlanned = target > 0 ? Math.round(((raised + planned) / target) * 100) : 0;
  const fillPct = Math.min(pct, 100);
  const plannedPct = target > 0 ? Math.max(Math.min((planned / target) * 100, 100 - fillPct), 0) : 0;

  $('raised').textContent = money.format(raised);
  $('target').textContent = money.format(target);
  $('planned').textContent = money.format(planned);
  $('planned-text').hidden = !planned;
  $('progress-key').hidden = !planned;
  $('percent').textContent = planned ? `${pct}% (${pctWithPlanned}% with planned)` : `${pct}%`;
  $('goal-purpose').textContent = goal.purpose || '';

  const bar = $('progress');
  bar.setAttribute('aria-valuenow', String(fillPct));
  bar.setAttribute('aria-valuetext', planned
    ? `${money.format(raised)} raised and ${money.format(planned)} planned of ${money.format(target)}`
    : `${money.format(raised)} of ${money.format(target)} raised`);

  if (goal.deadline) {
    const left = daysBetween(today(), parseDate(goal.deadline));
    $('days-left').textContent =
      left > 1 ? `${left} days left` : left === 1 ? '1 day left' : left === 0 ? 'Last day!' : 'Campaign achieved';
  }

  // Animate from 0 on the next frame.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $('progress-fill').style.width = `${fillPct}%`;
    $('progress-planned').style.width = `${plannedPct}%`;
    $('progress').classList.toggle('has-planned', plannedPct > 0);
  }));
}

function renderSocial(social = []) {
  // <body data-no-social>: no social media icons in this page's header or footer (the report pages).
  if ('noSocial' in document.body.dataset) return;
  const valid = social.filter((s) => safeUrl(s.url));
  for (const s of valid) {
    const url = safeUrl(s.url);
    const label = `${s.platform}${s.handle ? `: ${s.handle}` : ''}`;
    for (const container of [$('header-social'), $('footer-social')]) {
      const a = externalLink(url, '');
      a.setAttribute('aria-label', label);
      a.title = label;
      a.appendChild(icon(s.platform));
      container.appendChild(a);
    }
  }
}

// ---------- home page ----------

function renderTeamPhoto(photo) {
  const figure = $('team-photo');
  if (!figure || !photo?.src) return;
  const img = $('team-photo-img');
  img.src = photo.src;
  img.alt = photo.alt || 'Team photo';
  if (photo.caption) {
    const caption = $('team-photo-caption');
    caption.textContent = photo.caption;
    caption.hidden = false;
  }
  figure.hidden = false;
}

// Text with **bold** parts (e.g. "write **your player's name + your name**"); built with text nodes, never HTML.
function richText(str) {
  const frag = document.createDocumentFragment();
  String(str).split(/\*\*(.+?)\*\*/).forEach((part, i) => {
    if (part) frag.appendChild(i % 2 ? el('strong', 'alert-em', part) : document.createTextNode(part));
  });
  return frag;
}

// "Got My Back" box: banner, shirt image, headline, numbered steps, payment QR codes, tournament facts.
function renderFundraisingAlert(alert, players = [], team) {
  const section = $('fundraising-alert');
  if (!section || !alert || !alert.title) return;

  if (alert.banner) {
    const banner = $('alert-banner');
    banner.src = alert.banner;
    banner.alt = alert.bannerAlt || '';
    banner.hidden = false;
  }
  $('alert-title').textContent = alert.title;
  if (alert.description) {
    $('alert-text').textContent = alert.description;
    $('alert-text').hidden = false;
  }

  const media = $('alert-media');
  if (alert.image) {
    const img = el('img');
    img.src = alert.image;
    img.alt = alert.imageAlt || '';
    media.appendChild(img);
  } else {
    media.classList.add('alert-placeholder');
    media.appendChild(icon('shirt'));
  }
  if (alert.imageNote) {
    $('alert-note').textContent = alert.imageNote;
    $('alert-note').hidden = false;
  }

  const steps = (alert.steps || []).filter(Boolean);
  if (steps.length) {
    const box = $('alert-steps');
    box.appendChild(el('h3', 'alert-subhead', alert.stepsTitle || 'How it works'));
    const list = el('ol', 'alert-steps');
    for (const s of steps) {
      const li = el('li');
      li.appendChild(richText(s));
      list.appendChild(li);
    }
    box.appendChild(list);
    box.hidden = false;
  }

  // QR code cards. A card with a url is also a link (on a phone, tap it instead of scanning).
  const codes = (alert.payCodes || []).filter((c) => c.qr);
  if (codes.length) {
    const pay = $('alert-pay');
    const form = team?.contactEmail && players.length ? payForm(players) : null;
    if (form) pay.appendChild(form.box);
    const grid = el('div', 'pay-grid');
    for (const c of codes) {
      const url = safeUrl(c.url);
      const card = url ? externalLink(url, 'pay-card') : el(form ? 'button' : 'div', 'pay-card');
      if (!url && form) card.type = 'button';
      // Tapping a card also pulls up an email to the team with the player and shirt name filled in.
      // A card that opens an app (Venmo) waits until the donor comes back to this page, so the two don't collide.
      if (form) card.addEventListener('click', () => openPayEmail(team, alert.emailSubject, form, c.label, !!url));
      fillPayCard(card, c, url);
      if (!url && form) card.appendChild(el('span', 'pay-tap', 'Tap to email us'));
      grid.appendChild(card);
    }
    pay.appendChild(grid);
    if (alert.payNote) pay.appendChild(el('p', 'pay-note', alert.payNote));
    pay.hidden = false;
  }

  const info = (alert.info || []).filter(Boolean);
  if (info.length) {
    const box = $('alert-info');
    if (alert.infoTitle) box.appendChild(el('h3', 'alert-subhead', alert.infoTitle));
    for (const p of info) box.appendChild(el('p', '', p));
    box.hidden = false;
  }

  const url = safeUrl(alert.linkUrl);
  if (url) {
    const link = $('alert-link');
    link.href = url;
    link.textContent = alert.linkText || 'Learn more';
    link.hidden = false;
  }
  section.hidden = false;
}

// "Who are you supporting?" picker and shirt-name box above the Got My Back QR codes.
function payForm(players) {
  const box = el('div', 'pay-form');
  const pick = el('label', 'pay-field');
  pick.appendChild(el('span', '', 'Your player'));
  const select = el('select');
  select.appendChild(el('option', '', 'Choose a player…')).value = '';
  const sorted = [...players].sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'en', { sensitivity: 'base' }));
  for (const p of sorted) {
    if (!p.name) continue;
    select.appendChild(el('option', '', p.number != null ? `${p.name} #${p.number}` : p.name)).value = p.name;
  }
  pick.appendChild(select);

  const named = el('label', 'pay-field');
  named.appendChild(el('span', '', 'Name for the shirt'));
  const input = el('input');
  input.type = 'text';
  input.autocomplete = 'name';
  input.placeholder = 'e.g. The Smith Family';
  named.appendChild(input);

  box.append(pick, named);
  const player = () => sorted.find((p) => p.name === select.value);
  return { box, player, shirtName: () => input.value.trim() };
}

let pendingPayEmail = '';
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && pendingPayEmail) {
    location.href = pendingPayEmail;
    pendingPayEmail = '';
  }
});

function openPayEmail(team, subject, form, method, waitForReturn) {
  const p = form.player();
  const player = p ? `${p.name}${p.number != null ? ` #${p.number}` : ''}` : '';
  const body = [
    `Hi ${team.shortName || 'team'},`,
    '',
    `I just sent a Got My Back donation with ${method}.`,
    '',
    `Player: ${player}`,
    `Name for the shirt: ${form.shirtName()}`,
    'Amount: ',
    '',
    'Thank you!',
  ].join('\n');
  const mailto = `mailto:${team.contactEmail}?subject=${encodeURIComponent(`${subject || 'Got My Back'}${player ? ` - ${p.name}` : ''}`)}&body=${encodeURIComponent(body)}`;
  if (waitForReturn) pendingPayEmail = mailto;
  else location.href = mailto;
}

function renderAbout(about) {
  const section = $('about');
  const paragraphs = about?.paragraphs || [];
  if (!section || !about || (!about.title && !paragraphs.length)) return;

  $('about-title').textContent = about.title || '';
  const text = $('about-text');
  for (const p of paragraphs) text.appendChild(el('p', '', p));

  if (about.logo) {
    const logo = $('about-logo');
    logo.src = about.logo;
    logo.alt = about.logoAlt || about.title || '';
    logo.hidden = false;
  }

  const url = safeUrl(about.linkUrl);
  if (url) {
    const link = $('about-link');
    link.href = url;
    link.textContent = about.linkText || 'Learn more';
    link.hidden = false;
  }

  section.hidden = false;
}

// Strip under the header that scrolls through every player's supporters, with "Merci", a fleur-de-lis
// and the Kings logo taking turns between the names. Hover to pause.
function renderDonorTicker(cfg, players = []) {
  const box = $('donor-ticker');
  if (!box || !cfg) return;
  const names = [...new Set(players.flatMap((p) => p.supporters || []).map((s) => String(s).trim()).filter(Boolean))];
  if (!names.length) return;

  const picture = (src, className) => {
    const img = el('img', className);
    img.src = src;
    img.alt = '';
    return img;
  };
  const separators = [
    () => el('span', 'ticker-merci', 'Merci'),
    () => picture(cfg.fleur || 'Images/fleur_de_lis.png', 'ticker-icon'),
    () => picture(cfg.logo || 'Images/logo.png', 'ticker-icon'),
  ];
  // Two copies of the list side by side: scrolling exactly one copy's width loops without a jump.
  const track = (copy) => {
    const list = el('ul', 'ticker-track');
    if (copy) list.setAttribute('aria-hidden', 'true');
    names.forEach((name, i) => {
      const sep = el('li', 'ticker-sep');
      sep.setAttribute('aria-hidden', 'true');
      sep.appendChild(separators[i % separators.length]());
      list.append(el('li', 'ticker-name', name), sep);
    });
    return list;
  };

  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', `${cfg.label || 'Got My Back'} supporters`);
  if (cfg.label) box.appendChild(el('span', 'ticker-label', cfg.label));
  const viewport = el('div', 'ticker-viewport');
  const belt = el('div', 'ticker-belt');
  belt.style.setProperty('--ticker-duration', `${Math.max(20, names.length * 3)}s`);
  belt.append(track(false), track(true));
  viewport.appendChild(belt);
  box.appendChild(viewport);
  box.hidden = false;
}

// A QR code card's picture, brand name, handle and (for a link) "Tap to open".
function fillPayCard(card, c, url) {
  const img = el('img', 'pay-qr');
  img.src = c.qr;
  img.alt = `${c.label} QR code${c.handle ? ` for ${c.handle}` : ''}`;
  card.appendChild(img);
  if (c.handle) card.appendChild(el('span', 'pay-handle', String(c.handle).replace(/(.)@/, '$1​@')));
  if (url) card.appendChild(el('span', 'pay-tap', 'Tap to open'));
}

// A grid of Zelle / Venmo QR cards. A card with a url is also a link (on a phone, tap it instead of scanning).
function payGrid(codes, confettiColors) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grid = el('div', 'pay-grid');
  for (const c of codes) {
    const url = safeUrl(c.url);
    const card = url ? externalLink(url, 'pay-card') : el('div', 'pay-card');
    fillPayCard(card, c, url);
    if (url && !calm) card.addEventListener('click', () => confetti(card, confettiColors));
    grid.appendChild(card);
  }
  return grid;
}

// 50/50 raffle card: jackpot that counts up, drawing date with a live countdown, ticket prices,
// and the Zelle / Venmo codes to buy them (or a ticket button when there are no codes).
function renderFiftyFifty(ff) {
  const section = $('fifty-fifty');
  if (!section || !ff || !ff.drawDate) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('fifty-kicker').textContent = ff.kicker || '50/50 Raffle';
  $('fifty-title').textContent = ff.title || 'Feeling lucky?';
  if (ff.jackpotNote) {
    $('fifty-jackpot-note').textContent = ff.jackpotNote;
    $('fifty-jackpot-note').hidden = false;
  }

  // Jackpot rolls up from $0 like a slot machine.
  const jackpot = Number(ff.jackpot) || 0;
  const pot = $('fifty-jackpot');
  pot.textContent = money.format(jackpot);
  if (!calm && jackpot > 0) {
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 1600, 1);
      pot.textContent = money.format(Math.round(jackpot * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(step);
      else pot.classList.add('is-landed');
    };
    requestAnimationFrame(step);
  }

  // Drawing date, e.g. "Sunday, November 15 · 7:00 PM".
  const draw = parseDate(ff.drawDate);
  const [hh, mm] = String(ff.drawTime || '').split(':').map(Number);
  if (ff.drawTime) draw.setHours(hh || 0, mm || 0);
  const dateText = draw.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const timeText = ff.drawTime ? draw.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '';
  $('fifty-date').textContent = timeText ? `${dateText} · ${timeText}` : dateText;
  if (ff.drawPlace) {
    $('fifty-place').textContent = ff.drawPlace;
    $('fifty-place').hidden = false;
  }

  const countdown = $('fifty-countdown');
  const units = [['days', 86400], ['hrs', 3600], ['min', 60], ['sec', 1]].map(([label, secs]) => {
    const box = el('span', 'fifty-unit');
    const num = el('b', '', '0');
    box.append(num, el('small', '', label));
    countdown.appendChild(box);
    return { num, secs };
  });
  // Without a drawTime the drawing counts as the end of that day.
  const end = ff.drawTime ? draw : new Date(draw.getTime() + 86400000);
  const tick = () => {
    let left = Math.max(0, Math.floor((end - Date.now()) / 1000));
    if (left === 0) {
      clearInterval(timer);
      countdown.hidden = true;
      const done = $('fifty-done');
      done.textContent = ff.winner ? `🎉 Congrats, ${ff.winner}! 🎉` : 'The drawing is done! Stay tuned for the lucky winner…';
      done.hidden = false;
      for (const id of ['fifty-btn', 'fifty-pay', 'fifty-how']) $(id).hidden = true;
      return;
    }
    for (const u of units) {
      u.num.textContent = String(Math.floor(left / u.secs)).padStart(u.secs === 86400 ? 1 : 2, '0');
      left %= u.secs;
    }
  };

  // Ticket prices as little gold tickets, e.g. "5 tickets $10"; or the older one-line ticketInfo.
  const tickets = $('fifty-tickets');
  const options = (ff.tickets || []).filter((t) => t.count && t.price != null);
  if (options.length) {
    if (ff.ticketsTitle) tickets.appendChild(el('p', 'fifty-label', ff.ticketsTitle));
    const row = el('div', 'fifty-tix-row');
    for (const t of options) {
      const tix = el('div', 'fifty-tix');
      tix.append(el('b', '', String(t.count)), el('span', '', t.count === 1 ? 'ticket' : 'tickets'),
                 el('strong', '', money.format(Number(t.price) || 0)));
      row.appendChild(tix);
    }
    tickets.appendChild(row);
    tickets.hidden = false;
  } else if (ff.ticketInfo) {
    tickets.textContent = ff.ticketInfo;
    tickets.hidden = false;
  }

  // Zelle / Venmo QR codes to buy tickets.
  const codes = (ff.payCodes || []).filter((c) => c.qr);
  const btn = $('fifty-btn');
  if (codes.length) {
    $('fifty-pay').appendChild(payGrid(codes));
    $('fifty-pay').hidden = false;
  } else {
    // The button opens buttonUrl in a new tab, or jumps to Donate Now if there's no link. A little confetti on the way.
    $('fifty-btn-text').textContent = ff.buttonText || 'Get my tickets!';
    const url = safeUrl(ff.buttonUrl);
    if (url) {
      btn.href = url;
      btn.target = '_blank';
      btn.rel = 'noopener';
    }
    if (!calm) btn.addEventListener('click', () => confetti(btn));
    btn.hidden = false;
  }

  // What to write in the payment note, as a numbered list.
  const steps = (ff.noteSteps || []).filter(Boolean);
  if (steps.length) {
    const how = $('fifty-how');
    if (ff.noteTitle) how.appendChild(el('p', 'fifty-label', ff.noteTitle));
    const list = el('ol', 'fifty-how-list');
    for (const s of steps) list.appendChild(el('li', '', s));
    how.appendChild(list);
    how.hidden = false;
  }
  if (ff.note) {
    $('fifty-note').textContent = ff.note;
    $('fifty-note').hidden = false;
  }

  // Start the countdown last: once the drawing has passed it hides the codes and button.
  const timer = setInterval(tick, 1000);
  tick();

  section.hidden = false;
}

function confetti(origin, colors = ['var(--accent)', 'var(--on-primary)', 'var(--accent-light)', 'var(--primary-tint)']) {
  for (let i = 0; i < 28; i++) {
    const bit = el('span', 'confetti-bit');
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 90;
    bit.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    bit.style.setProperty('--dy', `${Math.sin(angle) * dist - 40}px`);
    bit.style.setProperty('--spin', `${Math.random() * 720 - 360}deg`);
    bit.style.background = colors[i % colors.length];
    origin.appendChild(bit);
    bit.addEventListener('animationend', () => bit.remove());
  }
}

// "Geaux KINGS Geaux!" tile: each tap on the crown shakes it and fires black-and-silver confetti.
// Below it, the Kings game night details and a link to email the team for tickets.
function renderGoKings(game, email) {
  const tile = $('go-kings');
  if (!tile) return;

  if (game?.game) {
    $('go-kings-game').textContent = game.game;
    for (const [id, text] of [['go-kings-date', game.date], ['go-kings-text', game.text]]) {
      if (text) {
        $(id).textContent = text;
        $(id).hidden = false;
      }
    }
    // A ticket link (e.g. the team's Fevo page) takes over the button; otherwise it emails the team.
    const ticketUrl = safeUrl(game.ticketUrl);
    if (ticketUrl) {
      const link = $('go-kings-email');
      link.href = ticketUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = game.ticketText || 'Buy Tickets';
      link.hidden = false;
    } else if (email) {
      const link = $('go-kings-email');
      const subject = game.emailSubject ? `?subject=${encodeURIComponent(game.emailSubject)}` : '';
      link.href = `mailto:${email}${subject}`;
      link.textContent = game.emailText || 'Email us for tickets';
      link.hidden = false;
      $('go-kings-address').textContent = email;
      $('go-kings-address').hidden = false;
    }
    $('go-kings-event').hidden = false;
  }

  $('go-kings-cheer').addEventListener('click', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    tile.classList.remove('is-cheering');
    void tile.offsetWidth; // restart the shake animation on repeat taps
    tile.classList.add('is-cheering');
    confetti(tile, ['#A2AAAD', '#FFFFFF', '#111111', '#D9DDE0']);
  });
}

// Surfboard fundraiser tile: a board on the waves with the team name on it, a short description and a button.
function renderSurfboard(surf) {
  const section = $('surfboard');
  if (!section || !surf?.title) return;

  $('surf-kicker').textContent = surf.kicker || 'Surfboard Fundraiser';
  $('surf-title').textContent = surf.title;
  $('surf-board-text').textContent = surf.boardText || '';

  // Photos of the real board replace the drawn one. Each opens full size when tapped.
  const photos = (surf.photos || []).filter((p) => p?.src);
  if (photos.length) {
    const box = $('surf-photos');
    for (const p of photos) {
      const link = el('a', 'surf-photo');
      link.href = p.src;
      link.target = '_blank';
      link.rel = 'noopener';
      const img = el('img');
      img.src = p.src;
      img.alt = p.alt || 'The surfboard';
      img.loading = 'lazy';
      link.append(img);
      box.append(link);
    }
    box.hidden = false;
    section.classList.add('has-photos');
  }

  for (const [id, text] of [['surf-text', surf.text], ['surf-note', surf.note]]) {
    if (text) {
      $(id).textContent = text;
      $(id).hidden = false;
    }
  }

  // Zelle / Venmo QR codes to enter.
  const codes = (surf.payCodes || []).filter((c) => c.qr);
  if (codes.length) {
    $('surf-pay').appendChild(payGrid(codes, ['#FFFFFF', '#7FD6E8', 'var(--accent)', '#1C8FB5']));
    $('surf-pay').hidden = false;
  }

  // What to write in the payment note, like the 50/50 tile: a numbered list, or a single line for one item.
  const steps = (surf.noteSteps || []).filter(Boolean);
  if (steps.length) {
    const how = $('surf-how');
    if (surf.noteTitle) how.appendChild(el('p', 'fifty-label', surf.noteTitle));
    if (steps.length === 1) {
      how.appendChild(el('p', 'surf-how-item', steps[0]));
    } else {
      const list = el('ol', 'surf-how-list');
      for (const s of steps) list.appendChild(el('li', '', s));
      how.appendChild(list);
    }
    how.hidden = false;
  }

  // A plain text link to the Instagram post (opens in a new tab).
  const url = safeUrl(surf.linkUrl);
  if (url) {
    const link = $('surf-link');
    link.href = url;
    link.append(icon(surf.linkIcon || 'instagram'), el('span', '', surf.linkText || 'See it on Instagram'));
    link.hidden = false;
  }

  section.hidden = false;
}

function renderDonate(links = []) {
  const container = $('donate-links');
  if (!container) return;
  if (!links.length) return empty(container, 'Donation options coming soon.');

  for (const d of links) {
    const row = el('div', 'donate-row');
    const url = safeUrl(d.url);
    // No link but a QR code (e.g. Zelle): the button shows/hides the QR instead.
    const qrToggle = !url && d.qr;
    let main;
    if (url) main = externalLink(url, 'btn btn-primary');
    else if (qrToggle) {
      main = el('button', 'btn btn-primary');
      main.type = 'button';
    } else main = el('div', 'donate-static');
    main.append(icon(d.icon || d.label), el('span', '', d.label));
    const hint = qrToggle ? el('span', 'handle', 'Show QR code') : null;
    if (d.handle) main.appendChild(el('span', 'handle', d.handle));
    else if (hint) main.appendChild(hint);
    row.appendChild(main);
    container.appendChild(row);

    if (d.qr) {
      const figure = el('figure', 'donate-qr');
      const img = el('img');
      img.src = d.qr;
      img.alt = `${d.label} QR code`;
      figure.append(img, el('figcaption', '', d.qrCaption || `Scan with your banking app to donate with ${d.label}`));
      container.appendChild(figure);

      if (qrToggle) {
        figure.id = `donate-qr-${d.label.toLowerCase().replace(/\W+/g, '-')}`;
        figure.hidden = true;
        main.setAttribute('aria-controls', figure.id);
        main.setAttribute('aria-expanded', 'false');
        main.addEventListener('click', () => {
          figure.hidden = !figure.hidden;
          main.setAttribute('aria-expanded', String(!figure.hidden));
          if (hint && !d.handle) hint.textContent = figure.hidden ? 'Show QR code' : 'Hide QR code';
        });
      }
    }
  }
}

// Sponsors card: one row per level (Gold, Silver, Bronze). A level with no sponsors yet shows an open spot.
function renderSponsors(cfg, email) {
  const section = $('sponsors');
  const tiers = cfg?.tiers || [];
  if (!section || !tiers.length) return;

  $('sponsors-title').textContent = cfg.title || 'Our Sponsors';
  if (cfg.text) {
    const text = $('sponsors-text');
    text.textContent = cfg.text;
    text.hidden = false;
  }

  const list = $('sponsors-tiers');
  for (const tier of tiers) {
    const level = String(tier.level || '');
    const box = el('div', `sponsor-tier sponsor-${level.toLowerCase().replace(/\W+/g, '-')}`);
    box.appendChild(el('h3', 'sponsor-level', `${level} Sponsor${(tier.sponsors || []).length > 1 ? 's' : ''}`));
    const logos = el('div', 'sponsor-logos');
    for (const sp of tier.sponsors || []) {
      const url = safeUrl(sp.url);
      const wrap = url ? externalLink(url, 'sponsor') : el('div', 'sponsor');
      if (sp.logo) {
        const img = el('img');
        img.src = sp.logo;
        img.alt = sp.name || `${level} sponsor`;
        img.loading = 'lazy';
        wrap.appendChild(img);
      } else wrap.appendChild(el('span', 'sponsor-name', sp.name || ''));
      logos.appendChild(wrap);
    }
    if (!logos.children.length) logos.appendChild(el('p', 'sponsor-open', 'Your logo here'));
    box.appendChild(logos);
    list.appendChild(box);
  }

  const mail = safeUrl(email ? `mailto:${email}` : '');
  if (mail && cfg.contactText) {
    const note = $('sponsors-contact');
    note.append(`${cfg.contactText} at `, externalLink(mail, '', email), '.');
    note.hidden = false;
  }

  section.hidden = false;
}

// ---------- players page ----------

function renderPlayers(players = []) {
  const grid = $('players');
  if (!grid) return;
  if (!players.length) return empty(grid, 'Roster coming soon.');

  // Alphabetical by first name (the name as written, e.g. "Bastian (Bash) Daigle" sorts under B).
  const sorted = [...players].sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'en', { sensitivity: 'base' }));
  for (const p of sorted) {
    const card = el('article', 'player');
    if (p.photo) {
      const img = el('img', 'player-photo');
      img.src = p.photo;
      img.alt = p.name || '';
      card.appendChild(img);
    } else {
      card.appendChild(el('div', 'player-number', p.number != null ? `#${p.number}` : initials(p.name)));
    }
    card.appendChild(el('p', 'player-name', p.name));
    const meta = el('p', 'player-meta');
    if (p.number != null) meta.appendChild(el('strong', '', `#${p.number}`));
    if (p.number != null && p.position) meta.append(' · ');
    if (p.position) meta.append(p.position);
    card.appendChild(meta);

    const flyer = safeUrl(p.flyer);
    if (flyer) {
      const link = el('a', 'player-flyer', 'View flyer →');
      link.href = flyer;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', `View ${p.name || 'player'}'s fundraising flyer`);
      card.appendChild(link);
    }

    if (p.thankYou) card.appendChild(el('p', 'player-thanks', `“${p.thankYou}”`));
    const supporters = Array.isArray(p.supporters) ? p.supporters.filter(Boolean) : [];
    if (supporters.length) {
      const box = el('div', 'player-supporters');
      box.appendChild(el('p', 'player-supporters-title', `Got My Back (${supporters.length})`));
      const list = el('ul', 'supporter-list');
      for (const name of supporters) list.appendChild(el('li', '', name));
      box.appendChild(list);
      card.appendChild(box);
    }

    grid.appendChild(card);
  }
}

// Announcement banner at the top of the home page (data.json "announcement"): logo, kicker, name, thanks.
function renderAnnouncement(a) {
  const section = $('announcement');
  if (!section || !a || !a.title) return;
  section.replaceChildren();
  if (a.logo) {
    const box = el('div', 'announcement-logo');
    const img = el('img');
    img.src = a.logo;
    img.alt = a.logoAlt || a.title;
    box.appendChild(img);
    section.appendChild(box);
  }
  const body = el('div', 'announcement-body');
  if (a.kicker) body.appendChild(el('p', 'announcement-kicker', a.kicker));
  const title = el('h2', 'announcement-title', a.title);
  title.id = 'announcement-title';
  body.appendChild(title);
  if (a.text) body.appendChild(el('p', 'announcement-text', a.text));
  section.appendChild(body);
  if (a.thanks) section.appendChild(el('p', 'announcement-thanks', a.thanks));
  if (a.link) {
    section.classList.add('is-link');
    section.addEventListener('click', () => { window.location.hash = a.link.replace(/^#/, ''); });
  }
  section.hidden = false;
}

// ---------- boot ----------

async function init() {
  buildShell();
  try {
    const res = await fetch('data.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    // <body data-nav="reportNav"> gives this page its own menu instead of data.nav (the unlisted report pages).
    const ownNav = data[document.body.dataset.nav];
    renderNav(Array.isArray(ownNav) && ownNav.length ? ownNav : data.nav);
    renderHeader(data.team);
    renderProgress(data.goal);
    renderSocial(data.social);

    // A player marked "active": false (set by the finances app when they leave the team) isn't shown anywhere.
    const players = (data.players || []).filter((p) => p?.active !== false);

    renderDonorTicker(data.donorTicker, players);
    renderAnnouncement(data.announcement);
    renderTeamPhoto(data.teamPhoto);
    renderFundraisingAlert(data.fundraisingAlert, players, data.team);
    renderAbout(data.about);
    renderFiftyFifty(data.fiftyFifty);
    renderSurfboard(data.surfboard);
    renderDonate(data.donateLinks);
    renderSponsors(data.sponsors, data.team?.contactEmail);
    renderGoKings(data.kingsGame, data.team?.contactEmail);

    renderPlayers(players);

    // Sections appear only after data.json loads, so the browser's own jump to #fifty-fifty etc. misses them.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (err) {
    console.error(err);
    renderNav(DEFAULT_NAV);
    const box = $('error');
    box.textContent = location.protocol === 'file:'
      ? 'This page needs to be served from a web server to load its data. See README.md ("Preview on your computer").'
      : 'Sorry, we could not load the fundraiser details right now. Please try again later. (data.json may have a typo.)';
    box.hidden = false;
  }
}

init();
