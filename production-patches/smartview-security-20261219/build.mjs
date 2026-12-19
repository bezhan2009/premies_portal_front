// Applies the SmartVision menu motion and the closed core-banking passthrough to
// the live bundle. Usage: node build.mjs <live-dir> <out-dir> <node_modules>
// Every replacement must match exactly once, otherwise nothing is written.
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [live, out, modules] = process.argv.slice(2).map((p) => path.resolve(p));
const require = createRequire(path.join(modules, "x.js"));
const esbuild = require("esbuild"), acorn = require("acorn");
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const sha = (b) => createHash("sha256").update(b).digest("hex");
const ascii = (s) => s.replace(/[^\x00-\x7f]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0"));

const OLD = "index-mass-activate-9deb7ba1d3f9.js";
const before = fs.readFileSync(path.join(live, "assets", OLD));
if (sha(before).slice(0, 12) !== "9deb7ba1d3f9") throw new Error("Another live bundle");
const beforeHTML = fs.readFileSync(path.join(live, "index.html"));
let js = before.toString("utf8");
const once = (from, to, name) => {
  const n = js.split(from).length - 1;
  if (n !== 1) throw new Error(`${name}: ${n} matches`);
  js = js.replace(from, () => to);
};
const block = (marker, anchor, to, name) => { // replaces one whole call expression
  const start = js.indexOf(anchor, js.indexOf(marker));
  if (js.split(marker).length !== 2 || start < 0) throw new Error(name);
  const node = acorn.parseExpressionAt(js, start, { ecmaVersion: "latest" });
  js = js.slice(0, start) + to + js.slice(node.end);
};
const whole = (head, to, name) => { // replaces one whole function declaration
  if (js.split(head).length !== 2) throw new Error(name);
  const start = js.indexOf(head);
  const node = acorn.parseExpressionAt(js, start, { ecmaVersion: "latest" });
  if (node.type !== "FunctionExpression") throw new Error(name);
  js = js.slice(0, start) + to + js.slice(node.end);
};
const API = "http://10.65.10.20:7575";
const AUTH = '{ Authorization: `Bearer ${localStorage.getItem("access_token") || ""}` }';

// --- Login page: same card, stars behind it, tokens no longer printed ---
once('        console.log("Logged in:", _);\n', "", "token log");

{
  const stars = esbuild.buildSync({
    entryPoints: [path.join(repo, "src/features/login/LoginStars.jsx")], bundle: true, write: false, format: "cjs", target: "es2020",
    jsx: "transform", external: ["react"], charset: "ascii", minify: true, define: { "process.env.NODE_ENV": '"production"' },
  }).outputFiles[0].text;
  const head = 'className: "login-wrapper daily-login",\n          children: ';
  if (js.split(head).length !== 2) throw new Error("login wrapper");
  const start = js.indexOf(head) + head.length;
  const card = acorn.parseExpressionAt(js, start, { ecmaVersion: "latest" });
  js = js.slice(0, start) + '[jsxRuntimeExports.jsx(LoginStars, {}, "stars"), jsxRuntimeExports.jsx(reactExports.Fragment, { children: ' + js.slice(start, card.end) + ' }, "card")]' + js.slice(card.end);
  once(head, '"data-login-surface": true, ' + head, "login surface");
  once("  function LoginPage() {", `  const LoginStars = (() => { const module = { exports: {} }, exports = module.exports, require = (name) => { if (name === "react") return reactExports; throw new Error(name); };
${stars}
  return module.exports.default; })();
  function LoginPage() {`, "stars module");
}

// --- Core banking reads go through the portal backend ----------------------
whole("async function fetchConversionRates(", `async function readColvir(path) {
    const response = await fetch("${API}/colvir/" + path, { headers: ${AUTH} });
    if (!response.ok) { const body = await response.json().catch(() => null); throw new Error((body && body.error) || "HTTP " + response.status); }
    return response.text();
  }
  async function fetchConversionRates() {
    return parseSoapResponse(await readColvir("conversion-rates"));
  }`, "rates");
whole("async function fetchLoanDetails(", `async function fetchLoanDetails(i) {
    try {
      return parseLoanDetailsSoapResponse(await readColvir("loan-details?referenceId=" + encodeURIComponent(i)));
    } catch (u) {
      throw console.error("Error fetching loan details:", u), u;
    }
  }`, "loan details");
whole("async function repayLoanSoap(", `async function repayLoanSoap() {
    throw new Error("${ascii("Погашение выполняется через журнал погашений")}");
  }`, "direct repayment");
whole("async function K0(", `async function K0(e){try{return pT(await readColvir("loan-details?referenceId="+encodeURIComponent(e)))}catch(a){throw console.error("Error fetching loan details:",a),a}}`, "bulk loan details");
// The QR page opens the same journalled repayment as ABS search.
once(`              onSubmit: xn,
              isLoading: vr,
              creditInfo: pr
            }),`, `              onSubmit: xn,
              isLoading: vr,
              creditInfo: pr,
              clientCode: pr == null ? void 0 : pr.clientCode,
              key: String(pr == null ? void 0 : pr.referenceId) + ":" + String(Se)
            }),`, "QR repayment");
// The remaining internal proxies now ask for the portal login.
once('axios.get("http://10.65.10.20:3000/api/atm/services/mtm_atm.php")', `axios.get("http://10.65.10.20:3000/api/atm/services/mtm_atm.php", { headers: ${AUTH} })`, "ATM list");
once('        headers: T ? {} : {\n          Authorization: `Bearer ${localStorage.getItem("access_token") || ""}`\n        }', `        headers: ${AUTH}`, "client lookup");
once(`return await readTelegramResponse(await d(i, {
        ...u,
        signal: f.signal,`, `return await readTelegramResponse(await d(i, {
        ...u,
        headers: { ...u.headers, ...${AUTH} },
        signal: f.signal,`, "telegram");

// Applications, deposits and credits are behind the login gate (gate.conf).
once("  function LoginPage() {", `  const syncGateCookie = () => {
    const token = localStorage.getItem("access_token") || "", value = /^[\\w.-]+$/.test(token) ? token : "";
    if (value === syncGateCookie.last) return;
    syncGateCookie.last = value;
    document.cookie = "daily_gate=" + value + "; path=/; SameSite=Strict" + (value ? "" : "; max-age=0");
  };
  syncGateCookie(), setInterval(syncGateCookie, 1000), window.addEventListener("auth-session-started", syncGateCookie), window.addEventListener("storage", syncGateCookie);
  function LoginPage() {`, "gate cookie");
once('const le = `${pe}deposits${w ? "/archive" : ""}', 'const le = `${pe}/deposits${w ? "/archive" : ""}', "deposits address");
once("ge = await (await fetch(le)).json();", `ge = await (await fetch(le, { headers: ${AUTH} })).json();`, "deposits list");
once('fetch(`${ue}/credits${w ? "/archive" : `?${le.toString()}`}`)', 'fetch(`${ue}/credits${w ? "/archive" : `?${le.toString()}`}`, { headers: ' + AUTH + " })", "credits list");
once('fetch(`${_}/credits/${f.ID}`, {', 'fetch(`${_}/credits/${f.ID}`, {\n            headers: ' + AUTH + ",", "credit edit");
once('fetch(`${_}/credits`, {', 'fetch(`${_}/credits`, {\n            headers: ' + AUTH + ",", "credit create");

// --- Side menu motion --------------------------------------------------------
once("  function Sidebar(", `  const MENU_FOLD = { initial: { opacity: 0, height: 0 }, animate: { opacity: 1, height: "auto" }, exit: { opacity: 0, height: 0 }, transition: { duration: 0.2, ease: [0.2, 0.8, 0.2, 1] } };
  const navHighlight = () => jsxRuntimeExports.jsx(motion.span, { "aria-hidden": "true", className: "nav-active-highlight", layoutId: "daily-nav-active", transition: { type: "spring", stiffness: 420, damping: 34 } }, "highlight");
  function Sidebar(`, "menu helpers");
{
  const head = 'Pr && u && jsxRuntimeExports.jsx("div", {\n                        className: "sub-menu",';
  if (js.split(head).length !== 2) throw new Error("menu group");
  const start = js.indexOf(head) + "Pr && u && ".length;
  const node = acorn.parseExpressionAt(js, start, { ecmaVersion: "latest" });
  const inner = js.slice(start, node.end);
  js = js.slice(0, start - "Pr && u && ".length) + `jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: Pr && u && jsxRuntimeExports.jsx(motion.div, { className: "sub-menu-fold", ...MENU_FOLD, children: ${inner} }, "group") })` + js.slice(node.end);
}
{
  const head = js.match(/  function Sidebar\(\{ activeLink: i(?: = "reports")?, isOpen: u, toggle: d \}\) \{/);
  if (!head) throw new Error("Sidebar signature");
  once(head[0], head[0].replace("isOpen: u", "isOpen: menuOpen") + "\n    const u = true; // closed menu is hidden whole, so it keeps its contents while sliding", "menu contents");
  once('className: `sidebar ${u ? "open" : "collapsed"}`,', 'className: `sidebar ${menuOpen ? "open" : "collapsed"}`,\n          inert: !menuOpen,', "menu state");
}
once(`                          children: [
                            Tr.icon && jsxRuntimeExports.jsx(Tr.icon, {`, `                          children: [
                            Tr.key === i && navHighlight(),
                            Tr.icon && jsxRuntimeExports.jsx(Tr.icon, {`, "sub link");
once(`                  children: [
                    $t.icon && jsxRuntimeExports.jsx($t.icon, {
                      size: 20,
                      style: {
                        marginRight: u ? "12px" : "0"
                      }
                    }),
                    u && $t.name,
                    $t.hasNotification`, `                  children: [
                    $t.key === i && navHighlight(),
                    $t.icon && jsxRuntimeExports.jsx($t.icon, {
                      size: 20,
                      style: {
                        marginRight: u ? "12px" : "0"
                      }
                    }),
                    u && $t.name,
                    $t.hasNotification`, "main link");

for (const gone of ['fetch("/api/loans"', 'fetch("/api/conversion"', "repayLoanEarlyRequest>\\n", "Logged in:"]) if (js.includes(gone)) throw new Error("left over: " + gone);
acorn.parse(js, { ecmaVersion: "latest", sourceType: "module" });

// --- Files --------------------------------------------------------------------
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "assets"), { recursive: true });
const files = {};
const put = (name, data) => { const b = Buffer.from(data); fs.writeFileSync(path.join(out, name), b); files[name] = sha(b); };
const main = `index-smartview-${sha(js).slice(0, 12)}.js`;
put("assets/" + main, js);
const css = ["MenuMotion", "LoginStars"].map((n) => fs.readFileSync(path.join(repo, `src/styles/components/${n}.scss`), "utf8").replace(/\r\n/g, "\n")).join("\n");
const style = `smartview-${sha(css).slice(0, 12)}.css`;
put("assets/" + style, css);
let html = beforeHTML.toString("utf8");
if (html.split(OLD).length !== 2 || html.split("</head>").length !== 2) throw new Error("index.html");
html = html.replace(OLD, main).replace("</head>", `<link rel="stylesheet" href="/assets/${style}"></head>`);
put("index.html", html);
put("index.html.gz", gzipSync(html, { level: 9 }));
fs.writeFileSync(path.join(out, "frontend-manifest.json"), JSON.stringify({ main, assets: [main, style], old_main: OLD, before_main_sha256: sha(before), before_html_sha256: sha(beforeHTML), html_sha256: files["index.html"], files }, null, 2));
console.log(main, style, "size", before.length, "->", js.length);
