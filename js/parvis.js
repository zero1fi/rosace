// Le parvis : le chat public, relu avant publication.
T.fr.pages.parvis = {
  title: "Le parvis, parler avec d'autres, Rosace", desc: "Un endroit pour parler de foi, poser ses questions et s'entraider, sans insultes.", h1: "Le parvis", lead: "La place devant l'église. On y parle de foi, on y demande de l'aide, on y prie les uns pour les autres.",
  regles: "Les règles", regle: ["On ne se moque pas, on n'insulte pas, on ne force personne à croire.", "Pas de vrai nom, de numéro, de réseau social ni de lien. Ne donne jamais rendez-vous.", "Chaque message est relu par une IA avant d'apparaître. Elle peut se tromper."], peine: "Une insulte : un avertissement, puis des exclusions de plus en plus longues. Haine, menace ou propos sexuel : banni pour toujours, ton adresse aussi.",
  champ: "Écris un message", envoyer: "Envoyer", relit: "Relecture…", entrer: "Connecte-toi pour parler", lire: "Tu peux lire sans compte. Pour écrire, il en faut un.", ici: n => n > 1 ? `${n} personnes ici` : "Tu es seul ici pour l'instant", vide: "Personne n'a encore parlé. À toi de commencer.", coupe: "Connexion perdue, on réessaie…", attente: "Ouverture…", signaler: "Signaler", signale: "Signalé, merci", bas: "Nouveaux messages", moi: "toi",
  non: { long: "Ton message est vide ou trop long.", vite: "Doucement. Attends quelques secondes.", plein: "Le parvis ferme pour aujourd'hui. Il rouvre demain.", session: "Reconnecte-toi pour écrire.", PANNE: "La relecture ne répond pas. Réessaie dans un moment.", CONTACT: "Pas de lien, de numéro ni de réseau social ici. C'est pour te protéger.", GROSSIER: "Pas de gros mots ici, même pour raconter. Reformule et renvoie.", INSULTE: "Message refusé : il blesse quelqu'un. C'est un avertissement.", SPAM: "Message refusé : pub, flood ou provocation. C'est un avertissement." },
  banni: "Tu ne peux plus écrire ici", jusqua: "jusqu'au", toujours: "Cette décision est définitive.", raison: { BAN: "Propos haineux, menaçants ou sexuels.", INSULTE: "Insultes répétées.", SPAM: "Provocations répétées.", admin: "Décision de l'équipe.", robot: "Connexion bloquée." },
  aide: "Ce que tu vis compte.", aideTxt: "Parles-en à quelqu'un de formé, maintenant si tu peux. C'est gratuit et ça reste entre vous.", danger: "Ton message n'a pas été publié : ici, personne n'est formé pour ça, et tu mérites mieux. En danger immédiat, appelle le 15 ou le 112.", num: [["3114", "tel:3114", "Idées suicidaires, jour et nuit"], ["119", "tel:119", "Enfants et ados en danger, jour et nuit"], ["0 800 235 236", "tel:0800235236", "Fil Santé Jeunes, de 9 h à 23 h"]], fermer: "Fermer",
  adm: { t: "Modération", bannis: "Bannis", signales: "Signalés", refus: "Refusés par l'IA", lever: "Lever", oter: "Retirer", bannir: "Bannir", sur: "Bannir cette personne pour toujours ?", rien: "Rien." }
};
T.en.pages.parvis = {
  title: "The square, talk with others, Rosace", desc: "A place to talk about faith, ask questions and help each other, without insults.", h1: "The square", lead: "The square in front of the church. People talk about faith, ask for help and pray for one another.",
  regles: "The rules", regle: ["No mocking, no insults, no forcing anyone to believe.", "No real names, numbers, social accounts or links. Never arrange to meet.", "An AI checks every message before it appears. It can get things wrong."], peine: "An insult: a warning, then longer and longer exclusions. Hate, threats or sexual talk: banned for ever, and your address too.",
  champ: "Write a message", envoyer: "Send", relit: "Checking…", entrer: "Log in to talk", lire: "You can read without an account. To write, you need one.", ici: n => n > 1 ? `${n} people here` : "You're alone here for now", vide: "Nobody has spoken yet. You go first.", coupe: "Connection lost, retrying…", attente: "Opening…", signaler: "Report", signale: "Reported, thanks", bas: "New messages", moi: "you",
  non: { long: "Your message is empty or too long.", vite: "Slow down. Wait a few seconds.", plein: "The square is closed for today. It reopens tomorrow.", session: "Log in again to write.", PANNE: "The check isn't responding. Try again in a moment.", CONTACT: "No links, numbers or social accounts here. It's to protect you.", GROSSIER: "No swear words here, even to tell a story. Rephrase and send again.", INSULTE: "Message refused: it hurts someone. This is a warning.", SPAM: "Message refused: ads, flooding or trolling. This is a warning." },
  banni: "You can no longer write here", jusqua: "until", toujours: "This decision is final.", raison: { BAN: "Hateful, threatening or sexual messages.", INSULTE: "Repeated insults.", SPAM: "Repeated trolling.", admin: "Decision by the team.", robot: "Connection blocked." },
  aide: "What you're going through matters.", aideTxt: "Talk to someone trained, now if you can. It's free and it stays between you.", danger: "Your message wasn't published: nobody here is trained for this, and you deserve better. In immediate danger, call your emergency number.", num: [["988", "tel:988", "US and Canada, call or text, day and night"], ["116 123", "tel:116123", "Samaritans, UK and Ireland, day and night"], ["findahelpline.com", "https://findahelpline.com", "Free helplines, by country"]], fermer: "Close",
  adm: { t: "Moderation", bannis: "Banned", signales: "Reported", refus: "Refused by the AI", lever: "Lift", oter: "Remove", bannir: "Ban", sur: "Ban this person for ever?", rien: "Nothing." }
};

const Parvis = {
  html(t) {
    const p = t.pages.parvis;
    return `<div class="entete petite"><div class="wrap"><h1>${p.h1}</h1><p class="lead">${p.lead}</p></div></div>
<div class="wrap parvis"><section class="place"><p class="ici" role="status">${p.attente}</p><div class="fil" data-lenis-prevent tabindex="0" role="log" aria-label="${p.h1}"></div><button type="button" class="vers-bas" hidden>${p.bas}</button><div class="secours-parvis" role="alert" hidden></div><div class="pied-parvis"></div></section>
<aside class="regles"><h2>${p.regles}</h2><ol>${p.regle.map(r => `<li>${r}</li>`).join('')}</ol><p>${p.peine}</p></aside><section class="moderation" hidden></section></div>`;
  },
  go(t, lang) {
    const p = t.pages.parvis, h = Compte.html, $ = q => document.querySelector('.parvis ' + q), fil = $('.fil'), pied = $('.pied-parvis'), ici = $('.ici'), aide = $('.secours-parvis'), bas = $('.vers-bas');
    const VERRE = ['#a83240', '#c08a2a', '#2f63a8', '#2f7a55', '#237c8c', '#6d4aa0', '#b0562a', '#8a2f4a'];
    const teinte = s => VERRE[[...s].reduce((n, c) => (n * 31 + c.codePointAt(0)) >>> 0, 7) % VERRE.length];
    const heure = le => { const d = new Date(le), m = d.toDateString() === new Date().toDateString(); return d.toLocaleString(lang, m ? { hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); };
    let ws, moi = null, essai = 0, attend = false, minuteur = 0;
    const envoie = o => { if (ws?.readyState === 1) ws.send(JSON.stringify(o)); };

    function message(m) {
      const e = document.createElement('article'), mien = Compte.session()?.pseudo === m.pseudo;
      e.className = 'dit' + (mien ? ' mien' : ''); e.dataset.id = m.id; e.style.setProperty('--v', teinte(m.pseudo));
      e.innerHTML = `<i aria-hidden="true">${h([...m.pseudo][0].toUpperCase())}</i><div><p class="qui"><b>${h(m.pseudo)}</b>${mien ? ` <span>(${p.moi})</span>` : ''} <time>${heure(m.le)}</time></p><p class="mots-dits">${h(m.texte)}</p><p class="gestes">${mien ? '' : `<button type="button" data-g="signaler">${p.signaler}</button>`}<span class="adm"><button type="button" data-g="oter">${p.adm.oter}</button><button type="button" data-g="bannir">${p.adm.bannir}</button></span></p></div>`;
      return e;
    }
    const enBas = () => fil.scrollHeight - fil.scrollTop - fil.clientHeight < 90;
    const descendre = () => { fil.scrollTop = fil.scrollHeight; bas.hidden = true; };
    const vide = () => { const v = fil.querySelector('.vide'); if (fil.querySelector('.dit')) v?.remove(); else if (!v) fil.innerHTML = `<p class="vide">${p.vide}</p>`; };
    bas.onclick = descendre;
    fil.onscroll = () => { if (enBas()) bas.hidden = true; };
    fil.onclick = e => {
      const g = e.target.closest('[data-g]'), id = +e.target.closest('.dit')?.dataset.id;
      if (!g) return;
      if (!moi) return Compte.invite();
      if (g.dataset.g === 'bannir' && !confirm(p.adm.sur)) return;
      envoie({ t: g.dataset.g, id }); g.disabled = true;
    };

    // ---------- Pied : écrire, se connecter, ou banni ----------
    let etatPied = '';
    function poserPied() {
      const etat = !Compte.connecte() || Compte.session().fini ? 'porte' : moi?.ban ? 'banni' + moi.ban : 'champ';
      if (etat === etatPied) return;
      etatPied = etat;
      if (etat === 'porte') { pied.innerHTML = `<p>${p.lire}</p><a class="plein" href="${Compte.lien('compte.html?retour=parvis')}">${p.entrer}</a>`; return; }
      if (moi?.ban) { pied.innerHTML = `<div class="exclu" role="alert"><b>${p.banni}${moi.ban < 7e15 ? ` ${p.jusqua} ${new Date(moi.ban).toLocaleString(lang, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}` : ''}.</b><p>${p.raison[moi.motif] || ''} ${moi.ban > 7e15 ? p.toujours : ''}</p></div>`; return; }
      pied.innerHTML = `<form><textarea rows="1" maxlength="500" placeholder="${p.champ}" aria-label="${p.champ}"></textarea><button type="submit" class="plein">${p.envoyer}</button></form><p class="refus" role="alert"></p>`;
      const f = pied.querySelector('form'), a = f.querySelector('textarea');
      a.oninput = () => { a.style.height = 'auto'; a.style.height = Math.min(150, a.scrollHeight) + 'px'; };
      a.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(hover:hover)').matches) { e.preventDefault(); f.requestSubmit(); } };
      f.onsubmit = e => {
        e.preventDefault();
        const m = a.value.trim();
        if (!m || attend) return;
        if (ws?.readyState !== 1 || !moi) return refus(p.coupe);
        refus(''); occupe(true); envoie({ t: 'dire', m });
      };
    }
    const refus = m => { const e = pied.querySelector('.refus'); if (e) e.textContent = m; };
    function occupe(oui) {
      attend = oui; clearTimeout(minuteur);
      const b = pied.querySelector('form button'); if (b) { b.disabled = oui; b.textContent = oui ? p.relit : p.envoyer; }
      if (oui) minuteur = setTimeout(() => { occupe(false); refus(p.non.PANNE); }, 35000);
    }
    function secours(danger) {
      aide.hidden = false;
      aide.innerHTML = `<b>${p.aide}</b><p>${danger ? p.danger + ' ' : ''}${p.aideTxt}</p><ul class="numeros">${p.num.map(([n, u, q]) => `<li><a href="${u}"${u[0] === 'h' ? ' target="_blank" rel="noopener"' : ''}>${n}</a><span>${q}</span></li>`).join('')}</ul><button type="button">${p.fermer}</button>`;
      aide.querySelector('button').onclick = () => { aide.hidden = true; };
    }

    // ---------- Modération (compte admin) ----------
    const modo = $('.moderation');
    function admin(d) {
      const a = p.adm, l = (titre, xs, f) => `<div><h3>${titre}</h3>${xs.length ? `<ul>${xs.map(f).join('')}</ul>` : `<p>${a.rien}</p>`}</div>`;
      modo.hidden = false;
      modo.innerHTML = `<h2>${a.t}</h2><div class="modo">${l(a.signales, d.signales, m => `<li><b>${h(m.pseudo)}</b> (${m.n}) ${h(m.texte)} ${m.cache ? '' : `<button data-a="oter" data-id="${m.id}">${a.oter}</button>`}<button data-a="bannir" data-id="${m.id}">${a.bannir}</button></li>`)}${l(a.bannis, d.bannis, c => `<li><b>${h(c.pseudo)}</b> ${h(p.raison[c.motif] || c.motif)} <button data-a="lever" data-p="${h(c.pseudo)}">${a.lever}</button></li>`)}${l(a.refus, d.refus, r => `<li><b>${h(r.pseudo)}</b> ${h(r.motif)}, ${heure(r.le)}<br>${h(r.texte)}</li>`)}</div>`;
      window.defile?.resize();
    }
    modo.onclick = e => { const b = e.target.closest('[data-a]'); if (!b || (b.dataset.a === 'bannir' && !confirm(p.adm.sur))) return; envoie({ t: b.dataset.a, id: +b.dataset.id, pseudo: b.dataset.p }); };

    // ---------- Connexion ----------
    function ouvrir() {
      ws = new WebSocket(Compte.SERVEUR.replace(/^http/, 'ws') + 'parvis');
      const w = ws;
      w.onopen = () => { essai = 0; if (Compte.connecte()) envoie({ t: 'moi', jeton: Compte.session().jeton }); };
      w.onmessage = e => {
        const d = JSON.parse(e.data);
        if (d.t === 'fil') { fil.replaceChildren(...d.fil.map(message)); vide(); descendre(); window.defile?.resize(); }
        if (d.t === 'nombre') ici.textContent = p.ici(d.n);
        if (d.t === 'moi') { moi = d; document.querySelector('.parvis').classList.toggle('chef', d.role === 'admin'); if (d.role === 'admin') envoie({ t: 'voir' }); poserPied(); }
        if (d.t === 'dit') { const b = enBas(), mien = Compte.session()?.pseudo === d.pseudo; fil.append(message(d)); vide(); if (b || mien) descendre(); else bas.hidden = false; }
        if (d.t === 'ote') { d.ids.forEach(id => fil.querySelector(`[data-id="${+id}"]`)?.remove()); vide(); }
        if (d.t === 'passe') { occupe(false); const a = pied.querySelector('textarea'); if (a) { a.value = ''; a.style.height = 'auto'; a.focus({ preventScroll: true }); } if (d.aide) secours(false); }
        if (d.t === 'signale') { const b = fil.querySelector(`[data-id="${+d.id}"] [data-g=signaler]`); if (b) b.textContent = p.signale; }
        if (d.t === 'admin') admin(d);
        if (d.t === 'non') {
          occupe(false);
          if (d.r === 'banni') { moi = { ...moi, ban: d.ban, motif: d.motif }; poserPied(); }
          else if (d.r === 'DANGER') { secours(true); const a = pied.querySelector('textarea'); if (a) a.value = ''; }
          else { if (d.r === 'session') { moi = null; Compte.synchro().catch(() => {}).then(() => poserPied()); } refus(p.non[d.r] || p.non.PANNE); }
        }
      };
      w.onclose = () => { if (w !== ws) return; moi = null; occupe(false); ici.textContent = p.coupe; setTimeout(() => { if (w === ws) ouvrir(); }, Math.min(30000, 1500 * 2 ** essai++)); };
    }
    poserPied();
    const go = () => ouvrir();
    document.prerendering ? document.addEventListener('prerenderingchange', go, { once: true }) : go();
    addEventListener('pagehide', () => { const w = ws; ws = null; w?.close(); });
    addEventListener('pageshow', e => { if (e.persisted) ouvrir(); });
  }
};
