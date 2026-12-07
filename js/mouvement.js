// Scroll doux, curseur, inclinaison des livres, ouverture.
const REGLAGES = {
  scroll: .085,       // inertie du scroll : plus petit = plus doux
  halo: .15,          // suivi du halo : plus petit = plus de retard
  inclinaison: 8      // degrés max sur les livres et tableaux
};

function mouvement(t) {
  const souris = matchMedia('(hover: hover) and (pointer: fine)');
  const racine = document.documentElement;

  // --- Scroll doux (forcé, même si Windows ou le navigateur réduit les animations) ---
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: REGLAGES.scroll, autoRaf: true, anchors: true, stopInertiaOnNavigate: true, respectReducedMotion: false });
    window.defile = lenis;
    addEventListener('pageshow', e => { if (e.persisted) lenis.resize(); });
  }

  // --- Barre : se resserre dès qu'on descend ---
  const barre = document.querySelector('.barre');
  const surScroll = () => barre.classList.toggle('defile', scrollY > 40);
  const mesure = () => barre.style.setProperty('--nav', document.getElementById('menu').offsetWidth + 'px');
  addEventListener('resize', mesure);
  if (innerWidth > 960) mesure();
  addEventListener('scroll', surScroll, { passive: true });
  surScroll();

  // --- Inclinaison vers le curseur ---
  document.querySelectorAll('.livre-lien, .toile').forEach(el => {
    let img = 0;
    el.addEventListener('pointermove', e => {
      if (!souris.matches || img) return;
      img = requestAnimationFrame(() => {
        img = 0;
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
        const k = el.classList.contains('toile') ? .45 : 1;
        el.style.setProperty('--ry', (x * REGLAGES.inclinaison * k).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-y * REGLAGES.inclinaison * k).toFixed(2) + 'deg');
      });
    });
    el.addEventListener('pointerleave', () => { cancelAnimationFrame(img); img = 0; el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
  });

  // --- Ouvrir un livre, tourner une page ---
  const normal = e => !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  for (const [c, s] of [['.pager .next', 'suivant'], ['.pager .prev', 'precedent']])
    document.querySelector(c)?.addEventListener('click', e => { if (normal(e)) Sens.poser(s); });
  // --- Curseur : une plume précise, un halo de lampe qui suit ---
  const c = document.createElement('div');
  c.className = 'curseur';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = `<div class="halo"><span>${t.open}</span></div><div class="pointe"><svg class="plume" viewBox="0 0 32 32"><path d="M1 1C4 14 9 24 19 30C18 26 20 25 23 26C21 22 23 21 27 22C22 12 13 5 1 1Z" fill="#f0cd8c" stroke="#2a1c0c" stroke-width="1.3" stroke-linejoin="round"/><path d="M1 1Q12 11 21 27" fill="none" stroke="#7d5623" stroke-width="1.1"/></svg><i class="trait"></i></div>`;
  document.body.append(c);
  const halo = c.querySelector('.halo'), pointe = c.querySelector('.pointe');
  let x = 0, y = 0, hx = 0, hy = 0, raf = 0, avant = 0, vu = false;
  const actif = () => souris.matches;
  const place = (el, a, b) => { el.style.transform = `translate3d(${a}px,${b}px,0)`; };
  function suivre(now) {
    const dt = Math.min(50, now - avant || 16); avant = now;
    const k = 1 - Math.pow(1 - REGLAGES.halo, dt / 16.7); // même douceur à 60 ou 144 Hz
    hx += (x - hx) * k; hy += (y - hy) * k;
    place(halo, hx, hy);
    raf = Math.abs(x - hx) + Math.abs(y - hy) > .1 ? requestAnimationFrame(suivre) : 0;
  }
  function etat(el) {
    if (!el?.closest) return;
    c.dataset.etat = el.closest('.scene, .pager a') ? 'livre' : el.closest('a, button, label, input, .rayon li') ? 'lien' : el.closest('p, h1, h2, h3, li, dd, dt, td, th, figcaption') ? 'texte' : '';
  }
  function cacher() { vu = false; racine.classList.remove('a-curseur'); }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !actif()) { if (vu) cacher(); return; }
    x = e.clientX; y = e.clientY;
    if (!vu) { vu = true; hx = x; hy = y; racine.classList.add('a-curseur'); }
    place(pointe, x, y); etat(e.target);
    if (!raf) { avant = performance.now(); raf = requestAnimationFrame(suivre); }
  }, { passive: true });
  let apres = 0;
  addEventListener('scroll', () => { if (!vu) return; clearTimeout(apres); apres = setTimeout(() => etat(document.elementFromPoint(x, y)), 120); }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') c.classList.add('clic'); });
  for (const ev of ['pointerup', 'pointercancel', 'dragend', 'blur']) addEventListener(ev, () => c.classList.remove('clic'));
  racine.addEventListener('pointerleave', cacher);
}
