/* Renders window.COLLECTIONS (assets/notes/collections.js) into collections.html:
   three rotating panels (Thoughts · Photography · Chef time) and the full set each one opens. */
(function () {
  const C = window.COLLECTIONS;
  if (!C) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = id => document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const newestFirst = (a, b) => String(b.date || '').localeCompare(String(a.date || ''));
  const pad = n => String(n).padStart(2, '0');

  const notes  = [...(C.longer || [])].sort(newestFirst);
  const photos = C.photos || [];   // first entry = signature picture
  const chef   = C.chef   || [];

  /* ================= Rotating panels ================= */

  /* How each panel rotates. panelIndex: 0 = Thoughts, 1 = Photography, 2 = Chef time.
     Returns { every, startAfter } in milliseconds:
       every      – how long one slide stays up before the next one fades in
       startAfter – extra wait before this panel's FIRST change (offsets the panels from each other)
     TODO(human): choose the rhythm. The default below staggers the panels so they change
     one after another, left to right. */
  function slideTiming(panelIndex) {
    return { every: 4500, startAfter: panelIndex * 1500 };
  }

  /* slides: array of functions, each building one slide element. Slides are built only when
     they are about to be shown, so a visitor never downloads pictures they do not see. */
  function rotate(frame, slides, panelIndex) {
    if (!frame || !slides.length) return;
    const built = [];
    const get = i => {
      if (!built[i]) { built[i] = slides[i](); built[i].classList.add('col-slide'); frame.appendChild(built[i]); }
      return built[i];
    };
    let cur = 0, timer = null, paused = false;
    get(0).classList.add('on');
    if (slides.length < 2 || reduceMotion) return;
    get(1);                                      // preload the next slide
    const { every, startAfter } = slideTiming(panelIndex);
    const step = () => {
      if (!paused && !document.hidden) {
        const next = (cur + 1) % slides.length;
        get(cur).classList.remove('on');
        get(next).classList.add('on');
        cur = next;
        get((cur + 1) % slides.length);          // and the one after
      }
      timer = setTimeout(step, every);
    };
    timer = setTimeout(step, every + startAfter);
    const panel = frame.closest('.col-panel');
    panel.addEventListener('mouseenter', () => { paused = true; });
    panel.addEventListener('mouseleave', () => { paused = false; });
  }

  const picSlide = (p, what) => () => {
    const img = new Image();
    img.src = p.thumb || p.src; img.alt = p.caption || what; img.decoding = 'async';
    return img;
  };
  const noteSlide = (n, i) => () => {
    const d = document.createElement('span');
    d.className = 'col-note';
    d.innerHTML = `<span class="col-note-n">${pad(i + 1)} / ${pad(notes.length)}</span>
      <span class="col-note-t">${esc(n.title)}</span>
      <span class="col-note-s">${esc(n.summary)}</span>`;
    return d;
  };

  rotate($('panel-thoughts'),    notes.map(noteSlide), 0);
  rotate($('panel-photography'), photos.map(p => picSlide(p, 'Photograph')), 1);
  rotate($('panel-chef'),        chef.map(p => picSlide(p, 'A dish I cooked')), 2);

  const count = (id, n, one, many) => { const el = $(id); if (el) el.innerHTML = `${n} ${n === 1 ? one : many} <i class="fas fa-arrow-right" aria-hidden="true"></i>`; };
  count('count-thoughts', notes.length + (C.thoughts || []).length, 'note', 'notes');
  count('count-photography', photos.length, 'photograph', 'photographs');
  count('count-chef', chef.length, 'dish', 'dishes');

  /* ================= Panels open their full set (one at a time) ================= */
  const panels = [...document.querySelectorAll('[data-panel]')];
  const open = (id, scroll) => {
    panels.forEach(b => {
      const sec = $(b.dataset.panel), on = b.dataset.panel === id;
      if (sec) sec.hidden = !on;
      b.setAttribute('aria-expanded', String(on));
    });
    const sec = id && $(id);
    if (sec && scroll) sec.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };
  panels.forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.panel;
    open(id, true);
    history.replaceState(null, '', '#' + id);
  }));
  const fromHash = () => { const id = location.hash.slice(1); if (panels.some(b => b.dataset.panel === id)) open(id, true); };
  window.addEventListener('hashchange', fromHash);

  /* ================= Thoughts: title + two-sentence abstract, newest first ================= */
  const fmt = d => { const t = new Date(d + 'T00:00:00'); return isNaN(t) ? esc(d) : t.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }); };
  const frag = $('thought-fragments');
  if (frag) {
    if ((C.thoughts || []).length) {
      frag.innerHTML = [...C.thoughts].sort(newestFirst).map(t => `
        <article class="thought">
          <time datetime="${esc(t.date)}">${fmt(t.date)}</time>
          <p>${esc(t.text)}</p>
        </article>`).join('');
    } else {
      frag.remove();
    }
  }
  const longer = $('thought-longer');
  if (longer) {
    if (!notes.length) longer.remove();
    else longer.innerHTML = notes.map(n => {
      const body = `<h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p>`;
      return n.link ? `<a class="thought long" href="${esc(n.link)}">${body}</a>` : `<article class="thought long">${body}</article>`;
    }).join('');
  }

  /* ================= Picture grids + one shared lightbox ================= */
  const box = $('lightbox');
  const canBox = box && typeof box.showModal === 'function';
  let set = [], cur = 0;
  const show = i => {
    cur = (i + set.length) % set.length;
    const p = set[cur], img = box.querySelector('img');
    img.src = p.src; img.alt = p.caption || 'Picture';
    box.querySelector('.lb-cap').textContent = [p.caption, `${cur + 1} / ${set.length}`].filter(Boolean).join('  ·  ');
  };
  if (canBox) {
    box.querySelector('.lb-prev').addEventListener('click', () => show(cur - 1));
    box.querySelector('.lb-next').addEventListener('click', () => show(cur + 1));
    box.querySelector('.lb-close').addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  }
  function grid(el, items, what) {
    if (!el) return;
    el.innerHTML = items.map((p, i) => `<button class="photo" type="button" data-i="${i}" aria-label="Open ${what} ${i + 1} of ${items.length}">
        <img src="${esc(p.thumb || p.src)}" width="${p.w}" height="${p.h}" alt="${esc(p.caption || what)}" loading="lazy" decoding="async">
        ${p.caption ? `<span class="photo-cap">${esc(p.caption)}</span>` : ''}
      </button>`).join('');
    if (canBox) el.addEventListener('click', e => { const b = e.target.closest('.photo'); if (!b) return; set = items; show(+b.dataset.i); box.showModal(); });
  }
  grid($('photo-grid'), photos, 'photograph');
  grid($('chef-grid'), chef, 'dish');

  fromHash();   // deep links such as collections.html#thoughts (the "All notes" link on each note)
})();
