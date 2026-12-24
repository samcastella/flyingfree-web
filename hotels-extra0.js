// FlyingFree · extras de hotels.js (se carga desde hotels.js):
// buscador de destinos con provincia y país (islas y regiones incluidas) y, en vuelos, número de vuelo y cómo comprar
(function () {
const H = window.FFHotels; if (!H) return;
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
const { HC, I, DEMO, esc } = H;
const X = {
"Destino popular": ["Popular destination", "Destination populaire", "Beliebtes Ziel", "Destino popular"],
"Escribe una ciudad, isla o región": ["Type a city, island or region", "Tapez une ville, une île ou une région", "Stadt, Insel oder Region eingeben", "Escreva uma cidade, ilha ou região"],
"Por ejemplo: Roma, Krabi, Phi Phi, Toscana…": ["For example: Rome, Krabi, Phi Phi, Tuscany…", "Par exemple : Rome, Krabi, Phi Phi, Toscane…", "Zum Beispiel: Rom, Krabi, Phi Phi, Toskana…", "Por exemplo: Roma, Krabi, Phi Phi, Toscana…"],
"Destinos": ["Destinations", "Destinations", "Ziele", "Destinos"],
"Buscando más sitios…": ["Looking for more places…", "Recherche d'autres lieux…", "Weitere Orte werden gesucht…", "A procurar mais sítios…"],
"No encontramos ese sitio. Prueba con otro nombre.": ["We couldn't find that place. Try another name.", "Lieu introuvable. Essayez un autre nom.", "Ort nicht gefunden. Versuche einen anderen Namen.", "Não encontrámos esse sítio. Experimente outro nome."],
};
const XC = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (s, v) => (XC >= 0 && X[s] ? X[s][XC] : H.T(s, v));
// La búsqueda manda el sitio exacto (placeId) cuando el destino viene del buscador
const params0 = H.params;
H.params = (...a) => { const p = params0(...a); const c = H.cityByCode(a[0]); if (p && c?.placeId) p.placeId = c.placeId; return p; };
/** Buscador de destinos de hoteles: desplegable grande con ciudad, provincia y país; también islas y regiones (Phi Phi, Krabi…) */
const PK_CSS = `.pk{position:absolute;z-index:60;background:#fff;border-radius:22px;box-shadow:0 24px 60px rgb(11 20 64 / .22);border:1px solid #ece9fb;overflow:auto;max-height:min(460px,62vh);padding:8px}
.pk-h{font-size:12px;font-weight:700;letter-spacing:.06em;color:#6b4fd8;padding:10px 14px 6px;text-transform:uppercase}
.pk-r{display:flex;align-items:center;gap:14px;width:100%;border:0;background:transparent;text-align:left;padding:10px 14px;border-radius:16px;min-height:62px;cursor:pointer;font:inherit;color:#0B1440}
.pk-r:hover,.pk-r.on{background:#F1EFFF}.pk-i{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:14px;background:#E6E1FF;font-size:20px}
.pk-t{display:flex;flex-direction:column;gap:1px;min-width:0}.pk-n{font-size:17px;font-weight:700;line-height:1.25}.pk-s{font-size:13.5px;color:#4e5878;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pk-m{padding:14px;color:#4e5878;font-size:14px;display:flex;align-items:center;gap:10px}`;
const norm = (s) => String(s ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const pkIcon = (types = []) => types.includes("island") || types.includes("natural_feature") ? "🏝️" : types.includes("country") ? "🌍" : types.includes("administrative_area_level_1") || types.includes("administrative_area_level_2") ? "🗺️" : types.includes("locality") ? "🏙️" : "📍";
let pkEl = null, pkInput = null, pkItems = [], pkOn = -1, pkTimer = 0, pkSeq = 0;
const pkCache = new Map();
async function placesSearch(q) {
const k = norm(q); if (pkCache.has(k)) return pkCache.get(k);
if (DEMO) return [];
const r = await fetch(`${SB}/functions/v1/web-hotels`, { method: "POST", headers: { apikey: ANON, "Content-Type": "application/json" }, body: JSON.stringify({ action: "places", q, lang: I.lang }) });
const j = await r.json().catch(() => ({}));
const list = j.places || []; pkCache.set(k, list); return list;
}
/** Un sitio de LiteAPI pasa a ser una «ciudad» más de la lista (cityByName/cityByCode lo encuentran) */
function placeCity(pl) {
const local = HC.find((c) => norm(c.n) === norm(pl.name) || norm(c.es) === norm(pl.name));
const country = (pl.address || "").split(",").at(-1)?.trim() ?? "";
if (local && !local.placeId && pl.primary && (pl.types || []).includes("locality")) { local.sub = local.sub || pl.address; return local; }
if (local && local.placeId === pl.placeId) return local;
let n = pl.name; if (HC.some((c) => norm(c.n) === norm(n) && c.placeId !== pl.placeId)) n = `${pl.name} (${(pl.address || country).split(",")[0].trim()})`;
const old = HC.find((c) => c.placeId === pl.placeId); if (old) return old;
const c = { n, es: n, c: "P" + [...pl.placeId].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36), q: pl.name, placeId: pl.placeId, sub: pl.address, types: pl.types };
HC.push(c); return c;
}
function pkPlace() {
if (!pkEl || !pkInput) return;
const r = pkInput.closest("label")?.getBoundingClientRect() ?? pkInput.getBoundingClientRect();
const w = Math.min(Math.max(r.width, 440), window.innerWidth - 24);
pkEl.style.left = (scrollX + Math.max(12, Math.min(r.left, window.innerWidth - w - 12))) + "px"; pkEl.style.top = (scrollY + r.bottom + 8) + "px"; // posición en la página: en el iPhone, con el teclado abierto, «fixed» se descuadra pkEl.style.width = w + "px";
}
function pkRender(head, items, msg) {
if (!pkEl) { pkEl = document.createElement("div"); pkEl.className = "pk"; pkEl.setAttribute("role", "listbox"); document.body.appendChild(pkEl);
pkEl.addEventListener("mousedown", (e) => e.preventDefault());
pkEl.addEventListener("click", (e) => { const b = e.target.closest(".pk-r"); if (b) pkPick(+b.dataset.i); }); }
pkItems = items; pkOn = items.length ? 0 : -1;
pkEl.innerHTML = (head ? `<div class="pk-h">${esc(head)}</div>` : "") + items.map((it, i) => `<button type="button" role="option" class="pk-r${i === pkOn ? " on" : ""}" data-i="${i}"><span class="pk-i">${it.icon}</span><span class="pk-t"><span class="pk-n">${esc(it.name)}</span>${it.sub ? `<span class="pk-s">${esc(it.sub)}</span>` : ""}</span></button>`).join("") + (msg ? `<div class="pk-m">${msg}</div>` : "");
pkEl.hidden = false; pkPlace();
}
function pkClose() { if (pkEl) pkEl.hidden = true; pkInput = null; pkItems = []; }
function pkPick(i) {
const it = pkItems[i], inp = pkInput; if (!it || !inp) return;
const c = it.city ?? placeCity(it.place);
inp.value = c.n; pkClose();
inp.dispatchEvent(new Event("change", { bubbles: true }));
}
function pkLocal(q) {
const k = norm(q);
const starts = (c) => norm(c.n).startsWith(k) || norm(c.es).startsWith(k);
return HC.filter((c) => !c.placeId && (starts(c) || (k.length > 2 && (norm(c.n).includes(k) || norm(c.es).includes(k))))).sort((a, b) => starts(b) - starts(a)).slice(0, 6)
.map((c) => ({ name: c.n, sub: c.sub ?? T("Destino popular"), icon: "🏙️", city: c }));
}
function pkUpdate(inp) {
pkInput = inp; const q = inp.value.trim(), seq = ++pkSeq;
clearTimeout(pkTimer);
if (q.length < 2) { pkRender(T("Escribe una ciudad, isla o región"), [], `🔎 ${esc(T("Por ejemplo: Roma, Krabi, Phi Phi, Toscana…"))}`); return; }
const local = pkLocal(q);
pkRender(T("Destinos"), local, DEMO ? "" : `<span class="spin" style="width:14px;height:14px;border-width:2px"></span>${esc(T("Buscando más sitios…"))}`);
if (DEMO) return;
pkTimer = setTimeout(async () => {
let list = [];
try { list = await placesSearch(q); } catch {}
if (seq !== pkSeq || pkInput !== inp) return;
const items = list.map((pl, i) => ({ name: pl.name, sub: pl.address, icon: pkIcon(pl.types), place: { ...pl, primary: list.findIndex((x) => norm(x.name) === norm(pl.name)) === i } }));
const seen = new Set(items.map((x) => norm(x.name)));
const merged = [...items, ...local.filter((x) => !seen.has(norm(x.name)))];
pkRender(T("Destinos"), merged, merged.length ? "" : esc(T("No encontramos ese sitio. Prueba con otro nombre.")));
}, 220);
}
function pickerUI() {
if (!document.getElementById("cityList")) return;
document.getElementById("cityList").innerHTML = "";   // sin la lista nativa del navegador: usamos el desplegable propio
if (!document.getElementById("pkCSS")) { const s = document.createElement("style"); s.id = "pkCSS"; s.textContent = PK_CSS; document.head.appendChild(s); }
const isCity = (el) => el && el.tagName === "INPUT" && el.getAttribute("list") === "cityList";
document.addEventListener("focusin", (e) => { if (isCity(e.target)) { e.target.setAttribute("autocomplete", "off"); pkUpdate(e.target); } });
document.addEventListener("input", (e) => { if (isCity(e.target)) pkUpdate(e.target); });
document.addEventListener("focusout", (e) => { if (isCity(e.target)) setTimeout(() => { if (document.activeElement !== pkInput) pkClose(); }, 150); });
document.addEventListener("keydown", (e) => {
if (!isCity(e.target) || !pkEl || pkEl.hidden || !pkItems.length) return;
if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); pkOn = (pkOn + (e.key === "ArrowDown" ? 1 : -1) + pkItems.length) % pkItems.length; pkEl.querySelectorAll(".pk-r").forEach((b, i) => b.classList.toggle("on", i === pkOn)); pkEl.querySelector(".pk-r.on")?.scrollIntoView({ block: "nearest" }); }
else if (e.key === "Enter") { e.preventDefault(); pkPick(Math.max(0, pkOn)); }
else if (e.key === "Escape") pkClose();
});
window.addEventListener("resize", pkPlace); window.addEventListener("scroll", pkPlace, true);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pickerUI); else pickerUI();
/** Página de vuelos: número de vuelo y «cómo comprarlo» (1 billete de ida y vuelta o 2 de solo ida).
 * Solo se aplica si el buscador publicado aún no lo trae (cuando buscar-4.js ya lo tenga, esto no hace nada). */
function flightsPatch() {
if (typeof window.bestHTML !== "function" || typeof window.buyHTML === "function") return;
const s = document.createElement("script"); s.textContent = FP_CODE; document.body.appendChild(s);
}
const FP_CODE = "// Textos y estilo de «cómo comprarlo» y números de vuelo (van aquí para no tocar buscar-data.js ni buscar.css)\nObject.assign(window.FF_XT, {\"Este precio es con 2 billetes de solo ida: compra la ida y la vuelta por separado.\": [\"This price is with 2 one-way tickets: buy the outbound and the return separately.\", \"Ce prix correspond à 2 billets aller simple : achetez l'aller et le retour séparément.\", \"Dieser Preis gilt für 2 einfache Tickets: Hin- und Rückflug getrennt kaufen.\", \"Este preço é com 2 bilhetes só de ida: compre a ida e a volta em separado.\"], \"Este precio es de un solo billete de ida y vuelta: cómpralo así, con los dos vuelos juntos.\": [\"This price is for a single round-trip ticket: buy it that way, with both flights together.\", \"Ce prix correspond à un seul billet aller-retour : achetez-le ainsi, avec les deux vols ensemble.\", \"Dieser Preis gilt für ein einziges Hin- und Rückflugticket: so kaufen, beide Flüge zusammen.\", \"Este preço é de um só bilhete de ida e volta: compre assim, com os dois voos juntos.\"], \"Comprar la ida · {p}\": [\"Buy the outbound · {p}\", \"Acheter l'aller · {p}\", \"Hinflug kaufen · {p}\", \"Comprar a ida · {p}\"], \"Comprar la vuelta · {p}\": [\"Buy the return · {p}\", \"Acheter le retour · {p}\", \"Rückflug kaufen · {p}\", \"Comprar a volta · {p}\"], \"Comprar ida y vuelta\": [\"Buy round trip\", \"Acheter l'aller-retour\", \"Hin- und Rückflug kaufen\", \"Comprar ida e volta\"], \"Comparar como ida y vuelta\": [\"Compare as round trip\", \"Comparer en aller-retour\", \"Als Hin- und Rückflug vergleichen\", \"Comparar como ida e volta\"], \"2 billetes\": [\"2 tickets\", \"2 billets\", \"2 Tickets\", \"2 bilhetes\"], \"1 billete ida y vuelta\": [\"1 round-trip ticket\", \"1 billet aller-retour\", \"1 Hin- und Rückflugticket\", \"1 bilhete ida e volta\"], \"Vuelos {n}\": [\"Flights {n}\", \"Vols {n}\", \"Flüge {n}\", \"Voos {n}\"]});\n{ const st0 = document.createElement(\"style\"); st0.textContent = \".buyhow{margin:0;font-size:14px;font-weight:600;background:#F8F7FF;border-radius:14px;padding:10px 14px}\"; document.head.appendChild(st0); }\n/** Números de vuelo («QR148 · QR934») para buscar el mismo vuelo en Google o en la aerolínea */\nconst flightNos = (l) => (l.segments || []).map((s) => s.number).filter((n) => n && !/^XX/.test(n)).map(esc).join(\" · \");\nfunction legHTML(l, label, noPrice) {\nconst lay = l.layoverMin >= 180 ? ` · ${T(\"escala de {t}\", { t: dur(l.layoverMin) })}` : \"\";\nconst stops = l.stops === 0 ? T(\"Directo\") : `${TN(l.stops, \"{n} escala\", \"{n} escalas\")} (${l.segments.slice(0, -1).map((s) => esc(s.to)).join(\", \")})${lay}` +\n(l.selfTransfer ? ` · <b style=\"color:#d97706\">${T(\"autotransbordo: {n} billetes\", { n: (l.tickets || []).length || 2 })}</b>`\n: l.airportChange ? ` · <b style=\"color:#d97706\">${T(\"cambio de aeropuerto\")}</b>` : \"\");\nreturn `<div class=\"leg\"><div><div class=\"muted\" style=\"font-size:13px\">${T(label)} · ${dayLabel(l.dep)}</div><b class=\"t\">${time(l.dep)} → ${time(l.arr)}</b></div>\n<div><div class=\"lairl\">${l.logo ? `<img src=\"${esc(l.logo)}\" alt=\"\" loading=\"lazy\" onerror=\"this.remove()\">` : \"\"}${esc(l.airline)}</div><div class=\"muted\" style=\"font-size:13px\">${esc(l.segments[0].from)} → ${esc(l.segments.at(-1).to)} · ${stops} · ${dur(l.durationMin || 0)}</div>${flightNos(l) ? `<div class=\"muted\" style=\"font-size:12px;letter-spacing:.02em\">${T(\"Vuelos {n}\", { n: flightNos(l) })}</div>` : \"\"}</div>\n<div class=\"t\">${noPrice || !l.price ? \"\" : eur(l.price)}</div></div>`;\n}\n/** Cómo se compra este precio: 1 billete de ida y vuelta o 2 billetes de solo ida */\nfunction buyHTML(o) {\nconst rt = `<a href=\"${gf([o.outbound, o.inbound], o.returnCity && o.returnCity !== o.destination ? 3 : 1)}\" target=\"_blank\" rel=\"noopener\">`;\nif (o.ticket) return `<p class=\"buyhow\">🎫 ${T(\"Este precio es de un solo billete de ida y vuelta: cómpralo así, con los dos vuelos juntos.\")}</p>\n<div class=\"links\">${rt}${T(\"Comprar ida y vuelta\")}</a></div>`;\nreturn `<p class=\"buyhow\">🎫 ${T(\"Este precio es con 2 billetes de solo ida: compra la ida y la vuelta por separado.\")}</p>\n<div class=\"links\"><a href=\"${gf([o.outbound], 2)}\" target=\"_blank\" rel=\"noopener\">${T(\"Comprar la ida · {p}\", { p: eur(o.outbound.price) })}</a><a href=\"${gf([o.inbound], 2)}\" target=\"_blank\" rel=\"noopener\">${T(\"Comprar la vuelta · {p}\", { p: eur(o.inbound.price) })}</a>${rt}${T(\"Comparar como ida y vuelta\")}</a></div>`;\n}\nfunction bestHTML(o, badge) {\nif (!o.inbound) return `<article class=\"card best\">\n<div class=\"art\"><span class=\"tag\">${badge}</span>\n<div><h2 style=\"font-size:clamp(30px,4vw,44px)\">${esc(tripName(o))}</h2>\n<div class=\"muted\" style=\"margin-top:4px\">${longDay(o.depart)} · ${T(\"solo ida\")}</div></div>\n<div>${routeSVG(o)}</div></div>\n<div class=\"info\"><div>${priceBlock(o.price, T(\"solo ida\"))}</div>\n<div>${legHTML(o.outbound, \"Ida\")}</div>\n<div class=\"links\"><a href=\"${gf([o.outbound], 2)}\" target=\"_blank\" rel=\"noopener\">Ver en Google Flights</a></div>\n</div></article>`;\nreturn `<article class=\"card best\">\n<div class=\"art\"><span class=\"tag\">${badge}</span>\n<div><h2 style=\"font-size:clamp(30px,4vw,44px)\">${esc(tripName(o))}</h2>\n<div class=\"muted\" style=\"margin-top:4px\">${dayLabel(o.depart)} → ${dayLabel(o.ret)} · ${TN(o.nights, \"{n} noche\", \"{n} noches\")}</div></div>\n<div>${routeSVG(o)}</div></div>\n<div class=\"info\"><div>${priceBlock(o.price, T(\"ida y vuelta\"))}</div>\n<div>${legHTML(o.outbound, \"Ida\", o.ticket)}${legHTML(o.inbound, backLabel(o), o.ticket)}</div>\n${buyHTML(o)}\n</div></article>`;\n}\nfunction altHTML(o, i) {\nif (!o.inbound) return `<div class=\"card alt\"><span class=\"n\">${i}</span><div><b>${esc(tripName(o))} · ${dayLabel(o.depart)}</b>\n<div class=\"muted\" style=\"font-size:14px\">${esc(o.outbound.airline)} ${time(o.outbound.dep)} → ${time(o.outbound.arr)} · ${o.outbound.stops ? TN(o.outbound.stops, \"{n} escala\", \"{n} escalas\") : T(\"Directo\")}</div>\n<div class=\"links\"><a href=\"${gf([o.outbound], 2)}\" target=\"_blank\" rel=\"noopener\">Google Flights</a></div></div>\n<span class=\"p\">${eur(o.price)}</span></div>`;\nreturn `<div class=\"card alt\"><span class=\"n\">${i}</span><div><b>${esc(tripName(o))} · ${dayLabel(o.depart)} → ${dayLabel(o.ret)}</b>\n<div class=\"muted\" style=\"font-size:14px\">${esc(o.outbound.airline)} ${time(o.outbound.dep)} · ${T(\"vuelta\")} ${esc(o.inbound.airline)} ${time(o.inbound.dep)} · ${TN(o.nights, \"{n} noche\", \"{n} noches\")} · <b>${o.ticket ? T(\"1 billete ida y vuelta\") : T(\"2 billetes\")}</b></div>\n<div class=\"links\"><a href=\"${gf([o.outbound, o.inbound], o.returnCity && o.returnCity !== o.destination ? 3 : 1)}\" target=\"_blank\" rel=\"noopener\">Google Flights</a></div></div>\n<span class=\"p\">${eur(o.price)}</span></div>`;\n}\n";
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", flightsPatch); else flightsPatch();
})();
