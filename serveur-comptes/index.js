// Le serveur des comptes : pseudo + mot de passe, carnets chiffrés, et le parvis (chat public).
// Le mot de passe ne quitte jamais le navigateur : on reçoit une « preuve » calculée à partir de lui.
import { DurableObject } from 'cloudflare:workers';
import { juger, pseudoValide } from './moderation.js';

const SITES = ['https://zero1fi.github.io', 'http://localhost:4173', 'http://127.0.0.1:4173'];
const MIN = 6e4, HEURE = 36e5, JOUR = 864e5, TOUJOURS = 8e15;
const HEX = /^[0-9a-f]{64}$/, B64 = /^[A-Za-z0-9+/=]{40,200}$/;
const ZEROS = 16; // difficulté du calcul demandé à l'inscription

const hex = b => [...new Uint8Array(b)].map(o => o.toString(16).padStart(2, '0')).join('');
const alea = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const utf = s => new TextEncoder().encode(s);
let cleHmac;
async function sceau(env, s) {
  if (!env.SECRET) throw new Error('SECRET manquant');
  cleHmac ||= await crypto.subtle.importKey('raw', utf(env.SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', cleHmac, utf(s)));
}
const sql = (env, q, ...v) => env.BASE.prepare(q).bind(...v);

// Une adresse IPv6 change sans cesse : on ne garde que le réseau (/64), qui désigne une seule box.
function reseau(ip) {
  if (!ip.includes(':')) return ip;
  const [g, d] = ip.toLowerCase().split('::'), a = g ? g.split(':') : [], b = d ? d.split(':') : [];
  const tout = d === undefined ? a : [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b];
  return tout.slice(0, 4).map(x => x.replace(/^0+(?=.)/, '')).join(':');
}
const adresse = (req, env) => sceau(env, 'ip ' + reseau((env.ESSAI && req.headers.get('X-Essai-Ip')) || req.headers.get('CF-Connecting-IP') || 'local'));

// Compte les essais ; renvoie faux au-delà de max pendant la durée.
async function encore(env, cle, max, duree) {
  const t = Date.now();
  const r = await sql(env, 'INSERT INTO essais (cle, n, fin) VALUES (?1, 1, ?2) ON CONFLICT (cle) DO UPDATE SET n = CASE WHEN fin < ?3 THEN 1 ELSE n + 1 END, fin = CASE WHEN fin < ?3 THEN ?2 ELSE fin END RETURNING n', cle, t + duree, t).first();
  return r.n <= max;
}
const banni = (env, ip) => sql(env, 'SELECT fin, motif FROM bans WHERE ip = ? AND fin > ?', ip, Date.now()).first();
const bannirIp = (env, ip, duree, motif, compte = '') => sql(env, 'INSERT INTO bans (ip, fin, motif, compte) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (ip) DO UPDATE SET fin = MAX(fin, ?2), motif = ?3, compte = ?4', ip, Math.min(TOUJOURS, Date.now() + duree), motif, compte);

// Serveurs loués et Tor : ce sont les robots qui passent par là.
const ROBOTS = /amazon|aws|google (?:cloud|llc)|microsoft|digitalocean|hetzner|linode|vultr|choopa|contabo|leaseweb|m247|datacamp|oracle|alibaba|tencent|ovh sas|scaleway|online s\.?a\.?s|hostinger|ionos|g-core|psychz|quadranet|colocrossing|hostwinds|zenlayer/i;
const louche = req => req.cf && (req.cf.country === 'T1' || ROBOTS.test(req.cf.asOrganization || ''));

async function defiBon(env, d, n) {
  const m = /^(\d{13})\.([0-9a-f]{32})\.([0-9a-f]{64})$/.exec(d || '');
  if (!m || !Number.isSafeInteger(n) || n < 0 || Date.now() - m[1] > 30 * MIN || await sceau(env, `defi ${m[1]}.${m[2]}`) !== m[3]) return false;
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', utf(`${d}:${n}`)));
  if (((h[0] << 8) | h[1]) >>> (16 - ZEROS)) return false;
  return encore(env, 'defi ' + m[2], 1, HEURE);
}

async function ouvrir(env, id) {
  const jeton = alea(32);
  await sql(env, 'INSERT INTO sessions (jeton, compte, fin) VALUES (?, ?, ?)', await sceau(env, 'jeton ' + jeton), id, Date.now() + 180 * JOUR).run();
  return jeton;
}
const parJeton = async (env, jeton) => HEX.test(jeton || '') ? sql(env, 'SELECT c.* FROM sessions s JOIN comptes c ON c.id = s.compte WHERE s.jeton = ? AND s.fin > ?', await sceau(env, 'jeton ' + jeton), Date.now()).first() : null;
const fiche = c => ({ pseudo: c.pseudo, role: c.role, cree: c.cree, ban: c.ban > Date.now() ? c.ban : 0, motif: c.motif });

const ACTIONS = {
  async libre({ env, d, ip }) {
    if (await banni(env, ip)) return [{ erreur: 'bloque' }, 403];
    if (!await encore(env, 'libre ' + ip, 60, HEURE)) return [{ erreur: 'vite' }, 429];
    const p = String(d.pseudo || '').normalize('NFC').trim();
    if (!pseudoValide(p)) return [{ erreur: 'pseudo' }, 400];
    if (await sql(env, 'SELECT 1 FROM ips WHERE ip = ? AND (libre = 0 OR libre > ?)', ip, Date.now()).first()) return [{ erreur: 'ip' }, 403];
    if (await sql(env, 'SELECT 1 FROM comptes WHERE cle = ?', p.toLowerCase()).first()) return [{ erreur: 'pris' }, 409];
    const t = `${Date.now()}.${alea(16)}`;
    return [{ defi: `${t}.${await sceau(env, 'defi ' + t)}`, zeros: ZEROS }];
  },

  async creer({ env, d, ip, req }) {
    if (await banni(env, ip)) return [{ erreur: 'bloque' }, 403];
    // champ invisible rempli : seul un robot le voit
    if (d.site) { await bannirIp(env, ip, 30 * JOUR, 'robot').run(); return [{ erreur: 'bloque' }, 403]; }
    if (louche(req)) return [{ erreur: 'vpn' }, 403];
    if (!await encore(env, 'creer ' + ip, 20, HEURE)) return [{ erreur: 'vite' }, 429];
    const mauvais = async (erreur, status) => {
      if (!await encore(env, 'abus ' + ip, 6, JOUR)) await bannirIp(env, ip, 30 * JOUR, 'robot').run();
      return [{ erreur }, status];
    };
    if (!await defiBon(env, d.defi, d.n)) return mauvais('robot', 403);
    const pseudo = String(d.pseudo || '').normalize('NFC').trim(), cle = pseudo.toLowerCase();
    if (!pseudoValide(pseudo)) return [{ erreur: 'pseudo' }, 400];
    if (!HEX.test(d.preuve) || !HEX.test(d.phrase) || !B64.test(d.envMdp) || !B64.test(d.envPhrase) || d.age !== true) return [{ erreur: 'champs' }, 400];
    if (['BAN', 'INSULTE'].includes(await juger(env, pseudo))) return [{ erreur: 'pseudo' }, 400];
    const id = alea(16), t = Date.now();
    await sql(env, 'DELETE FROM ips WHERE ip = ? AND libre > 0 AND libre < ?', ip, t).run();
    const pris = await sql(env, 'INSERT INTO ips (ip, compte) VALUES (?, ?) ON CONFLICT DO NOTHING', ip, id).run();
    if (!pris.meta.changes) return mauvais('ip', 403);
    const r = await sql(env, 'INSERT INTO comptes (id, pseudo, cle, preuve, phrase, env_mdp, env_phrase, ip, cree) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING', id, pseudo, cle, await sceau(env, `preuve ${id} ${d.preuve}`), await sceau(env, 'phrase ' + d.phrase), d.envMdp, d.envPhrase, ip, t).run();
    if (!r.meta.changes) { await sql(env, 'DELETE FROM ips WHERE ip = ? AND compte = ?', ip, id).run(); return [{ erreur: 'pris' }, 409]; }
    return [{ jeton: await ouvrir(env, id), pseudo, role: '', cree: t, ban: 0 }];
  },

  async entrer({ env, d, ip }) {
    const cle = String(d.pseudo || '').normalize('NFC').trim().toLowerCase().slice(0, 40);
    const b = await banni(env, ip);
    if (b?.motif === 'robot') return [{ erreur: 'bloque' }, 403];
    if (!HEX.test(d.preuve)) return [{ erreur: 'champs' }, 400];
    if (!await encore(env, 'entrer ' + ip, 12, 15 * MIN) || !await encore(env, 'compte ' + cle, 60, HEURE)) return [{ erreur: 'vite' }, 429];
    const c = await sql(env, 'SELECT * FROM comptes WHERE cle = ?', cle).first();
    if (!c || await sceau(env, `preuve ${c.id} ${d.preuve}`) !== c.preuve) return [{ erreur: 'faux' }, 401];
    return [{ jeton: await ouvrir(env, c.id), env: c.env_mdp, ...fiche(c) }];
  },

  // La phrase secrète : d'abord on récupère l'enveloppe, puis on pose le nouveau mot de passe.
  async phrase({ env, d, ip }) {
    if ((await banni(env, ip))?.motif === 'robot') return [{ erreur: 'bloque' }, 403];
    if (!await encore(env, 'phrase ' + ip, 10, HEURE)) return [{ erreur: 'vite' }, 429];
    if (!HEX.test(d.phrase)) return [{ erreur: 'champs' }, 400];
    const c = await sql(env, 'SELECT * FROM comptes WHERE phrase = ?', await sceau(env, 'phrase ' + d.phrase)).first();
    if (!c) return [{ erreur: 'phrase' }, 401];
    if (!d.preuve) return [{ pseudo: c.pseudo, env: c.env_phrase }];
    if (!HEX.test(d.preuve) || !B64.test(d.envMdp)) return [{ erreur: 'champs' }, 400];
    await env.BASE.batch([
      sql(env, 'UPDATE comptes SET preuve = ?, env_mdp = ? WHERE id = ?', await sceau(env, `preuve ${c.id} ${d.preuve}`), d.envMdp, c.id),
      sql(env, 'DELETE FROM sessions WHERE compte = ?', c.id)
    ]);
    return [{ jeton: await ouvrir(env, c.id), ...fiche(c) }];
  },

  async moi({ c }) { return [fiche(c)]; },

  async sortir({ env, jeton, c, d }) {
    await (d.partout ? sql(env, 'DELETE FROM sessions WHERE compte = ?', c.id) : sql(env, 'DELETE FROM sessions WHERE jeton = ?', await sceau(env, 'jeton ' + jeton))).run();
    return [{}];
  },

  async motdepasse({ env, d, c }) {
    if (!await encore(env, 'mdp ' + c.id, 10, HEURE)) return [{ erreur: 'vite' }, 429];
    if (!HEX.test(d.ancienne) || await sceau(env, `preuve ${c.id} ${d.ancienne}`) !== c.preuve) return [{ erreur: 'faux' }, 403];
    const q = [];
    if (d.preuve !== undefined) {
      if (!HEX.test(d.preuve) || !B64.test(d.envMdp)) return [{ erreur: 'champs' }, 400];
      q.push(sql(env, 'UPDATE comptes SET preuve = ?, env_mdp = ? WHERE id = ?', await sceau(env, `preuve ${c.id} ${d.preuve}`), d.envMdp, c.id));
    } else {
      if (!HEX.test(d.phrase) || !B64.test(d.envPhrase)) return [{ erreur: 'champs' }, 400];
      q.push(sql(env, 'UPDATE comptes SET phrase = ?, env_phrase = ? WHERE id = ?', await sceau(env, 'phrase ' + d.phrase), d.envPhrase, c.id));
    }
    q.push(sql(env, 'DELETE FROM sessions WHERE compte = ?', c.id));
    await env.BASE.batch(q);
    return [{ jeton: await ouvrir(env, c.id) }];
  },

  async effacer({ env, d, c }) {
    if (!await encore(env, 'mdp ' + c.id, 10, HEURE)) return [{ erreur: 'vite' }, 429];
    if (!HEX.test(d.ancienne) || await sceau(env, `preuve ${c.id} ${d.ancienne}`) !== c.preuve) return [{ erreur: 'faux' }, 403];
    const parvis = env.PARVIS.get(env.PARVIS.idFromName('parvis'));
    await parvis.oublier(c.id);
    await env.BASE.batch([
      sql(env, 'DELETE FROM donnees WHERE compte = ?', c.id), sql(env, 'DELETE FROM sessions WHERE compte = ?', c.id),
      sql(env, 'DELETE FROM signalements WHERE compte = ?', c.id), sql(env, 'DELETE FROM messages WHERE compte = ?', c.id), sql(env, 'DELETE FROM refus WHERE compte = ?', c.id),
      // l'adresse reste prise 7 jours, pour ne pas effacer et recréer en boucle
      sql(env, 'UPDATE ips SET libre = ? WHERE compte = ?', Date.now() + 7 * JOUR, c.id), sql(env, 'DELETE FROM comptes WHERE id = ?', c.id)
    ]);
    return [{}];
  },

  // Les carnets : des blocs chiffrés, sous des noms illisibles
  async prendre({ env, d, c }) {
    const r = await sql(env, 'SELECT cle, contenu, maj FROM donnees WHERE compte = ? AND maj > ? ORDER BY maj LIMIT 2100', c.id, Number(d.depuis) || 0).all();
    return [{ docs: r.results, ...fiche(c) }];
  },
  async poser({ env, d, c }) {
    const docs = Array.isArray(d.docs) ? d.docs.slice(0, 20) : [];
    if (docs.some(x => !/^[0-9a-f]{32}$/.test(x?.cle) || typeof x.contenu !== 'string' || x.contenu.length > 300000 || !/^[A-Za-z0-9+/=]+$/.test(x.contenu))) return [{ erreur: 'champs' }, 400];
    if (!docs.length) return [{ maj: 0 }];
    const s = await sql(env, 'SELECT COUNT(*) AS n, COALESCE(SUM(LENGTH(contenu)), 0) AS o FROM donnees WHERE compte = ?', c.id).first();
    if (s.n > 2000 || s.o + docs.reduce((a, x) => a + x.contenu.length, 0) > 6e6) return [{ erreur: 'plein' }, 413];
    const maj = Date.now();
    await env.BASE.batch(docs.map(x => sql(env, 'INSERT INTO donnees (compte, cle, contenu, maj) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (compte, cle) DO UPDATE SET contenu = ?3, maj = ?4', c.id, x.cle, x.contenu, maj)));
    return [{ maj }];
  }
};
const OUVERTES = ['libre', 'creer', 'entrer', 'phrase'];

export default {
  async fetch(req, env) {
    const origine = req.headers.get('Origin');
    if (!SITES.includes(origine)) return new Response(null, { status: 403 });
    const h = { 'Access-Control-Allow-Origin': origine, 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Max-Age': '86400', Vary: 'Origin', 'Cache-Control': 'no-store' };
    const dire = (o, status = 200) => Response.json(o, { status, headers: h });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const nom = new URL(req.url).pathname.slice(1);
    try {
      const brute = req.headers.get('CF-Connecting-IP') || 'local';
      if (!(await env.RYTHME.limit({ key: brute })).success) return dire({ erreur: 'vite' }, 429);
      const ip = await adresse(req, env);
      if (nom === 'parvis') {
        if (req.headers.get('Upgrade') !== 'websocket') return dire({ erreur: 'ws' }, 426);
        return env.PARVIS.get(env.PARVIS.idFromName('parvis')).fetch('https://parvis/', { headers: { Upgrade: 'websocket', 'X-Ip': ip } });
      }
      if (req.method !== 'POST' || !Object.hasOwn(ACTIONS, nom)) return dire({ erreur: 'rien' }, 404);
      const corps = await req.text();
      if (corps.length > 2e6) return dire({ erreur: 'long' }, 413);
      let d;
      try { d = JSON.parse(corps || '{}'); } catch { return dire({ erreur: 'json' }, 400); }
      if (!d || typeof d !== 'object') return dire({ erreur: 'json' }, 400);
      const jeton = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
      const c = OUVERTES.includes(nom) ? null : await parJeton(env, jeton);
      if (!c && !OUVERTES.includes(nom)) return dire({ erreur: 'session' }, 401);
      const [o, status] = await ACTIONS[nom]({ env, d, ip, req, jeton, c });
      return dire(o, status);
    } catch (e) {
      console.error(nom, e?.message);
      return dire({ erreur: 'panne' }, 500);
    }
  },

  // chaque nuit, on efface ce qui ne sert plus
  async scheduled(_, env) {
    const t = Date.now(), mois = t - 30 * JOUR;
    await env.BASE.batch([
      sql(env, 'DELETE FROM essais WHERE fin < ?', t), sql(env, 'DELETE FROM sessions WHERE fin < ?', t), sql(env, 'DELETE FROM bans WHERE fin < ?', t),
      sql(env, 'DELETE FROM ips WHERE libre > 0 AND libre < ?', t), sql(env, 'DELETE FROM messages WHERE le < ?', mois), sql(env, 'DELETE FROM refus WHERE le < ?', mois),
      sql(env, 'DELETE FROM signalements WHERE message NOT IN (SELECT id FROM messages)'), sql(env, 'UPDATE comptes SET fautes = 0 WHERE fautes > 0 AND faute_le < ? AND ban < ?', mois, t)
    ]);
  }
};

// ---------- Le parvis ----------
const PAR_JOUR = 500; // messages relus par l'IA chaque jour, pour rester dans le quota gratuit
const PEINES = [0, 0, HEURE, JOUR, 7 * JOUR]; // 1re faute : avertissement, puis de plus en plus long, puis à vie

export class Parvis extends DurableObject {
  occupe = new Set(); // comptes dont un message est en relecture
  envoie(ws, o) { try { ws.send(JSON.stringify(o)); } catch {} }
  tous(o) { for (const ws of this.ctx.getWebSockets()) this.envoie(ws, o); }
  nombre(sauf) {
    const g = new Set();
    for (const ws of this.ctx.getWebSockets()) if (ws !== sauf) { const a = ws.deserializeAttachment(); g.add(a?.id || a?.ip); }
    this.tous({ t: 'nombre', n: g.size });
  }

  async fetch(req) {
    const ip = req.headers.get('X-Ip'), ici = this.ctx.getWebSockets();
    if (ici.length >= 400 || ici.filter(w => w.deserializeAttachment()?.ip === ip).length >= 8) return new Response(null, { status: 429 });
    const { 0: client, 1: ws } = new WebSocketPair();
    this.ctx.acceptWebSocket(ws);
    ws.serializeAttachment({ ip });
    const r = await sql(this.env, 'SELECT id, pseudo, texte, le FROM messages WHERE cache = 0 ORDER BY id DESC LIMIT 80').all();
    this.envoie(ws, { t: 'fil', fil: r.results.reverse() });
    this.nombre();
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketClose(ws) { this.nombre(ws); }
  webSocketError(ws) { this.nombre(ws); }

  async webSocketMessage(ws, brut) {
    if (typeof brut !== 'string' || brut.length > 4000) return ws.close(1009);
    let d;
    try { d = JSON.parse(brut); } catch { return; }
    const a = ws.deserializeAttachment();
    try {
      if (d?.t === 'moi') return await this.moi(ws, a, d);
      if (!a.id) return this.envoie(ws, { t: 'non', r: 'session' });
      const c = await parJeton(this.env, a.jeton);
      if (!c) { ws.serializeAttachment({ ip: a.ip }); return this.envoie(ws, { t: 'non', r: 'session' }); }
      if (d.t === 'dire') await this.dire(ws, a, c, d.m);
      else if (d.t === 'signaler') await this.signaler(ws, c, d.id);
      else if (c.role === 'admin') await this.admin(ws, c, d);
    } catch (e) { console.error('parvis', e?.message); this.envoie(ws, { t: 'non', r: 'PANNE' }); }
  }

  async moi(ws, a, d) {
    if ((a.n = (a.n || 0) + 1) > 10) return ws.close(1008);
    const c = await parJeton(this.env, d.jeton);
    ws.serializeAttachment(c ? { ip: a.ip, n: a.n, id: c.id, jeton: d.jeton } : { ip: a.ip, n: a.n });
    if (!c) return this.envoie(ws, { t: 'non', r: 'session' });
    const b = await banni(this.env, a.ip);
    this.envoie(ws, { t: 'moi', ...fiche(c), ...(b && c.ban < Date.now() && { ban: b.fin, motif: b.motif }) });
    this.nombre();
  }

  async dire(ws, a, c, m) {
    const env = this.env, t = Date.now();
    const texte = String(m || '').normalize('NFC').replace(/[\u0000-\u0008\u000b-\u001f​-‏‪-‮⁠-⁩﻿]/g, '').replace(/\n{3,}/g, '\n\n').trim();
    const non = (r, plus) => this.envoie(ws, { t: 'non', r, ...plus });
    if (!texte || texte.length > 500) return non('long');
    if (c.ban > t) return non('banni', { ban: c.ban, motif: c.motif });
    const b = await banni(env, a.ip);
    if (b) return non('banni', { ban: b.fin, motif: b.motif });
    if (this.occupe.has(c.id)) return non('vite');
    this.occupe.add(c.id);
    try {
      if (!await encore(env, 'm5 ' + c.id, 1, 4000) || !await encore(env, 'mh ' + c.id, 40, HEURE)) return non('vite');
      if (!await encore(env, 'mj ' + new Date().toISOString().slice(0, 10), PAR_JOUR, JOUR)) return non('plein');
      const v = await juger(env, texte);
      if (v === 'OK' || v === 'DETRESSE') {
        // un bannissement a pu tomber pendant la relecture
        if (!await sql(env, 'SELECT 1 FROM comptes WHERE id = ? AND ban < ?', c.id, t).first()) return non('banni', { ban: TOUJOURS });
        const r = await sql(env, 'INSERT INTO messages (compte, pseudo, texte, le) VALUES (?, ?, ?, ?) RETURNING id', c.id, c.pseudo, texte, t).first();
        this.tous({ t: 'dit', id: r.id, pseudo: c.pseudo, texte, le: t });
        return this.envoie(ws, { t: 'passe', aide: v === 'DETRESSE' });
      }
      if (['PANNE', 'CONTACT', 'DANGER', 'GROSSIER'].includes(v)) return non(v);
      await sql(env, 'INSERT INTO refus (compte, pseudo, texte, motif, le) VALUES (?, ?, ?, ?, ?)', c.id, c.pseudo, texte, v, t).run();
      const n = c.faute_le < t - 30 * JOUR ? 1 : c.fautes + 1, peine = v === 'BAN' ? TOUJOURS : n < PEINES.length ? PEINES[n] : TOUJOURS;
      const ban = peine ? Math.min(TOUJOURS, t + peine) : 0;
      await sql(env, 'UPDATE comptes SET fautes = ?, faute_le = ?, ban = MAX(ban, ?), motif = ? WHERE id = ?', n, t, ban, v, c.id).run();
      if (ban === TOUJOURS) await this.chasser(c, a.ip, v, v === 'BAN');
      non(ban ? 'banni' : v, { ban, motif: v, faute: n });
    } finally { this.occupe.delete(c.id); }
  }

  async chasser(c, ip, motif, tout) {
    const q = [bannirIp(this.env, c.ip, TOUJOURS, motif, c.id)];
    if (ip && ip !== c.ip) q.push(bannirIp(this.env, ip, TOUJOURS, motif, c.id));
    await this.env.BASE.batch(q);
    if (tout) await this.oublier(c.id);
  }
  // retire tous les messages de quelqu'un
  async oublier(id) {
    const r = await sql(this.env, 'SELECT id FROM messages WHERE compte = ?', id).all();
    await sql(this.env, 'UPDATE messages SET cache = 1 WHERE compte = ?', id).run();
    if (r.results.length) this.tous({ t: 'ote', ids: r.results.map(x => x.id) });
  }

  async signaler(ws, c, id) {
    const m = await sql(this.env, 'SELECT compte FROM messages WHERE id = ? AND cache = 0', Number(id) || 0).first();
    if (!m || m.compte === c.id || !await encore(this.env, 'sig ' + c.id, 15, JOUR)) return;
    await sql(this.env, 'INSERT INTO signalements (message, compte) VALUES (?, ?) ON CONFLICT DO NOTHING', Number(id), c.id).run();
    const { n } = await sql(this.env, 'SELECT COUNT(*) AS n FROM signalements WHERE message = ?', Number(id)).first();
    if (n >= 3 || c.role === 'admin') { await sql(this.env, 'UPDATE messages SET cache = 1 WHERE id = ?', Number(id)).run(); this.tous({ t: 'ote', ids: [Number(id)] }); }
    this.envoie(ws, { t: 'signale', id });
  }

  async admin(ws, moi, d) {
    const env = this.env, id = Number(d.id) || 0;
    if (d.t === 'oter') { await sql(env, 'UPDATE messages SET cache = 1 WHERE id = ?', id).run(); this.tous({ t: 'ote', ids: [id] }); }
    if (d.t === 'bannir') {
      const c = await sql(env, 'SELECT c.* FROM messages m JOIN comptes c ON c.id = m.compte WHERE m.id = ?', id).first();
      if (!c || c.id === moi.id || c.role === 'admin') return;
      await sql(env, 'UPDATE comptes SET ban = ?, motif = ? WHERE id = ?', TOUJOURS, 'admin', c.id).run();
      await this.chasser(c, null, 'admin', true);
    }
    if (d.t === 'lever') {
      const c = await sql(env, 'SELECT id, ip FROM comptes WHERE cle = ?', String(d.pseudo || '').toLowerCase()).first();
      if (c) await env.BASE.batch([sql(env, "UPDATE comptes SET ban = 0, motif = '', fautes = 0 WHERE id = ?", c.id), sql(env, 'DELETE FROM bans WHERE compte = ? OR ip = ?', c.id, c.ip)]);
    }
    const [b, s, r] = await env.BASE.batch([
      sql(env, 'SELECT pseudo, ban, motif, fautes FROM comptes WHERE ban > ? ORDER BY faute_le DESC LIMIT 100', Date.now()),
      sql(env, 'SELECT m.id, m.pseudo, m.texte, m.cache, COUNT(*) AS n FROM signalements s JOIN messages m ON m.id = s.message GROUP BY m.id ORDER BY m.id DESC LIMIT 30'),
      sql(env, 'SELECT pseudo, texte, motif, le FROM refus ORDER BY id DESC LIMIT 30')
    ]);
    this.envoie(ws, { t: 'admin', bannis: b.results, signales: s.results, refus: r.results });
  }
}
