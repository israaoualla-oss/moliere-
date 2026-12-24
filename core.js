/* Moteur commun aux cinq versions : pages de chapitre, quiz, défilement */
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const inOut = t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;
  const out = t => 1 - (1 - t) ** 4;

  const WORKS = [
    { t: "L’École des femmes", y: "1662", who: "Agnès", theme: "L’éducation des femmes", d: "Cette pièce aborde les questions de l’éducation, du mariage et de la liberté des femmes." },
    { t: "Tartuffe", y: "1664", who: "Tartuffe", theme: "L’hypocrisie", d: "Molière y critique l’hypocrisie à travers un personnage qui utilise la religion pour tromper les autres. Version autorisée en 1669." },
    { t: "Dom Juan", y: "1665", who: "Dom Juan", theme: "Le refus des règles", d: "Un personnage séducteur et provocateur qui refuse les règles morales et sociales." },
    { t: "L’Avare", y: "1668", who: "Harpagon", theme: "L’avarice", d: "L’histoire d’Harpagon, un homme dominé par son amour excessif pour l’argent." },
    { t: "Le Malade imaginaire", y: "1673", who: "Argan", theme: "La peur de la maladie", d: "Molière se moque de la peur excessive de la maladie et de certains comportements du monde médical de son époque." }
  ];
  const INTRO = { 1: "Un homme qui a marqué la langue française.", 2: "Un siècle riche en art et en culture.", 3: "Le Roi-Soleil et la cour royale.", 4: "Les grandes règles du théâtre classique.", 5: "Son parcours et ses pièces célèbres.", 6: "Pourquoi Molière reste célèbre aujourd’hui." };
  const NAME = { 1: "La langue", 2: "Le siècle", 3: "Le Roi-Soleil", 4: "Le théâtre", 5: "La vie", 6: "L’héritage" };

  /* boucle d'images unique */
  const subs = []; let last = 0;
  function loop(t) { const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; for (const f of subs) f(t / 1000, dt); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
  const frame = f => subs.push(f);
  /* progression 0..1 d'une section « sticky » */
  const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  const tween = (ms, fn, ease = inOut) => new Promise(res => {
    if (reduce) ms = Math.min(ms, 1); const s = performance.now();
    (function st(n) { const k = clamp((n - s) / ms); fn(ease(k), k); k < 1 ? requestAnimationFrame(st) : res(); })(s);
  });
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, e: 0 };
  addEventListener('pointermove', e => { const x = e.clientX / innerWidth * 2 - 1, y = e.clientY / innerHeight * 2 - 1; mouse.e = Math.min(1, mouse.e + Math.hypot(x - mouse.tx, y - mouse.ty) * 1.5); mouse.tx = x; mouse.ty = y; }, { passive: true });
  frame((t, dt) => { const k = 1 - Math.exp(-dt * 5); mouse.x += (mouse.tx - mouse.x) * k; mouse.y += (mouse.ty - mouse.y) * k; mouse.e *= Math.exp(-dt * 1.4); });

  /* mots révélés par le défilement */
  function words(el) { const w = el.textContent.trim().split(/\s+/); el.setAttribute('aria-label', w.join(' ')); el.innerHTML = w.map(x => `<span aria-hidden="true">${x}</span>`).join(' '); const sp = $$('span', el); return p => sp.forEach((s, i) => { s.style.opacity = lerp(.16, 1, clamp(p * (sp.length + 5) - i, 0, 5) / 5); }); }

  /* ---------- page de chapitre ---------- */
  const M = { $, $$, clamp, lerp, ss, inOut, out, frame, prog, tween, wait, mouse, words, reduce, WORKS, INTRO, NAME, current: 0, busy: false, theme: { run: async (k, el, n, commit) => commit() } };
  let page, scroller, origin = null, seen;
  function build() {
    page = document.createElement('div'); page.className = 'page'; page.hidden = true;
    page.setAttribute('role', 'dialog'); page.setAttribute('aria-modal', 'true'); page.setAttribute('aria-labelledby', 'page-title');
    page.innerHTML = `<div class="page-scroll" tabindex="-1"><header class="page-head"><div class="page-art" aria-hidden="true"></div><div class="page-titles"><p class="page-count"></p><h1 id="page-title"></h1><p class="page-intro"></p></div></header><div class="page-body"></div><nav class="page-nav" aria-label="Chapitres"><button class="page-prev" type="button"></button><button class="page-next" type="button"></button></nav></div><button class="page-close" type="button">Fermer</button>`;
    document.body.append(page); scroller = $('.page-scroll', page); M.page = page; M.scroller = scroller;
    $('.page-close', page).onclick = () => close();
    $('.page-prev', page).onclick = () => go(M.current - 1);
    $('.page-next', page).onclick = () => M.current < 6 ? go(M.current + 1) : close('#quiz');
    addEventListener('keydown', e => {
      if (page.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { const f = $$('button', page).filter(b => b.offsetParent); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
  }
  function fill(n) {
    const c = CHAPTERS[n]; M.current = n; page.dataset.chapter = n;
    $('.page-count', page).textContent = `Chapitre ${n} sur 6`; $('#page-title').textContent = c.title; $('.page-intro', page).textContent = INTRO[n];
    const tmp = document.createElement('div'); tmp.innerHTML = c.content; const body = $('.page-body', page); body.innerHTML = ''; let s;
    [...tmp.children].forEach(x => { if (x.tagName === 'H2') { s = document.createElement('section'); body.append(s); if (/retenir/.test(x.textContent)) s.className = 'recap'; } s.append(x); });
    $('.page-prev', page).textContent = n > 1 ? CHAPTERS[n - 1].title : ''; $('.page-prev', page).hidden = n === 1;
    $('.page-next', page).textContent = n < 6 ? CHAPTERS[n + 1].title : 'Passer au quiz';
    if (M.theme.fill) M.theme.fill(n, page);
    seen && seen.disconnect(); seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { root: scroller, threshold: .15 });
    $$('section', body).forEach(x => seen.observe(x)); scroller.scrollTop = 0;
  }
  const lock = on => { document.documentElement.classList.toggle('locked', on); $$('body > :not(.page):not(script):not(.fx)').forEach(e => e.inert = on); };
  async function run(kind, el, n, commit) { M.busy = true; try { await M.theme.run(kind, el, n, commit, page); } finally { M.busy = false; } }
  async function open(n, el, push = true) {
    if (M.busy) return; origin = el || null;
    if (push) history.pushState({ n }, '', '#chapitre-' + n);
    await run('open', el, n, () => { fill(n); page.hidden = false; lock(true); });
    scroller.focus({ preventScroll: true });
  }
  async function go(n, push = true) { if (M.busy || !CHAPTERS[n]) return; if (push) history.replaceState({ n }, '', '#chapitre-' + n); await run('next', null, n, () => fill(n)); scroller.focus({ preventScroll: true }); }
  async function close(target, push = true) {
    if (M.busy || page.hidden) return;
    if (push) history.pushState({}, '', location.pathname + location.search);
    await run('close', origin, M.current, () => { page.hidden = true; lock(false); if (typeof target === 'string') $(target).scrollIntoView({ behavior: 'instant' }); });
    M.current = 0; if (origin && typeof target !== 'string') origin.focus({ preventScroll: true });
  }
  addEventListener('popstate', async () => { while (M.busy) await wait(80); const m = location.hash.match(/chapitre-([1-6])/); if (m) page.hidden ? open(+m[1], null, false) : go(+m[1], false); else close(null, false); });
  M.open = open; M.close = close;

  /* ---------- quiz ---------- */
  function quiz(el) {
    let i = 0, score = 0;
    const show = () => {
      const q = QUESTIONS[i];
      el.innerHTML = `<div class="q-bar" aria-hidden="true">${QUESTIONS.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'now' : ''}"></i>`).join('')}</div><p class="q-n">Question ${i + 1} sur ${QUESTIONS.length}</p><h3 class="q-t" tabindex="-1">${q.question}</h3><div class="q-a">${q.answers.map((a, k) => `<button type="button" data-k="${k}">${a}</button>`).join('')}</div><div class="q-f" aria-live="polite"></div>`;
      $$('.q-a button', el).forEach(b => b.onclick = () => {
        const k = +b.dataset.k, ok = k === q.correct; if (ok) score++;
        $$('.q-a button', el).forEach((x, j) => { x.disabled = true; if (j === q.correct) x.classList.add('good'); else if (j === k) x.classList.add('bad'); });
        const f = $('.q-f', el); f.innerHTML = `<p>${ok ? 'Exact.' : 'La bonne réponse : ' + q.answers[q.correct] + '.'}</p><button type="button" class="q-next">${i < QUESTIONS.length - 1 ? 'Question suivante' : 'Voir mon résultat'}</button>`;
        $('.q-next', f).onclick = () => { i++; i < QUESTIONS.length ? (show(), $('.q-t', el).focus({ preventScroll: true })) : end(); }; $('.q-next', f).focus({ preventScroll: true });
        M.onAnswer && M.onAnswer(ok);
      });
    };
    const end = () => {
      el.innerHTML = `<div class="q-end"><p class="q-n">Votre résultat</p><p class="q-score">${score}<span> / 10</span></p><h3 class="q-t">${score >= 8 ? 'Excellent travail !' : score >= 5 ? 'Bon travail !' : 'Continuez à apprendre !'}</h3><button type="button" class="q-next">Refaire le quiz</button></div>`;
      $('.q-next', el).onclick = () => { i = score = 0; show(); }; M.onScore && M.onScore(score);
    };
    show();
  }
  M.start = theme => {
    Object.assign(M.theme, theme || {}); build();
    document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) open(+b.dataset.open, b); const t = e.target.closest('[data-top]'); if (t) scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    $$('[data-quiz]').forEach(quiz);
    const m = location.hash.match(/chapitre-([1-6])/); if (m) { fill(+m[1]); page.hidden = false; lock(true); page.classList.add('direct'); }
  };
  window.M = M;
})();
