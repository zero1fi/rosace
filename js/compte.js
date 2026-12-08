// Le compte : connexion, carnet chiffré dans le navigateur, synchronisation, favoris.
// Le mot de passe et la phrase secrète ne partent jamais d'ici : le serveur ne reçoit que des preuves et des blocs chiffrés.
Object.assign(T.fr.nav, { parvis: "Le parvis", compte: "Mon compte" });
Object.assign(T.en.nav, { parvis: "The square", compte: "My account" });
T.fr.pages.compte = {
  title: "Mon compte, Rosace", desc: "Retrouve tes marque-pages, tes notes, tes dessins et tes réponses préférées.", h1: "Mon compte", lead: "Ta Bible annotée, au même endroit, sur tous tes appareils.",
  dedans: "Ce que ça ouvre", liste: ["Surligner la Bible en cinq couleurs", "Écrire des notes et coller des post-it", "Dessiner sur les pages", "Poser un marque-page et reprendre où tu en étais", "Garder les réponses et les prières qui t'ont parlé", "Parler avec les autres sur le parvis"],
  onglets: { entrer: "Me connecter", creer: "Créer un compte", phrase: "J'ai perdu mon mot de passe" },
  pseudo: "Pseudo", mdp: "Mot de passe", mdpAide: "10 caractères au moins. Une petite phrase, c'est parfait.", voir: "Voir", cacher: "Cacher", nouveau: "Nouveau mot de passe", actuel: "Mot de passe actuel",
  pseudoAide: "3 à 20 lettres ou chiffres. Pas ton vrai nom.", age: "J'ai 15 ans ou plus, ou mes parents sont d'accord.", une: "Un seul compte par connexion internet.",
  go: "Entrer", suivant: "Continuer", patience: "Un instant…", retrouver: "Retrouver mon compte",
  phraseT: "Ta phrase secrète", phraseTxt: "Ces 12 mots sont le seul moyen de revenir si tu perds ton mot de passe. Personne d'autre ne les a, même pas nous. Note-les sur papier.", copier: "Copier", copie: "Copié", telecharger: "Télécharger", note: "C'est noté",
  verif: "On vérifie", verifTxt: "Recopie ces deux mots de ta phrase.", mot: n => `Mot n° ${n}`, retour: "Revoir la phrase", finir: "Créer mon compte", phraseChamp: "Tes 12 mots, dans l'ordre", fichier: "rosace-phrase-secrete.txt",
  err: { pseudo: "Ce pseudo n'est pas accepté. Essaies-en un autre.", pris: "Ce pseudo est déjà pris.", ip: "Un compte existe déjà sur cette connexion internet. C'est un seul par connexion.", bloque: "Cette connexion est bloquée.", vpn: "Coupe ton VPN pour créer un compte.", robot: "La vérification a échoué. Recommence.", vite: "Trop d'essais. Attends un peu.", faux: "Pseudo ou mot de passe incorrect.", fauxMdp: "Mot de passe incorrect.", phrase: "Cette phrase ne correspond à aucun compte. Vérifie l'ordre des mots.", court: "Ce mot de passe est trop court.", facile: "Ce mot de passe est trop facile à deviner.", age: "Coche la case sur l'âge.", verif: "Ce ne sont pas les bons mots.", reseau: "Impossible de joindre le serveur. Vérifie ta connexion.", plein: "Ton carnet est plein. Efface quelques dessins.", session: "Reconnecte-toi pour continuer.", egal: "Tape ton pseudo pour confirmer." },
  bonjour: "Bonjour", depuis: "Ici depuis le", reprendre: "Reprendre ma lecture", jours: n => n > 1 ? `${n} jours de lecture` : `${n} jour de lecture`, suite: n => n > 1 ? `${n} jours d'affilée` : "", chercher: "Chercher dans mon carnet",
  rayons: { signets: "Marque-pages", surlignes: "Surlignés", notes: "Notes", postits: "Post-it", dessins: "Dessins", coeurs: "Versets aimés", favoris: "Favoris", reglages: "Réglages" },
  vide: { signets: "Aucun marque-page. Dans la Bible, clique sur le ruban pour en poser un.", surlignes: "Rien de surligné. Dans la Bible, sélectionne un passage et choisis une couleur.", notes: "Aucune note. Sélectionne un passage de la Bible, puis « Note ».", postits: "Aucun post-it. Le bouton est à gauche de la page quand tu lis.", dessins: "Aucun dessin. Dans la Bible, clique sur le crayon.", coeurs: "Aucun verset aimé. Sélectionne un passage, puis le cœur.", favoris: "Aucun favori. Le bouton est sous chaque réponse et chaque prière." },
  rien: "Rien ne correspond.", ouvrirBible: "Ouvrir la Bible", ouvrirQ: "Voir les questions", oter: "Supprimer", maNote: "Ma note sur cette page", traits: n => n > 1 ? `${n} traits` : "1 trait",
  sync: "Tout est enregistré.", syncNon: "Pas encore envoyé, on réessaie tout seul.",
  r: { mdp: "Changer de mot de passe", phrase: "Nouvelle phrase secrète", phraseTxt: "L'ancienne ne marchera plus.", export: "Télécharger mon carnet", exportTxt: "Toutes tes notes et tes passages, dans un fichier texte.", sortir: "Me déconnecter", sortirTxt: "Ton carnet sera retiré de cet appareil, il reste dans ton compte.", partout: "Me déconnecter partout", effacer: "Supprimer mon compte", effacerTxt: "Tout est effacé pour de bon : carnet, favoris, messages. Tape ton pseudo et ton mot de passe.", valider: "Valider", fait: "C'est fait.", confirme: "Ton pseudo" },
  secret: "Ce qu'on garde sur toi", secretTxt: ["Ton pseudo. Pas d'e-mail, pas de vrai nom, aucune pub.", "Ton carnet, chiffré : sans ton mot de passe, personne ne peut le lire.", "Une empreinte de ton adresse internet, pour n'avoir qu'un compte par connexion et bloquer les robots.", "Tes messages du parvis, pendant 30 jours. Une IA de Cloudflare les relit avant publication."],
  invite: "Il te faut un compte", inviteTxt: "Pour garder tes notes, tes couleurs et tes favoris. Un pseudo et un mot de passe suffisent.", inviteBtn: "Créer mon compte", plusTard: "Plus tard", garder: "Garder dans mes favoris", garde: "Dans mes favoris", banni: "Tu ne peux plus écrire sur le parvis. Ton carnet reste à toi."
};
T.en.pages.compte = {
  title: "My account, Rosace", desc: "Find your bookmarks, notes, drawings and favourite answers.", h1: "My account", lead: "Your annotated Bible in one place, on all your devices.",
  dedans: "What it opens", liste: ["Highlight the Bible in five colours", "Write notes and stick post-its", "Draw on the pages", "Leave a bookmark and pick up where you stopped", "Keep the answers and prayers that spoke to you", "Talk with others on the square"],
  onglets: { entrer: "Log in", creer: "Create an account", phrase: "I lost my password" },
  pseudo: "Username", mdp: "Password", mdpAide: "At least 10 characters. A short sentence works well.", voir: "Show", cacher: "Hide", nouveau: "New password", actuel: "Current password",
  pseudoAide: "3 to 20 letters or digits. Not your real name.", age: "I'm 15 or older, or my parents agree.", une: "One account per internet connection.",
  go: "Enter", suivant: "Continue", patience: "One moment…", retrouver: "Get my account back",
  phraseT: "Your secret phrase", phraseTxt: "These 12 words are the only way back if you lose your password. Nobody else has them, not even us. Write them on paper.", copier: "Copy", copie: "Copied", telecharger: "Download", note: "Written down",
  verif: "Quick check", verifTxt: "Type these two words from your phrase.", mot: n => `Word ${n}`, retour: "See the phrase again", finir: "Create my account", phraseChamp: "Your 12 words, in order", fichier: "rosace-secret-phrase.txt",
  err: { pseudo: "That username isn't accepted. Try another.", pris: "That username is taken.", ip: "An account already exists on this internet connection. It's one per connection.", bloque: "This connection is blocked.", vpn: "Turn off your VPN to create an account.", robot: "The check failed. Try again.", vite: "Too many tries. Wait a little.", faux: "Wrong username or password.", fauxMdp: "Wrong password.", phrase: "That phrase matches no account. Check the word order.", court: "That password is too short.", facile: "That password is too easy to guess.", age: "Tick the box about your age.", verif: "Those aren't the right words.", reseau: "Can't reach the server. Check your connection.", plein: "Your notebook is full. Delete a few drawings.", session: "Log in again to continue.", egal: "Type your username to confirm." },
  bonjour: "Hello", depuis: "Here since", reprendre: "Resume reading", jours: n => n === 1 ? "1 day of reading" : `${n} days of reading`, suite: n => n > 1 ? `${n} days in a row` : "", chercher: "Search my notebook",
  rayons: { signets: "Bookmarks", surlignes: "Highlights", notes: "Notes", postits: "Post-its", dessins: "Drawings", coeurs: "Loved verses", favoris: "Favourites", reglages: "Settings" },
  vide: { signets: "No bookmark yet. In the Bible, click the ribbon to leave one.", surlignes: "Nothing highlighted yet. In the Bible, select a passage and pick a colour.", notes: "No notes yet. Select a passage in the Bible, then “Note”.", postits: "No post-its yet. The button is to the left of the page as you read.", dessins: "No drawings yet. In the Bible, click the pencil.", coeurs: "No loved verse yet. Select a passage, then the heart.", favoris: "No favourites yet. The button is under every answer and prayer." },
  rien: "Nothing matches.", ouvrirBible: "Open the Bible", ouvrirQ: "See the questions", oter: "Delete", maNote: "My note on this page", traits: n => n > 1 ? `${n} strokes` : "1 stroke",
  sync: "Everything is saved.", syncNon: "Not sent yet, retrying by itself.",
  r: { mdp: "Change password", phrase: "New secret phrase", phraseTxt: "The old one will stop working.", export: "Download my notebook", exportTxt: "All your notes and passages in a text file.", sortir: "Log out", sortirTxt: "Your notebook leaves this device and stays in your account.", partout: "Log out everywhere", effacer: "Delete my account", effacerTxt: "Everything is erased for good: notebook, favourites, messages. Type your username and password.", valider: "Confirm", fait: "Done.", confirme: "Your username" },
  secret: "What we keep about you", secretTxt: ["Your username. No e-mail, no real name, no ads.", "Your notebook, encrypted: without your password nobody can read it.", "A fingerprint of your internet address, to allow one account per connection and block bots.", "Your messages on the square, for 30 days. A Cloudflare AI checks them before they appear."],
  invite: "You need an account", inviteTxt: "To keep your notes, colours and favourites. A username and a password are enough.", inviteBtn: "Create my account", plusTard: "Later", garder: "Keep in my favourites", garde: "In my favourites", banni: "You can no longer write on the square. Your notebook is still yours."
};

const Compte = (() => {
  const chezMoi = ['localhost', '127.0.0.1'].includes(location.hostname);
  const garde = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('rosace.' + k)); if (v === null) localStorage.removeItem('rosace.' + k); else localStorage.setItem('rosace.' + k, JSON.stringify(v)); return true; } catch { return null; } };
  const SERVEUR = (chezMoi && garde('serveur')) || 'https://rosace-comptes.zero1fi.workers.dev/';
  const X = () => T[document.documentElement.lang === 'en' ? 'en' : 'fr'].pages.compte;
  const html = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);

  // ---------- Chiffrement ----------
  const utf = s => new TextEncoder().encode(s), hex = b => [...new Uint8Array(b)].map(o => o.toString(16).padStart(2, '0')).join('');
  const b64 = b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
  const de64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function deriver(secret, sel) {
    const k = await crypto.subtle.importKey('raw', utf(secret), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: utf('rosace ' + sel), iterations: 600000 }, k, 512);
    return { preuve: hex(bits.slice(0, 32)), cle: await aes(bits.slice(32)) };
  }
  const aes = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
  async function fermer(cle, octets) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cle, octets)), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return b64(o); }
  async function ouvrir(cle, s) { const o = de64(s); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: o.subarray(0, 12) }, cle, o.subarray(12)); }
  const parMdp = (pseudo, mdp) => deriver(mdp.normalize('NFC'), 'mdp ' + pseudo.normalize('NFC').trim().toLowerCase());
  const nette = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]+/g, ' ').trim();
  const parPhrase = s => deriver(nette(s), 'phrase');

  // 12 mots tirés parmi 128 : impossible à deviner
  const MOTS = {
    fr: 'agneau aigle amande ancre anneau arbre argile aurore avoine balance barque berger blanc branche brebis brise bronze buisson cabane cadeau calme caverne cendre cerise chemin chene cheval cigale citron cloche colline colombe corail corbeau coton couronne cristal dattes desert douceur dragon dune ecaille echelle eclair ecorce encens epi epice etoile falaise fenetre festin feuille figue flamme fleuve flute fontaine forge foret fougere framboise fronde galet genet givre grain grenade grotte harpe herbe hirondelle hysope ivoire jardin jarre jasmin laine lampe laurier lavande lierre lion lune manteau marbre melon menthe miel montagne moulin murmure myrrhe neige noisette nuage olive ombre orage orange osier paille palmier panier parfum perle phare pierre plaine pluie poisson pont prairie racine raisin rameau riviere rocher roseau rubis sable safran saule sentier source'.split(' '),
    en: 'acorn almond amber anchor apple arrow autumn bamboo barley basket beacon berry birch blossom boat branch bread breeze bridge bronze candle canyon cedar cherry circle cliff clover cloud copper coral cotton crown crystal dawn desert dew dolphin dove dune eagle ember falcon feather fern field fig flame flint flower flute forest fountain garden ginger glacier grain grape harbor harp harvest hazel hill honey horizon island ivory jasmine kettle lamb lantern laurel lemon lily lion maple marble meadow melon mint mirror moon morning mountain myrtle nectar oak ocean olive orange orchard owl palm pearl pebble pepper pine planet prairie quartz quilt rain raven reed ribbon river rose saffron sail salt sand shadow shepherd silver snow sparrow spice spring star stone stream summer sunset thunder timber valley velvet violet wheat willow window winter'.split(' ')
  };
  const phraseNeuve = () => { const l = MOTS[document.documentElement.lang === 'en' ? 'en' : 'fr']; return [...crypto.getRandomValues(new Uint32Array(12))].map(n => l[n % l.length]); };

  // Petit calcul demandé à l'inscription : une seconde pour toi, une éternité pour un robot qui crée mille comptes
  async function calcul(defi, zeros) {
    for (let n = 0; ; n += 400) {
      const hs = await Promise.all(Array.from({ length: 400 }, (_, i) => crypto.subtle.digest('SHA-256', utf(`${defi}:${n + i}`))));
      const i = hs.findIndex(h => { const u = new Uint8Array(h); return !(((u[0] << 8) | u[1]) >>> (16 - zeros)); });
      if (i >= 0) return n + i;
    }
  }

  // ---------- Serveur et session ----------
  let s = garde('session');
  const connecte = () => !!s;
  async function api(nom, d = {}) {
    const jeton = s?.jeton;
    let r, o;
    try {
      r = await fetch(SERVEUR + nom, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(jeton && { Authorization: 'Bearer ' + jeton }) }, body: JSON.stringify(d), signal: AbortSignal.timeout(30000) });
      o = await r.json();
    } catch { throw Object.assign(new Error('reseau'), { code: 'reseau' }); }
    if (!r.ok) {
      if (o.erreur === 'session' && s?.jeton === jeton) { s.fini = 1; garde('session', s); }
      throw Object.assign(new Error(o.erreur), { code: o.erreur });
    }
    return o;
  }
  function entreeFaite(o, brute) {
    // un autre compte était resté sur cet appareil : on n'y mélange rien
    if (garde('qui') !== o.pseudo.toLowerCase()) vider();
    garde('qui', o.pseudo.toLowerCase());
    s = { jeton: o.jeton, pseudo: o.pseudo, role: o.role, cree: o.cree, ban: o.ban, cle: b64(brute), vu: 0 };
    garde('session', s); cles = null;
  }
  async function entrer(pseudo, mdp) {
    const k = await parMdp(pseudo, mdp), o = await api('entrer', { pseudo, preuve: k.preuve });
    entreeFaite(o, await ouvrir(k.cle, o.env));
    await synchro();
  }
  async function creer(pseudo, mdp, mots, site) {
    const l = await api('libre', { pseudo }), brute = crypto.getRandomValues(new Uint8Array(32));
    const [k, f, n] = await Promise.all([parMdp(pseudo, mdp), parPhrase(mots.join(' ')), calcul(l.defi, l.zeros)]);
    const o = await api('creer', { pseudo, preuve: k.preuve, phrase: f.preuve, envMdp: await fermer(k.cle, brute), envPhrase: await fermer(f.cle, brute), defi: l.defi, n, age: true, site });
    entreeFaite(o, brute);
    synchro();
  }
  async function retrouver(phrase, mdp) {
    const f = await parPhrase(phrase), a = await api('phrase', { phrase: f.preuve }), brute = await ouvrir(f.cle, a.env), k = await parMdp(a.pseudo, mdp);
    entreeFaite(await api('phrase', { phrase: f.preuve, preuve: k.preuve, envMdp: await fermer(k.cle, brute) }), brute);
    await synchro();
  }
  async function changerMdp(ancien, neuf) {
    const [a, k] = await Promise.all([parMdp(s.pseudo, ancien), parMdp(s.pseudo, neuf)]);
    s.jeton = (await api('motdepasse', { ancienne: a.preuve, preuve: k.preuve, envMdp: await fermer(k.cle, de64(s.cle)) })).jeton; garde('session', s);
  }
  async function changerPhrase(mdp, mots) {
    const [a, f] = await Promise.all([parMdp(s.pseudo, mdp), parPhrase(mots.join(' '))]);
    s.jeton = (await api('motdepasse', { ancienne: a.preuve, phrase: f.preuve, envPhrase: await fermer(f.cle, de64(s.cle)) })).jeton; garde('session', s);
  }
  async function effacer(mdp) { await api('effacer', { ancienne: (await parMdp(s.pseudo, mdp)).preuve }); partir(); }
  async function sortir(partout) { try { await synchro(); } catch {} try { await api('sortir', { partout }); } catch {} partir(); }
  function partir() { vider(); PERSO().forEach(k => garde(k, null)); garde('qui', null); garde('session', null); s = null; cles = null; }
  function vider() { Object.keys(localStorage).filter(k => k.startsWith('rosace.d.')).forEach(k => localStorage.removeItem(k)); }

  // ---------- Le carnet ----------
  const doc = k => garde('d.' + k)?.v;
  const docs = () => Object.keys(localStorage).filter(k => k.startsWith('rosace.d.')).map(k => [k.slice(9), doc(k.slice(9))]);
  let attente = 0;
  function poser(k, v) {
    if (!s) return false;
    if (!garde('d.' + k, { v, m: Date.now(), s: 1 })) { bulle(X().err.plein); return false; }
    clearTimeout(attente); attente = setTimeout(() => synchro().catch(() => {}), 1500);
    return true;
  }
  const sales = () => Object.keys(localStorage).filter(k => k.startsWith('rosace.d.') && garde(k.slice(7))?.s).map(k => k.slice(9));

  // ce que le site gardait déjà sur l'appareil (plan de lecture, Carême…) suit le compte
  const PERSO = () => Object.keys(localStorage).map(k => k.slice(7)).filter((k, i) => Object.keys(localStorage)[i].startsWith('rosace.') && /^(plan|parcours|careme|pos\.\w+)$/.test(k));
  const photo = () => Object.fromEntries(PERSO().sort().map(k => [k, garde(k)]));
  const trier = o => JSON.stringify(Object.entries(o || {}).sort());
  function poserPerso() { const p = photo(); if (trier(p) !== trier(doc('perso'))) garde('d.perso', { v: p, m: Date.now(), s: 1 }); }
  function reprendrePerso(v, premier) {
    for (const [k, x] of Object.entries(v)) {
      if (!/^(plan|parcours|careme|pos\.\w+)$/.test(k)) continue;
      garde(k, premier && k === 'plan' ? [...new Set([...(garde('plan') || []), ...x])] : x);
    }
  }

  let cles = null;
  async function trousseau() { const b = de64(s.cle); return cles ||= { aes: await aes(b), nom: await crypto.subtle.importKey('raw', b, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']) }; }
  let encours = null, encoreUne = false;
  function synchro() {
    if (!s || s.fini) return Promise.resolve();
    if (encours) { encoreUne = true; return encours; }
    return encours = faire().finally(() => { encours = null; document.dispatchEvent(new Event('rosace:sync')); if (encoreUne) { encoreUne = false; synchro().catch(() => {}); } });
  }
  async function faire() {
    const t = await trousseau(), premier = !s.vu;
    if (!premier) poserPerso();
    // recevoir
    const r = await api('prendre', { depuis: Math.max(0, s.vu - 15000) });
    let change = false, vu = s.vu;
    for (const x of r.docs) {
      vu = Math.max(vu, x.maj);
      let d;
      try { d = JSON.parse(new TextDecoder().decode(await ouvrir(t.aes, x.contenu))); } catch { continue; }
      const ici = garde('d.' + d.k);
      if (ici && ici.m >= d.m) continue;
      garde('d.' + d.k, { v: d.v, m: d.m }); change = true;
      if (d.k === 'perso') { reprendrePerso(d.v, premier); dispatchEvent(new Event('storage')); }
    }
    if (!s) return;
    Object.assign(s, { vu: vu || 1, pseudo: r.pseudo, role: r.role, ban: r.ban, cree: r.cree }); garde('session', s);
    if (premier) poserPerso();
    if (change) document.dispatchEvent(new Event('rosace:docs'));
    // envoyer, par petits paquets
    for (let reste = sales(); reste.length;) {
      const lot = [], partis = []; let poids = 0;
      while (reste.length && lot.length < 20 && poids < 1e6) {
        const k = reste.shift(), x = garde('d.' + k);
        const contenu = await fermer(t.aes, utf(JSON.stringify({ k, v: x.v, m: x.m })));
        if (contenu.length > 290000) { bulle(X().err.plein); continue; }
        poids += contenu.length; partis.push([k, x.m]);
        lot.push({ cle: hex(await crypto.subtle.sign('HMAC', t.nom, utf(k))).slice(0, 32), contenu });
      }
      if (!lot.length) break;
      try { await api('poser', { docs: lot }); } catch (e) { if (e.code === 'plein') bulle(X().err.plein); throw e; }
      for (const [k, m] of partis) { const x = garde('d.' + k); if (x?.m === m) { delete x.s; garde('d.' + k, x); } }
    }
  }

  // ---------- Petits morceaux communs ----------
  let finBulle = 0;
  function bulle(m) {
    let e = document.querySelector('.souffle');
    if (!e) { e = document.createElement('p'); e.className = 'souffle'; e.setAttribute('role', 'status'); document.body.append(e); }
    e.textContent = m; e.classList.add('la'); clearTimeout(finBulle); finBulle = setTimeout(() => e.classList.remove('la'), 3200);
  }
  const lien = (u, plus) => { const f = new URLSearchParams(location.search).get('lang'); return u + (T[f] && !/[?&]lang=/.test(u) ? (u.includes('?') ? '&' : '?') + 'lang=' + f : '') + (plus || ''); };
  function invite() {
    const x = X(), d = document.createElement('dialog');
    d.className = 'billet';
    d.innerHTML = `<h2>${x.invite}</h2><p>${x.inviteTxt}</p><p class="billet-pied"><a class="plein" href="${lien('compte.html')}">${x.inviteBtn}</a><button type="button">${x.plusTard}</button></p>`;
    d.querySelector('button').onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); };
    d.onclose = () => d.remove();
    document.body.append(d); d.showModal();
  }
  // Favoris : tout bouton data-fav="q:guerre"
  function peindreFavoris() {
    const f = s ? doc('favoris') || {} : {};
    document.querySelectorAll('[data-fav]').forEach(b => { const oui = !!f[b.dataset.fav]; b.setAttribute('aria-pressed', oui); b.lastChild.textContent = oui ? X().garde : X().garder; });
  }
  const boutonFav = (id, nom, href, x) => `<p class="garder"><button type="button" aria-pressed="false" data-fav="${html(id)}" data-nom="${html(nom)}" data-href="${html(href)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v18l-5-4-5 4z"/></svg><span>${x.garder}</span></button></p>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-fav]');
    if (!b) return;
    if (!s) return invite();
    const f = { ...doc('favoris') }, id = b.dataset.fav;
    if (f[id]) delete f[id]; else f[id] = { n: b.dataset.nom, h: b.dataset.href, l: document.documentElement.lang, d: Date.now() };
    poser('favoris', f); peindreFavoris();
  });
  document.addEventListener('rosace:docs', peindreFavoris);
  addEventListener('storage', e => {
    if (e.key === 'rosace.session') { s = garde('session'); cles = null; }
    if (e.key?.startsWith('rosace.d.')) document.dispatchEvent(new Event('rosace:docs'));
  });

  function demarrer() {
    peindreFavoris();
    const va = () => { synchro().catch(() => {}); };
    const go = () => { va(); setInterval(() => { if (!document.hidden && s) va(); }, 120000); };
    document.prerendering ? document.addEventListener('prerenderingchange', go, { once: true }) : go();
    document.addEventListener('visibilitychange', va);
    addEventListener('online', va);
  }
  return { X, html, connecte, session: () => s, entrer, creer, retrouver, changerMdp, changerPhrase, effacer, sortir, phraseNeuve, nette, libre: pseudo => api('libre', { pseudo }), doc, docs, poser, sales, synchro, bulle, invite, lien, boutonFav, demarrer, SERVEUR };
})();
