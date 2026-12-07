// Le grand livre : il vient au centre, s'ouvre, le texte s'y écrit, puis la page du chapitre prend sa place.
// Chaque chapitre a son dessin à l'encre et sa façon de faire entrer les mots.
function grandLivre(t) {
  const VOL = 900, OUVRE = 300, TEXTE = 1150, DUREE = 2700; // ms
  const doux = 'cubic-bezier(.22,1,.36,1)', page = 'cubic-bezier(.6,.02,.2,1)', racine = document.documentElement;
  const p = d => `<path pathLength="1" d="${d}"/>`, rond = (x, y, r) => `<circle pathLength="1" cx="${x}" cy="${y}" r="${r}"/>`;
  const STYLE = {
    jesus: [p('M50 14V94') + p('M28 38H72') + ['M50 2V8', 'M24 12L29 18', 'M76 12L71 18', 'M10 38H18', 'M82 38H90', 'M24 64L29 58', 'M76 64L71 58'].map(p).join(''), () => ['0,1.4em']],
    bible: [p('M50 26C38 16 22 16 8 20V76C22 72 38 72 50 82C62 72 78 72 92 76V20C78 16 62 16 50 26V82') + ['M18 34Q30 32 41 38', 'M18 47Q30 45 41 51', 'M18 60Q30 58 41 64', 'M59 38Q70 32 82 34', 'M59 51Q70 45 82 47', 'M59 64Q70 58 82 60'].map(p).join(''), () => ['0,1.1em']],
    trinite: [rond(50, 35, 24) + rond(35, 61, 24) + rond(65, 61, 24), i => [['0,-2.5em', '-3em,1.4em', '3em,1.4em'][i % 3]]],
    eglises: [p('M50 4V24') + p('M42 12H58') + p('M50 24L30 46V92H70V46Z') + p('M30 62L10 72V92H30') + p('M70 62L90 72V92H70') + p('M42 92V76a8 8 0 0 1 16 0V92') + rond(50, 55, 7), i => [i % 2 ? '3em,0' : '-3em,0']],
    'ancien-testament': [p('M12 90V36a18 18 0 0 1 36 0V90Z') + p('M52 90V36a18 18 0 0 1 36 0V90Z') + [42, 54, 66, 78].map(y => p(`M22 ${y}H38`) + p(`M62 ${y}H78`)).join(''), () => ['0,-2.2em']],
    'nouveau-testament': [p('M6 50C28 14 64 16 94 76') + p('M6 50C28 86 64 84 94 24') + rond(26, 46, 2.5), i => [`-1.6em,${(Math.sin(i * .9) * 1.6).toFixed(2)}em`]],
    plan: [p('M14 94C60 92 84 78 62 64S14 52 34 38S60 26 62 22') + p('M62 22V2L84 9L62 16') + rond(62, 64, 3) + rond(34, 38, 3), i => [i % 2 ? '1.6em,1.2em' : '-1.6em,1.2em']],
    prieres: [p('M50 6C64 22 66 32 58 40C54 44 46 44 42 40C34 32 42 20 50 6Z') + p('M50 34V50') + p('M36 50H64V92H36Z') + p('M24 92H76'), () => ['0,1.6em']],
    questions: [p('M32 34C32 4 72 6 69 34C67 52 50 50 50 70') + rond(50, 86, 3.5), i => [i % 2 ? '0,1.6em' : '0,-1.6em']],
    'premiers-pas': [p('M24 94V42a26 26 0 0 1 52 0V94Z') + p('M50 16V94') + p('M12 94H88') + rond(44, 60, 2) + rond(56, 60, 2), i => ['0,1.4em']],
    annee: [rond(50, 50, 42) + rond(50, 50, 13) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return p(`M${(50 + 13 * Math.cos(a)).toFixed(1)} ${(50 + 13 * Math.sin(a)).toFixed(1)}L${(50 + 42 * Math.cos(a)).toFixed(1)} ${(50 + 42 * Math.sin(a)).toFixed(1)}`); }).join(''), i => [`${(Math.cos(i) * 2).toFixed(2)}em,${(Math.sin(i) * 2).toFixed(2)}em`]],
    marie: [p('M50 90C22 66 8 48 18 32C28 18 44 24 50 38C56 24 72 18 82 32C92 48 78 66 50 90Z') + p('M50 38C42 26 46 16 50 6C54 16 58 26 50 38'), () => ['0,1.4em']],
    reperes: [p('M88 8C50 12 24 40 18 88C50 78 82 54 88 8Z') + p('M10 96C28 66 48 42 74 24'), i => [`${((i * 37) % 11 - 5) * .7}em,${((i * 53) % 9 - 4) * .7}em`, `${(i * 29) % 80 - 40}deg`]]
  };
  let pris = false, partir = null;
  const barre = document.querySelector('.barre');
  addEventListener('pageshow', () => {
    pris = false; partir = null;
    racine.classList.remove('lecture'); barre.style.viewTransitionName = ''; window.defile?.start();
    document.querySelectorAll('.grand-livre').forEach(e => e.remove());
  });
  addEventListener('keydown', e => { if (partir && ['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); partir(); } });

  const liens = document.querySelectorAll('a[data-livre]');
  // tableaux chargés à l'avance : rien n'attend au moment du clic
  const charges = new Map();
  const charger = u => { if (u && !charges.has(u)) { const i = new Image(); i.src = u; charges.set(u, i); i.decode?.().catch(() => {}); } };
  liens.forEach(a => a.addEventListener('pointerenter', () => { charger(a.dataset.grand); charger(a.dataset.img); }));
  addEventListener('load', () => setTimeout(() => liens.forEach(a => charger(a.dataset.img)), 1500));

  liens.forEach(a => a.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.getAttribute('aria-current') === 'page') return;
    e.preventDefault();
    if (pris) return;
    pris = true;

    // la page suivante se prépare pendant que le livre s'ouvre
    if (HTMLScriptElement.supports?.('speculationrules')) {
      const s = document.createElement('script');
      s.type = 'speculationrules'; s.textContent = JSON.stringify({ prerender: [{ urls: [a.href], eagerness: 'immediate' }] });
      document.head.append(s);
    } else { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.append(l); }

    const { id, img, grand, cadre, livre, cuir, style, titre, lead: resume, lettre, note } = a.dataset, [dessin, entree] = STYLE[style || id], d = titre ? { h1: titre, lead: resume } : t.pages[id];
    const typo = s => s.replace(/(\p{L})'(?=\p{L})/gu, '$1’').replace(/ ([:;!?»])/g, ' $1');
    const mots = s => typo(s).split(' ').map(m => `<span>${m}</span>`).join(' ');
    const etroit = innerWidth < 700, L = Math.round(etroit ? Math.min(innerWidth * .84, innerHeight * .56) : Math.min(innerWidth * .41, innerHeight * .58, 560));
    const fond = document.createElement('div');
    fond.className = 'grand-livre';
    fond.setAttribute('aria-hidden', 'true');
    fond.style.setProperty('--c', cuir); fond.style.setProperty('--L', L + 'px');
    const feuille = v => `<div class="gl-feuille"><div class="gl-recto"></div><div class="gl-verso">${v}</div></div>`;
    const gauche = grand ? `<div class="gl-tableau"><img src="${grand}" alt="" style="object-position:${cadre}"></div>` : lettre ? `<div class="gl-lettrine">${lettre}<small>${note}</small></div>` : `<div class="gl-abc">${[...'ABCDEFGHIJKLMNOPQRSTUVWXY'].map(l => `<span>${l}</span>`).join('')}</div>`;
    fond.innerHTML = `<div class="gl-nuit"></div><div class="gl-vol"><div class="gl"><div class="gl-dos"></div><div class="gl-bloc"><div class="gl-texte"><svg viewBox="0 0 100 100">${dessin}</svg><div class="gl-titre">${mots(d.h1)}</div><div class="gl-lead">${mots(d.lead)}</div></div></div>${feuille(gauche)}${feuille('')}${feuille('')}<div class="gl-plat"><div class="gl-face">${img ? `<img src="${img}" alt="">` : Schemas.logo()}<b>${livre}</b></div><div class="gl-garde"></div></div></div></div>`;
    document.body.append(fond);
    racine.classList.add('lecture'); window.defile?.stop();

    const $ = s => fond.querySelector(s), $$ = s => [...fond.querySelectorAll(s)];
    const r = a.getBoundingClientRect(), H = L * 1.34, k = Math.max(.08, Math.min(1, r.height / H));
    const dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2;
    const anime = (el, images, duration, delay = 0, easing = doux) => el.animate(images, { duration, delay, easing, fill: 'both' });

    anime($('.gl-nuit'), [{ opacity: 0 }, { opacity: .94 }], 800, 0, 'ease-out');
    anime($('.gl-vol'), [{ transform: `translate(${dx}px,${dy}px) scale(${k}) rotateY(50deg)` }, { transform: 'translate(0px,0px) scale(1) rotateY(0deg)' }], VOL);
    anime($('.gl'), [{ transform: 'translateX(0px)' }, { transform: `translateX(${etroit ? 0 : L / 2}px)` }], 1150, OUVRE, page);
    // angle puis épaisseur : une fois retournée, chaque feuille se pose sur la précédente
    const tourne = (el, retard, z) => anime(el, [{ transform: `rotateY(0deg) translateZ(${z}px)` }, { transform: `rotateY(-180deg) translateZ(${z}px)` }], 1050, retard, page);
    tourne($('.gl-plat'), OUVRE, 5);
    $$('.gl-feuille').reverse().forEach((f, i) => tourne(f, OUVRE + 130 + i * 120, 4 - i));

    // l'encre
    $$('.gl-texte svg *').forEach((el, i) => anime(el, [{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: .05 }, { strokeDashoffset: 0, opacity: 1 }], 900, TEXTE + i * 90, 'cubic-bezier(.5,0,.2,1)'));
    const ecrire = (els, debut, pas) => els.forEach((el, i) => { const [de, tour = '0deg'] = entree(i); anime(el, [{ opacity: 0, transform: `translate(${de}) rotate(${tour})` }, { opacity: 1, transform: 'translate(0,0) rotate(0deg)' }], 800, debut + i * pas); });
    ecrire($$('.gl-titre span'), TEXTE + 80, 90);
    const lead = $$('.gl-lead span');
    ecrire(lead, TEXTE + 280, Math.min(32, 750 / lead.length));
    $$('.gl-abc span').forEach((el, i) => anime(el, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }], 600, TEXTE - 100 + i * 28));
    if (grand) anime($('.gl-tableau img'), [{ transform: 'scale(1.18)' }, { transform: 'scale(1)' }], 1900, OUVRE + 300);

    let fait = false;
    partir = () => {
      if (fait) return;
      fait = true;
      // le titre et le tableau s'envolent vers leur place dans la page
      $('.gl-titre').style.viewTransitionName = 'titre';
      if (grand && !etroit) $('.gl-tableau').style.viewTransitionName = 'tableau';
      barre.style.viewTransitionName = 'none';
      Sens.poser('ouvrir'); location.href = a.href;
    };
    setTimeout(() => fond.addEventListener('click', () => partir?.()), 600); // un clic passe l'animation
    setTimeout(() => { if (fond.isConnected) partir?.(); }, DUREE);
  }));
}
