// La bulle : on pose une question, une IA répond avec des versets à ouvrir et de vraies aides.
(() => {
  const SERVEUR = 'https://rosace-chat.zero1fi.workers.dev';
  const fr = document.documentElement.lang === 'fr', lang = fr ? 'fr' : 'en', t = T[lang];
  const X = fr ? {
    ouvrir: 'Poser une question', titre: 'Pose ta question', sous: 'Une IA te répond avec la Bible', fermer: 'Fermer', effacer: 'Effacer',
    salut: "Qu'est-ce qui t'amène ?\nTu peux parler de la Bible, de ta foi, ou de ce qui ne va pas en ce moment.",
    note: "C'est une IA, elle peut se tromper. Tes messages passent par Cloudflare et Rosace ne les garde pas. Ne donne pas ton nom.",
    idees: ["J'ai un problème avec l'alcool", "J'ai perdu la foi", 'Comment on prie ?'],
    champ: 'Écris ici', envoyer: 'Envoyer', attente: 'La réponse arrive', lire: 'Lire le passage', aide: 'Parle à quelqu’un',
    grave: "Ce que tu vis a l'air très dur, et tu as bien fait de l'écrire.\n\nJe suis une IA, et là il te faut une vraie personne. Appelle maintenant, ou va près de quelqu'un en qui tu as confiance et dis-lui ces mêmes mots. Si tu as de quoi te faire du mal à côté de toi, éloigne-toi.",
    erreurs: { vite: 'Attends une minute avant ta prochaine question.', assez: "Tu as posé toutes tes questions pour aujourd'hui. Reviens demain.", plein: "L'IA a atteint sa limite du jour. Elle revient demain.", autre: 'Pas de réponse. Vérifie ta connexion et réessaie.' },
    reviens: 'De retour à ', limite: { plein: "L'IA a répondu à toutes les questions possibles aujourd'hui.", assez: "Tu as posé toutes tes questions pour aujourd'hui." },
    secours: 'En attendant, la page <a href="prieres">Prières</a> a des versets et des numéros d’aide.'
  } : {
    ouvrir: 'Ask a question', titre: 'Ask your question', sous: 'An AI answers with the Bible', fermer: 'Close', effacer: 'Clear',
    salut: "What's on your mind?\nYou can ask about the Bible, about faith, or about something you're going through.",
    note: "This is an AI and it can be wrong. Your messages go through Cloudflare and Rosace doesn't keep them. Don't share your name.",
    idees: ['I have a problem with alcohol', "I've lost my faith", 'How do people pray?'],
    champ: 'Write here', envoyer: 'Send', attente: 'An answer is coming', lire: 'Read the passage', aide: 'Talk to someone',
    grave: "What you're going through sounds really hard, and I'm glad you wrote it.\n\nI'm an AI, and right now you need a real person. Call now, or go to someone you trust and tell them these same words. If there's something near you that you could hurt yourself with, move away from it.",
    erreurs: { vite: 'Wait a minute before your next question.', assez: "You've asked all your questions for today. Come back tomorrow.", plein: 'The AI has reached its limit for today. It will be back tomorrow.', autre: 'No answer. Check your connection and try again.' },
    reviens: 'Back at ', limite: { plein: 'The AI has answered all the questions it can today.', assez: "You've asked all your questions for today." },
    secours: 'In the meantime, the <a href="prieres">Prayers</a> page has verses and helplines.'
  };

  // Les numéros sont écrits ici, jamais par l'IA.
  const tel = (n, q) => [n, 'tel:' + n.replace(/\D/g, ''), q], monde = ['findahelpline.com', 'https://findahelpline.com', 'Free helplines, by country'];
  const samhsa = tel('1-800-662-4357', 'Alcohol and drugs, US, free, day and night');
  const AIDES = fr ? {
    suicide: { n: [tel('3114', 'Idées suicidaires, gratuit, jour et nuit'), tel('112', 'Danger immédiat')] },
    alcool: { n: [tel('0 980 980 930', 'Alcool Info Service, anonyme, de 8 h à 2 h')], q: "Si tu bois beaucoup tous les jours, n'arrête pas d'un coup : le sevrage peut être dangereux. Vois d'abord un médecin." },
    drogue: { n: [tel('0 800 23 13 13', 'Drogues Info Service, anonyme et gratuit')], q: "Si tu prends des calmants tous les jours, n'arrête pas d'un coup sans médecin." },
    jeu: { n: [tel('09 74 75 13 13', 'Joueurs Info Service, anonyme, de 8 h à 2 h')] },
    tabac: { n: [tel('3989', 'Tabac Info Service')] },
    harcelement: { n: [tel('3018', "Harcèlement, en ligne ou à l'école")] },
    violence: { n: [tel('119', 'Enfants et ados en danger, jour et nuit'), tel('3919', 'Violences faites aux femmes, jour et nuit'), tel('112', 'Danger immédiat')] },
    sexuelle: { n: [tel('0 800 05 95 95', 'Viols Femmes Informations, gratuit'), tel('119', 'Enfants et ados en danger, jour et nuit')] },
    ecoute: { n: [tel('0 800 235 236', 'Fil Santé Jeunes, 12 à 25 ans, de 9 h à 23 h'), tel('3114', 'Si ça devient trop lourd, jour et nuit')] }
  } : {
    suicide: { n: [tel('988', 'US and Canada, call or text, day and night'), tel('116 123', 'Samaritans, UK and Ireland, day and night'), monde, ['112 / 911', 'tel:112', 'Immediate danger']] },
    alcool: { n: [samhsa, monde], q: "If you drink heavily every day, don't stop all at once: withdrawal can be dangerous. See a doctor first." },
    drogue: { n: [samhsa, monde], q: "If you take sedatives every day, don't stop all at once without a doctor." },
    violence: { n: [monde, ['112 / 911', 'tel:112', 'Immediate danger']] },
    ecoute: { n: [monde] }
  };
  // Mots graves : l'aide s'affiche tout de suite. À la première personne, l'IA ne répond même pas.
  const net = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'");
  const GRAVE = new RegExp([
    "\\b(me |m')(suicid|tuer|pendre|flinguer|buter|ouvrir les veines|scarifi|mutil)", '\\bme (faire du mal|coupe(?!r? (du|les cheveux|les ongles|de))|taillade)',
    "(envie|veux|veut|voudrais|aimerais|vais|prefere|prefererais) (de |d'|me |en )*(mourir|crever|finir avec (tout|la vie|ma vie)|suicid|etre morte?\\b|disparaitre|foutre en l'air)", "\\ben finir( avec (la|ma) vie)?$", 'en finir avec (la|ma) vie',
    '(plus|pas) (envie de|continuer a) vivre', '(veux|peux) (pu|plus) vivre', '(pensees?|idees?|envies?) (suicid|noires)', 'pense (au|souvent au) suicide', 'fin a (ma vie|mes jours)', 'mieux sans moi', "marre de (la vie|vivre)", 'sois mort',
    'kill(ing)? my ?self', '\\bkms\\b', 'end(ing)? (my life|it all)', '(want|wanna|going|ready) (to )?die\\b', 'wish i (was|were) dead', '(hurt|cut|harm)(ing)? myself', 'self.?harm', 'better off (dead|without me)', "don'?t want to (live|be alive|be here)", "\\bi('m| am| feel) suicidal"
  ].join('|'));
  const LOURD = /suicid|scarifi|automutil/;

  const garde = v => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem('rosace.chat')); sessionStorage.setItem('rosace.chat', JSON.stringify(v)); } catch {} return null; };
  let { fil = [], ouvert = false } = garde() || {}, occupe = false, tour = 0, ferme = null, reveil = 0;
  const noter = () => garde({ fil: fil.slice(-30), ouvert });
  const force = new URLSearchParams(location.search).get('lang'), suffixe = T[force] ? '&lang=' + force : '';
  const sur = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const typo = s => { s = s.replace(/(\p{L})'(?=\p{L})/gu, '$1’'); return fr ? s.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ') : s; };
  const paras = s => sur(typo(s)).split(/\n+/).map(p => `<p>${p}</p>`).join('');
  const flamme = '<svg viewBox="0 0 48 48" aria-hidden="true"><path class="b-forme" d="M24 4C12.4 4 3 12 3 22.2c0 5.6 2.9 10.6 7.4 13.9L8.500 45l9.700-5.400c1.900.4 3.800.6 5.800.6 11.600 0 21-8 21-18S35.600 4 24 4Z"/><path class="b-cire" d="M20.500 23h7v10.500h-7z"/><path class="b-feu" d="M24 8.500c3.200 4 4.600 6.400 4.600 8.900a4.600 4.600 0 0 1-9.200 0c0-2.500 1.400-4.900 4.600-8.900Z"/></svg>';

  const bulle = document.createElement('button');
  bulle.className = 'bulle'; bulle.type = 'button';
  bulle.setAttribute('aria-controls', 'chat'); bulle.innerHTML = `${flamme}<span>${X.ouvrir}</span>`;
  const boite = document.createElement('section');
  boite.id = 'chat'; boite.className = 'chat'; boite.hidden = true;
  boite.setAttribute('role', 'dialog'); boite.setAttribute('aria-labelledby', 'chat-titre');
  boite.innerHTML = `<header><div><h2 id="chat-titre">${X.titre}</h2><p>${X.sous}</p></div><button type="button" class="c-vide">${X.effacer}</button><button type="button" class="c-ferme" aria-label="${X.fermer}">×</button></header>
<div class="c-fil" role="log" data-lenis-prevent tabindex="0" aria-label="${X.titre}"></div>
<div class="c-limite" role="status" hidden></div>
<form><textarea rows="1" maxlength="600" placeholder="${X.champ}" aria-label="${X.champ}"></textarea><button aria-label="${X.envoyer}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form>
<p class="c-note">${typo(X.note)}</p>`;
  document.body.append(bulle, boite);
  const $ = s => boite.querySelector(s), zone = $('.c-fil'), champ = $('textarea'), form = $('form');

  // Le vrai texte du verset, pris dans la Bible du site. Une référence qui n'existe pas disparaît.
  const livres = {};
  async function verset([c, ch, a, b]) {
    if (!Object.hasOwn(LIVRES, c)) return null;
    try {
      livres[c] ||= fetch(`textes/${lang}/${c}.json`).then(r => { if (!r.ok) throw 0; return r.json(); });
      const h = (await livres[c])[ch - 1].replace(/<p class=(sp|d)>.*?<\/p>/g, '').replace(/<\/p>|<hr>/g, ' ').replace(/<p[^>]*>/g, '');
      const vs = Object.fromEntries([...h.matchAll(/<b>(\d+)<\/b>([\s\S]*?)(?=<b>|$)/g)].map(m => [m[1], m[2].trim()]));
      const ok = []; for (let i = a; i <= b && vs[i]; i++) ok.push(vs[i]);
      return ok.length ? { c, ch, a, b: a + ok.length - 1, x: ok.join(' ') } : null;
    } catch { delete livres[c]; return null; }
  }
  const nomRef = v => `${v.c === 'PSA' ? t.pages.lire.psaume : LIVRES[v.c][lang][0]} ${v.ch}${fr ? ', ' : ':'}${v.a}${v.b > v.a ? '-' + v.b : ''}`;
  const carte = v => `<a class="c-verset" href="lire?livre=${v.c}&ch=${v.ch}&v=${v.a}-${v.b}${suffixe}"><q>${sur(v.x.replace(/<[^>]+>/g, ''))}</q><b>${nomRef(v)}</b><small>${X.lire}</small></a>`;
  function aides(ids) {
    const vus = new Set(), l = ids.map(i => Object.hasOwn(AIDES, i) ? AIDES[i] : AIDES.ecoute);
    const n = l.flatMap(a => a.n).filter(x => !vus.has(x[0]) && vus.add(x[0]));
    return `<div class="c-aide"><h3>${X.aide}</h3>${l.map(a => a.q ? `<p>${typo(a.q)}</p>` : '').join('')}<ul>${n.map(([k, h, q]) => `<li><a href="${h}"${h[0] === 'h' ? ' target="_blank" rel="noopener"' : ''}>${k}</a><span>${typo(q)}</span></li>`).join('')}</ul></div>`;
  }
  const html = m => m.r === 'moi' ? `<div class="c-moi">${paras(m.t)}</div>`
    : `<div class="c-ia">${m.tot ? aides(m.aide) : ''}${m.t ? paras(m.t) : ''}${(m.vs || []).map(carte).join('')}${!m.tot && m.aide?.length ? aides(m.aide) : ''}${m.erreur ? `<p>${X.secours.replace('"prieres"', '"prieres' + suffixe.replace('&', '?') + '"')}</p>` : ''}</div>`;
  function montrer(m) {
    zone.querySelector('.c-idees')?.remove();
    zone.insertAdjacentHTML('beforeend', html(m));
    const e = zone.lastElementChild;
    e.classList.add('neuf');
    zone.scrollTo({ top: e.offsetTop - 14, behavior: 'smooth' });
  }
  function tout() {
    zone.innerHTML = `<div class="c-ia">${paras(X.salut)}</div>` + (fil.length ? fil.map(html).join('') : `<div class="c-idees">${X.idees.map(i => `<button type="button">${typo(i)}</button>`).join('')}</div>`);
    if (occupe) attendre();
    $('.c-vide').hidden = !fil.length;
    zone.scrollTop = fil.length ? Math.max(0, zone.lastElementChild.offsetTop - 14) : 0;
  }
  const attendre = () => zone.insertAdjacentHTML('beforeend', `<div class="c-ia c-attente" role="status" aria-label="${X.attente}"><i></i><i></i><i></i></div>`);
  const ajouter = m => { fil.push(m); noter(); montrer(m); };

  async function demander(q) {
    q = q.trim();
    if (!q || occupe || ferme) return;
    occupe = true; const moi = ++tour;
    champ.value = ''; taille(); $('.c-vide').hidden = false;
    ajouter({ r: 'moi', t: q });
    const n = net(q), lourd = LOURD.test(n);
    if (GRAVE.test(n)) { occupe = false; ajouter({ r: 'ia', t: X.grave, aide: ['suicide'], tot: true }); return; }
    if (lourd) ajouter({ r: 'ia', t: '', aide: ['suicide'], tot: true });
    attendre();
    if (!lourd) zone.scrollTo({ top: zone.scrollHeight, behavior: 'smooth' });
    let m, d = {};
    try {
      const r = await fetch(SERVEUR, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(40000),
        body: JSON.stringify({ langue: lang, fil: fil.filter(m => m.t && !m.erreur).slice(-7).map(({ r, t }) => ({ r, t: t.slice(0, 800) })) }) });
      d = await r.json();
      m = d.texte ? { r: 'ia', t: d.texte, vs: (await Promise.all((d.versets || []).map(verset))).filter(Boolean), aide: d.aide || [] }
        : { r: 'ia', t: X.erreurs[d.erreur] || X.erreurs.autre, erreur: true };
    } catch { m = { r: 'ia', t: X.erreurs.autre, erreur: true }; }
    const limite = d.ferme || (X.limite[d.erreur] ? d.erreur : null);
    if (limite) verrou(limite, d.retour);
    if (moi !== tour) return; // conversation effacée entre-temps
    zone.querySelector('.c-attente')?.remove();
    occupe = false;
    if (X.limite[d.erreur]) { fil.pop(); champ.value = q; noter(); tout(); } else ajouter(m);
  }

  // Limite du jour atteinte : la bougie s'éteint et la bulle se verrouille jusqu'à la remise à zéro.
  function verrou(raison, retour) {
    ferme = raison || null;
    const dh = new Date(retour), mn = String(dh.getMinutes()).padStart(2, '0'), heure = fr ? `${dh.getHours()} h${mn === '00' ? '' : ' ' + mn}` : dh.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' });
    bulle.classList.toggle('eteinte', !!ferme);
    bulle.querySelector('span').textContent = ferme ? X.reviens + heure : X.ouvrir;
    champ.disabled = form.querySelector('button').disabled = form.hidden = !!ferme;
    const l = $('.c-limite'); l.hidden = !ferme;
    zone.classList.toggle('ferme', !!ferme);
    if (ferme) l.innerHTML = `<p><b>${typo(X.limite[ferme])} ${X.reviens}${heure}.</b></p><p>${X.secours.replace('"prieres"', '"prieres' + suffixe.replace('&', '?') + '"')}</p><p>${AIDES.suicide.n.slice(0, fr ? 1 : 2).map(([k, h, q]) => `<a href="${h}">${k}</a> ${q}`).join('<br>')}</p>`;
    clearTimeout(reveil);
    if (ferme) reveil = setTimeout(etat, Math.max(5000, retour - Date.now() + 3000));
  }
  async function etat() {
    try { const r = await fetch(SERVEUR), d = await r.json(); if (r.ok) verrou(d.ferme, d.retour); } catch {}
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ferme) etat(); });

  const taille = () => { champ.style.height = 'auto'; champ.style.height = Math.max(44, Math.min(130, champ.scrollHeight)) + 'px'; };
  function bascule(oui, doux) {
    ouvert = oui; boite.hidden = !oui; bulle.setAttribute('aria-expanded', oui); document.body.classList.toggle('chat-ouvert', oui); noter();
    if (oui) { tout(); if (doux && matchMedia('(hover:hover)').matches) champ.focus(); } else if (doux) bulle.focus();
  }
  bulle.onclick = () => bascule(!ouvert, true);
  $('.c-ferme').onclick = () => bascule(false, true);
  $('.c-vide').onclick = () => { tour++; occupe = false; fil = []; noter(); tout(); champ.focus(); };
  boite.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); bascule(false, true); } });
  form.onsubmit = e => { e.preventDefault(); demander(champ.value); };
  champ.oninput = taille;
  champ.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); demander(champ.value); } };
  zone.addEventListener('click', e => {
    const idee = e.target.closest('.c-idees button');
    if (idee) demander(idee.textContent);
  });
  etat();
  // sauf sur un écran très large, la conversation se replie au changement de page pour laisser lire
  bascule(ouvert && innerWidth > 1500, false);
})();
