// La salle de lecture de l'accueil. On avance entre les rayonnages vers la rosace en faisant défiler la page.
function nef(section) {
  const cv = section.querySelector('canvas'), g = cv.getContext('2d');
  const TAU = Math.PI * 2;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // --- La rosace : formes de pierre et morceaux de verre (rayon 1) ---
  const forms = [], panes = [];
  const add = (n, r, rr, rt, off) => { for (let i = 0; i < n; i++) { const a = (i + off) / n * TAU; forms.push({ r, rr, rt, a, x: r * Math.cos(a), y: r * Math.sin(a) }); } };
  add(1, 0, .15, .15, 0); add(12, .345, .165, .07, 0); add(12, .56, .05, .05, .5);
  add(12, .72, .175, .135, 0); add(12, .868, .05, .05, .5); add(48, .955, .026, .026, .5);
  const ell = (c, f, k = 1) => c.ellipse(f.x, f.y, f.rr * k, f.rt * k, f.a, 0, TAU);
  for (let r = 0; r < 1; r += .021) {
    const n = Math.max(12, Math.round(TAU * r / .032 / 12) * 12);
    for (let i = 0; i < n / 4; i++) { // le motif se répète tous les quarts de tour
      const v = rnd(), h = v < .6 ? 214 + rnd() * 22 : v < .84 ? 350 + rnd() * 12 : v < .93 ? 38 + rnd() * 10 : 262 + rnd() * 20;
      const col = `hsl(${h} ${78 + rnd() * 18}% ${(v < .6 ? 34 : v < .84 ? 36 : 54) + rnd() * 20}%)`;
      for (let q = 0; q < 4; q++) {
        const a = (i + q * n / 4) / n * TAU + (r * 50 % 2) * .5 / n, b = a + TAU / n, m = (a + b) / 2, x = (r + .01) * Math.cos(m), y = (r + .01) * Math.sin(m);
        // on ne garde que le verre visible à travers la pierre
        if (forms.some(f => { const c = Math.cos(f.a), s = Math.sin(f.a), dx = x - f.x, dy = y - f.y; return ((dx * c + dy * s) / (f.rr + .03)) ** 2 + ((dy * c - dx * s) / (f.rt + .03)) ** 2 < 1; })) panes.push({ r, a, b, col });
      }
    }
  }
  function peindre(c) {
    const fs = forms;
    const pierre = c.createRadialGradient(0, 0, .1, 0, 0, 1);
    pierre.addColorStop(0, '#3a2c20'); pierre.addColorStop(.7, '#1d1714'); pierre.addColorStop(1, '#0d0b0f');
    c.fillStyle = pierre; c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill();
    for (const r of [.175, .525, .9, .985]) for (const [w, col] of [[.012, '#0007'], [.0022, '#c9a46866']]) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
    c.save(); c.beginPath(); fs.forEach(f => { c.moveTo(f.x + f.rr * Math.cos(f.a), f.y + f.rr * Math.sin(f.a)); ell(c, f); }); c.clip();
    c.strokeStyle = '#05050cdd'; c.lineWidth = .0026;
    for (const p of panes) {
      c.fillStyle = p.col; c.beginPath(); c.arc(0, 0, p.r + .021, p.a, p.b); c.arc(0, 0, p.r, p.b, p.a, true); c.closePath(); c.fill(); c.stroke();
    }
    fs.forEach(f => { // le verre s'assombrit vers le plomb
      c.save(); c.translate(f.x, f.y); c.rotate(f.a); c.scale(f.rr, f.rt);
      const o = c.createRadialGradient(0, 0, .55, 0, 0, 1); o.addColorStop(0, '#0000'); o.addColorStop(1, '#04030ab0');
      c.fillStyle = o; c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill(); c.restore();
    });
    c.restore();
    fs.forEach(f => { // perles de verre au bord de chaque lobe
      if (f.rr < .04) return;
      for (const [k, w, col, dash] of [[.945, .015, '#0a0910', []], [.945, .0115, '#8f1728', [.016, .0016]], [.945, .003, '#e8556688', []], [.82, .009, '#0a0910', []], [.82, .0062, '#e9b650', [0, .0092]], [.82, .002, '#fff3cf', [0, .0092]]]) {
        c.beginPath(); ell(c, f, k); c.lineCap = dash[0] === 0 ? 'round' : 'butt'; c.setLineDash(dash); c.lineWidth = w; c.strokeStyle = col; c.stroke();
      }
    });
    c.setLineDash([]);
    fs.forEach(f => { c.beginPath(); ell(c, f, 1.02); for (const [w, col] of [[.02, '#0a0807'], [.014, '#3b2c1e'], [.007, '#7a5c38'], [.0018, '#e9c88c']]) { c.lineWidth = w; c.strokeStyle = col; c.stroke(); } });
    const l = c.createRadialGradient(0, 0, 0, 0, 0, .95);
    l.addColorStop(0, '#fff2cfee'); l.addColorStop(.12, '#ffd98a77'); l.addColorStop(.5, '#7f9bff2e'); l.addColorStop(1, '#0000');
    c.fillStyle = l; c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill();
  }
  // le verre sombre où s'inscrit le texte
  const grands = forms.filter(f => f.r === .72);
  function verreSombre(c, force) {
    grands.forEach(f => {
      c.beginPath(); ell(c, f, .77); c.fillStyle = `rgba(11,9,22,${.9 * force})`; c.fill();
      c.lineWidth = .0016; c.strokeStyle = `rgba(246,219,166,${.8 * force})`; c.stroke();
    });
  }
  const N = 2000, rose = document.createElement('canvas');
  rose.width = rose.height = N;
  { const c = rose.getContext('2d'); c.translate(N / 2, N / 2); c.scale(N / 2, N / 2); peindre(c); }
  // de près : un quart en grand, recopié quatre fois (bien plus léger que tout redessiner)
  const Q = innerWidth < 700 ? 2400 : 3200, MG = .004, quart = document.createElement('canvas');
  quart.width = quart.height = Math.ceil(Q * (1 + MG));
  { const c = quart.getContext('2d'); c.translate(Q * MG, Q * MG); c.scale(Q, Q); peindre(c); }
  const haze = document.createElement('canvas'); haze.width = haze.height = 40;
  haze.getContext('2d').drawImage(rose, 3, 3, 34, 34);

  // --- Le parcours, en hauteurs d'écran ---
  const ENTREE = 1.5, PAS = 1.25, SORTIE = 1.2;
  const textes = [...section.querySelectorAll('.vitrine')], NB = textes.length, piste = section.querySelector('.piste');
  const LONG = ENTREE + NB * PAS + SORTIE;
  piste.style.height = `${(LONG - .2) * 100}vh`;
  piste.querySelector('span').style.top = `${(ENTREE + .12 - 1) * 100}vh`;
  const borne = v => Math.min(1, Math.max(0, v)), lisse = v => (v = borne(v), v * v * (3 - 2 * v)), glisse = v => (v = borne(v), v * v * v * (v * (v * 6 - 15) + 10)), mele = (a, b, k) => a + (b - a) * k;

  // --- Une travée de bibliothèque, peinte une seule fois ---
  const TW = 360, TH = 760, tex = document.createElement('canvas');
  tex.width = TW; tex.height = TH;
  {
    const c = tex.getContext('2d'), cuirs = ['#5c1f24', '#22345f', '#1d4a3a', '#6b4a22', '#432a5e', '#7a5a35', '#3a2415', '#87372c', '#2c4750'];
    c.fillStyle = '#150d07'; c.fillRect(0, 0, TW, TH);
    const R = 7, eh = TH / R;
    for (let k = 0; k < R; k++) {
      const bas = (k + 1) * eh - 9;
      for (let px = 20; px < TW - 26;) {
        const w = 9 + rnd() * 15, h = eh * (.58 + rnd() * .27), top = bas - h, or = rnd();
        if (rnd() < .04) { px += 14; continue; }
        c.fillStyle = cuirs[Math.floor(rnd() * cuirs.length)]; c.fillRect(px, top, w, h);
        const l = c.createLinearGradient(px, 0, px + w, 0);
        l.addColorStop(0, '#0009'); l.addColorStop(.45, '#ffe9c833'); l.addColorStop(1, '#000a');
        c.fillStyle = l; c.fillRect(px, top, w, h);
        c.fillStyle = '#e6bd74aa';
        if (or < .75) { c.fillRect(px + 1, top + 8, w - 2, 1.5); c.fillRect(px + 1, bas - 10, w - 2, 1.5); }
        if (or < .4) c.fillRect(px + w * .3, top + h * .35, w * .4, h * .28);
        px += w + 1;
      }
      const b = c.createLinearGradient(0, bas, 0, bas + 9);
      b.addColorStop(0, '#8d6238'); b.addColorStop(1, '#2d1b0d');
      c.fillStyle = b; c.fillRect(0, bas, TW, 9);
    }
    for (const px of [0, TW - 18]) {
      const m = c.createLinearGradient(px, 0, px + 18, 0);
      m.addColorStop(0, '#2d1b0d'); m.addColorStop(.5, '#70492a'); m.addColorStop(1, '#25150a');
      c.fillStyle = m; c.fillRect(px, 0, 18, TH);
    }
  }
  const ray = document.createElement('canvas'), rg = ray.getContext('2d'); // petit canevas agrandi : bords flous
  let W, H, U, dpr, prog = 0, mx = 0, my = 0, sx = 0, sy = 0, sp = 0, seen = true, raf = 0, avant = 0, VH = 1, pAvant = -1;
  const dust = Array.from({ length: 90 }, () => [rnd() * 2 - 1, rnd() * 2 - 1, .3 + rnd(), rnd() * TAU]);
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; U = Math.max(H * .74, Math.min(W * .4, H * .85));
    if (W < 600) U = H * .62;
    VH = piste.offsetHeight / (LONG - .2);
  }
  const FLOOR = .78, SPRING = -.3, APEX = -1.5, END = 3.15, STEP = .42;

  function arch(x, y, s, k) {
    const w = s * k, f = y + FLOOR * s, sp = y + SPRING * s, ap = y + (APEX - (k - 1) * 1.2) * s;
    g.moveTo(x - w, f); g.lineTo(x - w, sp);
    g.bezierCurveTo(x - w, sp - s * .55, x - w * .52, ap + s * .28, x, ap);
    g.bezierCurveTo(x + w * .52, ap + s * .28, x + w, sp - s * .55, x + w, sp);
    g.lineTo(x + w, f);
  }

  function draw(t) {
    const dt = Math.min(50, Math.max(0, t - avant)), km = 1 - Math.exp(-dt / 320); avant = t; // même douceur à 60 ou 144 Hz
    sx += (mx - sx) * km; sy += (my - sy) * km; sp += (prog - sp) * (1 - Math.exp(-dt / 110));
    // où en est-on ? entrée dans la rosace, vitrail après vitrail, puis recul vers l'étagère
    const haut = W < H * .8, RC = haut ? Math.min(H * .47 / .175, W * .64 / .135) : Math.min(W * .46 / .175, H * .44 / .135);
    const en = lisse(sp / ENTREE), so = lisse((sp - ENTREE - NB * PAS + .25) / SORTIE);
    const u = Math.min(NB - 1, Math.max(0, (sp - ENTREE) / PAS)), k0 = Math.floor(u), pas = k0 + glisse((u - k0 - .15) / .85);
    const dC = .74 * U / RC, recul = 1 - .12 * Math.sin(Math.PI * (pas - Math.floor(pas)));
    const prof = so > 0 ? dC * Math.pow(2.3 / dC, so) : END * Math.pow(dC / recul / END, en);
    const cam = END - prof, vise = lisse((en - .4) / .55) * (1 - lisse(so * 1.5)), cy = .52 * lisse(en * 1.4) * (1 - so * .75);
    const rot = -pas * Math.PI / 6 + so * .5, hy = H * mele(haut ? .36 : .42, haut ? .525 : .56, Math.max(vise, en * (1 - so) * .6));
    const px0 = haut ? 0 : .533 * vise, py0 = haut ? .533 * vise : 0;
    const X = d => W / 2 - px0 * U / d - sx * 46 / Math.max(d, .9), Y = d => hy + (cy + py0) * U / d - sy * 20 / Math.max(d, .9);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    g.fillStyle = '#0e0a07'; g.fillRect(0, 0, W, H);
    const dE = END - cam, s = U / dE, x = X(dE), y = Y(dE), ry = y - .52 * s, rr = .74 * s;
    const pres = lisse((rr - 450) / 1300), rw0 = Math.min(rr, Math.max(W, H) * .5);

    // mur du fond et sol
    const back = g.createRadialGradient(x, ry, rr * .5, x, ry, rr * 3);
    back.addColorStop(0, '#1d2a5c'); back.addColorStop(.5, '#1a1526'); back.addColorStop(1, '#0e0a07');
    g.fillStyle = back; g.fillRect(0, 0, W, H);
    const fy = y + FLOOR * s;
    const fl = g.createLinearGradient(0, fy, 0, H);
    fl.addColorStop(0, '#2c2126'); fl.addColorStop(.35, '#1c130d'); fl.addColorStop(1, '#100b07');
    g.fillStyle = fl; g.fillRect(0, fy, W, Math.max(0, H - fy));
    g.strokeStyle = '#ffd9a012'; g.lineWidth = 1; g.beginPath();
    for (let i = -8; i <= 8; i++) { g.moveTo(x + i * .25 * s, fy); g.lineTo(x + (i * .25 * s) * 9, y + FLOOR * s * 9); }
    for (let z = Math.ceil(cam * 5) / 5 + .2; z < END; z += .2) { const d = z - cam, yy = Y(d) + FLOOR * U / d; g.moveTo(0, yy); g.lineTo(W, yy); }
    g.stroke();

    // rosace et halo
    g.save(); g.translate(x, ry); g.rotate(rot);
    g.imageSmoothingQuality = 'high';
    if (rr * dpr < 1100) g.drawImage(rose, -rr, -rr, rr * 2, rr * 2);
    g.scale(rr, rr);
    if (rr * dpr >= 1100) for (let q = 0; q < 4; q++) { g.drawImage(quart, -MG, -MG, 1 + MG, 1 + MG); g.rotate(Math.PI / 2); }
    if (pres > 0) verreSombre(g, pres);
    g.restore();
    g.globalCompositeOperation = 'lighter';
    const pulse = 1 + Math.sin(t / 2600) * .06;
    g.globalAlpha = .5 * (1 - pres); g.drawImage(haze, x - rr * 1.25, ry - rr * 1.25, rr * 2.5, rr * 2.5);
    g.globalAlpha = 1 - pres;
    const halo = g.createRadialGradient(x, ry, 0, x, ry, rr * 2.6 * pulse);
    halo.addColorStop(0, '#ffe2a03d'); halo.addColorStop(.35, '#5577ff2b'); halo.addColorStop(1, '#0000');
    g.fillStyle = halo; g.fillRect(0, 0, W, H);
    // lumière colorée au sol
    g.globalAlpha = .34 * (1 - pres); g.drawImage(haze, x - rr * 1.5, fy + (H - fy) * .02, rr * 3, Math.max(40, (H - fy) * .75)); g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';

    // le tapis
    g.fillStyle = '#5a181d66'; g.beginPath(); g.moveTo(x - .3 * s, fy); g.lineTo(x + .3 * s, fy); g.lineTo(x + 2.7 * s, y + FLOOR * s * 9); g.lineTo(x - 2.7 * s, y + FLOOR * s * 9); g.fill();

    // les arcs, du fond vers nous
    for (let i = 6; i >= 0; i--) {
      const d = .55 + i * STEP - cam;
      if (d < .12) continue;
      const S = U / d, ax = X(d), ay = Y(d), near = Math.max(0, 1 - i / 6);
      g.globalAlpha = Math.min(1, (d - .12) * 5);
      const L = 15 - near * 10;
      const wall = g.createRadialGradient(x, ry, rw0, x, ry, Math.max(W, H) * .75);
      wall.addColorStop(0, `hsl(26 30% ${L + 6}%)`); wall.addColorStop(.5, `hsl(24 30% ${L * .7}%)`); wall.addColorStop(1, '#0c0805');
      g.beginPath(); g.rect(-50, -50, W + 100, ay + FLOOR * S + 50); arch(ax, ay, S, 1); g.closePath();
      g.fillStyle = wall; g.fill('evenodd');
      [[1, .5, 1.6], [1.035, .2, 1], [1.07, .28, 1], [1.13, .12, 1], [1.2, .16, 1.2]].forEach(([k, a, w]) => {
        g.beginPath(); arch(ax, ay, S, k);
        const li = g.createRadialGradient(x, ry, rw0 * .6, x, ry, Math.max(W, H) * .62);
        li.addColorStop(0, `rgba(255,222,160,${a})`); li.addColorStop(.4, `rgba(205,160,105,${a * .55})`); li.addColorStop(1, 'rgba(190,140,80,.03)');
        g.strokeStyle = li; g.lineWidth = w * Math.min(3, .5 + S / 600); g.stroke();
      });
      // les rayonnages, entre cet arc et le suivant, en vraie perspective
      {
        const M = 44;
        for (let j = 0; j < M; j++) {
          const da = d - STEP * j / M, db = d - STEP * (j + 1) / M;
          if (db < .16) break;
          const Sa = U / da, Sb = U / db, sh = Math.min(.8, Math.max(.14, 1.02 - da * .33)) ;
          for (const q of [-1, 1]) {
            const xa = X(da) + q * Sa, xb = X(db) + q * Sb, gx = Math.min(xa, xb), gw = Math.abs(xb - xa) + .8;
            if (gx > W || gx + gw < 0) continue;
            const ty = Y(da) + SPRING * Sa, th = (FLOOR - SPRING) * Sa;
            g.drawImage(tex, j / M * TW, 0, TW / M, TH, gx, ty, gw, th);
            g.fillStyle = `rgba(12,8,5,${sh})`; g.fillRect(gx, ty - 1, gw, th + 2);
          }
        }
        // une lampe par pilier
        g.globalCompositeOperation = 'lighter';
        if (i < 6) for (const q of [-1, 1]) {
          const lx = ax + q * S * .985, ly = ay - .12 * S, lr = S * .3;
          if (lx < -lr || lx > W + lr) continue;
          const lg = g.createRadialGradient(lx, ly, 0, lx, ly, lr), f = .92 + .08 * Math.sin(t / 700 + i * 2 + q);
          lg.addColorStop(0, `rgba(255,214,140,${.75 * f})`); lg.addColorStop(.07, `rgba(255,176,88,${.36 * f})`); lg.addColorStop(1, 'rgba(255,150,60,0)');
          g.fillStyle = lg; g.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        }
        g.globalCompositeOperation = 'source-over';
      }
      // chapiteaux
      g.strokeStyle = `rgba(230,205,160,${.22 * (1 - near * .7)})`; g.lineWidth = Math.max(1, S * .004);
      g.beginPath();
      for (const q of [-1, 1]) for (const o of [0, .018, .05, FLOOR - SPRING - .07, FLOOR - SPRING - .04]) { g.moveTo(ax + q * S * .985, ay + (SPRING + o) * S); g.lineTo(ax + q * S * 1.22, ay + (SPRING + o) * S); }
      g.stroke();
      // nervures de la voûte
      if (i > 0) {
        const d2 = d - STEP;
        if (d2 > .2) {
          const S2 = U / d2, bx = X(d2), by = Y(d2);
          g.strokeStyle = 'rgba(225,185,130,.13)'; g.lineWidth = 1.3; g.beginPath();
          for (const q of [-1, 1]) { g.moveTo(ax + q * S, ay + SPRING * S); g.quadraticCurveTo((ax + bx) / 2 + q * (S + S2) * .2, (ay + by) / 2 + (APEX - .1) * (S + S2) / 2, bx - q * S2, by + SPRING * S2); }
          g.stroke();
        }
      }
      g.globalAlpha = 1;
    }

    // rais de lumière
    if (pres < 1) {
    const rw = ray.width = 72, rh = ray.height = Math.max(30, Math.round(72 * H / W));
    rg.setTransform(rw / W, 0, 0, rh / H, 0, 0); rg.globalCompositeOperation = 'lighter';
    g.globalCompositeOperation = 'lighter';
    [['255,214,140', -.5], ['110,140,255', -.2], ['255,120,120', .06], ['130,160,255', .3], ['255,205,130', .6]].forEach(([c, o], i) => {
      const sw = Math.sin(t / 5200 + i * 1.7) * .07, ex = x + (o + sw) * W * .95 - sx * 60, w = W * .1;
      const b = rg.createLinearGradient(x, ry, ex, H);
      b.addColorStop(0, `rgba(${c},.15)`); b.addColorStop(.75, `rgba(${c},.035)`); b.addColorStop(1, `rgba(${c},0)`);
      rg.fillStyle = b; rg.beginPath(); rg.moveTo(x + o * rr - rr * .1, ry); rg.lineTo(x + o * rr + rr * .1, ry); rg.lineTo(ex + w, H); rg.lineTo(ex - w, H); rg.fill();
    });
    g.imageSmoothingQuality = 'high'; g.globalAlpha = 1 - pres; g.drawImage(ray, 0, 0, W, H); g.globalAlpha = 1;
    }
    g.globalCompositeOperation = 'lighter';
    // poussière
    dust.forEach(p => {
      const tt = t / 1000, px = W / 2 + (p[0] + Math.sin(tt * .13 + p[3]) * .06) * W * .5 * (1 + en * p[2]) - sx * 40 * p[2];
      const py = ((p[1] + 1) / 2 * H + tt * 5 * p[2]) % H;
      g.fillStyle = `rgba(255,232,190,${(.12 + .3 * Math.abs(Math.sin(tt * .5 + p[3]))) * p[2] * .7})`;
      g.beginPath(); g.arc(px, py, p[2] * 1.1, 0, TAU); g.fill();
    });
    g.globalCompositeOperation = 'source-over';
    if (so > 0) { g.fillStyle = `rgba(20,16,12,${so * .35})`; g.fillRect(0, 0, W, H); }

    // chaque texte reste collé à son vitrail
    textes.forEach((el, k) => {
      const f = (k - pas) * Math.PI / 6, vu = lisse(1.12 - Math.abs(k - pas) * 2.3) * lisse((vise - .75) / .25);
      if (vu <= .005) { if (el.style.opacity !== '0') el.style.opacity = '0'; return; }
      const R = .72 * rr, tx = haut ? x + R * Math.sin(f) : x + R * Math.cos(f), ty = haut ? ry - R * Math.cos(f) : ry + R * Math.sin(f);
      el.style.opacity = vu;
      el.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%) rotate(${f}rad)`;
    });
  }

  const onScroll = () => {
    prog = Math.min(LONG, Math.max(0, scrollY / VH));
    const p = Math.min(1, prog / ENTREE);
    if (p === pAvant) return;
    pAvant = p;
    section.style.setProperty('--p', p);
    section.classList.toggle('loin', p > .34); // texte invisible : plus cliquable
  };
  const loop = t => { if (!document.documentElement.classList.contains('lecture')) draw(t); raf = seen ? requestAnimationFrame(loop) : 0; };
  size(); onScroll(); sp = prog; loop(0);
  addEventListener('resize', () => { size(); onScroll(); draw(performance.now()); });
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(loop); }).observe(section);
}
