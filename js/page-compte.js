// La page Mon compte : la porte d'entrée, puis le carnet.
const PageCompte = {
  html(t) {
    const p = t.pages.compte;
    return `<div class="entete petite"><div class="wrap"><h1>${p.h1}</h1><p class="lead">${p.lead}</p></div></div><div class="wrap moncompte"></div>`;
  },
  go(t, lang) {
    const x = t.pages.compte, h = Compte.html, zone = document.querySelector('.moncompte'), $ = q => zone.querySelector(q);
    const titre = document.querySelector('.entete h1'), sous = document.querySelector('.entete .lead');
    const taille = () => window.defile?.resize();
    const haut = () => { const y = Math.max(0, zone.getBoundingClientRect().top + scrollY - 150); if (scrollY > y) window.defile ? window.defile.scrollTo(y, { immediate: true }) : scrollTo(0, y); };
    const champ = (id, nom, type, aide, plus = '') => `<div class="champ"><label for="c-${id}">${nom}</label><span class="saisie"><input id="c-${id}" name="${id}" type="${type}" required ${plus}>${type === 'password' ? `<button type="button" class="oeil" aria-pressed="false">${x.voir}</button>` : ''}</span>${aide ? `<small>${aide}</small>` : ''}</div>`;
    const mdpBon = (m, pseudo) => m.length < 10 ? 'court' : new Set(m).size < 5 || (pseudo && m.toLowerCase() === pseudo.toLowerCase()) || /^(?:0?1?23456789\d*|azertyuiop|qwertyuiop|motdepasse\d*|password\d*)$/i.test(m) ? 'facile' : '';
    const dire = (f, code) => { const e = f.querySelector('.erreur'); e.textContent = code ? x.err[code] || x.err.reseau : ''; taille(); };
    // envoi d'un formulaire : bouton en attente, erreur affichée
    const envoi = (f, faire) => {
      f.querySelectorAll('.oeil').forEach(b => { b.onclick = () => { const i = b.previousElementSibling, v = i.type === 'password'; i.type = v ? 'text' : 'password'; b.textContent = v ? x.cacher : x.voir; b.setAttribute('aria-pressed', v); }; });
      f.onsubmit = async e => {
        e.preventDefault();
        const b = f.querySelector('[type=submit]'), mot = b.textContent;
        if (b.disabled) return;
        b.disabled = true; b.textContent = x.patience; dire(f);
        try { await faire(Object.fromEntries(new FormData(f))); } catch (er) { dire(f, er.code || (console.error(er), 'reseau')); }
        b.disabled = false; b.textContent = mot;
      };
    };
    const stop = code => { throw Object.assign(new Error(code), { code }); };

    // ---------- La porte ----------
    const provisoire = {};
    function porte(onglet = 'entrer') {
      titre.textContent = x.h1; sous.textContent = x.lead;
      zone.innerHTML = `<div class="porte"><section class="feuille-compte"><div class="choix-porte">${['entrer', 'creer'].map(k => `<button type="button" data-o="${k}" aria-pressed="${k === onglet}">${x.onglets[k]}</button>`).join('')}</div><form novalidate></form></section><aside class="dedans"><h2>${x.dedans}</h2><ul>${x.liste.map(l => `<li>${l}</li>`).join('')}</ul></aside></div>${secret()}`;
      const f = $('form'), err = '<p class="erreur" role="alert"></p>';
      zone.querySelectorAll('[data-o]').forEach(b => { b.onclick = () => porte(b.dataset.o); });
      if (onglet === 'entrer') {
        f.innerHTML = champ('pseudo', x.pseudo, 'text', '', 'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20"') + champ('mdp', x.mdp, 'password', '', 'autocomplete="current-password"') + `${err}<button type="submit" class="plein">${x.go}</button><button type="button" class="perdu">${x.onglets.phrase}</button>`;
        $('.perdu').onclick = () => porte('phrase');
        const deja = Compte.session();
        if (deja?.fini) { f.pseudo.value = deja.pseudo; dire(f, 'session'); }
        envoi(f, async d => { if (!d.pseudo || !d.mdp) stop('faux'); await Compte.entrer(d.pseudo.trim(), d.mdp); suite(); });
      } else if (onglet === 'creer') {
        f.innerHTML = champ('pseudo', x.pseudo, 'text', x.pseudoAide, 'autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20"') + champ('mdp', x.mdp, 'password', x.mdpAide, 'autocomplete="new-password"') + `<p class="miel" aria-hidden="true"><input name="site" tabindex="-1" autocomplete="off"></p><label class="case"><input type="checkbox" name="age"><span>${x.age}</span></label>${err}<button type="submit" class="plein">${x.suivant}</button><small class="une">${x.une}</small>`;
        if (provisoire.pseudo) f.pseudo.value = provisoire.pseudo;
        envoi(f, async d => {
          const m = mdpBon(d.mdp, d.pseudo); if (m) stop(m);
          if (!d.age) stop('age');
          await Compte.libre(d.pseudo.trim());
          Object.assign(provisoire, { pseudo: d.pseudo.trim(), mdp: d.mdp, site: d.site, mots: Compte.phraseNeuve() });
          phrase(provisoire.mots, async () => { await Compte.creer(provisoire.pseudo, provisoire.mdp, provisoire.mots, provisoire.site); delete provisoire.mdp; delete provisoire.mots; suite(); }, x.finir);
        });
      } else {
        f.innerHTML = `<div class="champ"><label for="c-phrase">${x.phraseChamp}</label><textarea id="c-phrase" name="phrase" rows="3" autocapitalize="none" spellcheck="false" autocomplete="off"></textarea></div>` + champ('mdp', x.nouveau, 'password', x.mdpAide, 'autocomplete="new-password"') + `${err}<button type="submit" class="plein">${x.retrouver}</button>`;
        envoi(f, async d => { if (Compte.nette(d.phrase).split(' ').length !== 12) stop('phrase'); const m = mdpBon(d.mdp); if (m) stop(m); await Compte.retrouver(d.phrase, d.mdp); suite(); });
      }
      taille();
    }
    const secret = () => `<details class="secret"><summary>${x.secret}</summary><ul>${x.secretTxt.map(l => `<li>${l}</li>`).join('')}</ul></details>`;

    // Les 12 mots, puis deux à recopier
    function phrase(mots, faire, bouton) {
      zone.innerHTML = `<section class="feuille-compte large"><h2>${x.phraseT}</h2><p>${x.phraseTxt}</p><ol class="douze">${mots.map(m => `<li>${m}</li>`).join('')}</ol><p class="rangee"><button type="button" class="copie">${x.copier}</button><button type="button" class="fichier">${x.telecharger}</button></p><button type="button" class="plein">${x.note}</button></section>`;
      $('.copie').onclick = async e => { try { await navigator.clipboard.writeText(mots.join(' ')); e.target.textContent = x.copie; } catch {} };
      $('.fichier').onclick = () => fichier(x.fichier, `Rosace\n${x.phraseT}\n\n${mots.map((m, i) => `${i + 1}. ${m}`).join('\n')}\n`);
      $('.plein').onclick = () => {
        const a = crypto.getRandomValues(new Uint8Array(2)), i = a[0] % 6, j = 6 + a[1] % 6;
        zone.innerHTML = `<section class="feuille-compte"><h2>${x.verif}</h2><p>${x.verifTxt}</p><form novalidate>${[i, j].map(n => champ('m' + n, x.mot(n + 1), 'text', '', 'autocomplete="off" autocapitalize="none" spellcheck="false"')).join('')}<p class="erreur" role="alert"></p><button type="submit" class="plein">${bouton}</button><button type="button" class="perdu">${x.retour}</button></form></section>`;
        $('.perdu').onclick = () => phrase(mots, faire, bouton);
        envoi($('form'), async d => { if (Compte.nette(d['m' + i]) !== mots[i] || Compte.nette(d['m' + j]) !== mots[j]) stop('verif'); await faire(); });
        $('input').focus(); taille();
      };
      haut(); taille();
    }
    const fichier = (nom, texte) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texte], { type: 'text/plain;charset=utf-8' })); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
    // d'où l'on venait (page de lecture, parvis)
    function suite() { const r = new URLSearchParams(location.search).get('retour'); if (r === 'parvis') location.href = Compte.lien('parvis.html'); else { carnet(); haut(); } }

    // ---------- Le carnet ----------
    const jour = d => new Date(d).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
    const nom = (c, l = lang) => c === 'PSA' ? T[l].pages.lire.psaume : LIVRES[c]?.[l][0] || c;
    const ref = (c, ch, v, l) => `${nom(c, l)} ${ch}${v ? (l === 'fr' ? ', ' : ':') + v : ''}`;
    const vers = (c, ch, v, l) => Compte.lien(`lire.html?livre=${c}&ch=${ch}${v ? `&v=${v}-${v}` : ''}${l !== lang ? '&lang=' + l : ''}`);
    let rayon = 'signets', cherche = '';
    const R = ['signets', 'surlignes', 'notes', 'postits', 'dessins', 'coeurs', 'favoris'];

    function ramasser() {
      const o = Object.fromEntries(R.map(k => [k, []]));
      (Compte.doc('signets') || []).forEach(s => o.signets.push({ t: ref(s.c, s.ch, s.v, s.l), h: vers(s.c, s.ch, s.v, s.l), m: s.x, d: s.d, oter: () => Compte.poser('signets', (Compte.doc('signets') || []).filter(y => y.d !== s.d)) }));
      for (const [k, d] of Compte.docs()) {
        const m = /^ch:(\w\w):(\w+):(\d+)$/.exec(k);
        if (!m || !d) continue;
        const [, l, c, ch] = m, enlever = (quoi, id) => () => { const y = structuredClone(Compte.doc(k)); y[quoi] = quoi === 'd' ? [] : y[quoi].filter(z => z.id !== id); Compte.poser(k, y); };
        const changer = (id, fn) => () => { const y = structuredClone(Compte.doc(k)), z = y.s.find(z => z.id === id); fn(z); if (!z.c && !z.n && !z.f) y.s = y.s.filter(w => w !== z); Compte.poser(k, y); };
        for (const s of d.s || []) {
          const base = { t: ref(c, ch, s.v, l), h: vers(c, ch, s.v, l), m: s.x, d: s.d };
          if (s.c) o.surlignes.push({ ...base, c: s.c, oter: changer(s.id, z => { delete z.c; }) });
          if (s.n) o.notes.push({ ...base, n: s.n, oter: changer(s.id, z => { delete z.n; }) });
          if (s.f) o.coeurs.push({ ...base, oter: changer(s.id, z => { delete z.f; }) });
        }
        for (const p of d.p || []) o.postits.push({ t: ref(c, ch, p.v, l), h: vers(c, ch, p.v, l), p: p.c, n: p.m, d: p.d, oter: enlever('p', p.id) });
        if (d.d?.length) o.dessins.push({ t: ref(c, ch, '', l), h: vers(c, ch, '', l), s: d.d, d: d.dd || 0, oter: enlever('d') });
      }
      for (const [id, f] of Object.entries(Compte.doc('favoris') || {})) o.favoris.push({ t: f.n, h: Compte.lien(f.h), d: f.d, n: f.note, fav: id, oter: () => { const y = { ...Compte.doc('favoris') }; delete y[id]; Compte.poser('favoris', y); } });
      R.forEach(k => o[k].sort((a, b) => b.d - a.d));
      return o;
    }
    // un aperçu du dessin
    function vignette(ds) {
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      const traits = ds.slice(0, 200).map(s => { let d = ''; for (let i = 0; i < s.p.length; i += 2) { const X = s.p[i] * .62, Y = s.p[i + 1] * .214 + s.k * 130; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); d += (i ? 'L' : 'M') + X.toFixed(0) + ' ' + Y.toFixed(0); } return `<path d="${d}" stroke="${/^#[0-9a-f]{6}$/i.test(s.c) ? s.c : '#333'}" stroke-width="${+s.w || 3}"${s.f ? ' opacity=".4"' : ''}/>`; }).join('');
      return `<svg class="vignette" viewBox="${x0 - 12} ${y0 - 12} ${x1 - x0 + 24} ${y1 - y0 + 24}" aria-hidden="true">${traits}</svg>`;
    }
    const coupe = (m, n = 260) => m?.length > n ? m.slice(0, n).replace(/\s\S*$/, '') + '…' : m || '';
    const COUL = { 1: '#f3cf5b', 2: '#a9d48a', 3: '#92c5ea', 4: '#f2a8c2', 5: '#c8ade8' };

    function carnet() {
      const s = Compte.session();
      titre.textContent = `${x.bonjour}, ${s.pseudo}`;
      sous.textContent = s.cree ? `${x.depuis} ${jour(s.cree)}.` : x.lead;
      const js = Object.keys(Compte.doc('jours') || {}).sort(), set = new Set(js), cle = d => new Date(d - new Date(d).getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
      let serie = 0; for (let d = Date.now() - (set.has(cle(Date.now())) ? 0 : 864e5); set.has(cle(d)); d -= 864e5) serie++;
      const dernier = (Compte.doc('signets') || []).toSorted((a, b) => b.d - a.d)[0];
      zone.innerHTML = `<div class="accueil-compte"><div class="reprise-compte">${dernier ? `<a class="btn" href="${vers(dernier.c, dernier.ch, dernier.v, dernier.l)}"><span class="couv">${x.reprendre}</span></a><p>${h(ref(dernier.c, dernier.ch, dernier.v, dernier.l))}</p>` : `<a class="btn" href="${Compte.lien('bible.html')}#rayons"><span class="couv">${x.ouvrirBible}</span></a>`}${s.ban ? `<p class="alerte">${x.banni}</p>` : ''}</div><div class="jours"><p><b>${js.length ? x.jours(js.length) : ''}</b>${x.suite(serie) ? `<br>${x.suite(serie)}` : ''}</p><div aria-hidden="true">${Array.from({ length: 70 }, (_, i) => { const k = cle(Date.now() - (69 - i) * 864e5); return `<i${set.has(k) ? ' class="oui"' : ''}></i>`; }).join('')}</div></div></div>
<div class="carnet"><nav class="onglets" aria-label="${x.h1}">${[...R, 'reglages'].map(k => `<button type="button" data-r="${k}"><span>${x.rayons[k]}</span><b></b></button>`).join('')}</nav><section class="page-carnet"><input type="search" class="cherche-carnet" placeholder="${x.chercher}" aria-label="${x.chercher}"><div class="contenu"></div><p class="etat-sync" role="status"></p></section></div>${secret()}`;
      zone.querySelectorAll('[data-r]').forEach(b => { b.onclick = () => { rayon = b.dataset.r; history.replaceState(history.state, '', '#' + rayon); liste(); }; });
      const c = $('.cherche-carnet'); c.value = cherche; c.oninput = () => { cherche = c.value; liste(); };
      liste(); etat();
    }
    function etat() { const e = $('.etat-sync'); if (e) e.textContent = Compte.sales().length ? x.syncNon : x.sync; }
    function liste() {
      const o = ramasser(), zoneL = $('.contenu');
      zone.querySelectorAll('[data-r]').forEach(b => { const k = b.dataset.r; b.setAttribute('aria-current', k === rayon); b.querySelector('b').textContent = o[k]?.length || ''; });
      $('.cherche-carnet').hidden = rayon === 'reglages';
      if (rayon === 'reglages') { reglages(zoneL); return taille(); }
      const q = Compte.nette(cherche), l = o[rayon].filter(i => !q || Compte.nette(`${i.t} ${i.m || ''} ${i.n || ''}`).includes(q));
      zoneL.innerHTML = `<h2>${x.rayons[rayon]}</h2>` + (l.length ? `<ul class="fiches r-${rayon}">${l.map((i, n) => `<li${i.p ? ` class="p${i.p}"` : ''}${i.c ? ` style="--h:${COUL[i.c]}"` : ''}>${i.s ? vignette(i.s) : ''}<a href="${h(i.h)}">${h(i.t)}</a>${i.m ? `<p class="passage${i.c ? ' teinte' : ''}"><span>${h(coupe(i.m))}</span></p>` : ''}${i.fav ? `<textarea rows="1" maxlength="2000" placeholder="${x.maNote}" aria-label="${x.maNote}">${h(i.n || '')}</textarea>` : i.n ? `<p class="mienne">${h(i.n)}</p>` : ''}<p class="pied"><span>${i.s ? x.traits(i.s.length) : i.d ? jour(i.d) : ''}</span><button type="button" data-oter="${n}">${x.oter}</button></p></li>`).join('')}</ul>` : `<p class="vide">${q ? x.rien : x.vide[rayon]}</p>${q ? '' : `<a class="plein" href="${Compte.lien(rayon === 'favoris' ? 'questions.html' : 'bible.html')}${rayon === 'favoris' ? '' : '#rayons'}">${rayon === 'favoris' ? x.ouvrirQ : x.ouvrirBible}</a>`}`);
      zoneL.querySelectorAll('[data-oter]').forEach(b => { b.onclick = () => { l[b.dataset.oter].oter(); liste(); etat(); }; });
      zoneL.querySelectorAll('textarea').forEach((a, n) => { const grand = () => { a.style.height = 'auto'; a.style.height = a.scrollHeight + 2 + 'px'; }; grand(); a.oninput = () => { grand(); const f = { ...Compte.doc('favoris') }; if (f[l[n].fav]) { f[l[n].fav] = { ...f[l[n].fav], note: a.value }; Compte.poser('favoris', f); etat(); } taille(); }; });
      taille();
    }

    function reglages(z) {
      const r = x.r, err = '<p class="erreur" role="alert"></p>', ac = 'autocomplete="current-password"';
      const bloc = (id, t, txt, f) => `<details class="reglage" id="r-${id}"><summary>${t}</summary>${txt ? `<p>${txt}</p>` : ''}${f}</details>`;
      z.innerHTML = `<h2>${x.rayons.reglages}</h2>
${bloc('mdp', r.mdp, '', `<form novalidate>${champ('actuel', x.actuel, 'password', '', ac)}${champ('neuf', x.nouveau, 'password', x.mdpAide, 'autocomplete="new-password"')}${err}<button type="submit" class="plein">${r.valider}</button></form>`)}
${bloc('phrase', r.phrase, r.phraseTxt, `<form novalidate>${champ('actuel2', x.actuel, 'password', '', ac)}${err}<button type="submit" class="plein">${x.suivant}</button></form>`)}
${bloc('export', r.export, r.exportTxt, `<button type="button" class="plein">${x.telecharger}</button>`)}
${bloc('sortir', r.sortir, r.sortirTxt, `<p class="rangee"><button type="button" class="plein">${r.sortir}</button><button type="button" class="partout">${r.partout}</button></p>`)}
${bloc('effacer', r.effacer, r.effacerTxt, `<form novalidate>${champ('confirme', r.confirme, 'text', '', 'autocomplete="off" autocapitalize="none"')}${champ('actuel3', x.mdp, 'password', '', ac)}${err}<button type="submit" class="plein danger">${r.effacer}</button></form>`)}`;
      const g = id => z.querySelector('#r-' + id), faux = e => { throw e.code === 'faux' ? Object.assign(e, { code: 'fauxMdp' }) : e; };
      z.querySelectorAll('details').forEach(d => d.addEventListener('toggle', taille));
      const f1 = g('mdp').querySelector('form');
      envoi(f1, async d => { const m = mdpBon(d.neuf, Compte.session().pseudo); if (m) stop(m); await Compte.changerMdp(d.actuel, d.neuf).catch(faux); f1.reset(); Compte.bulle(r.fait); });
      envoi(g('phrase').querySelector('form'), async d => {
        // on vérifie le mot de passe à la fin, quand la phrase est notée
        const mots = Compte.phraseNeuve(), mdp = d.actuel2;
        if (!mdp) stop('fauxMdp');
        phrase(mots, async () => { await Compte.changerPhrase(mdp, mots).catch(faux); carnet(); Compte.bulle(r.fait); }, r.valider);
      });
      g('export').querySelector('button').onclick = () => {
        const o = ramasser();
        fichier('rosace-carnet.txt', R.filter(k => o[k].length).map(k => `${x.rayons[k].toUpperCase()}\n\n${o[k].map(i => [i.t, i.m && `« ${i.m} »`, i.n].filter(Boolean).join('\n')).join('\n\n')}`).join('\n\n\n') || x.rien);
      };
      const bye = async (b, partout) => { b.disabled = true; b.textContent = x.patience; await Compte.sortir(partout); porte(); haut(); };
      const [b1, b2] = g('sortir').querySelectorAll('button');
      b1.onclick = () => bye(b1, false); b2.onclick = () => bye(b2, true);
      envoi(g('effacer').querySelector('form'), async d => { if (d.confirme.trim().toLowerCase() !== Compte.session().pseudo.toLowerCase()) stop('egal'); await Compte.effacer(d.actuel3).catch(faux); porte(); haut(); Compte.bulle(r.fait); });
    }

    const montrer = () => Compte.connecte() && !Compte.session().fini ? carnet() : porte();
    if ([...R, 'reglages'].includes(location.hash.slice(1))) rayon = location.hash.slice(1);
    montrer();
    document.addEventListener('rosace:docs', () => { if ($('.carnet') && !zone.contains(document.activeElement?.closest?.('form, textarea'))) liste(); });
    document.addEventListener('rosace:sync', () => { if (Compte.session()?.fini && $('.carnet')) porte(); etat(); });
  }
};
