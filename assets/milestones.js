/* ============================================================
   Milestones: renders assets/milestones-data.js into notes.html
   Years alternate sides on wide screens and one curved line threads through them;
   on narrow screens the line runs down the left with a gentle wave.
   ============================================================ */
(function milestones() {
  const root = document.getElementById('milestones');
  if (!root || !window.MILESTONES) return;

  const TYPES = {
    education:    ['Education',    'fa-graduation-cap'],
    experience:   ['Experience',   'fa-briefcase'],
    publication:  ['Publication',  'fa-file-lines'],
    award:        ['Award',        'fa-trophy'],
    scholarship:  ['Scholarship',  'fa-medal'],
    funding:      ['Funding',      'fa-seedling'],
    talk:         ['Talk',         'fa-microphone'],
    presentation: ['Presentation', 'fa-person-chalkboard'],
    service:      ['Service',      'fa-handshake-angle'],
  };
  const showDrafts = location.hostname !== 'jiayutang859.github.io';
  const SVG = 'http://www.w3.org/2000/svg';

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  // "J. Tang#, E. Deehan*" → highlighted name and superscript marks
  function authorLine(text) {
    const p = el('p', 'pub-meta');
    text.split(/(J\. Tang|[#*])/).forEach(part => {
      if (part === 'J. Tang') p.append(el('span', 'me', part));
      else if (part === '#' || part === '*') p.append(el('sup', '', part));
      else p.append(part);
    });
    return p;
  }

  function card(item) {
    const [label, icon] = TYPES[item.type] || [item.type, 'fa-star'];
    const li = el('li', `card ms-item ms-${item.type}`);
    if (item.draft) li.classList.add('ms-draft');
    if (item.photo) {
      li.classList.add('has-photo');
      const img = el('img', 'ms-photo');
      img.src = item.photo.src;
      img.alt = item.photo.alt || '';
      li.append(img);
    }
    const body = el('div', 'ms-body');
    const top = el('p', 'ms-top');
    const type = el('span', 'ms-type');
    const i = el('i', `fas ${icon}`);
    i.setAttribute('aria-hidden', 'true');
    type.append(i, label);
    top.append(type);
    if (item.when) top.append(el('span', 'ms-when', item.when));
    const h = el('h3');
    if (item.link) {
      const a = el('a', '', item.title);
      a.href = item.link;
      if (/^https?:/.test(item.link)) { a.target = '_blank'; a.rel = 'noopener'; }
      h.append(a);
    } else h.textContent = item.title;
    body.append(top, h);
    if (item.authors) body.append(authorLine(item.authors));
    if (item.detail) body.append(el('p', 'ms-detail', item.detail));
    li.append(body);
    return li;
  }

  window.MILESTONES
    .map(y => ({ year: y.year, items: y.items.filter(it => showDrafts || !it.draft) }))
    .filter(y => y.items.length)
    .sort((a, b) => b.year - a.year)
    .forEach(y => {
      const sec = el('section', 'ms-year');
      sec.id = `y${y.year}`;
      const h = el('h2', 'ms-node', String(y.year));
      h.id = `h${y.year}`;
      sec.setAttribute('aria-labelledby', h.id);
      const content = el('div', 'ms-content');
      const ul = el('ul', 'ms-list');
      ul.append(...y.items.map(card));
      content.append(ul);
      if (y.items.some(it => /[#*]/.test(it.authors || ''))) {
        const key = el('p', 'pub-key ms-key');
        key.append(el('sup', '', '#'), ' co-first author · ', el('sup', '', '*'), ' corresponding author');
        content.append(key);
      }
      sec.append(h, content);
      root.append(sec);
    });

  // --- The curve: bows outward beside each year, then sweeps across to the next one ---
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'ms-curve');
  svg.setAttribute('aria-hidden', 'true');
  const paths = ['ms-road', 'ms-dash'].map(cls => {
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('class', cls);
    svg.append(p);
    return p;
  });
  root.prepend(svg);

  const years = [...root.querySelectorAll('.ms-year')];

  function draw() {
    const box = root.getBoundingClientRect();
    if (!box.width || !years.length) return;
    const pts = years.map(sec => {
      const s = sec.getBoundingClientRect();
      const n = sec.querySelector('.ms-node').getBoundingClientRect();
      const x = n.left + n.width / 2 - box.left;
      return { x, y: n.top + n.height / 2 - box.top, top: s.top - box.top, bottom: s.bottom - box.top,
               out: x < box.width / 2 ? -1 : 1 };
    });
    const wide = pts.some(p => p.out > 0);
    let d = `M${pts[0].x} ${pts[0].y}`;
    pts.forEach((p, i) => {
      const next = pts[i + 1];
      if (!next) { d += ` L${p.x} ${p.bottom + 28}`; return; }
      const side = wide ? p.out : (i % 2 ? 1 : -1);
      const bow = wide ? Math.min(40, (p.bottom - p.y) * 0.25) : 12;
      const xe = p.x + side * bow;                        // outermost point of the bow
      const h = (p.bottom - p.y) / 2;
      d += ` C${p.x} ${p.y + h} ${xe} ${p.bottom - h} ${xe} ${p.bottom}`;
      const k = (next.top - p.bottom) * (wide ? 0.95 : 0.5);   // arrive at the top of the next year
      d += ` C${xe} ${p.bottom + k} ${next.x} ${next.top - k} ${next.x} ${next.top} L${next.x} ${next.y}`;
    });
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    paths.forEach(p => p.setAttribute('d', d));
  }

  draw();
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(root);
  else window.addEventListener('resize', draw, { passive: true });

  // The years exist only now, so honour links such as notes.html#y2025 here
  const target = /^#y\d{4}$/.test(location.hash) && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
})();
