// FlyingFree · v51 (dic 2026)
// · Multidestino: precio según el día de salida (comprobado o aproximado) y buscar ese día exacto.
// · Hoteles: radio y régimen de serie de las zonas de los viajes (Riviera Maya: 35 km y todo incluido, sin Cozumel).
// Se carga desde hotels-extra.js y se aplica cuando la página ya tiene todos sus scripts.
(function () {
if (window.FF51) return; window.FF51 = true;
const run = () => { try { hotelsPatch(); } catch (e) { console.warn("ff51 hoteles", e); } try { multiPatch(); } catch (e) { console.warn("ff51 multi", e); } };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();

// ---------- Hoteles: radio, régimen y zona que no cuenta ----------
function hotelsPatch() {
const H = window.FFHotels; if (!H || H.__ff51) return; H.__ff51 = true;
const P = H.params, S = H.search;
// En «Una ciudad» el selector de régimen se toca a mano: entonces manda lo elegido, también «Cualquiera»
document.addEventListener("change", (e) => { if (e.target?.id === "fBoard") e.target.dataset.touched = "1"; });
H.params = function (code, ci, co, ad, f = {}, ...rest) {
  const p = P.call(this, code, ci, co, ad, f, ...rest); if (!p) return p;
  const c = H.cityByCode(code) || {};
  if (!f.maxKm && c.km) p.maxKm = c.km;
  const touched = document.getElementById("fBoard")?.dataset.touched === "1" && document.getElementById("oneForm") && !document.getElementById("oneForm").hidden;
  const b = f.board && f.board !== "ANY" ? f.board : (f.board === "ANY" && touched ? null : c.board);
  if (b) p.board = b; else delete p.board;
  if (c.skip) p.skip = c.skip;
  return p;
};
H.search = async function (p, ...rest) {
  const j = await S.call(this, p, ...rest);
  if (p?.skip && Array.isArray(j?.hotels)) { const [a, b, c, d] = p.skip; j.hotels = j.hotels.filter((h) => !(h.lat >= a && h.lat <= b && h.lon >= c && h.lon <= d)); }
  return j;
};
}

// ---------- Multidestino: lista por día de salida ----------
function multiPatch() {
if (!document.getElementById("resBox") || typeof renderMulti !== "function" || window.__ff51m) return;
window.__ff51m = true;
Object.assign(window.FF_XT = window.FF_XT || {}, {
"Toca un día para ver la mejor ruta saliendo ese día.": ["Tap a day to see the best route leaving that day.", "Touchez un jour pour voir le meilleur itinéraire au départ ce jour-là.", "Tippe auf einen Tag, um die beste Route mit Abflug an diesem Tag zu sehen.", "Toca num dia para ver a melhor rota a partir desse dia."],
"«aprox.» es una estimación con el calendario de precios; se comprueba al buscar ese día.": ["“approx.” is an estimate from the price calendar; it is checked when you search that day.", "« env. » est une estimation d’après le calendrier des prix ; elle est vérifiée en cherchant ce jour-là.", "„ca.“ ist eine Schätzung aus dem Preiskalender; sie wird geprüft, wenn du diesen Tag suchst.", "«aprox.» é uma estimativa do calendário de preços; é confirmada ao pesquisar esse dia."],
"buscar este día": ["search this day", "chercher ce jour", "diesen Tag suchen", "pesquisar este dia"],
"cuenta como {n} búsquedas": ["counts as {n} searches", "compte pour {n} recherches", "zählt als {n} Suchen", "conta como {n} pesquisas"],
"No se pudo buscar ese día. Prueba otra vez.": ["Couldn’t search that day. Please try again.", "Impossible de chercher ce jour. Réessayez.", "Dieser Tag konnte nicht gesucht werden. Versuch es noch einmal.", "Não foi possível pesquisar esse dia. Tenta outra vez."],
});
const $q = (s) => document.querySelector(s);
const orig = renderMulti;
renderMulti = function (res) {
  orig(res);
  const cal = (res.multiCal || []).filter((c) => c.price > 0).sort((a, b) => a.depart.localeCompare(b.depart));
  const box = $q("#resBox"); if (cal.length < 2 || !box || !(res.multiTop || []).length) return;
  const html = `<h2 class="sec">${T("Precio según el día de salida")}</h2>
<div class="card"><div class="chart" id="mChart"></div><div class="axis muted" id="mAxis"></div><div id="mTip" class="muted">${T("Toca un día para ver la mejor ruta saliendo ese día.")}</div>
<details><summary>${T("Ver todas las fechas ({n})", { n: cal.length })}</summary>
<p class="muted" style="margin:0 0 8px;font-size:14px">${T("«aprox.» es una estimación con el calendario de precios; se comprueba al buscar ese día.")}</p>
<table><tbody id="mDates"></tbody></table></details></div>`;
  const app = box.querySelector(".card.app");
  if (app) app.insertAdjacentHTML("beforebegin", html); else box.insertAdjacentHTML("beforeend", html);
  wire(cal);
};
function wire(cal) {
  const max = Math.max(...cal.map((c) => c.price)), min = Math.min(...cal.map((c) => c.price));
  const by = new Map(cal.map((c) => [c.depart, c]));
  const name = (c) => c.route.map((x, i) => `${cityName(x)} ${c.nights[i]}`).join(" · ");
  $q("#mChart").innerHTML = cal.map((c) => `<button class="bar ${c.price === min ? "low" : ""}" style="height:${Math.max(8, (c.price / max) * 100)}%;${c.estimated ? "opacity:.55" : ""}" data-d="${c.depart}" aria-label="${dayLabel(c.depart)}: ${eur(c.price)}"></button>`).join("");
  $q("#mAxis").innerHTML = `<span>${dayLabel(cal[0].depart)}</span><span>${T("Lo más barato: {p}", { p: eur(min) })}</span><span>${dayLabel(cal.at(-1).depart)}</span>`;
  const tip = (c) => { $q("#mTip").innerHTML = `${T("Salida el <b>{a}</b>, vuelta el {b}: desde <b>{p}</b>", { a: dayLabel(c.depart), b: dayLabel(c.ret), p: eur(c.price) })}${c.estimated ? " (" + T("aprox.") + ")" : ""}<br>${esc(name(c))} · <a href="#" data-go="${c.depart}">${T("buscar este día")}</a> <span style="font-size:13px">(${T("cuenta como {n} búsquedas", { n: c.route.length })})</span>`; };
  $q("#mChart").onclick = (e) => { const b = e.target.closest(".bar"); if (b) tip(by.get(b.dataset.d)); };
  $q("#mDates").innerHTML = cal.map((c) => {
    const t = max > min ? (c.price - min) / (max - min) : 0;
    const col = t < .34 ? "var(--green)" : t < .67 ? "#d97706" : "#dc2626";
    return `<tr class="click" data-d="${c.depart}" tabindex="0"><td>${dayLabel(c.depart)} → ${dayLabel(c.ret)}<div class="muted" style="font-size:13px">${esc(name(c))}${c.estimated ? " · " + T("aprox.") : ""}</div></td>
<td class="r"><span class="price" style="background:color-mix(in srgb, ${col} 18%, transparent);font-weight:${c.price === min ? 600 : 400}">${eur(c.price)}</span> ›</td></tr>`;
  }).join("");
  const pick = (e) => { const tr = e.target.closest("tr[data-d]"); if (!tr) return; tip(by.get(tr.dataset.d)); $q("#mTip").scrollIntoView({ behavior: "smooth", block: "center" }); };
  $q("#mDates").onclick = pick;
  $q("#mDates").onkeydown = (e) => { if (e.key === "Enter") pick(e); };
  $q("#mTip").onclick = (e) => { const a = e.target.closest("[data-go]"); if (!a) return; e.preventDefault(); day(by.get(a.dataset.go)); };
}
async function day(c) {
  const n = c.nights.reduce((a, b) => a + b, 0);
  const req = { ...st.req, months: [], dateFrom: c.depart, dateTo: c.ret, nightsMin: n, nightsMax: n, nightsMode: "perCity",
    cityNights: Object.fromEntries(c.route.map((x, i) => [x, { min: c.nights[i], max: c.nights[i] }])) };
  delete req.returnDateFrom; delete req.returnDateTo;
  $q("#results").hidden = true; $q("#loading").hidden = false;
  window.FFLoader?.start($q("#loadBox"));
  $q("#loading").scrollIntoView({ behavior: "smooth", block: "start" });
  try {
    const res = await callSearch(req);
    await window.FFLoader?.done(); $q("#loading").hidden = true;
    st.last = res; st.req = req; st.city = null;
    renderResults(); renderAccount();
    $q("#results").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    window.FFLoader?.stop?.(); $q("#loading").hidden = true; $q("#results").hidden = false;
    if (err.code === "paywall") { openPlans(true); return; }
    if (err.code === "login") { st.session = null; store.set("ff.session", null); renderAccount(); openAuth(false); return; }
    if ($q("#mTip")) $q("#mTip").textContent = err.message || T("No se pudo buscar ese día. Prueba otra vez.");
  }
}
}
})();
