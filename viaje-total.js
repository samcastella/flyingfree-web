// FlyingFree · viajes preparados (viajes.html): ciudades nuevas, tramos en tren/barco y total de noches
// - En el buscador: el total de noches (p. ej. 12–15) se respeta aunque cada ciudad tenga su margen; las paradas
//   sin aeropuerto (Phi Phi) y los tramos por tierra o mar se mandan al buscador para que no busque vuelo ahí.
// - En Hoteles: las ciudades nuevas tienen su búsqueda de hoteles.
(function () {
if (window.FFViajeTotal) return; window.FFViajeTotal = true;
const g = (f) => { try { return f(); } catch { return undefined; } };
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (es, ...o) => (col >= 0 ? o[col] : es);
// Ciudades de los viajes que no estaban en las listas (vuelos: allCities · hoteles: HC)
const NEW = [
  { n: "Krabi", c: "KBV", q: "Krabi", la: 8.0863, lo: 98.9063, r: "asia" },
  { n: "Phi Phi", c: "PHIPHI", q: "Phi Phi Islands", la: 7.7407, lo: 98.7784, r: "asia" },
  { n: "Hoi An (Da Nang)", c: "DAD", q: "Hoi An", la: 15.8801, lo: 108.338, r: "asia" },
  { n: "Yogyakarta", c: "YIA", q: "Yogyakarta", la: -7.7956, lo: 110.3695, r: "asia" },
  { n: "Lombok y Gili", c: "LOP", q: "Gili Trawangan", la: -8.3514, lo: 116.0384, r: "asia" },
  { n: "Puno (Titicaca)", c: "JUL", q: "Puno", la: -15.8402, lo: -70.0219, r: "america" },
];
const HCx = () => window.FFHotels?.HC || g(() => HC);
g(() => { const HC = HCx(); for (const x of NEW) if (!HC.some((c) => c.c === x.c)) HC.push({ n: x.n, c: x.c, q: x.q, la: x.la, lo: x.lo }); });
const onBuscar = !!document.getElementById("resBox");
// Hoteles con varias ciudades: si la ruta trae ciudades nuevas, se rehace (la página cargó antes que esta lista)
if (!onBuscar) {
  const fixRuta = () => g(() => {
    const qs = new URLSearchParams(location.search);
    if (qs.get("modo") !== "varias" || !qs.get("ruta")) return;
    const ruta = qs.get("ruta").split(",").map((x) => x.split(":")).filter(([c, n]) => c && +n > 0);
    if (!ruta.some(([c]) => NEW.some((x) => x.c === c)) || stops.length === ruta.length) return;
    const ns = ruta.filter(([c]) => HCx().some((x) => x.c === c)).map(([c, n]) => ({ code: c, nights: Math.min(+n, 14), list: null, selId: null, f: {} }));
    if (!ns.length) return;
    stops.splice(0, stops.length, ...ns);
    renderStops(); searchMulti();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fixRuta); else fixRuta();
  return;
}
const S = () => window.FFB?.st || g(() => st);
const allC = () => window.FFB?.allCities || g(() => allCities);
const addCities = () => { const A = allC(); if (!A) return false; for (const x of NEW) if (!A.some((c) => c.c.includes(x.c))) A.push({ n: x.n, es: x.n, c: [x.c], r: x.r }); return true; };
let pre = null;
try {
  if (/[?&]viaje=/.test(location.search)) {
    pre = JSON.parse(localStorage.getItem("ff.prefill") || "null");
    if (pre?.codes) sessionStorage.setItem("ff.tripTotal", JSON.stringify({ min: pre.total?.min, max: pre.total?.max, codes: pre.codes, extra: pre.extra || [], ground: pre.ground || [], names: pre.names || {} }));
    else { sessionStorage.removeItem("ff.tripTotal"); pre = null; }
  }
} catch {}
// Ciudades nuevas en el buscador y, si el viaje ya se rellenó antes de cargar esto, se vuelve a pintar
const refresh = () => { g(() => { const fn = (n) => window.FFB?.[n] || g(() => eval(n)); fn("renderCities")?.(); const o = fn("order"), sh = fn("showStep"); if (pre && o && sh) sh(o().length - 1); }); };
if (addCities()) refresh(); else document.addEventListener("DOMContentLoaded", () => { if (addCities()) refresh(); });
// Texto del aviso del viaje: total de noches y las paradas en barco o tren
if (pre) {
  const extraTxt = (pre.extra || []).map((x) => x.name).join(", ");
  const txt = (pre.total?.min ? T("Viaje de {a}–{b} noches en total, con un margen de noches en cada ciudad.", "{a}–{b} nights in total, with a range of nights in each city.", "{a}–{b} nuits au total, avec une fourchette de nuits par ville.", "{a}–{b} Nächte insgesamt, mit einer Spanne an Nächten pro Stadt.", "{a}–{b} noites no total, com uma margem de noites em cada cidade.").replace("{a}", pre.total.min).replace("{b}", pre.total.max) : "")
    + (extraTxt ? " " + T("Incluye {x}, a la que se llega en barco.", "Includes {x}, reached by boat.", "Comprend {x}, accessible en bateau.", "Mit {x}, per Boot erreichbar.", "Inclui {x}, a que se chega de barco.").replace("{x}", extraTxt) : "")
    + ((pre.ground || []).length ? " " + T("Los tramos en tren, bus o barco no se buscan en avión.", "Train, bus or boat legs are not searched as flights.", "Les trajets en train, bus ou bateau ne sont pas cherchés en avion.", "Zug-, Bus- und Bootsstrecken werden nicht als Flug gesucht.", "Os trajetos de comboio, autocarro ou barco não se procuram de avião.") : "");
  const put = () => { const n = [...document.querySelectorAll(".buynote")].find((x) => x.textContent.includes("🧭")); if (n && txt && !n.querySelector(".vt")) { n.querySelector("br")?.insertAdjacentHTML("afterend", `<span class="vt"></span>`); n.querySelector(".vt").textContent = txt + " "; } };
  new MutationObserver(put).observe(document.documentElement, { childList: true, subtree: true }); put();
}
// La búsqueda de vuelos lleva el total del viaje, las paradas sin aeropuerto y los tramos por tierra o mar
const f0 = window.fetch.bind(window);
window.fetch = (u, o) => {
  try {
    if (typeof u === "string" && u.includes("/functions/v1/web-search") && o && typeof o.body === "string") {
      const tt = JSON.parse(sessionStorage.getItem("ff.tripTotal") || "null");
      const b = JSON.parse(o.body);
      if (tt && b.mode === "multi" && b.nightsMode === "perCity" && !b.pair && Array.isArray(b.destinations) && b.destinations.every((c) => tt.codes.includes(c))
        // Solo si siguen todas las ciudades con aeropuerto del viaje: si se han quitado ciudades es una búsqueda propia
        // (p. ej. solo Bangkok y Phuket) y no se le añaden Phi Phi, los tramos en barco ni el total de noches del viaje
        && tt.codes.filter((c) => !(tt.extra || []).some((x) => x.code === c)).every((c) => b.destinations.includes(c))) {
        for (const x of tt.extra || []) if (!b.destinations.includes(x.code)) { b.destinations.push(x.code); b.cityNights = { ...b.cityNights, [x.code]: { min: x.min, max: x.max } }; }
        if ((tt.extra || []).length) b.noFlight = tt.extra.map((x) => x.code);
        if ((tt.ground || []).length) b.groundLinks = tt.ground;
        b.cityNames = { ...(b.cityNames || {}), ...(tt.names || {}) };
        const sMin = b.destinations.reduce((a, c) => a + (b.cityNights?.[c]?.min ?? 1), 0), sMax = b.destinations.reduce((a, c) => a + (b.cityNights?.[c]?.max ?? 1), 0);
        const lo = Math.max(sMin, tt.min ?? sMin), hi = Math.min(sMax, tt.max ?? sMax);
        if (b.mode === "multi" && b.nightsMin === b.nightsMax && b.nightsMin >= sMin && b.nightsMin <= sMax) { /* fechas exactas: se respetan */ }
        else if (lo <= hi) { b.nightsMin = lo; b.nightsMax = hi; }
        o = { ...o, body: JSON.stringify(b) };
      }
    }
  } catch { /* se manda tal cual */ }
  return f0(u, o);
};
// Resultados: los tramos en tren, bus o barco no son vuelos (sin precio ni enlace de compra)
const box = document.getElementById("resBox");
const groundTxt = T("Tren, bus o barco · por tu cuenta", "Train, bus or boat · on your own", "Train, bus ou bateau · par vos soins", "Zug, Bus oder Boot · selbst organisiert", "Comboio, autocarro ou barco · por sua conta");
function fixGround() {
  const t = S()?.last?.multiTop?.[0]; if (!t || !(t.legs || []).some((l) => l.ground)) return;
  for (const leg of box.querySelectorAll(".leg")) {
    if (leg.dataset.gf || !leg.textContent.includes("Tren, bus o barco")) continue;
    leg.dataset.gf = 1;
    const tt = leg.querySelector("b.t"); if (tt) tt.textContent = "🚆⛴";
    const nm = (c) => { try { return JSON.parse(sessionStorage.getItem("ff.tripTotal") || "{}").names?.[c] || c; } catch { return c; } };
    const cols = leg.children; if (cols[1]) { const a = cols[1].children[0], m = cols[1].children[1]; if (a) a.textContent = groundTxt; if (m) m.textContent = m.textContent.split(" · ")[0].split(" → ").map((c) => nm(c.trim())).join(" → "); }
  }
  const links = box.querySelector(".card.best .links");
  if (links && !links.dataset.gf) {
    links.dataset.gf = 1;
    const as = [...links.querySelectorAll("a")];
    t.legs.forEach((l, i) => { if (l.ground && as[i]) as[i].remove(); });
    const nF = t.legs.filter((l) => !l.ground).length;
    const p = links.nextElementSibling; if (p && /\d/.test(p.textContent)) p.textContent = p.textContent.replace(/\d+/, String(nF));
    for (const el of box.querySelectorAll(".card.best .info *")) if (!el.children.length && /\b\d+ (vuelos|flights|vols|Flüge|voos)\b/.test(el.textContent)) el.textContent = el.textContent.replace(/\b\d+ (vuelos|flights|vols|Flüge|voos)\b/, (m, w) => `${nF} ${w}`);
  }
}
new MutationObserver(fixGround).observe(box, { childList: true, subtree: true });
})();
