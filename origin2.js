// FlyingFree · vuelos: comparar dos aeropuertos de salida (p. ej. Madrid y Barcelona).
// Se busca desde los dos a la vez (web-search con «origins») y los resultados salen juntos, ordenados por precio.
(function () {
if (window.FFOrigin2) return; window.FFOrigin2 = true;
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const L = {
  "+ Comparar con otra ciudad de salida": ["+ Compare with another departure city", "+ Comparer avec une autre ville de départ", "+ Mit einer anderen Abflugstadt vergleichen", "+ Comparar com outra cidade de partida"],
  "También desde": ["Also from", "Aussi depuis", "Auch ab", "Também desde"],
  "Ciudad o aeropuerto": ["City or airport", "Ville ou aéroport", "Stadt oder Flughafen", "Cidade ou aeroporto"],
  "Buscando…": ["Searching…", "Recherche…", "Suche…", "A pesquisar…"],
  "No encontramos esa ciudad. Prueba con otro nombre o con el código del aeropuerto (p. ej. CNX).": ["We can’t find that city. Try another name or the airport code (e.g. CNX).", "Ville introuvable. Essayez un autre nom ou le code de l’aéroport (p. ex. CNX).", "Stadt nicht gefunden. Versuch einen anderen Namen oder den Flughafencode (z. B. CNX).", "Não encontramos essa cidade. Experimente outro nome ou o código do aeroporto (p. ex. CNX)."],
  "Quitar": ["Remove", "Retirer", "Entfernen", "Remover"],
  "Buscamos desde las dos y te enseñamos lo más barato. Cuenta como 2 búsquedas.": ["We search from both and show you the cheapest. Counts as 2 searches.", "Nous cherchons depuis les deux et vous montrons le moins cher. Compte pour 2 recherches.", "Wir suchen ab beiden und zeigen dir das Günstigste. Zählt als 2 Suchen.", "Pesquisamos a partir das duas e mostramos o mais barato. Conta como 2 pesquisas."],
  "Comparado desde {a} y {b}: lo más barato sale desde {c}.": ["Compared from {a} and {b}: the cheapest leaves from {c}.", "Comparé depuis {a} et {b} : le moins cher part de {c}.", "Verglichen ab {a} und {b}: am günstigsten ab {c}.", "Comparado desde {a} e {b}: o mais barato sai de {c}."],
};
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const g = (f) => { try { return f(); } catch { return undefined; } };
const S = () => window.FFB?.st || g(() => st);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// La segunda salida no se guarda: solo vale para la búsqueda que estás haciendo (si no, gastaría el doble sin darte cuenta).
// Solo se recupera si vuelves de registrarte con la búsqueda pendiente.
let pend = null; try { pend = JSON.parse(localStorage.getItem("ff.pendingSearch") || "null"); } catch {}
let second = "", secondName = "";
try { if (pend) { second = sessionStorage.getItem("ff.origin2") || ""; secondName = sessionStorage.getItem("ff.origin2n") || ""; } else { sessionStorage.removeItem("ff.origin2"); sessionStorage.removeItem("ff.origin2n"); } } catch {}
const save = () => { try { sessionStorage.setItem("ff.origin2", second); sessionStorage.setItem("ff.origin2n", secondName); } catch {} };
const nameOf = (code) => { if (code === second && secondName) return secondName; const o = [...(document.getElementById("origin")?.options || [])].find((x) => x.value === code); return o ? o.textContent.replace(/\s*\([A-Z]{3}\)$/, "") : code; };
const norm = (x) => String(x || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
let draw = () => {};
function ui() {
  const sel = document.getElementById("origin"), field = sel?.closest("label"); if (!field || document.getElementById("o2box")) return;
  const box = document.createElement("div"); box.id = "o2box"; box.style.cssText = "display:flex;flex-direction:column;gap:6px;margin-top:8px";
  field.after(box);
  draw = () => {
    try { const ss = sessionStorage.getItem("ff.origin2"); if (ss && ss !== second) { second = ss; secondName = sessionStorage.getItem("ff.origin2n") || ""; } } catch {}
    if (!second && !box.dataset.open) {
      box.innerHTML = `<button type="button" id="o2add" style="align-self:flex-start;border:0;background:none;padding:4px 0;color:#6b4fd8;font-weight:700;font-size:14px;cursor:pointer">${esc(T("+ Comparar con otra ciudad de salida"))}</button>`;
      box.querySelector("#o2add").onclick = () => { box.dataset.open = "1"; draw(); box.querySelector("#origin2q")?.focus(); };
      return;
    }
    box.innerHTML = `<div style="display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap"><label class="field" style="flex:1 1 220px;margin:0"><span>${esc(T("También desde"))}</span><div class="oq"><input id="origin2q" type="search" autocomplete="off" placeholder="${esc(T("Ciudad o aeropuerto"))}" value="${esc(second ? `${nameOf(second)} (${second})` : "")}"><div class="oq-l" hidden role="listbox"></div></div></label>
<button type="button" id="o2x" class="ghost" style="min-height:44px">${esc(T("Quitar"))}</button></div>
<span class="muted" style="font-size:13px">${esc(T("Buscamos desde las dos y te enseñamos lo más barato. Cuenta como 2 búsquedas."))}</span>`;
    box.querySelector("#o2x").onclick = () => { second = ""; secondName = ""; delete box.dataset.open; save(); draw(); };
    combo(box.querySelector("#origin2q"), sel);
  };
  sel.addEventListener("change", draw);
  draw();
}
function combo(inp, sel) {
  const list = inp.nextElementSibling;
  let items = [], on = -1, timer = 0, seq = 0;
  const label = () => (second ? `${nameOf(second)} (${second})` : "");
  const local = (q) => {
    const k = norm(q), out = [], seen = new Set([sel.value]);
    const all = [...(g(() => CITIES.o) || []), ...(g(() => allCities) || [])];
    for (const c of all) { const code = c.c[0]; if (seen.has(code)) continue; if (norm(c.n).includes(k) || c.c.some((x) => x.toLowerCase() === k)) { seen.add(code); out.push({ name: c.n, code, sub: c.c.join(" · ") }); } }
    return out.sort((a, b) => norm(b.name).startsWith(k) - norm(a.name).startsWith(k)).slice(0, 6);
  };
  const paint = (arr, msg) => {
    items = arr; on = arr.length ? 0 : -1;
    list.innerHTML = arr.map((it, i) => `<button type="button" role="option" data-i="${i}" class="${i === on ? "on" : ""}"><span><b>${esc(it.name)}</b>${it.parent ? ` <small>${esc(it.parent)}</small>` : ""}</span><small>${esc(it.sub || it.code)}</small></button>`).join("") + (msg ? `<p>${esc(msg)}</p>` : "");
    list.hidden = !arr.length && !msg;
  };
  const pick = (it) => { if (!it) return; second = it.code; secondName = it.name; save(); inp.value = label(); list.hidden = true; };
  const nf = T("No encontramos esa ciudad. Prueba con otro nombre o con el código del aeropuerto (p. ej. CNX).");
  const update = () => {
    const q = inp.value.trim(), s = ++seq; clearTimeout(timer);
    if (q.length < 2) { list.hidden = true; return; }
    const loc = local(q);
    paint(loc, DEMO ? (loc.length ? "" : nf) : T("Buscando…"));
    if (DEMO) return;
    timer = setTimeout(async () => {
      let rem = [];
      try { const r = await f0("https://egeltlddxzzoldhhckho.supabase.co/functions/v1/activities", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "airports", q, lang: I.lang }) }); rem = (await r.json()).airports || []; } catch {}
      if (s !== seq) return;
      const seen = new Set([...loc.map((x) => x.code), sel.value]);
      const merged = [...loc, ...rem.filter((a) => a.code && !seen.has(a.code)).map((a) => ({ name: a.name, code: a.code, sub: (a.codes || [a.code]).join(" · "), parent: a.parent }))];
      if (/^[a-z]{3}$/i.test(q) && !merged.length) merged.push({ name: q.toUpperCase(), code: q.toUpperCase(), sub: q.toUpperCase() });
      paint(merged, merged.length ? "" : nf);
    }, 220);
  };
  inp.addEventListener("focus", () => inp.select());
  inp.addEventListener("input", update);
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") e.preventDefault();
    if (list.hidden || !items.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); on = (on + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; list.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === on)); }
    else if (e.key === "Enter") pick(items[Math.max(0, on)]);
    else if (e.key === "Escape") list.hidden = true;
  });
  inp.addEventListener("blur", () => setTimeout(() => { list.hidden = true; inp.value = label(); }, 150));
  list.addEventListener("mousedown", (e) => { e.preventDefault(); const b = e.target.closest("button"); if (b) pick(items[+b.dataset.i]); });
}

// La petición lleva las dos salidas
const f0 = window.fetch.bind(window);
window.fetch = async (u, o) => {
  let two = false;
  try {
    if (second && typeof u === "string" && u.includes("/functions/v1/web-search") && o && typeof o.body === "string") {
      const b = JSON.parse(o.body);
      if (b.origin && second !== b.origin) { b.origins = [b.origin, second]; o = { ...o, body: JSON.stringify(b) }; two = true; }
    }
  } catch {}
  const r = await f0(u, o);
  if (two) { const was = second, wasN = secondName; second = ""; secondName = ""; save(); const bx = document.getElementById("o2box"); if (bx) delete bx.dataset.open; draw(); second = ""; r.__o2 = [was, wasN]; }
  if (two) r.clone().json().then((j) => {
    const best = j?.multiTop?.[0] || j?.top?.[0];
    if (!best?.origin || !Array.isArray(j.origins)) return;
    // Los resultados dicen desde dónde sale cada vuelo; la cabecera usa la salida de la mejor opción
    setTimeout(() => {
      const s = S(); if (!s?.req) return;
      if (s.req.origin !== best.origin) { s.req.origin = best.origin; g(() => renderResults()); }
      const box = document.getElementById("resBox"); if (!box || box.querySelector(".o2note")) return;
      const nm = (c) => (c === r.__o2[0] && r.__o2[1]) ? r.__o2[1] : nameOf(c);
      const n = document.createElement("div"); n.className = "o2note buynote"; n.style.cssText = "background:#F1EFFF;border-color:#dedaf5;color:#0B1440;margin:0 0 16px";
      n.innerHTML = `<span aria-hidden="true" style="font-size:20px">🛫</span><span>${esc(T("Comparado desde {a} y {b}: lo más barato sale desde {c}.", { a: nm(j.origins[0]), b: nm(j.origins[1]), c: nm(best.origin) }))}</span>`;
      box.prepend(n);
    }, 60);
  }).catch(() => {});
  return r;
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(ui, 300)); else setTimeout(ui, 300);
})();
