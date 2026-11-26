// Kavi Bharathi A — portfolio interactions
(() => {
'use strict';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMAIL = 'kavib2682004@gmail.com';
const mac = /Mac|iPhone|iPad/.test(navigator.platform);
$$('kbd').forEach(k => { if (k.textContent === 'Ctrl K' && mac) k.textContent = '⌘ K'; });

// Toast
const toastEl = $('#toast'); let tt;
const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2600); };
const copyEmail = async () => {
  try { await navigator.clipboard.writeText(EMAIL); toast('Email address copied'); }
  catch (e) { toast('Email: ' + EMAIL); }
};
$('#copyEmail').addEventListener('click', copyEmail);

// Typewriter
const phrases = ['backend services in Go', 'interfaces in Vue.js', 'SaaS products in Laravel', 'REST APIs that scale'];
const tw = $('#tw');
if (!reduce) {
  let pi = 0, ci = phrases[0].length, del = true;
  const tick = () => {
    const p = phrases[pi];
    ci += del ? -1 : 1;
    tw.textContent = p.slice(0, ci);
    let wait = del ? 35 : 70;
    if (!del && ci === p.length) { del = true; wait = 1800; }
    else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 300; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2400);
}

// Hero glow follows the pointer
const hero = $('#hero');
hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
  hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
});

// Career graph
const commits = [
  {lane:0, title:'Joined Flattrade', sub:'Software Developer · Go, Vue.js', tag:'HEAD', when:'Jun 2026', go:'#experience'},
  {lane:2, title:'Launched DD Tailors', sub:'Live SaaS · tailors.duodev.in', tag:'live', go:'#proj-dd'},
  {lane:0, title:'Graduated B.E. CSE', sub:'CGPA 7.9', when:'2025', go:'#education'},
  {lane:1, title:'AI-Powered Alumni Portal', sub:'Laravel · Python · MySQL', go:'#proj-apap'},
  {lane:1, title:'Inventory Tracking & Alerts', sub:'Laravel · MySQL · barcodes', go:'#proj-aitas'},
  {lane:0, title:'Started B.E. Computer Science', sub:'Erode Sengunthar Engg. College', when:'2021', go:'#education'},
  {lane:0, title:'Completed HSC', sub:'MRS Matric Hr Sec School · 83.93%', when:'2021', go:'#education'},
];
const tagCls = ['t0','t2','t1'];
$('#rows').innerHTML = commits.map((c, i) =>
  `<a class="row" href="${c.go}" data-i="${i}"><b>${c.tag ? `<span class="tag ${tagCls[c.lane]}">${esc(c.tag)}</span>` : ''}${esc(c.title)}</b><small>${c.when ? esc(c.when) + ' · ' : ''}${esc(c.sub)}</small></a>`
).join('');
const svg = $('#graph');
const col = ['var(--coral)','var(--cyan)','var(--violet)'];
let drawn = false;
const draw = () => {
  const rows = $$('#rows .row');
  const base = rows[0].offsetTop;
  const ys = rows.map(r => r.offsetTop - base + r.offsetHeight / 2);
  const W = svg.clientWidth, X = [W * .26, W * .52, W * .76], H = ys[ys.length - 1] + 30;
  const an = drawn ? '' : 'draw';
  const path = (d, c, delay) => `<path class="${an}" d="${d}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round" style="--len:900;animation-delay:${delay}s"/>`;
  const curve = (x1, y1, x2, y2) => `C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;
  let s = path(`M${X[0]} ${H} L${X[0]} ${ys[0]}`, col[0], 0);
  s += path(`M${X[0]} ${ys[5]} ${curve(X[0], ys[5], X[1], ys[4])} L${X[1]} ${ys[3]} ${curve(X[1], ys[3], X[0], ys[2])}`, col[1], .5);
  s += path(`M${X[0]} ${ys[2]} ${curve(X[0], ys[2], X[2], ys[1])} L${X[2]} -10`, col[2], .9);
  commits.forEach((c, i) => {
    s += `<circle id="c${i}" class="${drawn ? '' : 'pop'}" style="animation-delay:${1 + i * .08}s" cx="${X[c.lane]}" cy="${ys[i]}" r="${i ? 6.5 : 8}" fill="var(--card)" stroke="${col[c.lane]}" stroke-width="3.5"/>`;
  });
  s += `<circle class="${drawn ? '' : 'pop'}" style="animation-delay:1s" cx="${X[0]}" cy="${ys[0]}" r="3.5" fill="${col[0]}"/>`;
  svg.innerHTML = s;
  setTimeout(() => drawn = true, 2000);
};
const ro = new ResizeObserver(draw); ro.observe($('#log'));
$('#rows').addEventListener('pointerover', e => { const r = e.target.closest('.row'); $$('#graph circle[id]').forEach(c => c.setAttribute('r', c.id === 'c' + (r && r.dataset.i) ? 10 : (c.id === 'c0' ? 8 : 6.5))); });
$('#rows').addEventListener('pointerleave', () => $$('#graph circle[id]').forEach(c => c.setAttribute('r', c.id === 'c0' ? 8 : 6.5)));
$('#rows').addEventListener('click', e => {
  const r = e.target.closest('.row'); if (!r) return;
  const t = $(r.getAttribute('href'));
  if (t && t.classList.contains('proj')) { setTimeout(() => flash(t), 500); }
});
const flash = el => { if (reduce) return; el.animate([{boxShadow:'0 0 0 0 rgba(95,211,230,.0)'},{boxShadow:'0 0 0 6px rgba(95,211,230,.45)'},{boxShadow:'0 0 0 0 rgba(95,211,230,0)'}], {duration:1200}); };

// DD Tailors demo
const stages = ['New', 'In progress', 'Ready', 'Delivered'];
const orders = [
  {item:'Blouse stitching · 2 pcs', who:'Due Friday', s:1},
  {item:'Shirt & trouser set', who:'Measurements saved', s:0},
  {item:'Salwar alteration', who:'Assigned to tailor', s:2},
];
const pane = $('#pane');
const waIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3Z"/></svg>';
const panes = {
  orders: () => orders.map((o, i) => `<div class="ord"><b>${esc(o.item)}</b><button class="st s${o.s}" data-o="${i}" aria-label="Status ${stages[o.s]}. Move to next status">${stages[o.s]}</button><small>${esc(o.who)}</small></div>`).join('') + `<div class="wa" id="wa">${waIcon}<span id="waText"></span></div>`,
  billing: () => `<div class="inv"><table><tbody>
    <tr><td>Blouse stitching × 2</td><td>₹ 1,200</td></tr>
    <tr><td>Lining &amp; hooks</td><td>₹ 150</td></tr>
    <tr><td>Express delivery</td><td>₹ 200</td></tr>
    <tr><td>GST 5%</td><td>₹ 77.50</td></tr>
    <tr class="tot"><td>Total</td><td>₹ 1,627.50</td></tr></tbody></table>
    <div class="paid"><span class="st s2" style="display:inline-flex;align-items:center">Invoice generated</span><button class="btn sm" id="sendInv" type="button">Send on WhatsApp</button></div>
    <div class="wa" id="wa" style="margin-top:10px">${waIcon}<span id="waText"></span></div></div>`,
  staff: () => `<div class="staff">${[
    ['P','Priya','Main branch','Owner','var(--coral)'],
    ['R','Ravi','Main branch','Manager','var(--violet)'],
    ['S','Selvi','Perundurai branch','Tailor','var(--cyan)'],
    ['M','Mani','Perundurai branch','Tailor','var(--green)']
  ].map(p => `<div class="person"><span class="av" style="background:${p[4]}">${p[0]}</span><span><b>${p[1]}</b><small>${p[2]}</small></span><span class="role">${p[3]}</span></div>`).join('')}
    <small style="color:var(--mute);font-size:13px;padding:4px 2px">Each role sees only what it needs — owners see payroll, tailors see their assigned orders.</small></div>`
};
const showWA = t => { const w = $('#wa'); $('#waText').textContent = t; w.classList.remove('show'); void w.offsetWidth; w.classList.add('show'); };
const render = p => { pane.innerHTML = panes[p](); };
render('orders');
$$('.tab').forEach(t => t.addEventListener('click', () => {
  $$('.tab').forEach(x => x.setAttribute('aria-selected', x === t)); render(t.dataset.p);
}));
pane.addEventListener('click', e => {
  const b = e.target.closest('.st[data-o]');
  if (b) {
    const o = orders[+b.dataset.o];
    o.s = (o.s + 1) % stages.length;
    render('orders');
    showWA(o.s === 0 ? `New order created: ${o.item}` : `Customer notified: "${o.item}" is ${stages[o.s].toLowerCase()}`);
  }
  if (e.target.closest('#sendInv')) showWA('Invoice of ₹ 1,627.50 sent to customer on WhatsApp');
});

// Skills + filters
const skills = [
  ['Languages', ['Go', 'PHP', 'JavaScript', 'Python', 'SQL'], ['Go', 'PHP', 'JavaScript']],
  ['Frameworks', ['Laravel', 'Django (basic)'], ['Laravel']],
  ['Web & UI', ['Vue.js', 'Vuetify', 'HTML', 'CSS'], ['Vue.js', 'Vuetify']],
  ['Databases', ['MySQL', 'MariaDB'], ['MySQL']],
  ['Mobile', ['Flutter'], []],
  ['Tools', ['Git', 'GitHub', 'VS Code', 'Antigravity'], ['Git']],
];
const map = {'SQL':'MySQL','HTML':'All','CSS':'All','MariaDB':'MySQL'};
const filterTechs = ['All', 'Laravel', 'PHP', 'MySQL', 'JavaScript', 'Python', 'Go', 'Vue.js'];
$('#skillgrid').innerHTML = skills.map(([h, list, key]) =>
  `<div class="sk spot rv"><h3>${esc(h)}</h3><div class="chips">${list.map(x => `<button type="button" class="chip${key.includes(x) ? ' k' : ''}" data-skill="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`
).join('');
const projs = $$('.proj');
const count = t => t === 'All' ? projs.length : projs.filter(p => p.dataset.tech.split(',').includes(t)).length;
$('#filters').innerHTML = filterTechs.map(t => `<button type="button" class="fbtn" data-f="${esc(t)}" aria-pressed="${t === 'All'}">${esc(t)}<span class="n">${count(t)}</span></button>`).join('');
const work = {'Go':'Go','Vue.js':'Vue.js','Vuetify':'Vuetify','Git':'Git'};
const applyFilter = t => {
  $$('.fbtn').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === t));
  let n = 0;
  projs.forEach(p => { const on = t === 'All' || p.dataset.tech.split(',').includes(t); p.classList.toggle('dim', !on); if (on) n++; });
  const nm = $('#nomatch');
  if (!n) { nm.innerHTML = `I use <b>${esc(t)}</b> every day in my current role. <a href="#experience">See my work at Flattrade</a>.`; nm.classList.add('show'); projs.forEach(p => p.classList.remove('dim')); }
  else nm.classList.remove('show');
};
$('#filters').addEventListener('click', e => { const b = e.target.closest('.fbtn'); if (b) applyFilter(b.dataset.f); });
$('#skillgrid').addEventListener('click', e => {
  const b = e.target.closest('[data-skill]'); if (!b) return;
  let s = b.dataset.skill; s = map[s] || s;
  if (s === 'Django (basic)' || s === 'Flutter' || s === 'GitHub' || s === 'VS Code' || s === 'Antigravity') { toast(`${s.replace(' (basic)', '')} is part of my toolkit, not in a listed project yet`); return; }
  if (!filterTechs.includes(s)) { if (work[s]) { $('#experience').scrollIntoView(); toast(`${s} is part of my daily work at Flattrade`); } return; }
  applyFilter(s);
  $('#projects').scrollIntoView();
  toast(`Showing projects that use ${s}`);
});

// Certifications
const certs = [['Basics of Python','Infosys Springboard'],['Digital Marketing (MDP)','IIT Kharagpur'],['Foundation of Cloud IoT Edge & ML','NPTEL'],['AR/VR App Development Workshop','SRM Institute of Science and Technology']];
$('#certs').insertAdjacentHTML('beforeend', certs.map(c => `<div class="cert"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/></svg></span><span><b>${esc(c[0])}</b><span>${esc(c[1])}</span></span></div>`).join(''));

// Spotlight on cards
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.spot'); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px');
});

// Reveal on scroll (once)
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold: .12, rootMargin: '0px 0px -40px 0px'});
$$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 60 + 'ms'; io.observe(el); });

// Scroll: progress, header, top button, active nav
const secs = ['experience','projects','skills','education','contact'].map(id => document.getElementById(id));
const navLinks = $$('#links a');
const onScroll = () => {
  const h = document.documentElement, y = h.scrollTop;
  $('#progress').style.transform = `scaleX(${y / (h.scrollHeight - h.clientHeight || 1)})`;
  $('#hdr').classList.toggle('scrolled', y > 10);
  $('#totop').classList.toggle('show', y > 900);
  let cur = '';
  secs.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
  if (innerHeight + y >= h.scrollHeight - 4) cur = 'contact';
  navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
};
addEventListener('scroll', onScroll, {passive: true}); onScroll();
$('#totop').addEventListener('click', () => scrollTo({top: 0, behavior: reduce ? 'auto' : 'smooth'}));

// Mobile menu
const burger = $('#burger'), sheet = $('#sheet');
const setMenu = open => { burger.setAttribute('aria-expanded', open); sheet.classList.toggle('open', open); };
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
sheet.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('resize', () => { if (innerWidth > 860) setMenu(false); });

// Command palette
const ic = {
  go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/></svg>'
};
const actions = [
  ['Sections','Experience at Flattrade','go','#experience'],
  ['Sections','Projects','go','#projects'],
  ['Sections','Skills','go','#skills'],
  ['Sections','Education & certifications','go','#education'],
  ['Sections','Contact','go','#contact'],
  ['Projects','DD Tailors — live SaaS','go','#proj-dd'],
  ['Projects','Inventory Tracking & Alert System','go','#proj-aitas'],
  ['Projects','AI-Powered Alumni Portal','go','#proj-apap'],
  ['Links','Open DD Tailors live site','ext','https://tailors.duodev.in/'],
  ['Links','GitHub — kavi-anbu','ext','https://github.com/kavi-anbu'],
  ['Links','LinkedIn profile','ext','https://www.linkedin.com/in/kavi-bharathi-anbarasu/'],
  ['Actions','Copy email address','copy','copy'],
  ['Actions','Download résumé (PDF)','dl','resume.pdf'],
];
const pal = $('#pal'), pq = $('#pq'), plist = $('#plist');
let res = [], sel = 0, lastFocus;
const renderPal = () => {
  const q = pq.value.trim().toLowerCase();
  res = actions.filter(a => (a[1] + ' ' + a[0]).toLowerCase().includes(q));
  sel = Math.min(sel, Math.max(res.length - 1, 0));
  if (!res.length) { plist.innerHTML = `<li class="pempty">No results for “${esc(pq.value)}”</li>`; return; }
  let g = '', html = '';
  res.forEach((a, i) => {
    if (a[0] !== g) { g = a[0]; html += `<li class="grp" role="presentation">${esc(g)}</li>`; }
    html += `<li class="it" role="option" id="po${i}" data-i="${i}" aria-selected="${i === sel}"><span class="ico">${ic[a[2]]}</span>${esc(a[1])}<small>${a[2] === 'ext' ? 'Opens new tab' : a[2] === 'copy' ? EMAIL : a[2] === 'dl' ? 'PDF' : 'Jump'}</small></li>`;
  });
  plist.innerHTML = html;
  pq.setAttribute('aria-activedescendant', 'po' + sel);
  const s = $('#po' + sel); if (s) s.scrollIntoView({block: 'nearest'});
};
const openPal = () => { lastFocus = document.activeElement; setMenu(false); pal.classList.add('open'); document.body.classList.add('lock'); pq.value = ''; sel = 0; renderPal(); setTimeout(() => pq.focus(), 30); };
const closePal = () => { pal.classList.remove('open'); document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus(); };
const run = a => {
  closePal();
  if (a[2] === 'copy') return copyEmail();
  if (a[2] === 'dl') { const l = document.createElement('a'); l.href = 'resume.pdf'; l.download = 'Kavi_Bharathi_A_Resume.pdf'; document.body.appendChild(l); l.click(); l.remove(); return; }
  if (a[2] === 'ext') { const l = document.createElement('a'); l.href = a[3]; l.target = '_blank'; l.rel = 'noopener'; l.click(); return; }
  const t = $(a[3]); if (t) { t.scrollIntoView(); if (t.classList.contains('proj')) { applyFilter('All'); setTimeout(() => flash(t), 500); } }
};
$('#openPal').addEventListener('click', openPal);
pq.addEventListener('input', () => { sel = 0; renderPal(); });
pq.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(res.length, 1); renderPal(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + res.length) % Math.max(res.length, 1); renderPal(); }
  else if (e.key === 'Enter' && res[sel]) { e.preventDefault(); run(res[sel]); }
});
plist.addEventListener('click', e => { const li = e.target.closest('.it'); if (li) run(res[+li.dataset.i]); });
plist.addEventListener('pointermove', e => { const li = e.target.closest('.it'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; $$('.plist .it').forEach(x => x.setAttribute('aria-selected', +x.dataset.i === sel)); } });
pal.addEventListener('click', e => { if (e.target === pal) closePal(); });
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? closePal() : openPal(); }
  else if (e.key === 'Escape') { if (pal.classList.contains('open')) closePal(); else setMenu(false); }
  else if (e.key === '/' && !pal.classList.contains('open') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openPal(); }
});
})();
