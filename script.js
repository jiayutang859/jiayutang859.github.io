/* ============================================================
   Jiayu Tang – Personal Website Script
   Shared by every page; each block no-ops when its element is absent.
   ============================================================ */

// --- Old single-page anchors → new pages (keeps shared links working) ---
(function redirectLegacyAnchors() {
  const isHome = /(^\/$|\/index\.html$)/.test(location.pathname);
  if (!isHome || !location.hash) return;
  const map = {
    '#background':   'research.html#previous',
    '#publications': 'CV_Jiayu_Tang.pdf',
    '#experience':   'research.html',
    '#contact':      'research.html#contact',
  };
  const target = map[location.hash];
  if (target) location.replace(target);
})();

// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const siteNav   = document.getElementById('siteNav');

if (navToggle && siteNav) {
  const setOpen = open => {
    siteNav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
  };

  navToggle.addEventListener('click', () => setOpen(!siteNav.classList.contains('open')));
  siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 900) setOpen(false); }, { passive: true });
}

// --- Back to top button ---
const backTop = document.getElementById('backTop');

if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// --- CV page: highlight the current section in the sticky index ---
const cvLinks = Array.from(document.querySelectorAll('.cv-toc a'));

if (cvLinks.length && 'IntersectionObserver' in window) {
  const byId = id => cvLinks.find(a => a.getAttribute('href') === '#' + id);
  const tocObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      cvLinks.forEach(a => a.classList.remove('active'));
      const link = byId(entry.target.id);
      if (link) {
        link.classList.add('active');
        link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  document.querySelectorAll('.cv-section[id]').forEach(s => tocObserver.observe(s));
}

// --- Scroll reveal (subtle fade-in) ---
const revealEls = document.querySelectorAll(
  '.reveal, .edu-card, .exp-card, .award-card, .teach-card, .skill-layers, .project, .stop, .foundation'
);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06 });

  revealEls.forEach(el => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(18px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.2s, border-color 0.2s';
    revealObserver.observe(el);
  });
}

// --- Collections: books, films, and photographs open from their buttons ---
document.querySelectorAll('[data-shelf]').forEach(btn => {
  const shelf = document.getElementById(btn.dataset.shelf);
  if (!shelf) return;
  const setOpen = open => {
    shelf.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => {
    const open = shelf.hidden;
    setOpen(open);
    if (open) shelf.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });
  if (location.hash === '#' + shelf.id) setOpen(true);   // deep links still work
});

// --- Rotating 3D structures, one per .mol-viewer inside a .mol-panel ---
// <div class="mol-viewer" data-pdb="..." data-scheme="fv|ha|igg">: "fv" = germline Fv (PDB 5I19),
// "ha" = CR9114 Fabs on the trimeric H1 HA stem (PDB 5CJQ), "igg" = whole human IgG1 (PDB 1HZH, the default).
const MOL_HEAVY = '#2563eb', MOL_LIGHT = '#f59e0b', MOL_CDR = '#c3c9d4', MOL_ANTIGEN = '#e0705a';

// Colours the 5I19 Fv: frameworks by chain, CDRs muted so the frameworks read first.
// CDR spans are IMGT definitions mapped onto 5I19's sequential residue numbers.
function colorFv(viewer) {
  const CDR = { H: ['26-33', '51-58', '97-108'], L: ['27-32', '50-52', '89-97'] };
  viewer.setStyle({ chain: 'H' }, { cartoon: { color: MOL_HEAVY } });
  viewer.setStyle({ chain: 'L' }, { cartoon: { color: MOL_LIGHT } });
  viewer.setStyle({ chain: 'H', resi: CDR.H }, { cartoon: { color: MOL_CDR } });
  viewer.setStyle({ chain: 'L', resi: CDR.L }, { cartoon: { color: MOL_CDR } });
}

// Colours the 5CJQ assembly: HA stem trimer as the antigen, three CR9114 Fabs by chain, CDRs muted.
// Chain IDs and the sequential residue numbers are the ones written by the trimmed file (see its REMARKs).
function colorHa(viewer) {
  const HEAVY = ['H', 'I', 'J'], LIGHT = ['L', 'M', 'N'], STEM = ['A', 'B', 'C', 'D', 'E', 'F'];
  const CDR = { H: ['26-33', '51-58', '97-110'], L: ['25-32', '50-52', '89-99'] };
  viewer.setStyle({ chain: STEM },  { cartoon: { color: MOL_ANTIGEN } });
  viewer.setStyle({ chain: HEAVY }, { cartoon: { color: MOL_HEAVY } });
  viewer.setStyle({ chain: LIGHT }, { cartoon: { color: MOL_LIGHT } });
  viewer.setStyle({ chain: HEAVY, resi: CDR.H }, { cartoon: { color: MOL_CDR } });
  viewer.setStyle({ chain: LIGHT, resi: CDR.L }, { cartoon: { color: MOL_CDR } });
}

function colorIgg(viewer) {
  viewer.setStyle({ chain: 'H' }, { cartoon: { color: MOL_HEAVY } });
  viewer.setStyle({ chain: 'K' }, { cartoon: { color: '#3b82f6' } });
  viewer.setStyle({ chain: 'L' }, { cartoon: { color: MOL_LIGHT } });
  viewer.setStyle({ chain: 'M' }, { cartoon: { color: '#fbbf24' } });
}

const MOL_SCHEMES = {
  fv:  { color: colorFv,  zoom: () => 1.05, spin: 0.6 },
  ha:  { color: colorHa,  zoom: () => 1.1,  spin: 0.5 },
  // Tall panels (the featured card) need a little more room around the molecule
  igg: { color: colorIgg, zoom: el => (el.clientHeight > el.clientWidth * 1.1 ? 0.6 : 0.95), spin: 0.5 },
};

document.querySelectorAll('.mol-viewer').forEach(function initMolecule(el) {
  const panel = el.closest('.mol-panel');
  const fail = () => { if (panel) panel.classList.add('failed'); };

  if (!window.$3Dmol) { fail(); return; }

  let viewer;
  try {
    viewer = $3Dmol.createViewer(el, { backgroundAlpha: 0, antialias: true, nomouse: true });
  } catch (e) { fail(); return; }
  if (!viewer) { fail(); return; }

  const scheme = MOL_SCHEMES[el.dataset.scheme] || MOL_SCHEMES.igg;
  fetch(el.dataset.pdb || 'assets/data/1hzh-backbone.pdb')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(pdb => {
      viewer.addModel(pdb, 'pdb');
      scheme.color(viewer);
      viewer.zoomTo();
      viewer.zoom(scheme.zoom(el));
      viewer.render();

      if (!reduceMotion) viewer.spin('y', scheme.spin);

      window.addEventListener('resize', () => viewer.resize(), { passive: true });
    })
    .catch(fail);
});
