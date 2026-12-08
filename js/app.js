(() => {
  // Français si le navigateur le parle, anglais sinon. ?lang=en ou ?lang=fr force une langue pour tester.
  const forced = new URLSearchParams(location.search).get('lang');
  const langs = navigator.languages || [navigator.language || ''];
  const lang = T[forced] ? forced : langs.some(l => l.toLowerCase().startsWith('fr')) ? 'fr' : 'en';
  // l'accueil s'affiche sans « index.html » dans l'adresse
  const accueil = './' + (T[forced] ? '?lang=' + forced : '');
  if (location.pathname.endsWith('/index.html')) history.replaceState(history.state, '', location.pathname.slice(0, -10) + location.search + location.hash);
  const t = T[lang], page = document.body.dataset.page, p = t.pages[page];

  Lecture.prete(t, lang);
  const CHAPS = [['jesus', 'jesus', '#7a5a14'], ['bible', 'lettre', '#5c1f24'], ['trinite', 'trinite', '#22345f'], ['eglises', 'eglises', '#1d4a3a'], ['ancien-testament', 'tables', '#5d4320'], ['nouveau-testament', 'poisson', '#432a5e']]
    .map(([id, img, cuir]) => ({ id, img, cuir, href: id + '.html', name: t.nav[id] }));
  // les livres pour vivre la foi, rangés après les six chapitres
  const faire = ([id, img, cuir]) => ({ id, img, cuir, href: id + '.html', name: t.nav[id] });
  const PLUS = [['questions', 'questions', '#3d3c52'], ['premiers-pas', 'pas', '#46601f'], ['annee', 'annee', '#8a2f4a'], ['marie', 'marie', '#2a5f8f']].map(faire);
  const TOUS = [...CHAPS, ...PLUS], ETAGE2 = [...PLUS, faire(['plan', 'jerome', '#14474d']), faire(['prieres', 'bougie', '#7a3a12'])];
  Annee.prete(t, lang);
  const idx = CHAPS.findIndex(c => c.id === page), chap = TOUS.find(c => c.id === page);
  const fine = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const img = (k, alt, w = 960, lazy = true) => `<img src="${imgUrl(k, w)}" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async" style="object-position:${IMG[k][3] || '50% 50%'}">`;
  const paint = (k, what) => `${t.painting} ${IMG[k][1]}, ${what}`.replace(/"/g, '');

  const livre = (id, name) => { const c = TOUS.find(c => c.id === id); return `data-livre="${name}" data-id="${id}" data-cuir="${c ? c.cuir : ({ plan: '#14474d', prieres: '#7a3a12', parvis: '#4c5a2a', compte: '#7d5a14' })[id] || '#4a3018'}"${id === 'prieres' ? ` data-lettre="${t.nav.prieres[0]}" data-note="${t.pages.prieres.dur}"` : ''}${id === 'plan' ? ` data-lettre="1" data-note="${t.pages.plan.complet}"` : ''}${id === 'parvis' || id === 'compte' ? ` data-style="reperes" data-titre="${t.pages[id].h1}" data-lead="${t.pages[id].lead}" data-lettre="${t.pages[id].h1[0]}" data-note="Rosace"` : ''}${c ? ` data-img="${imgUrl(c.img, 330)}" data-grand="${imgUrl(c.img, 1280)}" data-cadre="${IMG[c.img][3] || '50% 50%'}"` : ''}`; };
  const link = (id, name) => `<li style="--c:${TOUS.find(c => c.id === id)?.cuir || ({ plan: '#14474d', prieres: '#7a3a12', parvis: '#4c5a2a', compte: '#7d5a14' })[id] || '#4a3018'}"><a class="volume" href="${id}.html" ${livre(id, name)}${id === page ? ' aria-current="page"' : ''}><span class="v-dos"><span>${name}</span></span><span class="v-corps" aria-hidden="true"><span class="v-page"></span><span class="v-plat">${Schemas.logo()}</span></span></a></li>`;
  // des livres anonymes pour remplir les étagères
  const rang = (n, g) => { const al = () => (g = g * 16807 % 2147483647) / 2147483647, cu = ['#7a5a35', '#5c1f24', '#8a6236', '#3a2415', '#22345f', '#6b4a22', '#1d4a3a', '#9a7444', '#432a5e']; return `<div class="rang" aria-hidden="true">${Array.from({ length: n }, () => `<i class="${['', 'f2', 'f3'][Math.floor(al() * 3)]}" style="--c:${cu[Math.floor(al() * cu.length)]};width:${12 + Math.floor(al() * 15)}px;height:${Math.floor(66 + al() * 34)}%"></i>`).join('')}</div>`; };
  const logo = `<a class="logo" href="${accueil}" aria-label="${t.home}">${Schemas.logo()}<span>Rosace</span></a>`;
  const header = `<a class="skip" href="#contenu">${t.skip}</a><header class="top"><div class="barre">${logo}${rang(26, 11)}<button class="burger" aria-expanded="false" aria-controls="menu">${t.menu}</button><nav id="menu" aria-label="${t.menuLabel}"><ul>${TOUS.map(c => link(c.id, c.name)).join('')}${link('plan', t.nav.plan)}${link('prieres', t.nav.prieres)}${link('reperes', t.nav.reperes)}${link('parvis', t.nav.parvis)}${link('compte', t.nav.compte)}</ul></nav>${rang(4, 77)}</div></header>`;
  const footer = `<footer>${rang(130, 5)}<div class="socle"><div class="wrap"><div class="plaque">${logo}</div><p>${t.foot}</p><a class="etiquette" href="reperes.html#credits">${t.footLink}</a></div></div></footer>`;

  const passage = (c, ch, a, b, nu) => { const nom = `${c === 'PSA' ? t.pages.lire.psaume : LIVRES[c][lang][0]} ${ch}${lang === 'fr' ? ', ' : ':'}${a}${b > a ? '-' + b : ''}`; return nu ? nom : `<a href="lire.html?livre=${c}&ch=${ch}&v=${a}-${b}">${nom}</a>`; };

  const etagere = (livres, mots) => `<ol class="etagere">${livres.map((c, i) => `<li class="rv" style="--c:${c.cuir};--i:${i}"><a class="livre-lien" href="${c.href}" ${livre(c.id, c.name)}><span class="scene"><span class="livre"><span class="ombre"></span><span class="arriere"></span><span class="feuille"></span><span class="dos" aria-hidden="true"><span>${c.name}</span></span><span class="plat">${img(c.img, '', 330)}<b>${c.name}</b><span class="garde"></span></span></span></span><span class="planche"></span><span class="txt">${mots[i]}</span></a></li>`).join('')}</ol>`;
  const blocks = {
    shield: () => `<figure class="pane">${Schemas.bouclier(p.shield)}<figcaption>${p.shield.cap}</figcaption></figure>`,
    tree: () => `<figure class="pane">${Schemas.arbre(p.tree)}<figcaption>${p.tree.cap}</figcaption></figure>`,
    shelf: () => { let n = 0; return `<div id="rayons" class="biblio pane" data-canon="73"><fieldset><legend>${p.shelf.legend}</legend>${p.shelf.canons.map(([n, w]) => `<label><input type="radio" name="canon" value="${n}"${n === 73 ? ' checked' : ''}><span>${w}</span></label>`).join('')}</fieldset>${p.shelf.groups.map(([h, what, col, books]) => `<div class="rayon ${col}"><h3>${h}</h3><p>${what}</p><ul>${books.split(',').map((b, i) => `<li class="${b[0] === '*' ? 'deut' : ''}" style="--h:${136 + (i * 37 + b.length * 11) % 30}px"><a ${Lecture.versLivre(Lecture.ORDRE[n++])}>${b.replace('*', '')}</a></li>`).join('')}</ul></div>`).join('')}</div><p class="actions gauche sous-biblio"><a class="btn" href="plan.html" ${livre('plan', t.nav.plan)}><span class="couv">${t.planCta}${fine}</span></a></p>`; },
    tl: () => p.timeline.map(([h, intro, evs]) => `<section class="epoque"><div class="tete rv"><h2>${h}</h2><p>${intro}</p></div><ol class="frise">${evs.map(([s, when, title, story, hist, ref]) => `<li><a class="toile rv" href="${imgPage(s)}" target="_blank" rel="noopener" aria-label="${paint(s, title)}">${img(s, paint(s, title))}<span>${IMG[s][1]}, ${IMG[s][2]}</span></a><div class="rv" style="--i:1"><p class="quand">${when}</p><h3>${title}</h3><p>${story} <cite>(${ref})</cite></p><p class="hist"><strong>${t.hist}</strong> ${hist}</p></div></li>`).join('')}</ol></section>`).join(''),
    scenes: ([h, intro, ss]) => `<section class="epoque"><div class="tete rv"><h2>${h}</h2><p>${intro}</p></div><ol class="frise">${ss.map(([s, qui, titre, recit, sens, lien, ref, hist]) => `<li><a class="toile rv" href="${imgPage(s)}" target="_blank" rel="noopener" aria-label="${paint(s, titre)}">${img(s, paint(s, titre))}<span>${IMG[s][1]}, ${IMG[s][2]}</span></a><div class="rv" style="--i:1"><p class="quand">${qui}</p><h3>${titre}</h3><p>${recit} <cite>(<a href="lire.html?${lien}">${ref}</a>)</cite></p><p class="hist"><strong>${p.sens}</strong> ${sens}</p>${hist ? `<p class="hist"><strong>${t.hist}</strong> ${hist}</p>` : ''}</div></li>`).join('')}</ol></section>`,
    histoires: () => blocks.scenes(p.histoires),
    rencontres: () => blocks.scenes(p.rencontres),
    suite: () => `<a class="btn" ${Lecture.versLivre('MRK')}><span class="couv">${p.cta[0]}${fine}</span></a><a class="btn creux" href="prieres.html" ${livre('prieres', t.nav.prieres)}><span class="couv">${p.cta[1]}</span></a>`,
    questions: () => Questions.html(t, lang, passage),
    saints: () => blocks.scenes(p.saints),
    chapelet: () => Chapelet.html(t),
    roue: () => Annee.htmlRoue(),
    orthodoxe: () => Annee.orthodoxe(),
    moncareme: () => Annee.htmlCareme(),
    semaines: () => p.semaines.map(([n, c, ch, a, b, q]) => `<li><b>${n}</b>, ${passage(c, ch, a, b)}<small>${q}</small></li>`).join(''),
    credits: () => `<ul class="oeuvres">${Object.keys(IMG).map(k => `<li><a href="${imgPage(k)}" target="_blank" rel="noopener">${IMG[k][1]}, ${IMG[k][2]}</a></li>`).join('')}</ul>`
  };
  const fill = s => s.replace(/\[\[(\w+)\]\]/g, (_, k) => blocks[k]());

  let main;
  if (page === 'index') {
    main = `<section class="nef"><div class="colle"><canvas aria-hidden="true"></canvas><div class="mots"><h1>${p.h1}</h1><p class="lead">${p.lead}</p><p class="actions"><a class="btn" href="jesus.html" ${livre('jesus', t.nav.jesus)}><span class="couv">${p.cta}${fine}</span></a><a class="btn creux" href="#quoi"><span class="couv">${p.cta2}</span></a></p><p class="bref"><a href="#aujourdhui">${Annee.bref()}</a></p></div>${p.vitrines.map(([h, x]) => `<article class="vitrine"><h2>${h}</h2><p>${x}</p></article>`).join('')}</div><div class="piste"><span id="quoi"></span></div>
<section class="chapitres"><div class="wrap">${Annee.accueil(passage)}<h2 class="rv">${p.themes}</h2>${etagere(CHAPS, p.teasers)}<h2 class="rv">${p.themes2}</h2>${etagere(ETAGE2, p.teasers2)}<p class="actions rv"><a class="btn" href="plan.html" ${livre('plan', t.nav.plan)}><span class="couv">${t.planCta}${fine}</span></a></p></div></section></section>`;
  } else if (page === 'lire') main = Lecture.htmlLire();
  else if (page === 'prieres') main = Prieres.html(t, lang);
  else if (page === 'plan') main = Lecture.htmlPlan();
  else if (page === 'compte') main = PageCompte.html(t);
  else if (page === 'parvis') main = Parvis.html(t);
  else {
    const rang = chap ? (idx < 0 ? PLUS : CHAPS) : [], r = rang.indexOf(chap), pv = rang[r - 1] || (idx < 0 && CHAPS.at(-1)), nx = rang[r + 1] || (idx < 0 ? { href: 'prieres.html', name: t.nav.prieres, img: 'bougie' } : PLUS[0]);
    const a = (c, w, k) => `<a class="${k}" href="${c.href}">${c.img ? img(c.img, '') : ''}<small>${w}</small><b>${c.name}</b></a>`;
    const pager = !chap ? '' : `<nav class="pager wrap" aria-label="${t.pagerLabel}">${a(pv || { href: accueil, name: t.homeShort }, t.prev, 'prev')}${a(nx || { href: 'reperes.html', name: t.nav.reperes }, t.next, 'next')}</nav>`;
    main = `<div class="entete">${chap ? `<div class="fresque">${img(chap.img, paint(chap.img, p.h1), 1280, false)}</div>` : ''}<div class="wrap"><p class="etape">${idx >= 0 ? t.step.replace('#', idx + 1) : chap ? t.plus : t.annex}</p><h1>${p.h1}</h1><p class="lead">${p.lead}</p></div></div>
<div class="wrap corps">${fill(p.body)}${p.keep ? `<aside class="retenir rv"><h2>${t.keep}</h2><ul>${p.keep.map(k => `<li>${k}</li>`).join('')}</ul></aside>` : ''}</div>${pager}`;
  }

  // Typographie : apostrophes courbes, siècles en exposant, espaces insécables en français.
  // On ne touche qu'au texte, jamais aux balises (les adresses d'images contiennent des apostrophes).
  const typo = html => html.replace(/>[^<]+/g, s => {
    s = s.replace(/(\p{L})'(?=\p{L}|$)/gu, '$1’');
    return lang === 'fr' ? s.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ').replace(/\b([IVX]+)(er|e)\b(?= (siècle|millénaire))/g, '$1<sup>$2</sup>') : s;
  });
  document.documentElement.lang = lang;
  document.title = p.title;
  for (const m of ['[name=description]', '[property="og:description"]']) document.querySelector('meta' + m).content = p.desc;
  document.querySelector('meta[property="og:title"]').content = p.title;
  document.body.insertAdjacentHTML('afterbegin', typo(`<div class="fond-vivant" aria-hidden="true"></div>${header}<main id="contenu" tabindex="-1">${main}</main>${footer}`));
  if (T[forced]) document.querySelectorAll('a[href*=".html"]').forEach(e => { const h = e.getAttribute('href'); if (!h.startsWith('http')) e.setAttribute('href', h.replace(/\.html(\?)?/, (_, q) => '.html?lang=' + forced + (q ? '&' : ''))); });
  document.querySelectorAll('.sec > *').forEach((e, i) => { e.classList.add('rv'); if (e.previousElementSibling) e.style.setProperty('--i', 1); });
  if (chap) document.body.style.setProperty('--cuir', chap.cuir);

  if (page === 'plan') Lecture.plan();
  mouvement(t);
  grandLivre(t);
  if (page === 'lire') Lecture.lire();
  if (page === 'prieres') Prieres.go();
  if (page === 'questions') Questions.go(t);
  Compte.demarrer();
  if (page === 'compte') PageCompte.go(t, lang);
  if (page === 'parvis') Parvis.go(t, lang);
  if (page === 'annee') Annee.go();
  if (page === 'marie') Chapelet.go(t, passage);
  const scene = document.querySelector('.nef');
  if (scene) nef(scene);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

  // Menu mobile
  const burger = document.querySelector('.burger');
  const menu = open => { burger.setAttribute('aria-expanded', open); document.body.classList.toggle('menu', open); };
  burger.onclick = () => menu(burger.getAttribute('aria-expanded') !== 'true');
  document.querySelectorAll('#menu a').forEach(e => e.addEventListener('click', () => menu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { menu(false); burger.focus(); } });

  // Étagère : choix du canon
  const bib = document.querySelector('.biblio');
  bib?.addEventListener('change', e => bib.dataset.canon = e.target.value);

  // Image indisponible : on la retire proprement
  document.querySelectorAll('main img').forEach(i => i.addEventListener('error', () => { i.style.display = 'none'; }));

  // Apparitions et fil d'or des frises
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(v => io.observe(v));
  const fils = [...document.querySelectorAll('.frise')];
  const fil = () => fils.forEach(f => { const r = f.getBoundingClientRect(); f.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height))); });
  if (fils.length) { addEventListener('scroll', fil, { passive: true }); fil(); }
})();
