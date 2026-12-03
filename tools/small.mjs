// The small kit: small/dash.css and small/dash.js, the parts of dash-ui a page served by a device needs (an ESP32's own
// page, say), cut out of dash.css and dash.js. It also writes the ESP32 example's page as the board serves it
// (examples/esp32/index.html.gz and page.h: the page with the small kit in it, gzipped).
//
//   node tools/small.mjs            writes them, and says how big they are
//   node tools/small.mjs --check    only says whether they are up to date (npm test does this too)
//   node tools/small.mjs --why      says why each piece of dash.js is in the small kit
//
// What it keeps is KEEP below, and all that those use. KEEP is a promise: a later version adds to it, never takes away.
//
// How dash.js is cut: into its top-level statements, and the statements of its page wiring, each with the comments above
// it. A statement comes along when a kept one names what it declares (a word, or Dash.name), and `name.part = …` comes
// with `name`. The wiring declares little that others use, so the statements of it that stay are listed by hand (WIRING).
// What makes the cut trustworthy, checked on every run: the pieces put back together are dash.js again, byte for byte;
// each piece compiles on its own, begins like a statement and ends like one; nothing in the small file names what only
// the dropped pieces declare. dash.css is cut by its blocks (/* ---- name ---- */), in their order.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import zlib from 'node:zlib';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (f) => readFileSync(root + f, 'utf8');
const args = process.argv.slice(2);

// the Dash functions in the small kit (and Dash.version, Dash.config)
export const KEEP = [
  'esc', 'isNum', '$', 'on', 'store', 'time', 'fmt',
  'pill', 'tag', 'chg', 'stat', 'ago', 'until', 'tone',
  'render', 'api', 'poll', 'live', 'toast', 'copy', 'theme',
  'lines', 'spark', 'gauge', 'bar', 'meter',
  'deviceState', 'signal', 'battery', 'reading', 'device', 'pins',
];
// the statements of the page wiring that stay (a piece of the text of each, found once): all that serves what is kept,
// by mouse, finger and key. The others are for parts that aren't here: forms, unsaved changes, the richer fields, number
// steppers, a password's Show button, sliders, drop zones, codes, Dash.bars' readout. (A statement that declares nothing nobody asks for: so it is
// listed here, or it is gone. node tools/small.mjs --why lists the wiring it keeps.)
const WIRING = [
  'Dash.theme.apply(); // before first paint',
  'if (Dash.store.get(Dash.config.privacyKey) === true)',
  'const syncTopbar = () => {',
  'const ready = () => {',
  "document.addEventListener('DOMContentLoaded', ready); else ready();",
  "matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change'",
  "if ((hit = t.closest('.ip[data-ip]'))) {", // the clicks: an IP, the eye, the theme, copy, a popup's close
  'lastPress = { target: e.target, x: e.clientX, y: e.clientY, seq: lastPress.seq + 1 };',
  "for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => { pressed = false; }, true);",
  'clickOf = e.detail ? lastPress.seq : -1;',
  'const followPrivacy = () => {',
  "window.addEventListener('storage', (e) => { if (e.key === Dash.config.privacyKey) followPrivacy(); });",
  "window.addEventListener('pageshow', (e) => { if (e.persisted) followPrivacy(); });",
  '// tooltips: data-tooltip on hover or keyboard focus',
  "if (t && t.matches(':focus-visible')) showTip(t, 'focus'); else if (tipFor) hideTip();",
  "document.addEventListener('focusout', () => { if (tipFor && tipBy === 'focus') hideTip(); });",
  "window.addEventListener('scroll', () => { if (tipFor) showTip(tipFor); }",
  "if (ip && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleIp(ip); }", // keys: an IP; Escape for a tooltip, popup, menu
  "closest('.shell.collapsed > .sidebar .nav-group > summary')", // the sidebar: a group in the rail
  'Dash.side = { open: () => {', // the sidebar as a drawer (the click that opens it is in the clicks above)
  "if (narrow) narrow.addEventListener?.('change', () => {",
  "if (t === open || (t.closest('.sidebar') && t.closest('a[href], .nav-item:not(summary)') && open.contains(t))) sideDrawer(open, false);",
  "if (open && !popups.length && !document.querySelector('dialog[open], details.menu[open]')) { e.preventDefault(); sideDrawer(open, false); }",
  "for (const p of popups.slice()) if (d.contains(p.el)) p.close();", // a dialog of the page's own: what floats moves with it
  "if (d && d.tagName === 'DIALOG' && e.newState === 'open' && isModal(d)) opened(d);",
  'const showBox = (e) => {', // text boxes with data-private (dots while values are hidden: their CSS is kept)
  "document.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch') showBox(e); });",
  "document.addEventListener('click', showBox);",
  "document.addEventListener('input', (e) => { if (e.target === document.activeElement) showBox(e); });",
  "document.addEventListener('focusout', (e) => { if (e.target.matches?.('[data-private]')) e.target.classList.remove('reveal'); });",
  "document.addEventListener('close', (e) => { // a dialog that closes takes the focus out without a focusout",
];
// what stands in for a piece that would bring much and can't be needed here: name, its stand-in, and the Dash function
// whose absence makes them the same (the build stops if that function is kept)
const STUBS = [
  // a dialog closes at once unless Dash.unsaved watches a form in it with changes; nothing does here
  { name: 'mayClose', text: '  const mayClose = () => null; // (small kit: no Dash.unsaved, so nothing to ask before a dialog closes)\n', unless: 'unsaved' },
];
// the blocks of dash.css that stay (the beginning of each name), in their order
const CSS_KEEP = ['tokens', 'base', 'top bar', 'page', 'surfaces', 'small labels', 'controls', 'tables', 'bars and charts', 'feedback',
  'tabs, menus, tooltips', 'more components', 'more fields', 'tones', 'devices', 'smaller screens', 'high contrast'];
// (left out: the blocks of what dash.js's small part leaves out: Dash.form's checks, the sign-in page, Dash.combobox and
// Dash.datepicker, trees and lists, dashboard tools, boards, unsaved changes. 'more components' has the sidebar as a drawer,
// which the page wiring opens, and parts that need no script; 'more fields' has .private, which Dash.mask puts on)

const fail = (why) => { console.error('small.mjs: ' + why); process.exit(1); };

// ---- cutting dash.js
const js = read('dash.js');
const lines = js.split('\n').map((l, i, all) => (i < all.length - 1 ? l + '\n' : l));
const find = (re, from = 0) => { for (let i = from; i < lines.length; i++) if (re.test(lines[i].replace(/\n$/, ''))) return i; return fail('not found: ' + re); };
const basics = find(/^ {2}\/\/ ---- basics/), wiring = find(/^ {2}\/\/ ---- page wiring/), ifDom = find(/^ {2}if \(hasDom\) \{$/, wiring);
const exportsAt = find(/^ {2}if \(typeof module === 'object'/, ifDom);
let close = exportsAt - 1;
while (lines[close].trim() === '') close--;
if (lines[close] !== '  }\n') fail('the page wiring doesn’t end where it should');

// pieces of lines [from, to): one begins at a line with exactly `indent` spaces and a letter; comments and blank lines at
// that level go with the statement after them, unless what follows them goes on the statement before
const cut = (from, to, indent) => {
  const pad = ' '.repeat(indent), pieces = [];
  let cur = null, waiting = [];
  for (let i = from; i < to; i++) {
    const l = lines[i], body = l.startsWith(pad) ? l.slice(indent) : null;
    const start = body !== null && /^[A-Za-z_$]/.test(body);
    const aside = l.trim() === '' || (body !== null && body.startsWith('//'));
    if (start) { cur = { text: waiting.join('') + l, at: i - waiting.length }; waiting = []; pieces.push(cur); }
    else if (aside) waiting.push(l);
    else { if (!cur) fail(`line ${i + 1} goes on nothing`); cur.text += waiting.join('') + l; waiting = []; }
  }
  if (waiting.length) pieces.push({ text: waiting.join(''), at: to - waiting.length, aside: true });
  return pieces;
};
const top = cut(basics, wiring, 2), wired = cut(ifDom + 1, close, 4);
const head = lines.slice(0, basics).join(''), wiringHead = lines.slice(wiring, ifDom + 1).join(''), tail = lines.slice(close).join('');
if (head + top.map((p) => p.text).join('') + wiringHead + wired.map((p) => p.text).join('') + tail !== js) fail('the pieces are not dash.js again');

// what a piece is: its code without comments (a whole line, or after ; { or , where the quotes before are closed), what it
// declares, what it names. (A comment taken for code only keeps more than is needed; never the other way.)
const even = (s) => ['"', "'", '`'].every((q) => (s.split(q).length - 1) % 2 === 0);
const codeOf = (text) => text.split('\n').filter((l) => !/^\s*\/\//.test(l)).map((l) => {
  const m = /([;{,])\s+\/\/ .*$/.exec(l);
  return m && even(l.slice(0, m.index)) ? l.slice(0, m.index + 1) : l;
}).join('\n');
// skip from s[i] (a quote, a backquote or a slash that begins a literal) to just after the literal
const skipLiteral = (s, i) => {
  const q = s[i];
  if (q === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; return i; }
  if (q === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); return e < 0 ? s.length : e + 2; }
  if (q === '/') { // a regular expression
    let cls = false;
    for (i++; i < s.length; i++) {
      if (s[i] === '\\') i++;
      else if (s[i] === '[') cls = true;
      else if (s[i] === ']') cls = false;
      else if (s[i] === '/' && !cls) { i++; while (/[a-z]/.test(s[i] || '')) i++; return i; }
    }
    return i;
  }
  for (i++; i < s.length; i++) {
    if (s[i] === '\\') i++;
    else if (s[i] === q) return i + 1;
    else if (q === '`' && s[i] === '$' && s[i + 1] === '{') i = skipCode(s, i + 2, '}') - 1;
  }
  return i;
};
// whether a / at s[i] begins a regular expression (or a comment), from what comes before it: an operator, an opening, or a
// word such as return; after a name, a number or a closing it divides
const regexAt = (s, i) => {
  if (s[i + 1] === '/' || s[i + 1] === '*') return true;
  let j = i - 1;
  while (j >= 0 && /\s/.test(s[j])) j--;
  if (j < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(s[j])) return true;
  return /[\w$]/.test(s[j]) && /(?:^|[^\w$.])(?:return|typeof|case|do|else|in|of|new|delete|void|throw|yield|await)$/.test(s.slice(Math.max(0, j - 12), j + 1));
};
// skip code from i to just after the `end` that closes it (at depth 0)
const skipCode = (s, i, end) => {
  let depth = 0;
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '"' || c === "'" || c === '`' || (c === '/' && regexAt(s, i))) { i = skipLiteral(s, i) - 1; continue; }
    if (depth === 0 && end.includes(c)) return i + 1;
    if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth--;
  }
  return i;
};
// the names in code, but not a property's (x.name; ...name is a name)
const wordsOf = (code) => new Set([...code.matchAll(/(?<![\w$])[A-Za-z_$][\w$]*/g)].filter((m) => !(code[m.index - 1] === '.' && code[m.index - 2] !== '.')).map((m) => m[0]));
const declares = (code) => {
  const s = code.trimStart(), names = [];
  let m = /^(?:async\s+)?(?:function\*?|class)\s+([A-Za-z_$][\w$]*)/.exec(s);
  if (m) return [m[1]];
  m = /^(const|let|var)\s+/.exec(s);
  if (!m) return names;
  let i = m[0].length;
  for (;;) {
    const id = /^\s*([A-Za-z_$][\w$]*)\s*/.exec(s.slice(i));
    if (!id) fail('a declaration this can’t read: ' + s.slice(0, 80));
    names.push(id[1]);
    i += id[0].length;
    if (s[i] === '=') i = skipCode(s, i + 1, ',;') - 1;
    if (s[i] === ',') { i++; continue; }
    if (s[i] === ';' || i >= s.length) return names;
    fail(`a declaration this can’t read (${JSON.stringify(s.slice(i, i + 20))}): ` + s.slice(0, 80));
  }
};
const describe = (p, scope) => {
  const code = codeOf(p.text);
  p.scope = scope;
  p.first = code.trim().split('\n')[0] || '';
  p.declares = p.aside ? [] : declares(code);
  const ext = /^([A-Za-z_$][\w$]*)((?:\.[A-Za-z_$][\w$]*)+)\s*=(?!=)/.exec(p.first);
  p.extends = ext ? (ext[1] === 'Dash' ? 'Dash.' + ext[2].split('.')[1] : ext[1]) : null; // Dash.x.y = … extends Dash.x
  if (ext && ext[1] === 'Dash' && ext[2].split('.').length === 2) p.dash = ext[2].slice(1); // Dash.x = … declares Dash.x
  p.words = wordsOf(code);
  p.dashWords = new Set([...code.matchAll(/\bDash\.([A-Za-z_$][\w$]*)/g)].map((x) => x[1]));
  if (/\bDash\[/.test(code)) fail('Dash[…] in: ' + p.first);
  if (!p.aside) { // it compiles alone, and begins and ends like a statement
    try { new vm.Script(`'use strict';\n` + p.text); } catch (e) { fail(`a piece that doesn’t compile alone (${e.message}): ${p.first}`); }
    const last = code.trimEnd().split('\n').pop().replace(/\s\/\/ .*$/, '').trimEnd();
    if (!/[;}]$/.test(last)) fail('a piece that doesn’t end like a statement: ' + p.first);
  }
};
for (const p of top) {
  describe(p, 'top');
  const stub = STUBS.find((x) => p.declares.includes(x.name));
  if (stub) {
    if (p.declares.length !== 1) fail('a stand-in for a piece that declares more: ' + p.first);
    p.out = stub.text;
    const s2 = { text: stub.text };
    describe(s2, 'top');
    if (s2.declares.join() !== stub.name) fail('the stand-in for ' + stub.name + ' doesn’t declare it');
    Object.assign(p, { words: s2.words, dashWords: s2.dashWords, stub });
  }
}
wired.forEach((p) => describe(p, 'wiring'));
const all = [...top, ...wired];

// what is kept, and why
const why = new Map();
const keep = (p, because) => { if (!why.has(p)) { why.set(p, because); queue.push(p); } };
const queue = [];
const byWord = new Map(), byDash = new Map(), byExtend = new Map();
const add = (map, k, p) => { if (!map.has(k)) map.set(k, []); map.get(k).push(p); };
for (const p of all) {
  for (const n of p.declares) add(byWord, n, p);
  if (p.dash) add(byDash, p.dash, p);
  if (p.extends) add(byExtend, p.extends, p);
}
for (const name of KEEP) {
  if (!byDash.has(name)) fail('KEEP has Dash.' + name + ', which dash.js doesn’t have');
  for (const p of byDash.get(name)) keep(p, 'KEEP: Dash.' + name);
}
for (const mark of WIRING) {
  const hit = wired.filter((p) => !p.aside && p.text.includes(mark));
  if (hit.length !== 1) fail(`WIRING "${mark}" is found ${hit.length} times`);
  keep(hit[0], 'WIRING');
}
while (queue.length) {
  const p = queue.shift(), label = p.first.slice(0, 60);
  const visible = (q) => q.scope === 'top' || p.scope === 'wiring';
  for (const w of p.words) for (const q of byWord.get(w) || []) if (q !== p && visible(q)) keep(q, `${w}, in: ${label}`);
  for (const d of p.dashWords) for (const q of byDash.get(d) || []) keep(q, `Dash.${d}, in: ${label}`);
  for (const n of [...p.declares, ...(p.dash ? ['Dash.' + p.dash] : [])]) for (const q of byExtend.get(n) || []) keep(q, `adds to ${n}`);
}

for (const x of STUBS) {
  if (!top.some((p) => p.stub === x)) fail('STUBS has ' + x.name + ', which dash.js doesn’t declare');
  if ([...why.keys()].some((p) => p.dash === x.unless)) fail(`Dash.${x.unless} is kept, so ${x.name} can’t be stood in for`);
}

if (args.includes('--why')) {
  for (const p of all) if (why.has(p)) console.log(`${String(p.text.length).padStart(6)}  ${p.first.slice(0, 70).padEnd(70)}  ← ${why.get(p)}`);
  const size = [...why.keys()].reduce((n, p) => n + p.text.length, 0);
  console.log(`\n${why.size} of ${all.filter((p) => !p.aside).length} pieces, ${size} of ${js.length} characters`);
  process.exit(0);
}

// ---- writing small/dash.js
const wrap = (text, width = 117) => text.split(' ').reduce((ls, w) => { const l = ls[ls.length - 1]; if (l && (l + ' ' + w).length <= width) ls[ls.length - 1] = l + ' ' + w; else ls.push('   ' + w); return ls; }, []).join('\n');
const kept = (list) => list.filter((p) => why.has(p));
const version = /version: '([^']+)'/.exec(js)[1];
const left = all.filter((p) => p.dash && !why.has(p)).map((p) => p.dash);
const opening = head.slice(head.indexOf('(function (root) {'));
let smallJs = `/* dash-ui ${version} small: a part of dash.js for pages served by a device (an ESP32's own page, say). Generated by
   node tools/small.mjs from dash.js: don't edit it, change dash.js or tools/small.mjs. MIT licence, (c) 2026 Smart Guy,
   https://github.com/smartguy0505/dash-ui

${wrap(`It has Dash.${KEEP.join(', Dash.')}: those it keeps in later versions. With them come what they use (now Dash.${
  [...why.keys()].filter((p) => p.dash && !KEEP.includes(p.dash)).map((p) => p.dash).join(', Dash.')}), ${why.size} of the ${
  all.filter((p) => !p.aside).length} pieces of dash.js, without their comments. The rest is left out whole (Dash.${
  left.filter((n) => !KEEP.includes(n) && ![...why.keys()].some((p) => p.dash === n)).slice(0, 10).join(', Dash.')}, …), with one stand-in: ${
  STUBS.map((x) => x.name).join(', ')} (no Dash.unsaved here). Of the page wiring it keeps the theme, the top bar, hidden values and IPs, the eye, the theme and copy buttons, tooltips, menus, popups, a dialog of the page's own, and the sidebar (as a rail, and as a drawer), by mouse and by key. small/dash.css also has the looks of some parts whose script is left out (number steppers, sliders, drop zones, code fields, a password's Show button): those need the whole kit.`)} */
` + opening + kept(top).map((p) => p.out ?? p.text).join('') + wiringHead + kept(wired).map((p) => p.text).join('') + tail;

// code alone: strings, regular expressions and comments out, a template's \${…} kept
const bare = (src) => {
  let out = '';
  const walk = (i, end) => {
    let depth = 0;
    for (; i < src.length; i++) {
      const c = src[i];
      if (c === '`') {
        for (i++; i < src.length && src[i] !== '`'; i++) {
          if (src[i] === '\\') i++;
          else if (src[i] === '$' && src[i + 1] === '{') { out += ' '; i = walk(i + 2, '}'); out += ' '; }
        }
        out += ' ""'; continue;
      }
      if (c === '"' || c === "'" || (c === '/' && regexAt(src, i))) {
        const lit = src[i + 1] === '/' || src[i + 1] === '*';
        i = skipLiteral(src, i) - 1; out += lit ? ' ' : ' ""'; continue;
      }
      if (end && depth === 0 && c === end) return i;
      if ('([{'.includes(c)) depth++; else if (')]}'.includes(c)) depth--;
      out += c;
    }
    return i;
  };
  walk(0, null);
  return out;
};
// comments out (they are in dash.js): a // comment the scan finds in code, with its line when it has the line to itself
const uncomment = (src) => {
  const cuts = [];
  const walk = (i, end) => {
    let depth = 0;
    for (; i < src.length; i++) {
      const c = src[i];
      if (c === '`') {
        for (i++; i < src.length && src[i] !== '`'; i++) {
          if (src[i] === '\\') i++;
          else if (src[i] === '$' && src[i + 1] === '{') i = walk(i + 2, '}');
        }
        continue;
      }
      if (c === '/' && src[i + 1] === '/') {
        const eol = src.indexOf('\n', i), lineStart = src.lastIndexOf('\n', i - 1) + 1;
        const alone = src.slice(lineStart, i).trim() === '';
        let from = i;
        while (from > lineStart && (src[from - 1] === ' ' || src[from - 1] === '\t')) from--;
        cuts.push(alone ? [lineStart, eol + 1] : [from, eol]);
        i = eol - 1;
        continue;
      }
      if (c === '"' || c === "'" || (c === '/' && regexAt(src, i))) { i = skipLiteral(src, i) - 1; continue; }
      if (end && depth === 0 && c === end) return i;
      if ('([{'.includes(c)) depth++; else if (')]}'.includes(c)) depth--;
    }
    return i;
  };
  walk(0, null);
  let out = '', at = 0;
  for (const [a, b] of cuts) { out += src.slice(at, a); at = b; }
  return (out + src.slice(at)).replace(/\n{3,}/g, '\n\n');
};
const code = opening + kept(top).map((p) => p.out ?? p.text).join('') + wiringHead + kept(wired).map((p) => p.text).join('') + tail;
const shortCode = uncomment(code);
if (bare(code).replace(/\s+/g, '') !== bare(shortCode).replace(/\s+/g, '')) fail('taking the comments out changed the code');
smallJs = smallJs.slice(0, smallJs.indexOf(opening)) + shortCode;

// nothing in it names what only the left-out pieces declare
const keptNames = new Set([...why.keys()].flatMap((p) => p.declares)), keptDash = new Set(['version', 'config', ...[...why.keys()].filter((p) => p.dash).map((p) => p.dash)]);
const gone = new Set(all.filter((p) => !why.has(p)).flatMap((p) => p.declares).filter((n) => !keptNames.has(n)));
const smallCode = bare(smallJs);
// (a name the small file declares itself, even as a local somewhere, isn't counted: so this can miss a name that a local
// elsewhere shares. The checks that run the small kit beside the whole one are there for that.)
const declaredIn = (code) => new Set([...code.matchAll(/\b(?:const|let|var|function\*?|class)\s+([A-Za-z_$][\w$]*)|,\s*([A-Za-z_$][\w$]*)\s*=(?![=>])|\b(?:const|let|var)\s*\{([^}]*)\}/g)]
  .flatMap((m) => (m[3] ? m[3].split(',').map((x) => x.trim().split(/[:=\s]/).pop()) : [m[1] || m[2]])).filter(Boolean));
const local = declaredIn(smallCode);
const named = [...wordsOf(smallCode)].filter((w) => gone.has(w) && !local.has(w));
if (named.length) fail('the small kit names what it doesn’t have: ' + named.join(', '));
const dashNamed = [...new Set([...smallCode.matchAll(/\bDash\.([A-Za-z_$][\w$]*)/g)].map((m) => m[1]))].filter((n) => !keptDash.has(n));
if (dashNamed.length) fail('the small kit names Dash functions it doesn’t have: Dash.' + dashNamed.join(', Dash.'));
try { new vm.Script(smallJs); } catch (e) { fail('small/dash.js doesn’t compile: ' + e.message); }

// ---- writing small/dash.css: whole blocks, in their order
const css = read('dash.css');
const cssStarts = [...css.matchAll(/^\/\* ---- (.+?)(?: ----|\n)/gm)];
const cssHead = css.slice(0, cssStarts[0].index);
const blocks = cssStarts.map((m, i) => ({ name: m[1], text: css.slice(m.index, i + 1 < cssStarts.length ? cssStarts[i + 1].index : css.length) }));
if (cssHead + blocks.map((b) => b.text).join('') !== css) fail('the blocks of dash.css are not dash.css again');
for (const k of CSS_KEEP) if (blocks.filter((b) => b.name.startsWith(k)).length !== 1) fail(`CSS_KEEP "${k}" is found ${blocks.filter((b) => b.name.startsWith(k)).length} times`);
const keepBlock = (b) => CSS_KEEP.some((k) => b.name.startsWith(k));
const smallCss = `/* dash-ui ${version} small: a part of dash.css for pages served by a device, to go with small/dash.js. Generated by
   node tools/small.mjs from dash.css: don't edit it. MIT licence, (c) 2026 Smart Guy, https://github.com/smartguy0505/dash-ui
${wrap(`Its blocks, without their comments: ${blocks.filter(keepBlock).map((b) => b.name.replace(/[:(].*$/, '').trim()).join(', ')}. Left out: ${
  blocks.filter((b) => !keepBlock(b)).map((b) => b.name.replace(/[:(].*$/, '').trim()).join(', ')}.`)} */
` + (cssHead.slice(cssHead.indexOf('*/') + 2) + blocks.filter(keepBlock).map((b) => b.text).join('')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '');
// (comments out: safe while no string in dash.css has a comment's mark in it)
if ([...css.matchAll(/"[^"\n]*"|'[^'\n]*'/g)].some((m) => /\/\*|\*\//.test(m[0]))) fail('a string in dash.css has /* or */ in it: taking comments out isn’t safe');

// ---- the ESP32 example as the board serves it: one page with the small kit in it, gzipped, and the same bytes as a C array
const PAGE = 'examples/esp32/index.html';
const pageSrc = read(PAGE);
const once = (text, find, put) => {
  if (text.split(find).length !== 2) fail(`${PAGE} should have ${find} once`);
  return text.replace(find, () => put);
};
const served = once(once(pageSrc, '<link rel="stylesheet" href="../../small/dash.css">', `<style>\n${smallCss}</style>`),
  '<script src="../../small/dash.js"></script>', `<script>\n${smallJs}</script>`);
if (/<(?:link|script)[^>]*\s(?:href|src)=/i.test(served)) fail(`${PAGE} loads a file the board doesn’t have`);
const gzipped = zlib.gzipSync(served, { level: 9 });
gzipped[9] = 3; // the header's "made on": Unix, wherever this runs (zlib says otherwise on some systems)
const cArray = (bytes) => {
  const lines = [];
  for (let i = 0; i < bytes.length; i += 16) lines.push('  ' + [...bytes.subarray(i, i + 16)].map((b) => '0x' + b.toString(16).padStart(2, '0')).join(', ') + ',');
  return lines.join('\n');
};
const header = (bytes) => `// Generated by node tools/small.mjs from examples/esp32/index.html, small/dash.css and small/dash.js: don't edit it.
// The ESP32 example's page with the small kit (dash-ui ${version}) in it, gzipped: ${bytes.length} bytes, ${Buffer.byteLength(served)} unzipped.
// The same bytes as index.html.gz. esp32.ino sends them as they are, with Content-Encoding: gzip.
// (const data stays in flash on an ESP32: it takes no memory.)
#pragma once
#include <stddef.h>
#include <stdint.h>

const uint8_t DASH_PAGE[] = {
${cArray(bytes)}
};
const size_t DASH_PAGE_LEN = sizeof(DASH_PAGE);
`;

const outputs = { 'small/dash.js': smallJs, 'small/dash.css': smallCss };
if (args.includes('--check')) {
  const stale = Object.entries(outputs).filter(([f, text]) => { try { return read(f) !== text; } catch { return true; } }).map(([f]) => f);
  // the .gz is compared unzipped (another zlib can pack the same page into other bytes), and page.h with the .gz
  try { if (zlib.gunzipSync(readFileSync(root + PAGE + '.gz')).toString('utf8') !== served) stale.push(PAGE + '.gz'); } catch { stale.push(PAGE + '.gz'); }
  try { if (read('examples/esp32/page.h') !== header(readFileSync(root + PAGE + '.gz'))) stale.push('examples/esp32/page.h'); } catch { stale.push('examples/esp32/page.h'); }
  if (stale.length) fail('not up to date: ' + stale.join(', ') + ' (node tools/small.mjs)');
  console.log('small/ and the ESP32 page are up to date');
  process.exit(0);
}
mkdirSync(root + 'small', { recursive: true });
for (const [f, text] of Object.entries(outputs)) writeFileSync(root + f, text);
writeFileSync(root + PAGE + '.gz', gzipped);
writeFileSync(root + 'examples/esp32/page.h', header(gzipped));
const kb = (n) => (n / 1024).toFixed(1) + ' KB';
const size = (t) => Buffer.byteLength(t);
const gz = (t) => zlib.gzipSync(t, { level: 9 }).length;
for (const [f, text] of Object.entries(outputs)) {
  const full = read(f.replace('small/', ''));
  console.log(`${f}: ${kb(size(text))}, ${kb(gz(text))} gzipped (all of ${f.replace('small/', '')}: ${kb(size(full))}, ${kb(gz(full))})`);
}
console.log(`${PAGE}.gz and page.h: ${kb(gzipped.length)} (${gzipped.length} bytes), ${kb(size(served))} unzipped`);
