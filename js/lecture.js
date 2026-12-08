// Lire la Bible (lire.html) et suivre le plan de lecture (plan.html).
// Adresses : lire.html?livre=MRK   lire.html?livre=MRK&ch=4   lire.html?plan=MRK1
const Lecture = (() => {
  const garde = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('rosace.' + k)); localStorage.setItem('rosace.' + k, JSON.stringify(v)); } catch {} return null; };
  const LUES = PLAN.flatMap((partie, k) => partie.l.map(([code, de, a, ess, fr, en]) => ({ id: code + de, code, de, a, ess, fr, en, partie: k })));
  const faits = () => new Set([].concat(garde('plan') || []).filter(id => LUES.some(l => l.id === id)));
  const noter = (id, oui) => { const s = faits(); oui ? s.add(id) : s.delete(id); garde('plan', [...s]); };
  const parcours = () => garde('parcours') === 'court' ? LUES.filter(l => l.ess) : LUES;
  const minutes = l => Math.max(1, Math.round(LIVRES[l.code].mots.slice(l.de - 1, l.a).reduce((s, n) => s + n, 0) / 210));
  const duree = m => m < 60 ? m + ' min' : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`;
  const suivante = apres => { const ls = parcours(), s = faits(), i = ls.findIndex(l => l.id === apres); return [...ls.slice(i + 1), ...ls.slice(0, i + 1)].find(l => !s.has(l.id)); };

  let t, lang, x; // textes du site, langue, textes de lecture
  const prete = (tt, l) => { t = tt; lang = l; x = t.pages.lire; };
  const nom = code => LIVRES[code][lang][0];
  const etendue = (code, de, a) => `${nom(code)} ${de}${a > de ? ` ${x.a} ${a}` : ''}`;
  const GENRES = [['#5c1f24', 'ancien-testament', 5], ['#22345f', 'eglises', 16], ['#1d4a3a', 'bible', 7], ['#5d4320', 'ancien-testament', 18], ['#432a5e', 'nouveau-testament', 5], ['#22345f', 'reperes', 21], ['#5c1f24', 'trinite', 3]];
  const ORDRE = Object.keys(LIVRES).filter(c => c !== 'ESG' && c !== 'DAG');
  const genre = code => { let i = ORDRE.indexOf({ ESG: 'EST', DAG: 'DAN' }[code] || code); return GENRES.find(g => (i -= g[2]) < 0); };
  // ce dont le grand livre a besoin pour s'ouvrir
  const infos = (code, titre, lead, note) => { const g = genre(code); return { livre: nom(code), id: 'lire', style: g[1], cuir: g[0], titre, lead, lettre: nom(code)[0], note }; };
  const attrs = o => Object.entries(o).map(([k, v]) => `data-${k}="${String(v).replace(/"/g, '&quot;')}"`).join(' ');
  const nbCh = code => { const n = LIVRES[code].mots.length; return n > 1 ? `${n} ${x.chapitres}` : x.un; };
  const versLivre = code => `href="lire.html?livre=${code}" ${attrs(infos(code, nom(code), LIVRES[code][lang][1], nbCh(code)))}`;
  const infosPlan = l => infos(l.code, l[lang][0], l[lang][1], etendue(l.code, l.de, l.a));
  const versPlan = l => `href="lire.html?plan=${l.id}" ${attrs(infosPlan(l))}`;
  const fleche = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // --- La rosace de progression : un vitrail par lecture ---
  function rosace(neuf) {
    const s = faits(), dans = new Set(parcours().map(l => l.id)), pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
    let o = '';
    PLAN.forEach((p, k) => {
      const ls = LUES.filter(l => l.partie === k), d0 = (k * 60 - 120 + 2.2) * Math.PI / 180, da = 55.6 * Math.PI / 180 / ls.length;
      ls.forEach((l, i) => {
        const a = d0 + i * da + .012, b = d0 + (i + 1) * da - .012, m = (a + b) / 2;
        const ok = s.has(l.id);
        o += `<path style="--v:${p.c}" class="${ok ? 'lu' : ''}${l.id === neuf ? ' neuf' : ''}${dans.has(l.id) ? '' : ' hors'}" d="M${pt(40, a)}L${pt(80, a)}Q${pt(94, a + (m - a) * .3)} ${pt(99, m)}Q${pt(94, b - (m - a) * .3)} ${pt(80, b)}L${pt(40, b)}Q${pt(37, m)} ${pt(40, a)}Z"><title>${l[lang][0]}</title></path>`;
      });
    });
    const n = [...dans].filter(id => s.has(id)).length;
    return `<svg class="prog" viewBox="-104 -104 208 208" role="img" aria-label="${n} / ${dans.size}"><circle r="103" class="pierre"/>${o}<circle r="33" class="coeur"/><text y="4">${Math.round(n / dans.size * 100)}<tspan>%</tspan></text></svg>`;
  }

  // ---------- Page du plan ----------
  function htmlPlan() {
    const p = t.pages.plan;
    return `<div class="entete"><div class="wrap duo"><div><h1>${p.h1}</h1><p class="lead">${p.lead}</p><div class="suite"></div></div><div class="vitrail"></div></div></div>
<div class="wrap plan"><div class="biblio choix"><fieldset><legend>${p.mode}</legend>${[['court', p.court, LUES.filter(l => l.ess)], ['complet', p.complet, LUES]].map(([v, n, ls]) => `<label><input type="radio" name="parcours" value="${v}"${(garde('parcours') || 'complet') === v ? ' checked' : ''}><span>${n}, ${ls.length} ${p.lectures}, ${duree(ls.reduce((s, l) => s + minutes(l), 0))}</span></label>`).join('')}</fieldset></div>
<aside class="conseils"><h2>${p.conseils}</h2><ul>${p.conseilsTxt.map(c => `<li>${c}</li>`).join('')}</ul></aside>
${PLAN.map((partie, k) => `<section class="partie" style="--v:${partie.c}"><div class="partie-tete"><p class="etape">${p.partie} ${k + 1}</p><h2>${partie[lang][0]}</h2><p>${partie[lang][1]}</p></div><ol>${LUES.filter(l => l.partie === k).map(l => `<li data-l="${l.id}"${l.ess ? ' class="ess"' : ''}><label class="sceau"><input type="checkbox" aria-label="${p.cocher} ${l[lang][0]}"><i aria-hidden="true">${Schemas.logo()}</i></label><a ${versPlan(l)}><b>${l[lang][0]}</b><span>${l[lang][1]}</span><small>${etendue(l.code, l.de, l.a)}, ${minutes(l)} min</small></a></li>`).join('')}</ol></section>`).join('')}
<p class="pied-plan">${p.note} <button class="remise">${p.remise}</button></p></div>`;
  }
  function plan() {
    const p = t.pages.plan, suite = document.querySelector('.suite');
    suite.innerHTML = `<p class="dit"></p><p class="actions"><a class="btn"><span class="couv"><span></span>${fleche}</span></a></p>`;
    const btn = suite.querySelector('.btn');
    function maj(neuf) {
      const s = faits(), ls = parcours(), l = suivante(), court = garde('parcours') === 'court';
      document.querySelector('.plan').classList.toggle('court', court);
      document.querySelector('.vitrail').innerHTML = rosace(neuf);
      document.querySelectorAll('.partie li').forEach(li => { const ok = s.has(li.dataset.l); li.classList.toggle('fait', ok); li.classList.toggle('ici', l?.id === li.dataset.l); li.querySelector('input').checked = ok; });
      document.querySelectorAll('.partie').forEach(e => e.hidden = court && !e.querySelector('.ess'));
      const reste = ls.filter(l => !s.has(l.id)).reduce((s, l) => s + minutes(l), 0), premier = !ls.some(l => s.has(l.id));
      suite.querySelector('.dit').innerHTML = l ? `${p.prochaine} : <b>${l[lang][0]}</b>, ${etendue(l.code, l.de, l.a)}.<br>${p.reste.replace('#', duree(reste))}`.replace(' :', lang === 'fr' ? ' :' : ':') : `<b>${p.bravo}.</b><br>${p.bravoTxt}`;
      btn.querySelector('.couv span').textContent = l ? (premier ? p.commencer : p.continuer) : p.biblio;
      for (const k of Object.keys(btn.dataset)) delete btn.dataset[k];
      const force = new URLSearchParams(location.search).get('lang');
      btn.href = (l ? `lire.html?plan=${l.id}` : 'bible.html?') + (T[force] ? '&lang=' + force : '') + (l ? '' : '#rayons');
      if (l) Object.assign(btn.dataset, infosPlan(l));
    }
    maj();
    document.querySelector('.plan').addEventListener('change', e => {
      if (e.target.name === 'parcours') { garde('parcours', e.target.value); maj(); window.defile?.resize(); return; }
      const id = e.target.closest('li').dataset.l; noter(id, e.target.checked); maj(e.target.checked ? id : null);
    });
    document.querySelector('.remise').onclick = () => { if (confirm(p.sur)) { garde('plan', []); maj(); } };
    addEventListener('pageshow', e => { if (e.persisted) maj(); });
    addEventListener('storage', () => maj());
    document.addEventListener('prerenderingchange', () => maj());
  }

  // ---------- Page de lecture ----------
  const q = new URLSearchParams(location.search), l = LUES.find(l => l.id === q.get('plan'));
  const demande = (q.get('livre') || '').toUpperCase(), code = l ? l.code : LIVRES[demande] ? demande : 'GEN', L = LIVRES[code];
  const de = l ? l.de : 1, a = l ? l.a : L.mots.length;
  const mot = () => code === 'PSA' ? x.psaume : x.chapitre;

  function htmlLire() {
    const court = parcours(), liste = l && !court.includes(l) ? LUES : court, rang = liste.indexOf(l) + 1, nx = l && suivante(l.id), apres = ORDRE[ORDRE.indexOf(code) + 1], long = { EST: 'ESG', DAN: 'DAG' }[code];
    const bouton = (attr, mots) => `<a class="btn" ${attr}><span class="couv">${mots}${fleche}</span></a>`;
    const creux = (attr, mots) => `<a class="btn creux" ${attr}><span class="couv">${mots}</span></a>`;
    const fin = l
      ? `<div class="vitrail"></div><h2>${x.fini}</h2><div class="memo"><h3>${x.retenir}</h3><p>${l[lang][2]}</p></div><p class="actions">${nx && nx !== l ? bouton(versPlan(nx), `${x.prochaine}${lang === 'fr' ? ' ' : ''}: ${nx[lang][0]}`) : ''}${creux('href="plan.html"', x.plan)}</p><p><button class="annuler">${x.annuler}</button></p>`
      : `<h2>${x.fin}</h2><p class="actions">${apres ? bouton(versLivre(apres), `${x.suivant}${lang === 'fr' ? ' ' : ''}: ${nom(apres)}`) : ''}${creux('href="bible.html#rayons"', x.tous)}</p>`;
    return `<div class="entete"><div class="wrap">${l ? `<p class="etape">${x.lecture.replace('#', rang).replace('@', liste.length)}</p>` : ''}<h1>${l ? l[lang][0] : nom(code)}</h1><p class="lead">${l ? l[lang][1] : L[lang][1]}</p><p class="ref">${l ? `${etendue(code, de, a)}, ${minutes(l)} min. <a href="lire.html?livre=${code}">${x.entier}</a>` : nbCh(code) + (long ? `. <a href="lire.html?livre=${long}">${x.long}</a>` : '')}</p><p class="actions reprise" hidden></p></div></div>
<article class="papier" style="--c:${genre(code)[0]}"><div class="texte"><p class="attente">${x.attente}</p></div><p class="source" hidden>${x.source}</p></article>
<section class="fin wrap" hidden>${fin}</section>
<div class="outils" role="toolbar"><i class="jauge" aria-hidden="true"></i><button data-va="-1" aria-label="${x.prec}">‹</button><select aria-label="${x.choisir}">${Array.from({ length: a - de + 1 }, (_, i) => `<option value="${de + i}">${mot()} ${de + i}</option>`).join('')}</select><button data-va="1" aria-label="${x.suiv}">›</button><span></span><button data-taille="-1" aria-label="${x.moins}">A<small>−</small></button><button data-taille="1" aria-label="${x.plus}">A<small>+</small></button></div>`;
  }

  function lire() {
    const texte = document.querySelector('.texte'), fin = document.querySelector('.fin'), choix = document.querySelector('.outils select'), jauge = document.querySelector('.jauge'), haut = document.querySelector('.top');
    document.title = `${l ? l[lang][0] : nom(code)}, Rosace`;
    let taille = Math.min(4, Math.max(-2, +garde('taille') || 0));
    const poser = () => document.body.style.setProperty('--taille', (1.34 + taille * .12).toFixed(2) + 'rem');
    poser();
    const va = (n, net) => { const e = document.getElementById('ch' + n); if (!e) return; const y = e.getBoundingClientRect().top + scrollY - 40; window.defile ? window.defile.scrollTo(y, { immediate: net, duration: 1.1 }) : scrollTo(0, y); };

    async function charger() {
      texte.innerHTML = `<p class="attente">${x.attente}</p>`;
      let chs;
      try { const r = await fetch(`bible/${lang}/${code}.json`); if (!r.ok) throw 0; chs = await r.json(); }
      catch { texte.innerHTML = `<p class="attente">${x.erreur} <button>${x.encore}</button></p>`; texte.querySelector('button').onclick = charger; return; }
      // le numéro du premier verset laisse sa place à la lettrine
      texte.innerHTML = chs.slice(de - 1, a).map((h, i) => `<section class="chap"><h2 id="ch${de + i}">${mot()} ${de + i}</h2>${h.replace(/<p( class=\w+)?><b>1<\/b>/, (_, k) => `<p class="deb${k ? ' ' + k.slice(7) : ''}">`)}</section>`).join('');
      document.querySelector('.source').hidden = fin.hidden = false;
      window.defile?.resize();
      const ch = +q.get('ch'), vu = garde('pos.' + code);
      const vs = /^(\d+)-(\d+)$/.exec(q.get('v') || ''), sec = vs && document.getElementById('ch' + ch)?.parentElement;
      if (sec) {
        // un verset demandé : on va dessus et on le surligne
        const bs = [...sec.querySelectorAll('b')], apres1 = bs.find(b => +b.textContent > +vs[2]);
        const r = new Range(), debut = +vs[1] === 1 ? sec.querySelector('.deb') : bs.find(b => +b.textContent >= +vs[1]);
        if (debut) {
          r.setStartBefore(debut); apres1 ? r.setEndBefore(apres1) : r.setEndAfter(sec.lastElementChild);
          if (window.Highlight) CSS.highlights.set('verset', new Highlight(r));
          requestAnimationFrame(() => { const y = debut.getBoundingClientRect().top + scrollY - innerHeight * .3; window.defile ? window.defile.scrollTo(y, { immediate: true }) : scrollTo(0, y); });
        }
      } else if (ch > 1) requestAnimationFrame(() => va(ch, true));
      else if (!l && vu > 1 && vu <= a) {
        const r = document.querySelector('.reprise');
        r.hidden = false;
        r.innerHTML = `<button class="btn"><span class="couv">${x.reprendre} ${vu}${fleche}</span></button>`;
        r.querySelector('button').onclick = () => va(vu);
      }
      suivre();
      Carnet.pret({ texte, code, lang });
    }

    // où en est la lecture
    let ici = de, attend = 0, yAvant = scrollY;
    function suivre() {
      attend = 0;
      const y = scrollY, r = texte.getBoundingClientRect();
      if (Math.abs(y - yAvant) > 6) { haut.classList.toggle('range', y > yAvant && y > 300); yAvant = y; }
      jauge.style.scale = `${Math.min(1, Math.max(0, (innerHeight * .8 - r.top) / r.height))} 1`;
      let n = de;
      for (const h of texte.querySelectorAll('.chap h2')) { if (h.getBoundingClientRect().top > innerHeight * .45) break; n = +h.id.slice(2); }
      if (n !== ici) { ici = n; choix.value = n; if (!l) garde('pos.' + code, n); }
    }
    addEventListener('scroll', () => { attend ||= requestAnimationFrame(suivre); }, { passive: true });
    choix.value = de;
    choix.onchange = () => va(choix.value, true);
    document.querySelector('.outils').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b?.dataset.va) va(Math.min(a, Math.max(de, ici + +b.dataset.va)));
      if (b?.dataset.taille) { const n = ici; taille = Math.min(4, Math.max(-2, taille + +b.dataset.taille)); garde('taille', taille); poser(); window.defile?.resize(); if (scrollY > 600) va(n, true); }
    });

    // arrivé au bout : la lecture se coche toute seule
    if (l) {
      const vitrail = fin.querySelector('.vitrail'), titre = fin.querySelector('.memo'); let sceau = false;
      vitrail.innerHTML = rosace();
      new IntersectionObserver(es => {
        if (sceau || !es.some(e => e.isIntersecting) || scrollY < 200) return;
        sceau = true;
        const neuf = !faits().has(l.id);
        noter(l.id, true); fin.classList.add('lu'); vitrail.innerHTML = rosace(neuf ? l.id : null);
      }, { threshold: .6 }).observe(titre);
      fin.querySelector('.annuler').onclick = () => { noter(l.id, false); vitrail.innerHTML = rosace(); fin.classList.remove('lu'); };
    }
    charger();
  }
  return { prete, versLivre, htmlPlan, plan, htmlLire, lire, ORDRE };
})();
