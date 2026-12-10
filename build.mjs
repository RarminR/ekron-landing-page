// Builds the static site into _site/: index.template.html rendered with the strings in data.js, English at / and
// Romanian at /ro/. Every word lands in the HTML the server sends; site.js only animates it. No dependencies:
// `node build.mjs`. The build fails on an unrendered {{ }}, an em or en dash, a cedilla letter, or a retired phrase.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const OUT = "_site";
const ORIGIN = "https://ekron.ai";

// ---------- Strings
const sandbox = { window: {} };
vm.runInNewContext(readFileSync("data.js", "utf8"), sandbox);
const LOCALES = sandbox.window.EKRON_DATA;

// ---------- Icons: Lucide (24 grid, stroked) and Ekron's own glyphs (64 grid, filled, ek-i ink and ek-c cut-outs)
const LUCIDE = {
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  "message-circle": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
  "circle-alert": '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  "trending-down": '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
  package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',
  "chart-column": '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  "list-checks": '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"/>',
};
const GLYPHS = {
  "phone-message": '<rect class="ek-i" x="10" y="7" width="27" height="50" rx="5"/><rect class="ek-c" x="13.5" y="13" width="20" height="36" rx="1.5"/><circle class="ek-c" cx="23.5" cy="53" r="1.8"/><path class="ek-i ek-cs" d="M31 17H54A4.5 4.5 0 0 1 58.5 21.5V35.5A4.5 4.5 0 0 1 54 40H43L36.5 46.5V40H35.5A4.5 4.5 0 0 1 31 35.5V21.5A4.5 4.5 0 0 1 35.5 17Z" stroke-width="3" stroke-linejoin="round"/><circle class="ek-c" cx="38.5" cy="28.5" r="2.3"/><circle class="ek-c" cx="44.8" cy="28.5" r="2.3"/><circle class="ek-c" cx="51.1" cy="28.5" r="2.3"/>',
  agent: '<rect class="ek-i" x="30.5" y="7" width="3" height="8"/><circle class="ek-i" cx="32" cy="6.5" r="3.6"/><rect class="ek-i" x="12" y="15" width="40" height="30" rx="9"/><rect class="ek-i" x="6" y="24" width="5" height="12" rx="2"/><rect class="ek-i" x="53" y="24" width="5" height="12" rx="2"/><circle class="ek-c" cx="24" cy="29" r="4.6"/><circle class="ek-c" cx="40" cy="29" r="4.6"/><rect class="ek-c" x="25" y="37" width="14" height="3" rx="1.5"/><path class="ek-i" d="M15 58C15 51.5 21.5 48 32 48C42.5 48 49 51.5 49 58Z"/>',
  "price-tag": '<path class="ek-i" d="M34 6H56V28L30 54L8 32Z"/><circle class="ek-c" cx="46" cy="16" r="4.5"/><path class="ek-cs" d="M22 34L30 26M27 39L35 31" stroke-width="3" stroke-linecap="round"/>',
  layers: '<path class="ek-i" d="M32 7L57 19.5L32 32L7 19.5Z"/><path class="ek-is" d="M7.5 31L32 43.2L56.5 31" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="ek-is" d="M7.5 42L32 54.2L56.5 42" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
};
const MARK = "M75 0H421V62H75ZM0 62H75V272H0ZM421 62H495V272H421ZM153 148H209V272H153ZM287 148H343V272H287ZM75 272H421V538L248 336L75 538Z";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const HELPERS = {
  icon: (ctx, name, size = 20) => {
    if (!LUCIDE[name]) throw new Error(`No Lucide icon "${name}"`);
    return `<svg class="ek-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${LUCIDE[name]}</svg>`;
  },
  glyph: (ctx, name) => {
    if (!GLYPHS[name]) throw new Error(`No Ekron glyph "${name}"`);
    return `<svg class="ek-glyph" width="40" height="40" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${GLYPHS[name]}</svg>`;
  },
  mark: (ctx, cls = "ek-mark") => `<svg class="${cls}" viewBox="0 0 495 538" aria-hidden="true" focusable="false"><path d="${MARK}"/></svg>`,
  // The 8 week ordering rhythm: F ordered, H smaller than usual, N no order. Read out as one sentence.
  rhythm: (ctx, weeks) => {
    const count = (c) => [...weeks].filter((w) => w === c).length;
    const label = ctx.ui.ask.rhythmLabel.replace("{full}", count("F")).replace("{half}", count("H")).replace("{none}", count("N"));
    const cell = { F: "full", H: "half", N: "none" };
    return `<span class="ek-rhythm" role="img" aria-label="${esc(label)}">${[...weeks].map((w) => `<span class="ek-rhythm-${cell[w]}"></span>`).join("")}</span>`;
  },
  faqJsonLd: (ctx) => {
    const data = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: ctx.lang,
      mainEntity: ctx.ui.questions.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
    };
    return JSON.stringify(data).replace(/</g, "\\u003c");
  },
};

// ---------- The template language: {{ path }} (escaped), {{ helper path }}, {{#each path as x}}…{{/each}},
// {{#if path}}…{{else}}…{{/if}} and {{#if path == "value"}}. Paths read the locale, then the loop variables.
function lookup(path, scope) {
  if (path.startsWith('"')) return path.slice(1, -1);
  const [head, ...rest] = path.split(".");
  let v = head in scope ? scope[head] : undefined;
  for (const k of rest) v = v == null ? undefined : v[k];
  return v;
}

function render(nodes, scope, ctx) {
  let out = "";
  for (const n of nodes) {
    if (n.kind === "text") out += n.value;
    else if (n.kind === "expr") {
      const [first, ...args] = n.body.split(/\s+/);
      if (HELPERS[first]) out += HELPERS[first](ctx, ...args.map((a) => (/^\d+$/.test(a) ? a : (lookup(a, scope) ?? a))));
      else {
        const v = lookup(first, scope);
        if (v === undefined || v === null || typeof v === "object") throw new Error(`No string at "${first}" (${ctx.lang})`);
        out += esc(v);
      }
    } else if (n.kind === "each") {
      const list = lookup(n.path, scope);
      if (!Array.isArray(list)) throw new Error(`Not a list: ${n.path}`);
      list.forEach((item, i) => (out += render(n.children, { ...scope, [n.name]: item, "@index": i, "@n": i + 1, "@first": i === 0 }, ctx)));
    } else if (n.kind === "if") {
      const [, path, value] = /^(\S+)(?:\s*==\s*"([^"]*)")?$/.exec(n.test) ?? [];
      const v = lookup(path, scope);
      const pass = value === undefined ? Boolean(v) : v === value;
      out += render(pass ? n.children : n.otherwise, scope, ctx);
    }
  }
  return out;
}

// ---------- Build
function parse(src) {
  const re = /\{\{\s*(#each|#if|else|\/each|\/if)\s*([^}]*?)\s*\}\}|\{\{\s*([^}]*?)\s*\}\}/g;
  const root = { kind: "root", children: [] };
  const stack = [{ node: root, key: "children" }];
  let last = 0;
  for (let m; (m = re.exec(src)); ) {
    const top = stack.at(-1);
    const push = (x) => top.node[top.key].push(x);
    if (m.index > last) push({ kind: "text", value: src.slice(last, m.index) });
    last = re.lastIndex;
    const [, tag, body, expr] = m;
    if (expr !== undefined) push({ kind: "expr", body: expr });
    else if (tag === "#each") {
      const [, path, name] = /^(\S+)\s+as\s+(@?\w+)$/.exec(body) ?? [];
      if (!path) throw new Error(`Bad each: ${body}`);
      const node = { kind: "each", path, name, children: [] };
      push(node);
      stack.push({ node, key: "children" });
    } else if (tag === "#if") {
      const node = { kind: "if", test: body, children: [], otherwise: [] };
      push(node);
      stack.push({ node, key: "children" });
    } else if (tag === "else") top.key = "otherwise";
    else stack.pop();
  }
  if (stack.length !== 1) throw new Error("Unclosed block in the template");
  root.children.push({ kind: "text", value: src.slice(last) });
  return root;
}

const template = parse(readFileSync("index.template.html", "utf8"));
const RETIRED = [/ERP replacement/i, /17 years/i, /switched off/i, /Ekron ERP/i, /[–—]/, /[şţŞŢ]/];
// "migration" stays only in the two lines the approved copy carries: the hero note and the pilot lead.
const MIGRATION_OK = [/No migration, and your team keeps the ERP it knows/, /No migration and no contract to lock you in/, /Fără migrare/];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (const key of ["en", "ro"]) {
  const locale = LOCALES[key];
  const ctx = { ...locale, origin: ORIGIN };
  const scope = { ui: locale.ui, links: locale.links, lang: locale.lang, path: locale.path, origin: ORIGIN, isRo: key === "ro" };
  const html = render(template.children, scope, ctx);
  const left = html.match(/\{\{[^}]*\}\}/g);
  if (left) throw new Error(`Unrendered in ${key}: ${left.slice(0, 3).join(", ")}`);
  for (const r of RETIRED) {
    const hit = html.match(r);
    if (hit) throw new Error(`"${hit[0]}" in the ${key} page`);
  }
  const migrations = (html.match(/[^.>]*\bmigra(?:tion|re)\b[^.<]*/gi) ?? []).filter((s) => !MIGRATION_OK.some((ok) => ok.test(s)));
  if (migrations.length) throw new Error(`"migration" outside the approved lines (${key}): ${migrations[0]}`);
  const dir = key === "en" ? OUT : `${OUT}/ro`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
}

cpSync("assets", `${OUT}/assets`, { recursive: true });
for (const f of ["site.css", "site.js"]) cpSync(f, `${OUT}/${f}`);
// The ROI calculator, self-contained, reached by QR code only.
if (existsSync("roi.html")) {
  mkdirSync(`${OUT}/roi`, { recursive: true });
  cpSync("roi.html", `${OUT}/roi/index.html`);
}
writeFileSync(`${OUT}/.nojekyll`, "");
writeFileSync(`${OUT}/CNAME`, "ekron.ai\n");
console.log(`Built ${OUT}/: index.html, ro/index.html${existsSync("roi.html") ? ", roi/index.html" : ""}`);
