// L'année chrétienne : calcul des fêtes, roue de l'année, guide du Carême, fête du moment.
T.fr.nav.annee = "Fêtes et Carême";
T.fr.pages.annee = {
  title: "L'année chrétienne et le Carême expliqués, Rosace", desc: "Avent, Noël, Carême, Pâques, Pentecôte : à quoi ça sert, quand c'est, et comment faire le Carême pas à pas.",
  h1: "L'année chrétienne", lead: "Chaque année, les chrétiens revivent la vie de Jésus : on l'attend, il naît, il meurt, il ressuscite. Voilà où on en est aujourd'hui.",
  auj: "Aujourd'hui", voir: "Voir toute l'année", vdj: "Le verset du jour", lire: "Lire le passage", dans: ["aujourd'hui", "demain", "dans # jours"], prochaine: "Prochaine fête :", roue: "La roue de l'année chrétienne",
  temps: {
    avent: ["L'Avent", "Quatre semaines pour se préparer à Noël. On allume une bougie de plus chaque dimanche, et on attend."],
    noel: ["Le temps de Noël", "Dieu se fait petit enfant. On fête la naissance de Jésus, puis la visite des mages."],
    ordinaire: ["Le temps ordinaire", "Pas de grande fête en ce moment. On écoute Jésus parler et agir, semaine après semaine. Vert, comme ce qui pousse."],
    careme: ["Le Carême", "Quarante jours pour faire de la place : prier, se priver un peu, partager. Au bout, il y a Pâques."],
    triduum: ["Les trois jours saints", "Le dernier repas, la croix, le grand silence du samedi. Le moment le plus intense de l'année."],
    paques: ["Le temps de Pâques", "Jésus est vivant. La fête dure cinquante jours, plus longtemps que le Carême."]
  },
  fetes: {
    avent: ["Premier dimanche de l'Avent", "L'année chrétienne commence ici, et pas le 1er janvier. Avent vient d'un mot latin qui veut dire « venue »."],
    noel: ["Noël", "La naissance de Jésus. La Bible ne donne pas la date : le 25 décembre a été choisi vers le IVe siècle."],
    epiphanie: ["L'Épiphanie", "Des savants venus de loin, les mages, trouvent l'enfant. De là vient la galette des rois. En France, on la fête souvent le dimanche le plus proche."],
    cendres: ["Le mercredi des Cendres", "Le Carême commence. Le prêtre trace une croix de cendre sur le front : la vie est courte, reviens à l'essentiel."],
    rameaux: ["Les Rameaux", "Jésus entre à Jérusalem et la foule l'acclame avec des branches. Cinq jours plus tard, il est crucifié."],
    jeudi: ["Le Jeudi saint", "Le dernier repas de Jésus. Ce soir-là, il lave les pieds de ses amis."],
    vendredi: ["Le Vendredi saint", "La mort de Jésus sur la croix. Pas de messe ce jour-là : on prie, on se tait, on jeûne."],
    paques: ["Pâques", "Jésus est ressuscité. C'est la plus grande fête, avant Noël. Dans la nuit, on allume un grand feu et on baptise des adultes."],
    ascension: ["L'Ascension", "Quarante jours après Pâques, Jésus retourne auprès du Père. Il promet d'être là chaque jour, autrement."],
    pentecote: ["La Pentecôte", "L'Esprit Saint descend sur les disciples. Ils avaient peur, ils sortent parler. C'est le début de l'Église."],
    assomption: ["L'Assomption", "Pour les catholiques, Marie est entrée tout entière, corps et âme, dans la vie de Dieu. Les orthodoxes fêtent sa Dormition."],
    toussaint: ["La Toussaint", "La fête de tous les saints, connus ou non. Le lendemain, 2 novembre, on prie pour les morts."]
  },
  body: `[[roue]]
<section class="sec"><h2>Pourquoi les dates bougent ?</h2><div><p>Pâques tombe le dimanche après la première pleine lune du printemps, entre le 22 mars et le 25 avril. Le Carême, l'Ascension et la Pentecôte se calculent à partir de là.</p><p>Les orthodoxes utilisent pour Pâques un calendrier plus ancien : leur date est souvent différente. [[orthodoxe]] Beaucoup de protestants fêtent Noël et Pâques mais laissent le reste libre.</p><h3>Pourquoi des couleurs ?</h3><p>Le prêtre change d'habit : violet pour attendre et se préparer, blanc ou or pour la fête, rouge pour le sang et le feu, vert le reste du temps.</p></div></section>
<section class="sec" id="careme"><h2>Le Carême, pourquoi ?</h2><div><p class="grosse">Quarante jours pour se préparer à Pâques, comme on s'entraîne avant un grand match.</p><p>Avant de commencer sa mission, Jésus part <a href="lire.html?livre=MAT&ch=4&v=1-11">quarante jours dans le désert</a>. Il a faim, il est tenté, il tient bon. Les chrétiens font comme lui, à leur mesure.</p><h3>Le but</h3><p>Faire de la place. Nos journées sont pleines : l'écran, le sucre, l'argent, le regard des autres. En se privant un peu, on découvre ce qui nous tient, et ce qui nous manque vraiment.</p><h3>Ce que ce n'est pas</h3><p>Ni un régime, ni un concours, ni une façon d'acheter l'amour de Dieu : il t'aime déjà. Jésus demande de le faire <a href="lire.html?livre=MAT&ch=6&v=16-18">sans se montrer</a>, avec le sourire.</p></div></section>
<section class="sec"><h2>Comment faire le Carême</h2><div><h3>1. Choisis trois petites choses</h3><p>Une pour chaque pilier que donne Jésus : <a href="lire.html?livre=MAT&ch=6&v=1-18">prier, jeûner, partager</a>. Petites, pour tenir. Mieux vaut cinq minutes chaque jour qu'une heure une seule fois.</p><h3>2. Commence le mercredi des Cendres</h3><p>Va recevoir les cendres si tu peux, baptisé ou pas. Sinon, dis simplement à Dieu ce que tu veux faire.</p><h3>3. Tiens jour après jour</h3><p>Le dimanche, on ne jeûne pas : c'est jour de fête. C'est pour ça qu'on compte quarante jours et pas quarante-six.</p><h3>4. Si tu craques</h3><p>Tu reprends le lendemain. Les chrétiens ratent leur Carême depuis des siècles. Recommencer, c'est justement l'exercice.</p><h3>5. Ce que tu économises, donne-le</h3><p>Le prix du kebab ou de l'abonnement coupé peut aller à une association. Sinon, c'est juste une économie.</p><h3>6. Finis avec la Semaine sainte</h3><p>Jeudi, vendredi, la nuit de Pâques. Même si tu n'as rien tenu, viens : la fête est pour tout le monde.</p><p class="hist"><strong>Ta santé d'abord</strong> Ne saute pas de repas si tu grandis encore, si tu es malade, enceinte, ou si manger est compliqué pour toi. L'Église ne le demande pas. Prive-toi d'autre chose : le téléphone, les jeux, les moqueries.</p></div></section>
[[moncareme]]
<section class="sec"><h2>Les règles, selon les Églises</h2><div><h3>Catholiques</h3><p>Deux jours de jeûne, le mercredi des Cendres et le Vendredi saint : un seul vrai repas, pour les adultes jusqu'à 59 ans. Pas de viande ces deux jours et, en général, les vendredis de Carême, à partir de 14 ans. Le reste est libre.</p><h3>Orthodoxes</h3><p>Le Grand Carême commence un lundi et il est plus strict : ni viande, ni œufs, ni laitages, chacun selon ses forces et avec le conseil d'un prêtre.</p><h3>Protestants</h3><p>Aucune obligation. Certains ne font pas le Carême, d'autres y voient un bon moment pour lire la Bible, ou jeûnent de façon libre.</p><h3>Et le ramadan ?</h3><p>Ce n'est pas pareil. Pendant le ramadan, les musulmans ne mangent ni ne boivent du lever au coucher du soleil. Au Carême, on choisit surtout ses efforts. Les deux apprennent à partager.</p></div></section>
<section class="sec"><h2>Une lecture par semaine</h2><div><p>Si tu ne fais qu'une chose, fais celle-là. Dix minutes, une fois par semaine.</p><ol class="semaines">[[semaines]]</ol></div></section>`,
  semaines: [["Le désert", "MAT", 4, 1, 11, "Qu'est-ce qui te tente le plus ?"], ["Sur la montagne", "MAT", 17, 1, 9, "Quand t'es-tu senti vraiment vivant ?"], ["La femme au puits", "JHN", 4, 5, 30, "De quoi as-tu soif ?"], ["L'aveugle", "JHN", 9, 1, 41, "Qu'est-ce que tu refuses de voir ?"], ["Lazare", "JHN", 11, 1, 45, "Qu'est-ce qui est mort en toi et qui pourrait revivre ?"], ["La Passion", "MRK", 14, 1, 72, "Où serais-tu, dans cette histoire ?"]],
  sem: "Semaine",
  mon: "Mon Carême", monTxt: "Choisis un effort par colonne. Pendant le Carême, coche chaque jour tenu. Tout reste sur cet appareil.",
  avantC: "Le Carême commence le @, #. Tu peux déjà choisir.", pendantC: "Jour # sur 40.", dimC: "Dimanche : repos. On fête la résurrection.", jour: "Jour", tenus: "# jours tenus sur 40", unTenu: "1 jour tenu sur 40",
  piliers: [["Prier", ["Cinq minutes de silence le matin", "Un chapitre de Marc par jour", "Le Notre Père avant de dormir", "Dire merci pour trois choses chaque soir"]], ["Se priver", ["Pas de téléphone au lit", "Pas de sucreries ni de soda", "Pas de réseaux avant midi", "Ne dire du mal de personne"]], ["Partager", ["Appeler quelqu'un de seul chaque semaine", "Donner ce que j'économise", "Rendre un service sans le dire", "Me réconcilier avec une personne"]]]
};

T.en.nav.annee = "Feasts and Lent";
T.en.pages.annee = {
  title: "The Christian year and Lent explained, Rosace", desc: "Advent, Christmas, Lent, Easter, Pentecost: what they're for, when they are, and how to keep Lent step by step.",
  h1: "The Christian year", lead: "Every year Christians relive the life of Jesus: he is awaited, born, dies and rises. Here is where we are today.",
  auj: "Today", voir: "See the whole year", vdj: "Verse of the day", lire: "Read the passage", dans: ["today", "tomorrow", "in # days"], prochaine: "Next feast:", roue: "The wheel of the Christian year",
  temps: {
    avent: ["Advent", "Four weeks to get ready for Christmas. One more candle is lit each Sunday, and we wait."],
    noel: ["Christmas time", "God becomes a small child. We celebrate the birth of Jesus, then the visit of the wise men."],
    ordinaire: ["Ordinary Time", "No great feast right now. We listen to Jesus and watch him act, week after week. Green, like growing things."],
    careme: ["Lent", "Forty days to make room: pray, give something up, share. Easter is at the end."],
    triduum: ["The three holy days", "The last supper, the cross, the long silence of Saturday. The most intense moment of the year."],
    paques: ["Easter time", "Jesus is alive. The feast lasts fifty days, longer than Lent."]
  },
  fetes: {
    avent: ["First Sunday of Advent", "The Christian year starts here, not on 1 January. Advent comes from a Latin word for \"coming\"."],
    noel: ["Christmas", "The birth of Jesus. The Bible gives no date: 25 December was chosen around the 4th century."],
    epiphanie: ["Epiphany", "Scholars from far away, the wise men, find the child. Many Churches keep it on the nearest Sunday."],
    cendres: ["Ash Wednesday", "Lent begins. The priest traces a cross of ash on your forehead: life is short, come back to what matters."],
    rameaux: ["Palm Sunday", "Jesus enters Jerusalem and the crowd cheers him with branches. Five days later he is crucified."],
    jeudi: ["Holy Thursday", "Jesus' last meal. That evening he washes his friends' feet."],
    vendredi: ["Good Friday", "Jesus dies on the cross. Catholics have no Mass that day: they pray, keep silent and fast."],
    paques: ["Easter", "Jesus is risen. It is the greatest feast, ahead of Christmas. At night a great fire is lit and adults are baptised."],
    ascension: ["Ascension", "Forty days after Easter, Jesus goes back to the Father. He promises to be present every day, in another way."],
    pentecote: ["Pentecost", "The Holy Spirit comes down on the disciples. They were afraid, and they go out and speak. The Church begins."],
    assomption: ["Assumption", "For Catholics, Mary has entered God's life whole, body and soul. The Orthodox celebrate her Dormition."],
    toussaint: ["All Saints", "The feast of all the saints, known or unknown. The next day, 2 November, people pray for the dead."]
  },
  body: `[[roue]]
<section class="sec"><h2>Why do the dates move?</h2><div><p>Easter falls on the Sunday after the first full moon of spring, between 22 March and 25 April. Lent, Ascension and Pentecost are counted from there.</p><p>The Orthodox use an older calendar for Easter, so their date often differs. [[orthodoxe]] Many Protestants keep Christmas and Easter but leave the rest open.</p><h3>Why colours?</h3><p>The priest changes vestments: purple for waiting and preparing, white or gold for feasts, red for blood and fire, green the rest of the time.</p></div></section>
<section class="sec" id="careme"><h2>Lent: why?</h2><div><p class="grosse">Forty days to get ready for Easter, like training before a big match.</p><p>Before starting his mission, Jesus goes <a href="lire.html?livre=MAT&ch=4&v=1-11">into the desert for forty days</a>. He is hungry, he is tempted, he holds on. Christians do the same, in their own small way.</p><h3>The point</h3><p>To make room. Our days are full: screens, sugar, money, what others think. Giving something up shows you what has a hold on you, and what you really miss.</p><h3>What it isn't</h3><p>Not a diet, not a contest, not a way to buy God's love: he loves you already. Jesus asks us to do it <a href="lire.html?livre=MAT&ch=6&v=16-18">without showing off</a>, and cheerfully.</p></div></section>
<section class="sec"><h2>How to keep Lent</h2><div><h3>1. Choose three small things</h3><p>One for each of the pillars Jesus gives: <a href="lire.html?livre=MAT&ch=6&v=1-18">pray, fast, share</a>. Small, so they last. Five minutes every day beats one hour once.</p><h3>2. Start on Ash Wednesday</h3><p>Go and receive the ashes if you can, baptised or not. Otherwise, simply tell God what you want to do.</p><h3>3. Take it day by day</h3><p>Sundays are feast days, with no fasting. That is why we count forty days and not forty-six.</p><h3>4. If you slip</h3><p>Start again the next day. Christians have been failing at Lent for centuries. Starting again is the exercise.</p><h3>5. Give away what you save</h3><p>The price of the takeaway or the subscription can go to a charity. Otherwise it's just saving money.</p><h3>6. Finish with Holy Week</h3><p>Thursday, Friday, Easter night. Even if you kept nothing, come: the feast is for everyone.</p><p class="hist"><strong>Your health first</strong> Don't skip meals if you're still growing, ill, pregnant, or if eating is difficult for you. The Church doesn't ask for it. Give up something else: your phone, games, making fun of people.</p></div></section>
[[moncareme]]
<section class="sec"><h2>The rules, by Church</h2><div><h3>Catholics</h3><p>Two fast days, Ash Wednesday and Good Friday: one full meal, for adults up to 59. No meat on those days and, generally, on the Fridays of Lent, from age 14. The rest is up to you.</p><h3>Orthodox</h3><p>Great Lent starts on a Monday and is stricter: no meat, eggs or dairy, each according to their strength and with a priest's advice.</p><h3>Protestants</h3><p>No obligation. Some don't keep Lent, others see it as a good time to read the Bible, or fast as they choose.</p><h3>What about Ramadan?</h3><p>It's different. During Ramadan, Muslims neither eat nor drink from sunrise to sunset. In Lent you mostly choose your own efforts. Both teach sharing.</p></div></section>
<section class="sec"><h2>One reading a week</h2><div><p>If you only do one thing, do this. Ten minutes, once a week.</p><ol class="semaines">[[semaines]]</ol></div></section>`,
  semaines: [["The desert", "MAT", 4, 1, 11, "What tempts you most?"], ["On the mountain", "MAT", 17, 1, 9, "When have you felt truly alive?"], ["The woman at the well", "JHN", 4, 5, 30, "What are you thirsty for?"], ["The blind man", "JHN", 9, 1, 41, "What do you refuse to see?"], ["Lazarus", "JHN", 11, 1, 45, "What has died in you that could live again?"], ["The Passion", "MRK", 14, 1, 72, "Where would you be in this story?"]],
  sem: "Week",
  mon: "My Lent", monTxt: "Choose one effort per column. During Lent, tick each day you keep. Everything stays on this device.",
  avantC: "Lent starts on @, #. You can choose already.", pendantC: "Day # of 40.", dimC: "Sunday: rest. We celebrate the resurrection.", jour: "Day", tenus: "# days kept out of 40", unTenu: "1 day kept out of 40",
  piliers: [["Pray", ["Five minutes of silence in the morning", "One chapter of Mark a day", "The Our Father before bed", "Give thanks for three things each night"]], ["Give up", ["No phone in bed", "No sweets or fizzy drinks", "No social media before noon", "Speak ill of no one"]], ["Share", ["Call someone lonely every week", "Give away what I save", "Do a kindness in secret", "Make peace with one person"]]]
};

const Annee = (() => {
  // On compte en jours UTC pour ne jamais être gêné par l'heure d'été.
  const J = (a, m, j) => Date.UTC(a, m - 1, j) / 864e5, quand = n => new Date(n * 864e5), sem = n => quand(n).getUTCDay();
  const auj = () => { const f = new URLSearchParams(location.search).get('jour'), d = new Date(); return /^\d{4}-\d\d-\d\d$/.test(f) ? J(...f.split('-').map(Number)) : J(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  function paques(y) { // calendrier grégorien
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), k = h + l - 7 * m + 114;
    return J(y, Math.floor(k / 31), k % 31 + 1);
  }
  function paquesOrthodoxe(y) { // calendrier julien, décalé de 13 jours jusqu'en 2099
    const d = (19 * (y % 19) + 15) % 30, e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7, k = d + e + 114;
    return J(y, Math.floor(k / 31), k % 31 + 1) + 13;
  }
  const avent = y => { const n = J(y, 12, 25); return n - (sem(n) || 7) - 21; };
  // l'année chrétienne qui contient ce jour
  function annee(n) {
    const c = quand(n).getUTCFullYear(), y = n >= avent(c) ? c + 1 : c, P = paques(y), e = J(y, 1, 7);
    const f = { avent: avent(y - 1), noel: J(y - 1, 12, 25), epiphanie: J(y, 1, 6), cendres: P - 46, rameaux: P - 7, jeudi: P - 3, vendredi: P - 2, paques: P, ascension: P + 39, pentecote: P + 49, assomption: J(y, 8, 15), toussaint: J(y, 11, 1) };
    const t = [['avent', f.avent, '#6a4199'], ['noel', f.noel, '#e7c25e'], ['ordinaire', e + (7 - sem(e)) % 7 + 1, '#2f7d56'], ['careme', f.cendres, '#7b3f8f'], ['triduum', f.jeudi, '#b02f3a'], ['paques', P, '#f1dda0'], ['ordinaire', f.pentecote + 1, '#2f7d56']];
    return { y, f, t, debut: f.avent, fin: avent(y) };
  }
  const temps = n => annee(n).t.findLast(x => x[1] <= n);
  function suite(n) { // les fêtes à venir, sur un an
    const A = annee(n), B = annee(A.fin);
    return [...Object.entries(A.f), ...Object.entries(B.f)].filter(([, d]) => d >= n).slice(0, 12);
  }
  let t, p, lang;
  const prete = (tt, l) => { t = tt; lang = l; p = t.pages.annee; };
  const ecrire = (n, o = { weekday: 'long', day: 'numeric', month: 'long' }) => quand(n).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { ...o, timeZone: 'UTC' });
  const dans = k => k < 2 ? p.dans[k] : p.dans[2].replace('#', k);
  const maj = s => s[0].toUpperCase() + s.slice(1);

  function roue(n) {
    const A = annee(n), L = A.fin - A.debut, an = d => (d - A.debut) / L * Math.PI * 2 - Math.PI / 2, pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
    const ici = temps(n);
    const parts = A.t.map((x, i) => { const a = an(x[1]) + .008, b = an(A.t[i + 1]?.[1] ?? A.fin) - .008, g = b - a > Math.PI ? 1 : 0; return `<path class="${x === ici || x[1] === ici[1] ? 'ici' : ''}" style="--v:${x[2]}" d="M${pt(62, a)}L${pt(90, a)}A90 90 0 ${g} 1 ${pt(90, b)}L${pt(62, b)}A62 62 0 ${g} 0 ${pt(62, a)}Z"/>`; }).join('');
    const points = Object.entries(A.f).map(([k, d]) => { const [x, y] = pt(98, an(d)).split(' '); return `<circle class="f" cx="${x}" cy="${y}" r="2.4"><title>${p.fetes[k][0]}, ${ecrire(d)}</title></circle>`; }).join('');
    const [ax, ay] = pt(76, an(n)).split(' ');
    return `<svg class="roue" viewBox="-106 -106 212 212" role="img" aria-label="${p.roue}. ${p.temps[ici[0]][0]}"><circle r="104" class="pierre"/>${parts}${points}<circle r="58" class="coeur"/>${Array.from({ length: 12 }, (_, i) => `<path class="lobe" d="M0 0C-11 -20 -9 -44 0 -54C9 -44 11 -20 0 0Z" transform="rotate(${i * 30})"/>`).join('')}<circle r="12" class="oeil"/><g transform="translate(${ax} ${ay})" class="moi"><circle r="9"/><path d="M0 -7C4 -2 5 1 4 4A4.500 4.500 0 0 1 -4 4C-5 1 -4 -2 0 -7Z"/></g></svg>`;
  }
  const htmlTemps = n => { const x = temps(n), s = suite(n)[0], [k, d] = s; return `<p class="date">${maj(ecrire(n))}</p><h2>${d === n ? p.fetes[k][0] : p.temps[x[0]][0]}</h2><p>${d === n ? p.fetes[k][1] : p.temps[x[0]][1]}</p>${d === n ? '' : `<p class="suivante">${p.prochaine} <b>${p.fetes[k][0]}</b>, ${dans(d - n)}</p>`}`; };
  const htmlRoue = () => { const n = auj(); return `<div class="annee-haut rv"><div class="annee-roue">${roue(n)}</div><div class="annee-mots">${htmlTemps(n)}</div></div><ol class="fetes">${suite(n).map(([k, d]) => `<li class="rv" style="--v:${k === 'cendres' ? '#7b3f8f' : (d === annee(d).f.pentecote || k === 'rameaux' || k === 'vendredi') ? '#b02f3a' : temps(d)[0] === 'ordinaire' ? '#e7c25e' : temps(d)[2]}"><p class="date">${maj(ecrire(d, { day: 'numeric', month: 'long', year: 'numeric' }))}<small>${dans(d - n)}</small></p><h3>${p.fetes[k][0]}</h3><p>${p.fetes[k][1]}</p></li>`).join('')}</ol>`; };
  const orthodoxe = () => { let y = quand(auj()).getUTCFullYear(); if (paquesOrthodoxe(y) < auj()) y++; const o = { day: 'numeric', month: 'long' }; return paques(y) === paquesOrthodoxe(y) ? (lang === 'fr' ? `En ${y}, tout le monde fête Pâques le même jour, le ${ecrire(paques(y), o)}.` : `In ${y} everyone celebrates on the same day, ${ecrire(paques(y), o)}.`) : (lang === 'fr' ? `En ${y}, c'est le ${ecrire(paques(y), o)} pour les uns, le ${ecrire(paquesOrthodoxe(y), o)} pour les orthodoxes.` : `In ${y} it is ${ecrire(paques(y), o)} for most, ${ecrire(paquesOrthodoxe(y), o)} for the Orthodox.`); };

  // --- Mon Carême ---
  const cendres = () => { const n = auj(); let y = quand(n).getUTCFullYear(); if (n >= paques(y)) y++; return paques(y) - 46; };
  const jours = c => Array.from({ length: 46 }, (_, i) => c + i).filter(d => sem(d));
  const lire = () => { const c = cendres(), y = quand(c).getUTCFullYear(); let s = null; try { s = JSON.parse(localStorage.getItem('rosace.careme')); } catch {} return { choix: Array.isArray(s?.choix) ? s.choix : [], y, faits: s?.y === y && Array.isArray(s.faits) ? s.faits : [] }; };
  const noter = s => { try { localStorage.setItem('rosace.careme', JSON.stringify(s)); } catch {} };
  const htmlCareme = () => { const s = lire(); return `<section class="mon-careme conseils"><h2>${p.mon}</h2><p>${p.monTxt}</p><div class="piliers">${p.piliers.map(([h, os], i) => `<fieldset><legend>${h}</legend>${os.map((o, j) => `<label><input type="radio" name="pilier${i}" value="${j}"${s.choix[i] === j ? ' checked' : ''}><span>${o}</span></label>`).join('')}</fieldset>`).join('')}</div><p class="etat"></p><div class="quarante">${jours(cendres()).map((d, i) => `<button type="button" data-i="${i + 1}" data-d="${d}" aria-label="${p.jour} ${i + 1}, ${ecrire(d)}"><span>${i + 1}</span></button>`).join('')}</div><p class="compte" role="status"></p></section>`; };
  function go() {
    const b = document.querySelector('.mon-careme'), c = cendres(), n = auj(), s = lire();
    const ji = jours(c).indexOf(n);
    b.querySelector('.etat').textContent = n < c ? p.avantC.replace('@', ecrire(c, { day: 'numeric', month: 'long', year: 'numeric' })).replace('#', dans(c - n)) : ji < 0 ? p.dimC : p.pendantC.replace('#', ji + 1);
    const maj = () => { b.querySelectorAll('.quarante button').forEach(x => { x.setAttribute('aria-pressed', s.faits.includes(+x.dataset.i)); x.disabled = +x.dataset.d > n; x.classList.toggle('ici', +x.dataset.d === n); }); b.querySelector('.compte').textContent = n < c ? '' : s.faits.length === 1 ? p.unTenu : p.tenus.replace('#', s.faits.length); };
    b.addEventListener('change', e => { s.choix[+e.target.name.slice(6)] = +e.target.value; noter(s); });
    b.querySelector('.quarante').onclick = e => { const i = +e.target.closest('button')?.dataset.i; if (!i) return; s.faits = s.faits.includes(i) ? s.faits.filter(x => x !== i) : [...s.faits, i]; noter(s); maj(); };
    maj();
  }

  // --- L'accueil : où on en est, et le verset du jour ---
  function accueil(passage) {
    const n = auj(), k = suite(n)[0], fete = k[1] === n ? k[0] : null, v = VERSETS.fetes[fete] || VERSETS.jours[n % VERSETS.jours.length], [c, ch, a, b] = v.r;
    return `<section class="aujourdhui rv" id="aujourdhui"><a class="auj-temps" href="annee.html"><span class="auj-roue">${roue(n)}</span><span class="auj-mots">${htmlTemps(n)}<span class="plus">${p.voir}</span></span></a><a class="auj-verset" href="lire.html?livre=${c}&ch=${ch}&v=${a}-${b}"><h2>${p.vdj}</h2><q>${v[lang]}</q><b>${passage(c, ch, a, b, true)}</b><span class="plus">${p.lire}</span></a></section>`;
  }
  const bref = () => { const n = auj(), x = temps(n), [k, d] = suite(n)[0]; return d === n ? p.fetes[k][0] : `${p.temps[x[0]][0]}${lang === 'fr' ? ' : ' : ': '}${p.fetes[k][0]} ${dans(d - n)}`; };
  return { prete, htmlRoue, htmlCareme, orthodoxe, accueil, bref, go, paques, paquesOrthodoxe, annee, temps, quand };
})();
