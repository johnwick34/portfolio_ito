document.getElementById('year').textContent = new Date().getFullYear();

/* ---- profile photo: only swaps in once the file actually loads, so a missing
   file (before you've added it) keeps showing the clear placeholder instead of a blank circle ---- */
(function () {
  if (!PROFILE_IMAGE) return;
  const targets = [document.getElementById('headshotInner'), document.getElementById('aboutPhoto')].filter(Boolean);
  const img = new Image();
  img.onload = () => targets.forEach((t) => { t.style.backgroundImage = `url('${PROFILE_IMAGE}')`; t.innerHTML = ''; });
  img.src = PROFILE_IMAGE;
})();

/* ---- resume button: shown only once RESUME_URL is set in data.js ---- */
(function () {
  const b = document.getElementById('resumeBtn');
  if (b && typeof RESUME_URL !== 'undefined' && RESUME_URL) { b.href = RESUME_URL; b.hidden = false; }
})();

/* ---- theme switch: default (orange) <-> neon (navy + blue). Saved in localStorage; Three.js scenes listen for 'themechange' ---- */
(function () {
  const root = document.documentElement;
  const sw = document.getElementById('themeSwitch');
  const meta = document.getElementById('metaTheme');
  if (!sw) return;
  function sync() {
    const neon = themeName() === 'neon';
    sw.setAttribute('aria-checked', String(neon));
    if (meta) meta.content = neon ? '#050B1F' : '#FFFFFF';
  }
  sync();
  sw.addEventListener('click', () => {
    const next = themeName() === 'neon' ? 'default' : 'neon';
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-anim');
      setTimeout(() => root.classList.remove('theme-anim'), 450);
    }
    if (next === 'neon') root.setAttribute('data-theme', 'neon'); else root.removeAttribute('data-theme');
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
    window.dispatchEvent(new Event('themechange'));
  });
})();

/* ---- social icons (hero + contact) ---- */
function renderSocials(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = SOCIALS.map((s) => (s.url && s.url !== '#')
    ? `<a href="${s.url}" target="_blank" rel="noopener" class="social-icon" aria-label="${s.name}" title="${s.name}">${ICONS[s.icon] || ''}</a>`
    : `<span class="social-icon" aria-label="${s.name} (link coming soon)" title="${s.name}">${ICONS[s.icon] || ''}</span>`).join('');
}
renderSocials('socialIconsHero');
renderSocials('socialIconsContact');

/* ---- render content from data.js ---- */
document.getElementById('skillGroups').innerHTML = Object.entries(DATA.skills).map(([k, v]) => `
  <div class="skill-card tilt-card"><h3>${k}</h3><div class="chip-row">${v.map(s => `<span class="chip">${s}</span>`).join('')}</div></div>
`).join('');

document.getElementById('contribGrid').innerHTML = DATA.contributions.map(c => `
  <div class="contrib-card tilt-card"><div class="contrib-icon">${c.icon}</div><span class="status-tag ${c.cls}">${c.tag}</span><h4>${c.title}</h4><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></div>
`).join('');

document.getElementById('capGrid').innerHTML = DATA.capabilities.map(c => `
  <div class="cap-card tilt-card"><div class="cap-icon">${c.icon}</div><h3>${c.title}</h3><p>${c.desc}</p></div>
`).join('');

document.getElementById('researchTags').innerHTML = DATA.researchTags.map(t => `<span>${t}</span>`).join('');

document.getElementById('projectGrid').innerHTML = DATA.projects.map(p => {
  const chips = [...(p.tech || []), p.status].filter(Boolean).map(c => `<span class="chip">${c}</span>`).join('');
  let links;
  if (p.private) {
    links = '<span class="proj-note">Private · hosted internally, no public link</span>';
  } else {
    const repo = p.github || GITHUB_URL;
    links = `<a class="proj-link primary" href="${repo}" target="_blank" rel="noopener">${p.github ? 'GitHub' : 'GitHub profile'} ↗</a>` +
      (p.demo ? `<a class="proj-link" href="${p.demo}" target="_blank" rel="noopener">Live demo ↗</a>` : '');
  }
  return `<div class="contrib-card tilt-card"><h4>${p.title}</h4><p class="proj-desc">${p.desc}</p>
    <div class="chip-row" style="margin-top:14px;">${chips}</div>
    <div class="proj-links">${links}</div>
  </div>`;
}).join('');

/* ---- gallery: a photo only appears once its file loads; click opens the lightbox ---- */
(function () {
  const grid = document.getElementById('galleryGrid');
  const section = document.getElementById('gallery');
  const box = document.getElementById('lightbox');
  const boxImg = document.getElementById('lightboxImg');
  const boxCap = document.getElementById('lightboxCap');
  if (!grid || !section) return;
  const navG = document.getElementById('navGallery');
  const closeBtn = document.getElementById('lightboxClose');
  let shown = 0, lastFocus = null;
  function open(src, cap) { lastFocus = document.activeElement; boxImg.src = src; boxImg.alt = cap; boxCap.textContent = cap; box.hidden = false; document.body.style.overflow = 'hidden'; if (closeBtn) closeBtn.focus(); }
  function close() { box.hidden = true; document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  box.addEventListener('click', (e) => { if (e.target !== boxImg) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) close(); });

  section.hidden = true;
  (typeof GALLERY !== 'undefined' ? GALLERY : []).forEach((g) => {
    const probe = new Image();
    probe.onload = () => {
      const fig = document.createElement('figure');
      fig.className = 'lead-card gallery-item';
      const img = document.createElement('img');
      img.className = 'gallery-img'; img.src = g.src; img.alt = g.caption; img.loading = 'lazy';
      if (g.focus) img.style.objectPosition = g.focus;
      const cap = document.createElement('figcaption');
      cap.textContent = g.caption;
      fig.append(img, cap);
      fig.tabIndex = 0; fig.setAttribute('role', 'button'); fig.setAttribute('aria-label', 'View photo: ' + g.caption);
      fig.addEventListener('click', () => open(g.src, g.caption));
      fig.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(g.src, g.caption); } });
      grid.appendChild(fig);
      section.hidden = false;
      if (navG) navG.hidden = false;
      shown++;
    };
    probe.src = g.src;
  });
})();

/* ---- research stays hidden from visitors until SHOW_RESEARCH is true (data.js) ---- */
if (typeof SHOW_RESEARCH !== 'undefined' && SHOW_RESEARCH) {
  const rs = document.getElementById('research'); if (rs) rs.hidden = false;
  const rn = document.getElementById('navResearch'); if (rn) rn.hidden = false;
}

/* ---- scroll progress bar ---- */
const progress = document.getElementById('scrollProgress');
function updateProgress() {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progress.style.width = scrolled + '%';
}

/* ---- nav scroll state + active section ---- */
const nav = document.getElementById('nav');
const navlinks = document.querySelectorAll('.navlinks a');
const sections = document.querySelectorAll('section[id]'); // hidden sections are skipped in the scroll handler
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
  topBtn.classList.toggle('show', window.scrollY > 600);
  updateProgress();
  let current = '';
  sections.forEach((s) => { if (!s.hidden && window.scrollY >= s.offsetTop - 120) current = s.id; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
  navlinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, { passive: true });
updateProgress();

topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const navbtn = document.getElementById('navbtn');
const navMenu = document.getElementById('navlinks');
function setMenu(open) {
  navMenu.classList.toggle('open', open);
  navbtn.setAttribute('aria-expanded', String(open));
  navbtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navbtn.textContent = open ? '✕' : '☰';
}
navbtn.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 1060) setMenu(false); });

/* ---- reveal on scroll ---- */
document.querySelectorAll('.section > .wrap > *').forEach((el) => el.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

/* ---- subtle 3D tilt on cards (skipped if reduced motion) ---- */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ---- contact form (frontend-ready, configurable endpoint) ---- */
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  if (!SUBMIT_ENDPOINT) {
    // No backend configured: hand the message to the visitor's email app, addressed to the email shown in the contact list
    const mail = document.querySelector('.contact-links a[href^="mailto:"]');
    const to = mail ? mail.getAttribute('href').replace('mailto:', '') : '';
    const subject = encodeURIComponent('Portfolio message from ' + data.get('name'));
    const body = encodeURIComponent(data.get('message') + '\n\n— ' + data.get('name') + ' (' + data.get('email') + ')');
    msg.textContent = 'Opening your email app…';
    window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
    return;
  }
  btn.disabled = true; msg.textContent = 'Sending…';
  try {
    const res = await fetch(SUBMIT_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    msg.textContent = 'Message sent — thank you!';
    form.reset();
  } catch (err) {
    msg.textContent = 'Could not send — please email me directly instead.';
  } finally {
    btn.disabled = false;
  }
});