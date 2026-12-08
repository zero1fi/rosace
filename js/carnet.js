// Écrire dans la Bible : surligner, noter, coller, dessiner, marquer sa page.
// Un document par chapitre : s = passages { id, a, b, v, x, c couleur, n note, f cœur }, p = post-it, d = traits de dessin.
const Carnet = (() => {
  const X = {
    fr: { ruban: "Marque-page", postit: "Post-it", dessin: "Dessiner", carnet: "Mon carnet", pose: "Marque-page posé", ote: "Marque-page retiré", note: "Note", coeur: "J'aime", copier: "Copier", copie: "Copié", oter: "Effacer", couleurs: ["Jaune", "Vert", "Bleu", "Rose", "Violet"], ecris: "Écris ici", garder: "Garder", annuler: "Annuler", fini: "Terminé", stylo: "Stylo", feutre: "Surligneur", gomme: "Gomme", main: "Faire défiler", retour: "Annuler le trait", gros: "Épaisseur", encres: ["Noir", "Rouge", "Bleu", "Vert", "Or"], changer: "Changer de couleur", enlever: "Enlever le post-it", aide: "Dessine sur la page", plein: "Cette page est pleine" },
    en: { ruban: "Bookmark", postit: "Post-it", dessin: "Draw", carnet: "My notebook", pose: "Bookmark placed", ote: "Bookmark removed", note: "Note", coeur: "Love", copier: "Copy", copie: "Copied", oter: "Erase", couleurs: ["Yellow", "Green", "Blue", "Pink", "Purple"], ecris: "Write here", garder: "Keep", annuler: "Cancel", fini: "Done", stylo: "Pen", feutre: "Highlighter", gomme: "Eraser", main: "Scroll", retour: "Undo stroke", gros: "Thickness", encres: ["Black", "Red", "Blue", "Green", "Gold"], changer: "Change colour", enlever: "Remove post-it", aide: "Draw on the page", plein: "This page is full" }
  };
  const ENCRES = ['#2a1d10', '#b3262f', '#2458a6', '#2c7a4b', '#c98a1a'];
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const I = { ruban: 'M7 3h10v18l-5-4-5 4z', postit: 'M4 4h16v10l-6 6H4zM20 14h-6v6', dessin: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', carnet: 'M6 3h13v18H6zM6 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2M9 8h7M9 12h7', note: 'M5 4h14v12l-4 4H5zM8 9h8M8 13h5', coeur: 'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z', copier: 'M9 9h11v11H9zM5 15H4V4h11v1', oter: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', stylo: 'M4 20l1-5L16 4l4 4L9 19z', feutre: 'M9 15l-3 5h6l1-2M9 15l8-11 4 3-8 11z', main: 'M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4', gomme: 'M4 15l9-10 7 6-8 9H8zM9 10l7 6', retour: 'M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12', changer: 'M12 4a8 8 0 1 0 0 16c2 0 1-3 3-3h3c4-6-1-13-6-13z', fermer: 'M6 6l12 12M18 6L6 18' };
  const neufId = () => Math.random().toString(36).slice(2, 10);

  let x, texte, papier, code, lang, secs = new Map();
  const cle = ch => `ch:${lang}:${code}:${ch}`;
  const lire = ch => ({ s: [], p: [], d: [], ...(Compte.connecte() && Compte.doc(cle(ch))) });
  function modifier(ch, fn, muet) {
    if (!Compte.connecte()) { Compte.invite(); return false; }
    const d = structuredClone(lire(ch)); fn(d);
    const ok = Compte.poser(cle(ch), d);
    if (!muet) peindre();
    return ok;
  }

  // ---------- Repères dans le texte ----------
  const cache = new WeakMap();
  // les morceaux de texte d'un chapitre, sans titre ni numéros, avec leur verset
  function bouts(sec) {
    if (cache.has(sec)) return cache.get(sec);
    const l = []; let v = 1, n = 0;
    const w = document.createTreeWalker(sec, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, e => e.nodeType === 1 && (e.tagName === 'H2' || e.classList.contains('couche')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
    while (w.nextNode()) {
      const e = w.currentNode;
      if (e.nodeType === 1) { if (e.tagName === 'B') v = parseInt(e.textContent) || v; }
      else if (e.parentNode.tagName !== 'B') { l.push({ e, n, v }); n += e.length; }
    }
    cache.set(sec, l);
    return l;
  }
  function place(sec, e, o) {
    const p = new Range(); p.setStart(e, o);
    let n = 0;
    for (const b of bouts(sec)) {
      if (b.e === e) return b.n + o;
      if (p.comparePoint(b.e, 0) >= 0) return b.n;
      n = b.n + b.e.length;
    }
    return n;
  }
  function zone(sec, a, b) {
    const l = bouts(sec), i = l.findLast(y => y.n <= a), j = l.findLast(y => y.n < b);
    if (!i || !j) return null;
    const r = new Range();
    r.setStart(i.e, Math.min(a - i.n, i.e.length)); r.setEnd(j.e, Math.min(b - j.n, j.e.length));
    return r;
  }
  const verset = (sec, n) => bouts(sec).findLast(y => y.n <= n)?.v || 1;
  const mots = (sec, a, b) => bouts(sec).map(y => y.e.data.slice(Math.max(0, a - y.n), Math.max(0, b - y.n))).filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  function sous(X0, Y0) {
    const c = document.caretPositionFromPoint?.(X0, Y0), r = !c && document.caretRangeFromPoint?.(X0, Y0);
    const e = c ? c.offsetNode : r?.startContainer, o = c ? c.offset : r?.startOffset, sec = (e?.nodeType === 1 ? e : e?.parentElement)?.closest('.chap');
    return sec && texte.contains(sec) ? { sec, ch: +sec.dataset.ch, n: place(sec, e, o) } : null;
  }

  // ---------- Positions qui tiennent quand la page change de taille ----------
  // accrochées à un paragraphe (k), x en part de largeur, y en hauteurs de ligne
  const blocs = sec => [...sec.children].filter(e => !e.classList.contains('couche'));
  const em = () => parseFloat(getComputedStyle(texte).fontSize);
  function ancre(sec, X0, Y0) { const r = sec.getBoundingClientRect(), bs = blocs(sec); let k = 0; bs.forEach((b, i) => { if (b.getBoundingClientRect().top <= Y0) k = i; }); return { k, x: (X0 - r.left) / r.width, y: (Y0 - bs[k].getBoundingClientRect().top) / em() }; }
  const base = (sec, k) => { const bs = blocs(sec); return bs[Math.min(k, bs.length - 1)].getBoundingClientRect().top - sec.getBoundingClientRect().top; };
  function secA(Y0) { let m = null, d = 1e9; for (const s of secs.values()) { const r = s.getBoundingClientRect(), e = Y0 < r.top ? r.top - Y0 : Y0 > r.bottom ? Y0 - r.bottom : 0; if (e < d) { d = e; m = s; } } return m; }

  // ---------- Peinture ----------
  function peindre() {
    if (!texte) return;
    const t = {}; // couleur → zones
    for (const [ch, sec] of secs) {
      const d = lire(ch);
      for (const s of d.s) { const r = zone(sec, s.a, s.b); if (!r) continue; if (s.c) (t['teinte' + s.c] ||= []).push(r); if (s.n) (t.noté ||= []).push(r); }
      couche(ch, sec, d);
    }
    if (window.Highlight) for (const k of ['teinte1', 'teinte2', 'teinte3', 'teinte4', 'teinte5', 'noté']) t[k] ? CSS.highlights.set(k, new Highlight(...t[k])) : CSS.highlights.delete(k);
  }
  function couche(ch, sec, d) {
    let c = sec.querySelector(':scope > .couche');
    const sig = Compte.connecte() ? (Compte.doc('signets') || []).filter(s => s.c === code && s.ch === ch && s.l === lang) : [];
    const marges = d.s.filter(s => s.n || s.f);
    if (!sig.length && !marges.length && !d.p.length && !d.d.length) { c?.remove(); return; }
    if (c?.contains(document.activeElement)) return; // on ne touche pas à ce qu'on est en train d'écrire
    if (!c) { c = document.createElement('div'); c.className = 'couche'; sec.append(c); }
    c.replaceChildren();
    const sr = sec.getBoundingClientRect(), e = em();
    if (d.d.length) { const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); d.d.forEach(s => svg.append(chemin(sec, s, sr.width, e))); c.append(svg); }
    let dernierY = -1e9;
    for (const s of marges.sort((m, n) => m.a - n.a)) {
      const r = zone(sec, s.a, s.b)?.getClientRects()[0];
      if (!r) continue;
      const b = document.createElement('button');
      b.className = 'marge' + (s.f && !s.n ? ' aime' : ''); b.type = 'button'; b.style.top = (dernierY = Math.max(r.top - sr.top, dernierY + 36)) + 'px'; b.innerHTML = ic(s.n ? I.note : I.coeur); b.setAttribute('aria-label', s.n ? x.note : x.coeur);
      b.onclick = ev => { ev.stopPropagation(); s.n ? noter(ch, s) : pince({ ch, sec, a: s.a, b: s.b, id: s.id }, b.getBoundingClientRect()); };
      c.append(b);
    }
    for (const s of sig) {
      const q = bouts(sec).find(y => y.v >= s.v);
      if (!q) continue;
      const r = new Range(); r.setStart(q.e, 0); r.setEnd(q.e, Math.min(1, q.e.length));
      const b = document.createElement('button');
      b.className = 'ruban'; b.type = 'button'; b.style.top = r.getBoundingClientRect().top - sr.top + 'px'; b.setAttribute('aria-label', x.ruban); b.title = x.ruban;
      b.onclick = () => { Compte.poser('signets', (Compte.doc('signets') || []).filter(y => y.d !== s.d)); Compte.bulle(x.ote); peindre(); };
      c.append(b);
    }
    d.p.forEach(p => c.append(postit(ch, sec, p, sr.width, e)));
  }

  // ---------- Marque-page ----------
  function marquer(v0) {
    if (!Compte.connecte()) return Compte.invite();
    let cible = v0;
    if (!cible) { const r = papier.getBoundingClientRect(); for (let y = innerHeight * .3; y < innerHeight * .8 && !cible; y += 24) { const p = sous(r.left + r.width * .5, y); if (p) cible = p; } }
    if (!cible) { const sec = secA(innerHeight * .4); cible = { sec, ch: +sec.dataset.ch, n: 0 }; }
    const v = verset(cible.sec, cible.n), l = Compte.doc('signets') || [], deja = l.find(s => s.c === code && s.ch === cible.ch && s.v === v && s.l === lang);
    const deb = bouts(cible.sec).find(y => y.v === v)?.n || 0;
    Compte.poser('signets', deja ? l.filter(s => s !== deja) : [{ c: code, ch: cible.ch, v, l: lang, d: Date.now(), x: mots(cible.sec, deb, deb + 180) }, ...l].slice(0, 200));
    Compte.bulle(deja ? x.ote : x.pose); peindre();
  }

  // ---------- La pince : ce qui apparaît quand on sélectionne ----------
  let barre, choisi = null;
  function cacher() { if (barre) barre.hidden = true; choisi = null; }
  function pince(o, r) {
    choisi = o;
    const m = o.id && lire(o.ch).s.find(s => s.id === o.id);
    if (!barre) {
      barre = document.createElement('div'); barre.className = 'pince'; barre.setAttribute('role', 'toolbar');
      barre.addEventListener('pointerdown', e => e.preventDefault()); // garde la sélection
      barre.addEventListener('click', e => { const b = e.target.closest('button'); if (b && choisi) agir(b); });
      document.body.append(barre);
    }
    barre.innerHTML = x.couleurs.map((n, i) => `<button type="button" class="t${i + 1}" data-c="${i + 1}" aria-label="${n}" aria-pressed="${m?.c === i + 1}"></button>`).join('') + `<span></span><button type="button" data-f="note" title="${x.note}" aria-label="${x.note}">${ic(I.note)}</button><button type="button" data-f="coeur" aria-pressed="${!!m?.f}" title="${x.coeur}" aria-label="${x.coeur}">${ic(I.coeur)}</button><button type="button" data-f="ruban" title="${x.ruban}" aria-label="${x.ruban}">${ic(I.ruban)}</button><button type="button" data-f="copier" title="${x.copier}" aria-label="${x.copier}">${ic(I.copier)}</button>${m ? `<button type="button" data-f="oter" title="${x.oter}" aria-label="${x.oter}">${ic(I.oter)}</button>` : ''}`;
    barre.hidden = false;
    if (innerWidth <= 760) { barre.style.left = barre.style.top = ''; return; }
    const w = barre.offsetWidth, g = barre.offsetHeight, y = r.top - g - 12;
    barre.style.left = Math.min(innerWidth - w - 30, Math.max(12, r.left + r.width / 2 - w / 2)) + 'px';
    barre.style.top = (y < 12 ? Math.min(innerHeight - g - 12, r.bottom + 12) : y) + 'px';
  }
  function agir(b) {
    const o = choisi, f = b.dataset.f;
    if (f === 'copier') {
      const v = verset(o.sec, o.a), w = verset(o.sec, Math.max(o.a, o.b - 1));
      navigator.clipboard?.writeText(`${mots(o.sec, o.a, o.b)} (${LIVRES[code][lang][0]} ${o.ch}${lang === 'fr' ? ', ' : ':'}${v}${w > v ? '-' + w : ''})`).then(() => Compte.bulle(x.copie)).catch(() => {});
      return cacher();
    }
    if (!Compte.connecte()) { cacher(); return Compte.invite(); }
    if (f === 'ruban') { marquer({ sec: o.sec, ch: o.ch, n: o.a }); getSelection().removeAllRanges(); return cacher(); }
    if (f === 'oter') { modifier(o.ch, d => { d.s = d.s.filter(s => s.id !== o.id); }); return cacher(); }
    let m;
    const ok = modifier(o.ch, d => {
      m = d.s.find(s => o.id ? s.id === o.id : s.a === o.a && s.b === o.b);
      if (!m) { m = { id: neufId(), a: o.a, b: o.b, v: verset(o.sec, o.a), x: mots(o.sec, o.a, o.b).slice(0, 600), d: Date.now() }; d.s.push(m); }
      if (b.dataset.c) {
        const c = +b.dataset.c;
        if (m.c === c) delete m.c; else { m.c = c; d.s = d.s.filter(s => s === m || s.n || s.f || s.a < m.a || s.b > m.b); }
      }
      if (f === 'coeur') m.f ? delete m.f : m.f = 1;
      if (f !== 'note' && !m.c && !m.n && !m.f) d.s = d.s.filter(s => s !== m);
      if (f === 'note' && !o.id) d.s = d.s.filter(s => s !== m || s.c || s.f || s.n);
    }, f === 'note');
    getSelection().removeAllRanges(); cacher();
    if (ok && f === 'note') noter(o.ch, m);
  }

  // ---------- Notes ----------
  function noter(ch, m) {
    const d = document.createElement('dialog');
    d.className = 'billet note';
    d.innerHTML = `<form method="dialog"><h2>${LIVRES[code][lang][0]} ${ch}${lang === 'fr' ? ', ' : ':'}${m.v}</h2><p class="passage">${Compte.html(m.x.length > 160 ? m.x.slice(0, 160) + '…' : m.x)}</p><textarea rows="5" maxlength="4000" placeholder="${x.ecris}" aria-label="${x.note}"></textarea><p class="billet-pied"><button class="plein" value="ok">${x.garder}</button><button value="non">${x.annuler}</button>${m.n ? `<button value="oter">${x.oter}</button>` : ''}</p></form>`;
    const a = d.querySelector('textarea'); a.value = m.n || '';
    d.onclose = () => {
      const v = d.returnValue, n = a.value.trim();
      if (v === 'ok' || v === 'oter') modifier(ch, o => {
        let y = o.s.find(s => s.id === m.id);
        if (!y) { y = { ...m }; o.s.push(y); }
        if (v === 'ok' && n) y.n = n; else delete y.n;
        if (!y.c && !y.n && !y.f) o.s = o.s.filter(s => s !== y);
      });
      d.remove();
    };
    document.body.append(d); d.showModal(); a.focus();
  }

  // ---------- Post-it ----------
  function coller() {
    if (!Compte.connecte()) return Compte.invite();
    const r = papier.getBoundingClientRect(), y = innerHeight * .35, sec = secA(y), ch = +sec.dataset.ch, p = { id: neufId(), c: 1, m: '', d: Date.now() };
    if (lire(ch).p.length >= 40) return Compte.bulle(x.plein);
    const b = sec.getBoundingClientRect(), a = ancre(sec, r.left + r.width * .5 - 85, Math.min(b.bottom - 20, Math.max(b.top + 10, y)));
    const q = sous(r.left + r.width * .5, y);
    Object.assign(p, a, { v: q?.ch === ch ? verset(sec, q.n) : 1 });
    if (modifier(ch, d => { d.p.push(p); })) sec.querySelector(`[data-p="${p.id}"] textarea`)?.focus({ preventScroll: true });
  }
  function postit(ch, sec, p, w, e) {
    const el = document.createElement('div');
    el.className = `postit p${p.c}`; el.dataset.p = p.id;
    el.innerHTML = `<div class="prise"><button type="button" aria-label="${x.changer}" title="${x.changer}">${ic(I.changer)}</button><button type="button" aria-label="${x.enlever}" title="${x.enlever}">${ic(I.fermer)}</button></div><textarea maxlength="600" placeholder="${x.ecris}" aria-label="${x.postit}"></textarea>`;
    const poserA = () => { const m = papier.getBoundingClientRect(), s = sec.getBoundingClientRect(); el.style.left = Math.min(m.right - s.left - 150, Math.max(m.left - s.left - 20, p.x * s.width)) + 'px'; el.style.top = base(sec, p.k) + p.y * em() + 'px'; };
    poserA();
    const a = el.querySelector('textarea'), [coul, fin] = el.querySelectorAll('button'), sauver = () => modifier(ch, d => { d.p = d.p.map(q => q.id === p.id ? { ...p } : q); }, true);
    a.value = p.m;
    const grand = () => { a.style.height = 'auto'; a.style.height = Math.max(74, a.scrollHeight) + 'px'; };
    requestAnimationFrame(grand);
    a.oninput = () => { p.m = a.value; grand(); sauver(); };
    coul.onclick = () => { p.c = p.c % 4 + 1; el.className = `postit p${p.c}`; sauver(); };
    fin.onclick = () => { modifier(ch, d => { d.p = d.p.filter(q => q.id !== p.id); }, true); el.remove(); };
    const prise = el.querySelector('.prise');
    prise.onpointerdown = ev => {
      if (ev.target.closest('button') || ev.button) return;
      ev.preventDefault(); prise.setPointerCapture(ev.pointerId); el.classList.add('tenu');
      const dx = ev.clientX - el.offsetLeft, dy = ev.clientY - el.offsetTop, y0 = scrollY;
      prise.onpointermove = m => { el.style.left = m.clientX - dx + 'px'; el.style.top = m.clientY - dy + scrollY - y0 + 'px'; };
      prise.onpointerup = prise.onpointercancel = () => {
        prise.onpointermove = prise.onpointerup = prise.onpointercancel = null; el.classList.remove('tenu');
        const s = sec.getBoundingClientRect(); Object.assign(p, ancre(sec, s.left + el.offsetLeft, s.top + el.offsetTop)); poserA(); sauver();
      };
    };
    el.onclick = ev => ev.stopPropagation();
    return el;
  }

  // ---------- Dessin ----------
  let mode = false, outil = 'stylo', encre = ENCRES[0], gros = 1, pile = [];
  const points = (sec, s, w, e) => { const y0 = base(sec, s.k), l = []; for (let i = 0; i < s.p.length; i += 2) l.push([s.p[i] / 1000 * w, y0 + s.p[i + 1] / 100 * e]); return l; };
  function trace(l) {
    if (l.length < 3) return `M${l[0][0]} ${l[0][1]}L${l.at(-1)[0] + .1} ${l.at(-1)[1]}`;
    let d = `M${l[0][0].toFixed(1)} ${l[0][1].toFixed(1)}`;
    for (let i = 1; i < l.length - 1; i++) d += `Q${l[i][0].toFixed(1)} ${l[i][1].toFixed(1)} ${((l[i][0] + l[i + 1][0]) / 2).toFixed(1)} ${((l[i][1] + l[i + 1][1]) / 2).toFixed(1)}`;
    return d + `L${l.at(-1)[0].toFixed(1)} ${l.at(-1)[1].toFixed(1)}`;
  }
  function chemin(sec, s, w, e) { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', trace(points(sec, s, w, e))); p.style.stroke = s.c; p.style.strokeWidth = s.w; if (s.f) p.classList.add('feutre'); return p; }
  function calque(sec) {
    let c = sec.querySelector(':scope > .couche'); if (!c) { c = document.createElement('div'); c.className = 'couche'; sec.append(c); }
    let s = c.querySelector('svg'); if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); c.prepend(s); }
    return s;
  }
  function gommer(sec, X0, Y0) {
    const ch = +sec.dataset.ch, r = sec.getBoundingClientRect(), e = em(), d = lire(ch), px = X0 - r.left, py = Y0 - r.top;
    const reste = d.d.filter(s => { const l = points(sec, s, r.width, e); return !l.some(([a, b], i) => { if (Math.hypot(a - px, b - py) < 13) return true; if (!i) return false; const [c, g] = l[i - 1], L = (a - c) ** 2 + (b - g) ** 2, u = L ? Math.max(0, Math.min(1, ((px - c) * (a - c) + (py - g) * (b - g)) / L)) : 0; return Math.hypot(c + u * (a - c) - px, g + u * (b - g) - py) < 13; }); });
    if (reste.length !== d.d.length) modifier(ch, o => { o.d = reste; });
  }
  function dessiner(ev) {
    if (!mode || outil === 'main' || ev.button || ev.target.closest('button, textarea, .postit')) return;
    ev.preventDefault();
    const sec = secA(ev.clientY), ch = +sec.dataset.ch;
    papier.setPointerCapture(ev.pointerId);
    const finir = () => { papier.onpointermove = papier.onpointerup = papier.onpointercancel = null; };
    if (outil === 'gomme') {
      gommer(sec, ev.clientX, ev.clientY);
      papier.onpointermove = m => gommer(secA(m.clientY), m.clientX, m.clientY);
      papier.onpointerup = papier.onpointercancel = finir;
      return;
    }
    if (lire(ch).d.length >= 400) return Compte.bulle(x.plein);
    const r = sec.getBoundingClientRect(), e = em(), a = ancre(sec, ev.clientX, ev.clientY), y0 = base(sec, a.k), s = { k: a.k, c: encre, w: outil === 'feutre' ? 12 + gros * 6 : [2, 4, 8][gros], p: [] };
    if (outil === 'feutre') s.f = 1;
    const l = [], id = ev.pointerId, svg = calque(sec), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.style.stroke = s.c; p.style.strokeWidth = s.w; if (s.f) p.classList.add('feutre'); svg.append(p);
    const ajouter = m => {
      const q = sec.getBoundingClientRect(), n = [m.clientX - q.left, m.clientY - q.top];
      if (l.length && Math.hypot(n[0] - l.at(-1)[0], n[1] - l.at(-1)[1]) < 2.5 || l.length > 1500) return;
      l.push(n); p.setAttribute('d', trace(l));
    };
    ajouter(ev);
    papier.onpointermove = m => { if (m.pointerId === id) ajouter(m); };
    papier.onpointercancel = () => { finir(); p.remove(); };
    papier.onpointerup = m => {
      if (m.pointerId !== id) return;
      finir();
      s.p = l.flatMap(([X1, Y1]) => [Math.round(X1 / r.width * 1000), Math.round((Y1 - y0) / e * 100)]);
      if (modifier(ch, d => { d.d.push(s); d.dd = Date.now(); })) pile.push(ch); else p.remove();
    };
  }
  function modeDessin(oui) {
    if (oui && !Compte.connecte()) return Compte.invite();
    mode = oui; cacher(); getSelection().removeAllRanges();
    document.body.classList.toggle('dessine', oui);
    rail.hidden = oui; palette.hidden = !oui;
    if (oui) { Compte.bulle(x.aide); majPalette(); } else bRail('dessin').focus({ preventScroll: true });
  }
  const majPalette = () => palette.querySelectorAll('button').forEach(b => {
    const d = b.dataset;
    if (d.outil) b.setAttribute('aria-pressed', outil === d.outil);
    if (d.encre) b.setAttribute('aria-pressed', encre === d.encre && outil !== 'gomme');
    if (d.a === 'gros') b.innerHTML = `<i style="--g:${[4, 8, 13][gros]}px"></i>`;
  });

  // ---------- Les boutons ----------
  let rail, palette;
  const bRail = k => rail.querySelector(`[data-a="${k}"]`);
  function boutons() {
    rail = document.createElement('div'); rail.className = 'rail'; rail.setAttribute('role', 'toolbar');
    rail.innerHTML = ['ruban', 'postit', 'dessin', 'carnet'].map(k => `<button type="button" data-a="${k}" aria-label="${x[k]}">${ic(I[k])}<span>${x[k]}</span></button>`).join('');
    rail.onclick = e => {
      const a = e.target.closest('button')?.dataset.a;
      if (a === 'ruban') marquer(); if (a === 'postit') coller(); if (a === 'dessin') modeDessin(true);
      if (a === 'carnet') location.href = Compte.lien('compte.html');
    };
    palette = document.createElement('div'); palette.className = 'palette'; palette.hidden = true; palette.setAttribute('role', 'toolbar');
    palette.innerHTML = ['stylo', 'feutre', 'gomme', 'main'].map(k => `<button type="button" data-outil="${k}" aria-label="${x[k]}" title="${x[k]}">${ic(I[k])}</button>`).join('') + '<span></span>' + ENCRES.map((c, i) => `<button type="button" class="encre" data-encre="${c}" style="--e:${c}" aria-label="${x.encres[i]}" title="${x.encres[i]}"></button>`).join('') + `<span></span><button type="button" data-a="gros" aria-label="${x.gros}" title="${x.gros}"></button><button type="button" data-a="retour" aria-label="${x.retour}" title="${x.retour}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3"/></svg></button><button type="button" class="fini" data-a="fini">${x.fini}</button>`;
    palette.onclick = e => {
      const b = e.target.closest('button')?.dataset;
      if (!b) return;
      if (b.outil) outil = b.outil;
      if (b.encre) { encre = b.encre; if (outil === 'gomme' || outil === 'main') outil = 'stylo'; }
      if (b.a === 'gros') gros = (gros + 1) % 3;
      if (b.a === 'retour') { const ch = pile.pop(); if (ch) modifier(ch, d => { d.d.pop(); }); }
      if (b.a === 'fini') return modeDessin(false);
      majPalette(); document.body.classList.toggle('defiler', outil === 'main');
    };
    document.body.append(rail, palette);
  }

  // Appelé quand le texte est affiché
  let pret0 = false;
  function pret(o) {
    ({ code, lang } = o); x = X[lang]; texte = o.texte; papier = texte.closest('.papier');
    secs = new Map([...texte.querySelectorAll('.chap')].map(s => { const ch = +s.querySelector('h2').id.slice(2); s.dataset.ch = ch; return [ch, s]; }));
    if (!pret0) {
      pret0 = true;
      boutons();
      papier.addEventListener('pointerdown', dessiner);
      // sélection
      let att = 0, appuie = false;
      const voir = () => {
        if (mode || appuie) return;
        const s = getSelection();
        if (s.isCollapsed || !s.rangeCount) { if (choisi && !choisi.id) cacher(); return; }
        const r = s.getRangeAt(0), e = r.startContainer, sec = (e.nodeType === 1 ? e : e.parentElement)?.closest('.chap');
        if (!sec || !texte.contains(sec) || e.parentElement?.closest('.couche')) return;
        const l = bouts(sec), total = l.length ? l.at(-1).n + l.at(-1).e.length : 0;
        let a = place(sec, r.startContainer, r.startOffset), b = sec.contains(r.endContainer) ? place(sec, r.endContainer, r.endOffset) : total;
        const plein = l.map(y => y.e.data).join('');
        while (a < b && /\s/.test(plein[a])) a++; while (b > a && /\s/.test(plein[b - 1])) b--;
        if (b > a) pince({ ch: +sec.dataset.ch, sec, a, b }, r.getBoundingClientRect());
      };
      document.addEventListener('selectionchange', () => { clearTimeout(att); att = setTimeout(voir, 250); });
      document.addEventListener('pointerdown', e => { appuie = e.pointerType === 'mouse'; if (barre && !barre.hidden && !barre.contains(e.target)) cacher(); });
      document.addEventListener('pointerup', () => { appuie = false; clearTimeout(att); att = setTimeout(voir, 30); });
      // toucher un passage déjà marqué
      texte.addEventListener('click', e => {
        if (mode || !getSelection().isCollapsed || e.target.closest('.couche')) return;
        const p = sous(e.clientX, e.clientY);
        if (!p) return;
        const m = lire(p.ch).s.findLast(s => p.n >= s.a && p.n <= s.b);
        const r = m && zone(p.sec, m.a, m.b);
        if (r && [...r.getClientRects()].some(q => e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top - 3 && e.clientY <= q.bottom + 3)) pince({ ...p, a: m.a, b: m.b, id: m.id }, r.getBoundingClientRect());
      });
      addEventListener('keydown', e => { if (e.key === 'Escape') mode ? modeDessin(false) : cacher(); });
      addEventListener('scroll', () => { if (choisi?.id) cacher(); }, { passive: true });
      let taille = 0, large = 0;
      new ResizeObserver(() => { const w = texte.offsetWidth + em() * 1e4; if (w === large) return; large = w; clearTimeout(taille); taille = setTimeout(peindre, 150); }).observe(texte);
      document.addEventListener('rosace:docs', peindre);
      // un jour de lecture compte au bout de 40 secondes
      setTimeout(() => { if (!Compte.connecte() || document.hidden) return; const d = new Date(), k = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), j = Compte.doc('jours') || {}; if (!j[k]) Compte.poser('jours', { ...j, [k]: 1 }); }, 40000);
    }
    peindre();
    document.fonts?.ready.then(peindre);
  }
  return { pret };
})();
