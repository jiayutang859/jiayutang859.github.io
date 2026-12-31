/* ============================================================
   Milestones: renders assets/milestones-data.js into notes.html
   Wide screens: one road bends right, then left, with one year inside each bend.
   Narrow screens: the road runs down the left with a gentle wave.
   A dashed line links every event box to its point on the road.
   ============================================================ */
(function milestones() {
  const root = document.getElementById('milestones');
  if (!root || !window.MILESTONES) return;

  const ICONS = {
    education: 'fa-graduation-cap', defense: 'fa-user-graduate', research: 'fa-flask',
    teaching: 'fa-chalkboard-user', talk: 'fa-microphone', poster: 'fa-person-chalkboard',
    award: 'fa-trophy', funding: 'fa-seedling', service: 'fa-handshake-angle', publication: 'fa-file-lines',
  };
  const preview = location.hostname !== 'jiayutang859.github.io';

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

  function box(ev) {
    const li = el('li', 'ms-box');
    const icon = el('span', 'ms-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.append(el('i', `fas ${ICONS[ev.icon] || 'fa-star'}`));
    const body = el('div', 'ms-body');
    const meta = el('p', 'ms-meta');
    meta.append(el('span', 'ms-date', ev.date), ' ', el('span', 'ms-place', ev.place));
    body.append(meta, el('p', 'ms-text', ev.text));
    li.append(icon, body);
    if (ev.photo && ev.photo.src) {
      const img = el('img', 'ms-photo');
      img.src = ev.photo.src;
      img.alt = ev.photo.alt || '';
      li.append(img);
    } else if (ev.photo && preview) li.append(el('span', 'ms-photo ms-photo-slot', 'Photo'));
    return li;
  }

  // Newest first; an event with only a year goes after the dated ones of that year
  const key = d => { const [y, m = 0, day = 0] = d.split('.').map(Number); return y * 10000 + m * 100 + day; };
  const byYear = new Map();
  [...window.MILESTONES].sort((a, b) => key(b.date) - key(a.date)).forEach(ev => {
    const y = ev.date.split('.')[0];
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y).push(ev);
  });
  byYear.forEach((events, y) => {
    const sec = el('section', 'ms-year');
    sec.id = `y${y}`;
    const h = el('h2', '', y);
    h.id = `h${y}`;
    sec.setAttribute('aria-labelledby', h.id);
    const ul = el('ul', 'ms-list');
    ul.append(...events.map(box));
    sec.append(h, ul);
    root.append(sec);
  });

  const svg = svgEl('svg', { class: 'ms-map', 'aria-hidden': 'true' });
  root.prepend(svg);
  const years = [...root.querySelectorAll('.ms-year')];

  function draw() {
    const W = root.clientWidth, H = root.clientHeight;
    if (!W || !years.length) return;
    const o = root.getBoundingClientRect();
    const rel = n => { const r = n.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }; };
    const wide = window.matchMedia('(min-width: 701px)').matches;
    const secs = years.map(rel);
    let d, roadX;                       // roadX(year index, y) = centre of the road at that height

    if (wide) {
      const rx = W >= 850 ? 170 : 110, inset = W >= 850 ? 70 : 50;
      const cross = i => (secs[i - 1].b + secs[i].t) / 2;     // height where the road crosses between years
      const bends = secs.map((s, i) => {
        const side = i % 2 ? -1 : 1;
        const top = i ? cross(i) : s.t - 10;
        const bot = i < secs.length - 1 ? cross(i + 1) : s.b + 50;
        const ry = Math.min((bot - top) / 2, 210);
        const X = side > 0 ? W - inset : inset;
        return { side, top, bot, ry, X, x0: X - side * rx };
      });
      d = `M${W * 0.45} ${bends[0].top}`;
      bends.forEach(b => {
        const sweep = b.side > 0 ? 1 : 0;
        d += ` L${b.x0} ${b.top} A${rx} ${b.ry} 0 0 ${sweep} ${b.X} ${b.top + b.ry} L${b.X} ${b.bot - b.ry} A${rx} ${b.ry} 0 0 ${sweep} ${b.x0} ${b.bot}`;
      });
      d += ` L${W * 0.5} ${bends[bends.length - 1].bot}`;
      roadX = (i, y) => {
        const b = bends[i];
        const dy = y < b.top + b.ry ? b.top + b.ry - y : Math.max(0, y - (b.bot - b.ry));
        return b.x0 + b.side * rx * Math.sqrt(Math.max(0, 1 - (dy / b.ry) ** 2));
      };
    } else {
      roadX = (i, y) => 20 + 8 * Math.sin(y / 110);
      d = `M${roadX(0, 36)} 36`;
      for (let y = 40; y <= H; y += 10) d += ` L${roadX(0, y).toFixed(1)} ${y}`;
    }

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const links = [], dots = [];
    years.forEach((sec, i) => sec.querySelectorAll('.ms-box').forEach(n => {
      const b = rel(n), mid = (b.t + b.b) / 2;
      const y = wide ? mid - 16 : mid, x = roadX(i, y);
      const from = x > b.r ? b.r : b.l, half = (from + x) / 2;
      links.push(svgEl('path', { class: 'ms-link', d: `M${from} ${mid} C${half} ${mid} ${half} ${y} ${x} ${y}` }));
      dots.push(svgEl('circle', { class: 'ms-dot', cx: x, cy: y, r: wide ? 11 : 7 }));
    }));
    svg.replaceChildren(svgEl('path', { class: 'ms-road', d }), svgEl('path', { class: 'ms-dash', d }), ...links, ...dots);
  }

  draw();
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(root);
  else window.addEventListener('resize', draw, { passive: true });

  // The years exist only now, so honour links such as notes.html#y2025 here
  const target = /^#y\d{4}$/.test(location.hash) && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
})();
