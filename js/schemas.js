// Logo et schémas, en traits fins dorés.
const Schemas = (() => {
  const pol = (cx, cy, r, a) => [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)];

  function logo() {
    let s = '<svg class="mark" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#e6bd74" stroke-width="3"><circle cx="32" cy="32" r="29.500"/>';
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 3, [x, y] = pol(32, 32, 17.5, a);
      s += `<ellipse cx="${x}" cy="${y}" rx="10" ry="6.500" transform="rotate(${-90 + i * 60} ${x} ${y})"/>`;
    }
    return s + '<circle cx="32" cy="32" r="4" fill="#e6bd74" stroke="none"/></svg>';
  }

  function bouclier(t) {
    const line = (a, b, c, d, dash) => `<path class="${dash ? 'tr2' : 'tr'}" d="M${a} ${b}L${c} ${d}"/>`;
    const tag = (x, y, r, w, k) => { const l = w.length * 7.4 + 14; return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-l / 2}" y="-12" width="${l}" height="24" class="fond"/><text y="5" class="${k}">${w}</text></g>`; };
    const node = (x, y, r, w, k) => `<circle cx="${x}" cy="${y}" r="${r + 7}" class="aura"/><circle cx="${x}" cy="${y}" r="${r}" class="${k}"/>` + w.map((v, i) => `<text x="${x}" y="${y + 7 + (i - (w.length - 1) / 2) * 20}" class="nom${k === 'dieu' ? ' sombre' : ''}">${v}</text>`).join('');
    return `<svg class="bouclier" viewBox="0 0 440 400" role="img" aria-label="${t.alt}">${line(80, 80, 360, 80, 1)}${line(80, 80, 220, 325, 1)}${line(360, 80, 220, 325, 1)}${line(80, 80, 220, 160)}${line(360, 80, 220, 160)}${line(220, 160, 220, 325)}${tag(220, 80, 0, t.not, 'non')}${tag(150, 202, 60, t.not, 'non')}${tag(290, 202, -60, t.not, 'non')}${tag(154, 122, 30, t.is, 'oui')}${tag(286, 122, -30, t.is, 'oui')}${tag(220, 236, 0, t.is, 'oui')}${node(80, 80, 54, t.father, 'pers')}${node(360, 80, 54, t.son, 'pers')}${node(220, 325, 54, t.spirit, 'pers')}${node(220, 160, 42, t.god, 'dieu')}</svg>`;
  }

  function arbre(t) {
    const rows = [[30, 48], [78, 86], [126, 126], [274, 144], [226, 162]];
    let s = `<svg class="arbre" viewBox="0 0 392 304" role="img" aria-label="${t.alt}">`;
    rows.forEach(([y, x]) => s += `<path class="tr" d="M${x} 178C${x + 20} 178 ${x + 6} ${y} ${x + 34} ${y}H220"/><circle class="pt" cx="${x}" cy="178" r="3.500"/><circle class="pt" cx="220" cy="${y}" r="3.500"/>`);
    s += '<path class="tronc" d="M12 178H220"/><circle class="pt" cx="220" cy="178" r="4.500"/>';
    [[34, 200, '431'], [72, 200, '451'], [108, 200, '1054'], [62, 232, t.xvi]].forEach(([x, y, w]) => s += `<text x="${x}" y="${y}" class="ad">${w}</text>`);
    [30, 78, 126, 178, 226, 274].forEach((y, i) => s += `<text x="232" y="${y + 5}" class="an">${t.names[i]}</text>`);
    return s + '</svg>';
  }
  return { logo, bouclier, arbre };
})();
if (typeof module !== 'undefined') module.exports = Schemas;
