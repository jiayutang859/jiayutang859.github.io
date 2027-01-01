/* ============================================================
   Milestones: renders assets/milestones-data.js into notes.html,
   and its newest five events into the News list on Home
   Each year folds open and shut. Years hang from alternate sides, and a dashed
   thread laces from one year to the next; an open year gets a short rail with
   a dashed link to each of its event boxes.
   ============================================================ */
(function milestones() {
  const root = document.getElementById('milestones');
  const news = document.getElementById('newsList');
  if ((!root && !news) || !window.MILESTONES) return;

  const ICONS = {
    education: 'fa-graduation-cap', defense: 'fa-user-graduate', research: 'fa-flask',
    teaching: 'fa-chalkboard-user', talk: 'fa-microphone', poster: 'fa-person-chalkboard', work: 'fa-briefcase',
    award: 'fa-trophy', funding: 'fa-seedling', service: 'fa-handshake-angle', publication: 'fa-file-lines',
  };
  const preview = location.hostname !== 'jiayutang859.github.io';
  const openCount = window.MILESTONES_OPEN == null ? 2 : window.MILESTONES_OPEN;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const svgEl = (tag, attrs) => {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    return n;
  };
  const faIcon = name => {
    const i = el('i', `fas ${ICONS[name] || 'fa-star'}`);
    i.setAttribute('aria-hidden', 'true');
    return i;
  };

  // The sentence of an event; a link when the event has one
  function sentence(ev, cls) {
    const p = el('p', cls);
    if (!ev.link) { p.textContent = ev.text; return p; }
    const a = el('a', '', ev.text);
    a.href = ev.link;
    if (/^https?:/.test(ev.link)) { a.target = '_blank'; a.rel = 'noopener'; }
    const out = el('i', 'fas fa-arrow-up-right-from-square ms-out');
    out.setAttribute('aria-hidden', 'true');
    a.append(' ', out);
    p.append(a);
    return p;
  }

  // Newest first; an event with only a year goes after the dated ones of that year
  const key = d => { const [y, m = 0, day = 0] = d.split('.').map(Number); return y * 10000 + m * 100 + day; };
  const events = [...window.MILESTONES].sort((a, b) => key(b.date) - key(a.date));

  // --- Home: the newest five ---
  if (news) {
    news.append(...events.slice(0, 5).map(ev => {
      const li = el('li');
      const icon = el('span', 'news-icon');
      icon.append(faIcon(ev.icon));
      const body = sentence(ev, 'news-text');
      if (ev.place) body.append(' ', el('span', 'news-place', ev.place));
      li.append(el('span', 'news-date', ev.date), icon, body);
      return li;
    }));
  }
  if (!root) return;

  // Click a picture to enlarge it; Esc, the close button, or a click outside the picture closes it
  const lightbox = el('dialog', 'lightbox');
  lightbox.setAttribute('aria-label', 'Picture');
  const close = el('button', 'lb-close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  const cross = el('i', 'fas fa-xmark');
  cross.setAttribute('aria-hidden', 'true');
  close.append(cross);
  const big = el('img');
  const figure = el('figure');
  figure.append(big);
  lightbox.append(close, figure);
  close.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
  document.body.append(lightbox);

  function box(ev) {
    const li = el('li', 'ms-box');
    const icon = el('span', 'ms-icon');
    icon.append(faIcon(ev.icon));
    const body = el('div', 'ms-body');
    const meta = el('p', 'ms-meta');
    meta.append(el('span', 'ms-date', ev.date));
    if (ev.place) meta.append(' ', el('span', 'ms-place', ev.place));
    body.append(meta, sentence(ev, 'ms-text'));
    li.append(icon, body);
    if (ev.photo && ev.photo.src) {
      const img = el('img', 'ms-photo');
      img.src = ev.photo.src;
      img.alt = ev.photo.alt || '';
      img.addEventListener('load', () => draw());
      const zoom = el('button', 'ms-zoom');
      zoom.type = 'button';
      zoom.setAttribute('aria-label', `Enlarge picture: ${img.alt || ev.text}`);
      zoom.append(img);
      zoom.addEventListener('click', () => { big.src = ev.photo.src; big.alt = img.alt; lightbox.showModal(); });
      li.append(zoom);
    } else if (ev.photo && preview) li.append(el('span', 'ms-photo ms-photo-slot', 'Photo'));
    return li;
  }

  // Group by year, or by a run of years listed in MILESTONES_GROUPS
  const groupOf = y => {
    const g = (window.MILESTONES_GROUPS || []).find(g => y >= g.from && y <= g.to);
    return g ? { id: `${g.from}-${g.to}`, label: `${g.from}\u2013${g.to}` } : { id: String(y), label: String(y) };
  };
  const byYear = new Map();
  events.forEach(ev => {
    const g = groupOf(Number(ev.date.split('.')[0]));
    if (!byYear.has(g.id)) byYear.set(g.id, { label: g.label, events: [] });
    byYear.get(g.id).events.push(ev);
  });
  const hashYear = (location.hash.match(/^#y(\d{4})/) || [])[1];
  const hashId = hashYear && groupOf(Number(hashYear)).id;

  const years = [];
  function setOpen(sec, open) {
    sec.classList.toggle('open', open);
    sec.querySelector('.ms-list').hidden = !open;
    sec.querySelector('.ms-toggle').setAttribute('aria-expanded', String(open));
  }

  [...byYear].forEach(([y, { label, events }], i) => {
    const sec = el('section', 'ms-year');
    sec.id = `y${y}`;
    const h = el('h2');
    const btn = el('button', 'ms-toggle');
    btn.type = 'button';
    btn.setAttribute('aria-controls', `l${y}`);
    const peek = el('span', 'ms-peek');
    peek.append(...[...new Set(events.map(ev => ev.icon))].map(faIcon));   // one of each kind
    const chev = el('i', 'fas fa-chevron-down ms-chev');
    chev.setAttribute('aria-hidden', 'true');
    btn.append(el('span', 'ms-node'), el('span', 'ms-yr', label), chev, peek);
    h.append(btn);
    const ul = el('ul', 'ms-list');
    ul.id = `l${y}`;
    ul.append(...events.map(box));
    sec.append(h, ul);
    root.append(sec);
    years.push(sec);
    setOpen(sec, i < openCount || hashId === y);
    btn.addEventListener('click', () => { setOpen(sec, !sec.classList.contains('open')); syncAll(); draw(); });
  });

  // One control for everything, beside the page title
  const all = el('button', 'ms-all');
  all.type = 'button';
  const allOpen = () => years.every(s => s.classList.contains('open'));
  function syncAll() { all.textContent = allOpen() ? 'Collapse all' : 'Expand all'; }
  all.addEventListener('click', () => { const open = !allOpen(); years.forEach(s => setOpen(s, open)); syncAll(); draw(); });
  const head = document.querySelector('.ms-head');
  if (head) head.append(all);
  syncAll();

  const svg = svgEl('svg', { class: 'ms-map', 'aria-hidden': 'true' });
  root.prepend(svg);

  function draw() {
    const W = root.clientWidth, H = root.clientHeight;
    if (!W || !years.length) return;
    const o = root.getBoundingClientRect();
    const rel = n => { const r = n.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }; };
    const wide = window.matchMedia('(min-width: 701px)').matches;

    let thread = '';
    const rails = [], links = [], dots = [];
    years.forEach((sec, i) => {
      const n = rel(sec.querySelector('.ms-node')), head = rel(sec.querySelector('h2'));
      const x = (n.l + n.r) / 2, y0 = (n.t + n.b) / 2;
      const boxes = sec.classList.contains('open') ? [...sec.querySelectorAll('.ms-box')].map(rel) : [];
      const y1 = (boxes.length ? boxes[boxes.length - 1].b : head.b) + 12;      // where this year hands over to the next
      const out = wide ? (x > W / 2 ? 1 : -1) : (i % 2 ? 1 : -1);
      const bow = boxes.length ? Math.min(wide ? 16 : 7, (y1 - y0) * 0.06) : 0;
      const railX = y => x + out * bow * Math.sin(Math.PI * (y - y0) / (y1 - y0)) ** 2;   // bows out, upright at both ends

      // arrive from the previous year: a flat S across the page, then straight down into the node
      if (i) {
        const [px, py] = thread.prev, top = head.t - 12, k = (top - py) * 0.85;
        thread.d += ` C${px} ${py + k} ${x} ${top - k} ${x} ${top} L${x} ${y0}`;
      } else thread = { d: `M${x} ${y0}` };

      let rail = `M${x} ${y0}`;
      for (let y = y0 + 6; y < y1; y += 6) rail += ` L${railX(y).toFixed(1)} ${y.toFixed(1)}`;
      rail += ` L${x} ${y1}`;
      thread.d += rail.slice(rail.indexOf(' L'));
      thread.prev = [x, y1];
      if (boxes.length) rails.push(svgEl('path', { class: 'ms-road', d: rail }));

      boxes.forEach(b => {
        const y = (b.t + b.b) / 2, rx = railX(y), from = rx > b.r ? b.r : b.l;
        links.push(svgEl('path', { class: 'ms-link', d: `M${from} ${y} L${rx} ${y}` }));
        dots.push(svgEl('circle', { class: 'ms-dot', cx: rx, cy: y, r: wide ? 5.5 : 4.5 }));
      });
    });

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.replaceChildren(...rails, svgEl('path', { class: 'ms-dash', d: thread.d }), ...links, ...dots);
  }

  draw();
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(root);
  else window.addEventListener('resize', draw, { passive: true });

  // The groups exist only now, so honour links such as notes.html#y2025 (or #y2022, inside 2020-2024) here
  const target = hashId && document.getElementById(`y${hashId}`);
  if (target) target.scrollIntoView();
})();
