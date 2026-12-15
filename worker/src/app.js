// ---- Invoicing-app gateway (app v211+) ----
// The GitHub token for the private data repo lives ONLY in this worker (env.GH_TOKEN). The phones never keep a GitHub token:
// each phone proves its role with the PIN it already uses and gets a signed session; every read/write of the data repo then goes
// through POST /app/gh with that session. A stolen session can only reach the app's own data files (never other repos, never this
// file), it expires, and a whole generation can be cancelled by bumping `gen` in app_auth.json.
//
// app_auth.json (in the data repo, never readable through /app/gh):
//   { v:1, gen, admin:[{id,s,h,at}], partner:[{id:'p',s,h,at}], fails:{admin:{n,lvl,until}, partner:{...}}, used:[ticket nonces], en:{role:{at,same}} }
//   h = HMAC(key, 'pin|role|salt|pin'). The key is env.APP_SECRET (a worker secret, made once by the deploy workflow), so the file alone can't be brute-forced.
//
// Endpoints (POST, Origin must be the app):
//   /app/enroll  {role,pin,token}  one-time move of a phone from its old GitHub token: the token is only checked against GitHub, then dropped
//   /app/login   {role,pin}        PIN -> session (10 wrong in a row locks the role 15 min, doubling up to 24 h; each attempt is reserved first)
//   /app/setpin  {role,pin}        + session: keep the server PIN in step with a PIN changed in the app
//   /app/ticket  {}                + admin session: 48 h one-use ticket for a data-entry phone (goes inside the encrypted join link)
//   /app/join    {ticket,pin}      ticket -> sets the data-entry PIN -> session
//   /app/gh?m=GET|PUT|DELETE&p=<path>[&raw=1]   + session: the data repo's contents API, body and answer passed through untouched

const AUTH = 'app_auth.json';
const SESS_MS = 180 * 864e5, TICKET_MS = 48 * 3600e3, MAX_ADMIN = 3, FAILS = 10, LOCK_MS = 15 * 60e3, LOCK_MAX = 24 * 3600e3;
const ROLES = ['admin', 'partner'];
const PIN_RE = /^[0-9]{4,12}$/;
const enc = new TextEncoder();
const b64u = buf => { const b = new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') };
const b64uStr = s => b64u(enc.encode(s));
const unb64uStr = s => new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
const b64e = s => { const b = enc.encode(s); let o = ''; for (let i = 0; i < b.length; i += 0x8000) o += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(o) };
const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g, '')), c => c.charCodeAt(0)));
const rand = n => b64u(crypto.getRandomValues(new Uint8Array(n)));
const safeEq = (a, b) => { a = String(a); b = String(b); if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 };
const sleep = ms => new Promise(r => setTimeout(r, ms));

let KEY = null, KEYSRC = '';
async function hkey(env) {
  const src = env.APP_SECRET && String(env.APP_SECRET).length >= 32 ? 'a|' + env.APP_SECRET : '';   // made once by the deploy workflow, never printed; without it the gateway stays off and the phones keep working with their old token
  if (!src) return null;
  if (KEY && KEYSRC === src) return KEY;
  KEY = await crypto.subtle.importKey('raw', enc.encode('rax3d-app|' + src), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); KEYSRC = src;
  return KEY;
}
const mac = async (env, s) => b64u(await crypto.subtle.sign('HMAC', await hkey(env), enc.encode(s)));
const pinHash = (env, role, salt, pin) => mac(env, 'pin|' + role + '|' + salt + '|' + pin);

const GH = 'https://api.github.com/repos/';
const ghH = (token, accept) => ({ Authorization: 'Bearer ' + token, Accept: accept || 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'rax3d-app' });
const fresh = () => ({ v: 1, gen: 1, admin: [], partner: [], fails: {}, used: [], en: {} });
const norm = d => Object.assign(fresh(), d || {});
async function authRead(env) {
  const r = await fetch(GH + env.GH_REPO + '/contents/' + AUTH, { headers: ghH(env.GH_TOKEN), cache: 'no-store' });
  if (r.status === 404) return { data: null, sha: null };
  if (!r.ok) throw new Error('gh ' + r.status);
  const j = await r.json(); return { data: JSON.parse(b64d(j.content)), sha: j.sha };
}
let GEN = { g: 0, t: 0 };
// read-modify-write with the file sha: two isolates can never both win, so every login attempt is counted
async function authUpdate(env, fn, msg) {
  for (let i = 0; i < 6; i++) {
    const c = await authRead(env), cur = norm(c.data), nd = fn(JSON.parse(JSON.stringify(cur)));
    if (nd === undefined) { GEN = { g: cur.gen, t: Date.now() }; return cur; }
    const body = { message: msg || 'دخول برنامج الفواتير', content: b64e(JSON.stringify(nd)) }; if (c.sha) body.sha = c.sha;
    const r = await fetch(GH + env.GH_REPO + '/contents/' + AUTH, { method: 'PUT', headers: { ...ghH(env.GH_TOKEN), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.ok) { GEN = { g: nd.gen, t: Date.now() }; return nd; }
    if (r.status !== 409 && r.status !== 422) throw new Error('gh ' + r.status);
    await sleep(300 + Math.random() * 500);
  }
  throw new Error('busy');
}
async function curGen(env) {
  if (GEN.g && Date.now() - GEN.t < 60e3) return GEN.g;
  const c = await authRead(env); GEN = { g: norm(c.data).gen, t: Date.now() }; return GEN.g;
}

async function mint(env, role, k, gen) {
  const p = b64uStr(JSON.stringify({ r: role, k, g: gen, e: Date.now() + SESS_MS }));
  return p + '.' + await mac(env, 's|' + p);
}
async function sessOf(env, s) {
  const m = /^([\w-]{10,400})\.([\w-]{40,50})$/.exec(String(s || '')); if (!m) return null;
  if (!safeEq(await mac(env, 's|' + m[1]), m[2])) return null;
  let j; try { j = JSON.parse(unb64uStr(m[1])) } catch { return null }
  if (!j || !ROLES.includes(j.r) || !(j.e > Date.now())) return null;
  if (j.g !== await curGen(env)) return null;
  return j;
}
async function findEntry(env, d, role, pin) {
  for (const e of d[role] || []) if (e && e.s && e.h && safeEq(await pinHash(env, role, e.s, pin), e.h)) return e;
  return null;
}
// admin: up to 3 phones, each with its own PIN (the admin PIN is per phone in the app); partner: one shared PIN (it lives in shared.json)

// counts the attempt BEFORE the PIN is checked, so parallel guesses can't slip past the limit
async function reserve(env, role) {
  let locked = 0, justLocked = false; const now = Date.now();
  const d = await authUpdate(env, x => {
    const f = Object.assign({ n: 0, lvl: 0, until: 0 }, x.fails[role]);
    if (f.until > now) { locked = f.until; return undefined; }
    f.n++;
    if (f.n >= FAILS) { f.until = now + Math.min(LOCK_MS * Math.pow(2, f.lvl), LOCK_MAX); f.lvl++; f.n = 0; justLocked = true; }
    x.fails[role] = f; return x;
  }, 'محاولة دخول ' + role);
  return { d, locked, justLocked };
}

const PATH_OK = /^[A-Za-z0-9_][A-Za-z0-9._\-\/]{0,199}$/;
const ROOT_DENY = ['app_auth.json', 'push_vapid.json'];
function pathOk(p, m, role) {
  p = String(p || '');
  if (!PATH_OK.test(p) || p.includes('..') || p.includes('//') || p.endsWith('/') || /(^|\/)\./.test(p)) return false;
  if (!p.includes('/')) {   // top level: the app's own json files, and the custom-orders folder listing
    if (ROOT_DENY.includes(p)) return false;
    return /\.json$/.test(p) || (p === 'custom' && m === 'GET') || (p === 'online' && m === 'GET');
  }
  if (!/^(backups|online|custom|files)\//.test(p)) return false;
  if (role === 'partner' && m !== 'GET' && p.startsWith('backups/admin/')) return false;   // the data-entry phone reads the owner's log, never rewrites it
  return true;
}

async function proxy(req, env, url, cors) {
  const hdr = { ...cors, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  const fail = (o, s) => new Response(JSON.stringify(o), { status: s, headers: { ...hdr, 'Content-Type': 'application/json' } });
  const ss = await sessOf(env, req.headers.get('X-Rax-S'));
  if (!ss) return fail({ ok: false, reason: 'sess', message: 'Bad credentials' }, 401);
  const m = String(url.searchParams.get('m') || 'GET').toUpperCase(), p = url.searchParams.get('p') || '';
  if (!['GET', 'PUT', 'DELETE'].includes(m)) return fail({ ok: false, reason: 'method' }, 400);
  if (!pathOk(p, m, ss.r)) return fail({ ok: false, reason: 'path', message: 'Not allowed' }, 403);
  const len = +(req.headers.get('Content-Length') || 0);
  if (len > 95e6) return fail({ ok: false, reason: 'big' }, 413);
  const init = { method: m, headers: ghH(env.GH_TOKEN, url.searchParams.get('raw') === '1' ? 'application/vnd.github.raw+json' : null) };
  if (m !== 'GET') { const buf = await req.arrayBuffer(); if (buf.byteLength > 95e6) return fail({ ok: false, reason: 'big' }, 413); if (buf.byteLength) { init.headers['Content-Type'] = 'application/json'; init.body = buf; } }   // passed through as bytes, never parsed (CPU stays tiny)
  const r = await fetch(GH + env.GH_REPO + '/contents/' + p, init);
  return new Response(r.body, { status: r.status, headers: { ...hdr, 'Content-Type': r.headers.get('Content-Type') || 'application/json' } });
}

const lim = new Map();   // per-isolate burst guard (the persistent limit is the reserved attempts in app_auth.json)
function burst(k, n) { const now = Date.now(), a = (lim.get(k) || []).filter(t => now - t < 60e3); if (a.length >= n) return false; a.push(now); lim.set(k, a); return true }

export async function appRoute(req, env, path, out, cors, deps) {
  if (req.method !== 'POST') return out({ ok: false }, 405);
  if (req.headers.get('Origin') !== deps.origin) return out({ ok: false, reason: 'origin' }, 403);
  if (!env.GH_TOKEN || !env.GH_REPO || !(await hkey(env))) return out({ ok: false, reason: 'off' }, 503);
  try {
    if (path === '/app/gh') return await proxy(req, env, new URL(req.url), cors);
    let b; try { b = await req.json() } catch { return out({ ok: false, reason: 'bad' }, 400) }
    b = b && typeof b === 'object' ? b : {};
    const role = String(b.role || ''), pin = String(b.pin || '');

    if (path === '/app/login') {
      if (!ROLES.includes(role) || !PIN_RE.test(pin)) return out({ ok: false, reason: 'bad' }, 400);
      if (!burst('login|' + role, 20)) return out({ ok: false, reason: 'limit' }, 429);
      const c = norm((await authRead(env)).data);
      if (!(c[role] || []).length) return out({ ok: false, reason: 'none' }, 404);
      const r = await reserve(env, role);
      if (r.locked) return out({ ok: false, reason: 'locked', until: r.locked }, 423);
      const e = await findEntry(env, r.d, role, pin);
      if (!e) {
        if (r.justLocked && deps.mail) deps.mail(env, '⚠️ محاولات خاطئة كثيرة لدخول برنامج الفواتير', '<p>انكتب رقم سري خاطئ 10 مرات متتالية لحساب ' + (role === 'admin' ? 'الدعم الفني' : 'مدخل البيانات') + '، فانقفل الدخول مؤقتًا. لو ما كنت أنت، ما يحتاج تسوي شي: الرقم السري ما انكشف.</p>').catch(() => {});
        return out({ ok: false, reason: 'pin' }, 401);
      }
      const d = await authUpdate(env, x => { x.fails[role] = { n: 0, lvl: 0, until: 0 }; return x; }, 'دخول ' + role);
      return out({ ok: true, sess: await mint(env, role, e.id, d.gen) });
    }

    if (path === '/app/enroll') {
      const token = String(b.token || '');
      if (!ROLES.includes(role) || !PIN_RE.test(pin) || !/^[A-Za-z0-9_]{20,255}$/.test(token)) return out({ ok: false, reason: 'bad' }, 400);
      if (!burst('enroll', 10)) return out({ ok: false, reason: 'limit' }, 429);
      // the phone proves it may use the data repo with the token it already has; the token is not kept anywhere
      const t = await fetch(GH + env.GH_REPO, { headers: ghH(token) }).catch(() => null);
      const j = t && t.ok ? await t.json().catch(() => null) : null;
      if (!j || String(j.full_name || '').toLowerCase() !== String(env.GH_REPO).toLowerCase() || j.private !== true) return out({ ok: false, reason: 'token' }, 403);
      const same = safeEq(token, env.GH_TOKEN);   // only a yes/no is kept: the owner must not delete the token the worker itself uses
      let id = '';
      const cur = norm((await authRead(env)).data);
      const old = role === 'admin' ? await findEntry(env, cur, role, pin) : null;   // same phone moving again keeps its slot
      const s = rand(12), h = await pinHash(env, role, s, pin);
      const fin = await authUpdate(env, x => {
        const e = { id: role === 'partner' ? 'p' : ((old && old.id) || rand(6)), s, h, at: Date.now() }; id = e.id;
        if (role === 'partner') x.partner = [e]; else x.admin = [...(x.admin || []).filter(y => y && y.id !== e.id), e].slice(-MAX_ADMIN);
        x.fails[role] = { n: 0, lvl: 0, until: 0 };
        x.en = Object.assign({}, x.en, { [role]: { at: Date.now(), same } });
        return x;
      }, 'ربط جوال ' + role + ' بالسيرفر');
      return out({ ok: true, sess: await mint(env, role, id, fin.gen), same });
    }

    if (path === '/app/join') {
      if (!PIN_RE.test(pin)) return out({ ok: false, reason: 'bad' }, 400);
      if (!burst('join', 10)) return out({ ok: false, reason: 'limit' }, 429);
      const m = /^([\w-]{10,200})\.([\w-]{40,50})$/.exec(String(b.ticket || ''));
      if (!m || !safeEq(await mac(env, 't|' + m[1]), m[2])) return out({ ok: false, reason: 'ticket' }, 403);
      let t; try { t = JSON.parse(unb64uStr(m[1])) } catch { return out({ ok: false, reason: 'ticket' }, 403) }
      if (!t || t.t !== 'join' || !(t.e > Date.now()) || !t.n) return out({ ok: false, reason: 'expired' }, 403);
      const s = rand(12), h = await pinHash(env, 'partner', s, pin); let usedBefore = false;
      const d = await authUpdate(env, x => {
        if ((x.used || []).includes(t.n)) { usedBefore = true; return undefined; }
        x.used = [...(x.used || []), t.n].slice(-30);
        x.partner = [{ id: 'p', s, h, at: Date.now() }]; x.fails.partner = { n: 0, lvl: 0, until: 0 };
        x.en = Object.assign({}, x.en, { partner: { at: Date.now(), same: false } });
        return x;
      }, 'ربط جوال مدخل البيانات برابط');
      if (usedBefore) return out({ ok: false, reason: 'used' }, 403);
      return out({ ok: true, sess: await mint(env, 'partner', 'p', d.gen) });
    }

    // the rest needs a session
    const ss = await sessOf(env, req.headers.get('X-Rax-S'));
    if (!ss) return out({ ok: false, reason: 'sess' }, 401);

    if (path === '/app/setpin') {
      if (!ROLES.includes(role) || !PIN_RE.test(pin)) return out({ ok: false, reason: 'bad' }, 400);
      if (ss.r === 'partner' && role !== 'partner') return out({ ok: false, reason: 'role' }, 403);
      if (!burst('setpin|' + ss.r, 10)) return out({ ok: false, reason: 'limit' }, 429);
      const s = rand(12), h = await pinHash(env, role, s, pin); let id = role === 'partner' ? 'p' : ss.k;
      const d = await authUpdate(env, x => {
        const e = { id, s, h, at: Date.now() };
        if (role === 'partner') x.partner = [e]; else x.admin = [...(x.admin || []).filter(y => y && y.id !== id), e].slice(-MAX_ADMIN);
        x.fails[role] = { n: 0, lvl: 0, until: 0 }; return x;
      }, 'تحديث رقم ' + role);
      return out(role === ss.r ? { ok: true, sess: await mint(env, role, id, d.gen) } : { ok: true });
    }

    if (path === '/app/ticket') {
      if (ss.r !== 'admin') return out({ ok: false, reason: 'role' }, 403);
      const p = b64uStr(JSON.stringify({ t: 'join', n: rand(9), e: Date.now() + TICKET_MS }));
      return out({ ok: true, ticket: p + '.' + await mac(env, 't|' + p) });
    }

    if (path === '/app/me') return out({ ok: true, role: ss.r, until: ss.e });
    return out({ ok: false }, 404);
  } catch (e) {
    return out({ ok: false, reason: 'server', message: String((e && e.message) || e).slice(0, 80) }, 502);
  }
}
export const _test = { pathOk, lim };
