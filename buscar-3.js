// ---------- búsqueda ----------
function buildRequest() {
const req = {
origin: $("#origin").value, destinations: [...st.dest], months: st.mode === "months" ? [...st.months].sort() : [],
dateFrom: st.mode !== "months" ? $("#dFrom").value || null : null, dateTo: st.mode !== "months" ? $("#dTo").value || null : null,
departWeekday: st.mode === "exact" ? null : Number($("#wdOut").value) || null, returnWeekday: st.mode === "exact" ? null : Number($("#wdRet").value) || null,
nightsMin: parseInt($("#nMin").value) || 1, nightsMax: parseInt($("#nMax").value) || 1,
outboundWindow: "any", returnWindow: "any",
outboundFrom: Number($("#oF").value), outboundTo: Number($("#oT").value), returnFrom: Number($("#rF").value), returnTo: Number($("#rT").value),
maxPrice: Number($("#maxP").value) || null, hourValue: 5, sortBy: $("#sort").value, maxPairs: 400,
};
if (st.pax.adults + st.pax.children + st.pax.infants > 1) Object.assign(req, st.pax);
const stops = Number($("#stops").value), layH = Number($("#layH").value);
if (stops !== 1) req.maxStops = stops;
if (layH > 0) req.maxLayoverH = layH;
if (!$("#longL").checked) req.longLayovers = false;
if (st.trip === "oj") {
if (!st.ret.size) return T("Elige desde qué ciudad vuelves.");
req.mode = "openjaw";
req.returnCities = [...st.ret];
const periods = st.mode === "months" ? Math.max(req.months.length, 1) : 1;
if (req.destinations.length * req.returnCities.length * periods > 18) return T("Demasiadas ciudades y meses a la vez (máximo 18 combinaciones). Quita alguna.");
}
if (st.trip === "multi") {
req.destinations = multiCodes();
const k = req.destinations.length;
if (k < 2 || k > 4) return T("En multidestino elige de 2 a 4 ciudades.");
req.mode = "multi";
req.nightsMode = st.mnMode;
req.cityNames = Object.fromEntries(req.destinations.map((c) => [c, cityName(c)]));
if (st.mnMode === "perCity") {
req.cityNights = Object.fromEntries(req.destinations.map((c) => [c, nightsOf(c)]));
req.nightsMin = req.destinations.reduce((a, c) => a + nightsOf(c).min, 0);
req.nightsMax = req.destinations.reduce((a, c) => a + nightsOf(c).max, 0);
} else {
req.nightsMin = parseInt($("#mMin").value) || k;
req.nightsMax = parseInt($("#mMax").value) || k;
}
if (st.mode === "exact") {
const n = exactN();
if (n < req.nightsMin || n > req.nightsMax) return T("Con esas fechas son {n} noches, y el reparto de noches no suma eso.", { n });
req.nightsMin = req.nightsMax = n;
}
const periods = st.mode === "months" ? Math.max(req.months.length, 1) : 1;
if (k * (k + 1) * periods > 60) return T("Con {k} ciudades busca como mucho {m} mes(es) a la vez.", { k, m: Math.floor(60 / (k * (k + 1))) });
}
if (st.mode === "flex") {
const c = $("#rFrom").value, d = $("#rTo").value || c;
if (!req.dateFrom || !req.dateTo || !c) return T("Elige en el calendario los días de salida y luego los de vuelta.");
req.returnDateFrom = c; req.returnDateTo = d;
const nd = (x, y) => Math.round((Date.parse(y) - Date.parse(x)) / 864e5);
if (st.trip !== "multi") { req.nightsMin = Math.max(1, nd(req.dateTo, c)); req.nightsMax = nd(req.dateFrom, d); }
}
if (st.trip === "ow") { req.mode = "oneway"; req.returnWeekday = null; req.nightsMin = req.nightsMax = 0; req.returnFrom = 0; req.returnTo = 24; }
if (!req.destinations.length) return T("Elige al menos un destino.");
if (st.mode === "months" && !req.months.length) return T("Elige al menos un mes.");
if (st.mode === "range" && (!req.dateFrom || !req.dateTo || (st.trip === "ow" ? req.dateTo < req.dateFrom : req.dateTo <= req.dateFrom))) return T("Pon la primera fecha de ida y la última de vuelta.");
if (st.mode === "exact") { if (!req.dateFrom || !req.dateTo) return T("Elige el día de ida y el de vuelta."); if (st.trip !== "multi") req.nightsMin = req.nightsMax = exactN(); }
if (req.nightsMin > req.nightsMax) return T("El mínimo de noches no puede ser mayor que el máximo.");
if (req.mode === "multi" && req.nightsMin < req.destinations.length) return T("Necesitas al menos 1 noche por ciudad.");
if (req.outboundFrom >= req.outboundTo || req.returnFrom >= req.returnTo) return T("Revisa las franjas horarias.");
return req;
}
async function callSearch(req) {
if (DEMO) { await new Promise((r) => setTimeout(r, req.pair ? 900 : 7000)); return req.pair ? demoPair(req.pair) : req.mode === "multi" ? demoMulti(req) : req.mode === "oneway" ? demoOneWay() : demoLong({ ...SAMPLE, account: st.account }); }
const t = await token();
let r;
try {
r = await fetch(`${SB}/functions/v1/web-search`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t ?? ANON}`, "Content-Type": "application/json" }, body: JSON.stringify(req) });
} catch { throw new Error(T("No se pudo conectar con el buscador. Revisa tu conexión y prueba otra vez.")); }
const j = await r.json().catch(() => ({ error: T("Respuesta no válida del servidor.") }));
if (j.account) { st.account = j.account; store.set("ff.account", j.account); renderAccount(); }
if (!r.ok || j.error) {
// Los mensajes del servidor vienen en español: se traducen por su código o por el texto
const BY_CODE = { login: "Crea una cuenta gratis para buscar: tienes 3 búsquedas de regalo.", paywall: "Ya has usado tus 3 búsquedas gratis. Hazte Premium para seguir buscando.", limit: "Has llegado al límite de búsquedas de este mes. Se renueva el día 1.", source: "No se pudieron consultar los precios ahora mismo. Prueba de nuevo en unos minutos." };
const e = new Error(ES ? (j.error || `Error ${r.status}`) : T(BY_CODE[j.code] || j.error || `Error ${r.status}`)); e.code = j.code; throw e;
}
return j;
}
// ---------- pasos (como en la app) ----------
// Ida y vuelta: tipo, cuándo, noches, destino, horarios · Multidestino: tipo, cuándo, ciudades, noches, horarios
let stepI = 0;
// Tipo · viajeros · cómo das las fechas · fechas · salida · destino · noches · horarios (· registro, si no hay cuenta)
const order = () => { const k = [...(st.trip === "multi" ? ["t", "px", "wm", "0", "or", "2", "mn", "3"] : st.mode === "exact" || st.mode === "flex" || st.trip === "ow" ? ["t", "px", "wm", "0", "or", "2", "3"] : ["t", "px", "wm", "0", "or", "2", "1", "3"]), ...(st.session ? [] : ["au"])]; if (st.trip === "oj") k.splice(k.indexOf("2") + 1, 0, "2r"); return k; };
const LABEL = { t: "TIPO", px: "VIAJEROS", wm: "CUÁNDO", "0": "FECHAS", or: "SALIDA", "1": "NOCHES", "2": "DESTINO", "2r": "VUELTA", mn: "NOCHES", "3": "HORARIOS", au: "VER RESULTADOS" };
const nightsOf = (c) => st.cityNights[c] ?? { min: 2, max: 3 };
// Multidestino: una ciudad = un código (Estambul IST+SAW cuenta como una sola parada)
const multiCodes = () => [...new Set([...st.dest].map((x) => cityOf(x)?.c[0] ?? x))];
function stepError(key) {
if (key === "0") {
if (st.mode === "months" && !st.months.size) return T("Elige al menos un mes.");
if (st.mode === "range" && (!$("#dFrom").value || !$("#dTo").value || (st.trip === "ow" ? $("#dTo").value < $("#dFrom").value : $("#dTo").value <= $("#dFrom").value))) return T(st.trip === "ow" ? "Elige en el calendario el primer y el último día de ida." : "Elige en el calendario la primera ida y la última vuelta.");
if (st.mode === "exact" && (!$("#dFrom").value || !$("#dTo").value)) return T("Elige en el calendario el día de ida y el de vuelta.");
if (st.mode === "flex" && (!$("#dFrom").value || !$("#dTo").value || !$("#rFrom").value)) return T("Elige en el calendario los días de salida y luego los de vuelta.");
if (st.mode === "flex" && ((Date.parse($("#dTo").value) - Date.parse($("#dFrom").value)) / 864e5 > 6 || ($("#rTo").value && (Date.parse($("#rTo").value) - Date.parse($("#rFrom").value)) / 864e5 > 6))) return T("En ida y vuelta flexibles puedes elegir como mucho 7 días de salida y 7 días de vuelta.");
}
if (key === "1" && (parseInt($("#nMin").value) || 1) > (parseInt($("#nMax").value) || 1)) return T("El mínimo de noches no puede ser mayor que el máximo.");
if (key === "2") {
if (st.trip === "multi") {
const k = multiCodes().length;
if (k < 2) return T("Elige al menos 2 ciudades.");
if (k > 4) return T("En multidestino, máximo 4 ciudades.");
} else if (!st.dest.size) return T(st.trip === "oj" ? "Elige a qué ciudad llegas." : "Elige al menos un destino.");
}
if (key === "2r" && !st.ret.size) return T("Elige desde qué ciudad vuelves.");
if (key === "mn") {
const k = multiCodes().length;
if (st.mnMode === "total") {
const a = parseInt($("#mMin").value) || 1, b = parseInt($("#mMax").value) || 1;
if (a > b) return T("El mínimo de noches no puede ser mayor que el máximo.");
if (a < k) return T("Necesitas al menos 1 noche por ciudad: mínimo {k} noches.", { k });
} else if (multiCodes().some((c) => nightsOf(c).min > nightsOf(c).max)) return T("En cada ciudad, el mínimo no puede ser mayor que el máximo.");
if (st.mode === "exact") {
const n = exactN();
if (n < k) return T("Con tus fechas son {n} noches: necesitas al menos 1 por ciudad.", { n });
if (st.mnMode === "perCity") { const a = multiCodes().reduce((s, c) => s + nightsOf(c).min, 0), b = multiCodes().reduce((s, c) => s + nightsOf(c).max, 0); if (n < a || n > b) return T("Con tus fechas son {n} noches: ajusta el reparto para que pueda sumar {n}.", { n }); }
}
}
return null;
}
function paxLine() {
const p = st.pax, n = p.adults + p.children + p.infants;
if (n === 1) return "";
const parts = [TN(p.adults, "{n} adulto", "{n} adultos")];
if (p.children) parts.push(TN(p.children, "{n} niño", "{n} niños"));
if (p.infants) parts.push(TN(p.infants, "{n} bebé", "{n} bebés"));
return `<span class="muted">${parts.join(" · ")}</span><br>`;
}
function summary() {
const dests = allCities.filter((c) => c.c.some((x) => st.dest.has(x))).map((c) => c.n);
const when = st.mode === "flex" ? T("salida del {a} al {b} · vuelta del {c} al {d}", { a: dayLabel($("#dFrom").value), b: dayLabel($("#dTo").value), c: dayLabel($("#rFrom").value), d: dayLabel($("#rTo").value || $("#rFrom").value) })
: st.mode === "months"
? [...st.months].sort().map((k) => `${MONTHS_L[Number(k.slice(5)) - 1]} ${k.slice(0, 4)}`).join(", ")
: st.mode === "exact" ? T("ida el {a}, vuelta el {b}", { a: longDay($("#dFrom").value), b: longDay($("#dTo").value) })
: T("del {a} al {b}", { a: dayLabel($("#dFrom").value), b: dayLabel($("#dTo").value) });
if (st.trip === "multi") {
const n = st.mnMode === "total" ? T("{n} noches en total", { n: st.mode === "exact" ? exactN() : `${$("#mMin").value}–${$("#mMax").value}` })
: T("{n} noches", { n: multiCodes().map((c) => `${cityName(c)} ${nightsOf(c).min}–${nightsOf(c).max}`).join(" · ") });
return `${paxLine()}<b>${T("Multidestino")}: ${esc(cityName($("#origin").value))} → ${esc(dests.join(" + "))} → ${esc(cityName($("#origin").value))}</b><br>${esc(when)} · ${esc(n)}<br><span class="muted">${T("Pruebo todos los órdenes y te enseño el más barato.")}</span>`;
}
if (st.trip === "ow") {
const w = st.mode === "exact" ? T("ida el {a}", { a: longDay($("#dFrom").value) }) : when;
return `${paxLine()}<b>${esc(cityName($("#origin").value))} → ${esc(dests.join(", "))}</b><br>${esc(w)} · ${T("solo ida")}`;
}
if (st.mode === "flex" && st.trip !== "oj") return `${paxLine()}<b>${esc(cityName($("#origin").value))} → ${esc(dests.join(", "))}</b><br>${esc(when)}`;
const n1 = st.mode === "exact" ? exactN() : $("#nMin").value, n2 = st.mode === "exact" ? exactN() : $("#nMax").value;
if (st.trip === "oj") {
const o = esc(cityName($("#origin").value));
return `${paxLine()}<b>${o} → ${esc(namesOf(st.dest))} … ${esc(namesOf(st.ret))} → ${o}</b><br>${esc(when)} · ${n1 == n2 ? TN(Number(n1), "{n} noche", "{n} noches") : T("{n} noches", { n: `${n1}–${n2}` })}<br><span class="muted">${T("Entre ciudades te mueves por tu cuenta.")}</span>`;
}
return `${paxLine()}<b>${esc(cityName($("#origin").value))} → ${esc(dests.join(", "))}</b><br>${esc(when)} · ${n1 == n2 ? TN(Number(n1), "{n} noche", "{n} noches") : T("{n} noches", { n: `${n1}–${n2}` })}`;
}
function renderPerCity() {
const codes = multiCodes();
$("#perCity").innerHTML = codes.map((c) => { const r = nightsOf(c); return `<div class="city-n"><b>${esc(cityName(c))}</b>
<span class="row" style="gap:16px"><span class="field">${T("Mínimo")}<span class="step"><button type="button" data-pc="${esc(c)},min,-1" aria-label="${esc(T("Menos noches mínimas en {city}", { city: cityName(c) }))}">−</button><input readonly value="${r.min}" aria-label="${esc(T("Noches mínimas en {city}", { city: cityName(c) }))}"><button type="button" data-pc="${esc(c)},min,1" aria-label="${esc(T("Más noches mínimas en {city}", { city: cityName(c) }))}">+</button></span></span>
<span class="field">${T("Máximo")}<span class="step"><button type="button" data-pc="${esc(c)},max,-1" aria-label="${esc(T("Menos noches máximas en {city}", { city: cityName(c) }))}">−</button><input readonly value="${r.max}" aria-label="${esc(T("Noches máximas en {city}", { city: cityName(c) }))}"><button type="button" data-pc="${esc(c)},max,1" aria-label="${esc(T("Más noches máximas en {city}", { city: cityName(c) }))}">+</button></span></span></span></div>`; }).join("");
const a = codes.reduce((s, c) => s + nightsOf(c).min, 0), b = codes.reduce((s, c) => s + nightsOf(c).max, 0);
$("#perTotal").textContent = a === b ? T("Viaje de {a} noches", { a }) : T("Viaje de {a} a {b} noches", { a, b });
}
$("#perCity").addEventListener("click", (e) => {
const b = e.target.closest("[data-pc]"); if (!b) return;
const [c, which, d] = b.dataset.pc.split(",");
const r = { ...nightsOf(c) }; r[which] = Math.min(20, Math.max(1, r[which] + Number(d)));
if (r.min > r.max) { if (which === "min") r.max = r.min; else r.min = r.max; }
st.cityNights[c] = r; renderPerCity();
});
$("#mnMode").addEventListener("click", (e) => {
const b = e.target.closest(".tab"); if (!b) return; st.mnMode = b.dataset.m;
for (const x of document.querySelectorAll("#mnMode .tab")) x.classList.toggle("on", x === b);
$("#mnTotal").style.display = st.mnMode === "total" ? "" : "none";
$("#mnPer").style.display = st.mnMode === "perCity" ? "" : "none";
renderPerCity();
});
document.querySelectorAll("[data-m2]").forEach((b) => b.addEventListener("click", () => {
const [which, d] = b.dataset.m2.split(","); const inp = which === "min" ? $("#mMin") : $("#mMax");
inp.value = Math.min(40, Math.max(1, (parseInt(inp.value) || 1) + Number(d)));
}));
$("#tripType").addEventListener("click", (e) => {
const b = e.target.closest("button"); if (!b) return; st.trip = b.dataset.t;
for (const x of document.querySelectorAll("#tripType button")) x.classList.toggle("on", x === b);
applyTrip();
});
function renderPax() {
const p = st.pax, n = p.adults + p.children + p.infants;
$("#pxA").textContent = p.adults; $("#pxC").textContent = p.children; $("#pxI").textContent = p.infants;
for (const b of document.querySelectorAll("[data-px]")) {
const [k, d] = b.dataset.px.split(","); const v = p[k] + Number(d);
const lo = k === "adults" ? 1 : 0, hi = k === "infants" ? p.adults : 9;
b.disabled = v < lo || v > hi || (Number(d) > 0 && n >= 9);
}
}
$("#pax").addEventListener("click", (e) => {
const b = e.target.closest("[data-px]"); if (!b || b.disabled) return;
const [k, d] = b.dataset.px.split(","); st.pax[k] += Number(d);
if (st.pax.infants > st.pax.adults) st.pax.infants = st.pax.adults;
renderPax();
});
renderPax();
// Texto bajo un precio: por persona, o total del grupo con lo que sale por persona
const paxOf = (r) => ({ adults: r?.adults ?? 1, children: r?.children ?? 0, infants: r?.infants ?? 0 });
function priceNote(total, what) {
const p = paxOf(st.req), n = p.adults + p.children + p.infants;
return n === 1 ? T("{what} por persona", { what }) : T("{what}, total para {n} viajeros · ≈ {pp}/persona", { what, n, pp: eur(total / Math.max(p.adults + p.children, 1)) });
}
// Precio grande por persona y, si viajan varios, el total del grupo en rojo debajo
function priceBlock(total, what) {
const p = paxOf(st.req), n = p.adults + p.children + p.infants, seats = Math.max(p.adults + p.children, 1);
if (n === 1) return `<div class="big">${eur(total)}</div><div class="muted">${T("{what} por persona", { what })}</div>`;
return `<div class="big">${eur(total / seats)}</div><div class="muted">${T("por persona · {what}", { what })}</div><div class="ptotal">${T("Total {n} viajeros: {total}", { n, total: eur(total) })}</div>`;
}
function applyTrip() {
const m = st.trip === "multi";
renderCities();
$("#destQ").textContent = T(m ? "¿Qué ciudades visitas?" : st.trip === "oj" ? (st.pickRet ? "¿Desde dónde vuelves?" : "¿A qué ciudad llegas?") : "¿A dónde?");
$("#destHint").textContent = T(m ? "Elige de 2 a 4 ciudades. El orden no importa: pruebo todos y te enseño el más barato." : st.trip === "oj" ? "Elige la ciudad a la que llegas y, en «Elegir vuelta», desde cuál vuelves. Entre medias te mueves por tu cuenta." : "Puedes elegir varias ciudades: te enseñamos la más barata y los resultados de cada una. Las que elijas aparecen arriba. Si no está en las zonas, búscala por su nombre o el código del aeropuerto.");
$("#originLbl").textContent = T(m ? "Salgo y vuelvo a" : "Salgo desde");
$("#oLbl").textContent = T(m ? "Ida (primer vuelo): sale entre" : "Ida: sale entre");
$("#rLbl").textContent = T(m ? "Vuelta a casa (último vuelo): sale entre" : "Vuelta: sale entre");
const ow = st.trip === "ow";
$("#rLbl").closest(".row").style.display = ow ? "none" : "";
$("#wdRet").closest("label").style.display = ow ? "none" : "";
$("#whenMode [data-m=flex]").hidden = ow;
if (ow && st.mode === "flex") $("#whenMode [data-m=range]").click();
if (ow && st.mode === "exact" && $("#dFrom").value) $("#dTo").value = $("#dFrom").value;
if (!ow && $("#dTo").value && $("#dTo").value === $("#dFrom").value) $("#dTo").value = "";
renderCal();
$("#schedHint").textContent = m ? (window.FT60 || T)("Solo para el primer y el último vuelo.") : T("Solo cuentan los vuelos que salen dentro de estas franjas.");
}
function showStep(i) {
const keys = order();
stepI = i;
const key = keys[i];
document.querySelectorAll(".step-pane").forEach((p) => { p.hidden = p.dataset.step !== (key === "2r" ? "2" : key); });
if (st.trip === "oj" && (key === "2" || key === "2r")) { st.pickRet = key === "2r"; $("#ojPick").style.display = "none"; renderCities(); $("#destHint").textContent = T(st.pickRet ? "Elige la ciudad desde la que vuelves a casa. Puedes poner varias: te digo cuál sale mejor." : "Elige la ciudad a la que llegas. Puedes poner varias: te digo cuál sale mejor. En el siguiente paso eliges desde dónde vuelves."); }
while ($(".prog").children.length < keys.length) $(".prog").append(document.createElement("span"));
document.querySelectorAll(".prog span").forEach((s, k) => { s.classList.toggle("on", k <= i); s.hidden = k >= keys.length; });
$(".prog").style.gridTemplateColumns = `repeat(${keys.length},1fr)`;
$("#stepNo").textContent = T("Paso {a} de {b}", { a: i + 1, b: keys.length });
$("#back").style.visibility = i === 0 ? "hidden" : "visible";
const last = i === keys.length - 1;
$("#goBtn").firstChild.textContent = (last ? T("BUSCAR VUELOS") : `${T("SIGUIENTE")} · ${T(st.trip === "multi" && keys[i + 1] === "2" ? "CIUDADES" : st.trip === "oj" && keys[i + 1] === "2" ? "LLEGADA" : LABEL[keys[i + 1]])}`) + " ";
if (key === "wm") for (const x of document.querySelectorAll("#whenPick button")) { x.classList.toggle("on", x.dataset.wm === st.mode); x.hidden = st.trip === "ow" && x.dataset.wm === "flex"; }
if (key === "0") {
const W = { months: ["¿Qué meses?", "Elige uno o varios meses. Buscamos en todos los días de esos meses."], range: [st.trip === "ow" ? "¿Entre qué días puedes salir?" : "¿Entre qué días puedes viajar?", st.trip === "ow" ? "Marca en el calendario el primer y el último día en que puedes salir." : "Marca en el calendario el primer día que puedes salir y el último que puedes volver."], exact: [st.trip === "ow" ? "¿Qué día sales?" : "¿Qué días vuelas?", st.trip === "ow" ? "Marca el día de ida." : "Marca el día de ida y el de vuelta."], flex: ["¿Qué días puedes salir y volver?", "Marca primero los días posibles de salida y luego los de vuelta. Probamos todas las combinaciones."] }[st.mode];
$("#whenQ").textContent = T(W[0]); $("#whenHint").textContent = T(W[1]);
const wd = st.mode === "months" || st.mode === "range"; $("#wdRow").style.display = wd ? "" : "none"; $("#wdHint").style.display = wd ? "" : "none";
}
if (key === "3") longHaulDefaults();
if (key === "au") $("#summary2").innerHTML = summary();
if (key === "mn") {
const ex = st.mode === "exact", n = exactN();
if (ex) { $("#mMin").value = n; $("#mMax").value = n; }
$("#mnRange").style.display = ex ? "none" : "";
$("#mnTotalHint").textContent = ex ? T("Con tus fechas el viaje es de {n} noches. Yo las reparto entre las ciudades como salga más barato.", { n }) : T("Noches del viaje entero. Yo las reparto entre las ciudades como salga más barato.");
renderPerCity();
}
if (key === "3") $("#summary").innerHTML = summary();
if (last && key === "au") $("#goBtn").firstChild.textContent = T("REGISTRARME Y VER RESULTADOS") + " ";
$("#formMsg").className = "muted";
if (last) renderAccount(); else $("#formMsg").textContent = "";
}
$("#back").addEventListener("click", () => { if (stepI > 0) showStep(stepI - 1); });
$("#whenPick").addEventListener("click", (e) => {
const b = e.target.closest("button"); if (!b) return;
document.querySelector(`#whenMode [data-m="${b.dataset.wm}"]`)?.click();
for (const x of document.querySelectorAll("#whenPick button")) x.classList.toggle("on", x === b);
});
// Vuelos lejanos (fuera de Europa): de entrada hasta 2 escalas, salvo que lo hayas cambiado tú
let stopsTouched = false;
$("#stops").addEventListener("change", () => { stopsTouched = true; });
function longHaulDefaults() {
const far = [...st.dest, ...st.ret].some((x) => { const c = cityOf(x); return c && c.r !== "europe" && c.r !== "spain"; });
if (!stopsTouched) $("#stops").value = far ? "2" : "1";
$("#schedTip").style.display = far ? "" : "none";
}
// ---------- La búsqueda se guarda al pedirte la cuenta: al volver (Google, Apple o el correo de confirmación) sigue donde estaba ----------
const SNAP = "ff.pendingSearch";
function snapshot() {
const vals = {};
for (const el of document.querySelectorAll("#form input[id], #form select[id]")) vals[el.id] = el.type === "checkbox" ? el.checked : el.value;
let o2 = ""; try { o2 = sessionStorage.getItem("ff.origin2") || ""; } catch {}
return { at: Date.now(), trip: st.trip, mode: st.mode, months: [...st.months], dest: [...st.dest], ret: [...st.ret], pax: st.pax, mnMode: st.mnMode, cityNights: st.cityNights, vals, o2, originName: $("#origin").selectedOptions[0]?.textContent || "", stops: stopsTouched };
}
function restoreSnapshot(p) {
try {
window.FFRestored = true;
if (p.vals.origin && ![...$("#origin").options].some((o) => o.value === p.vals.origin)) $("#origin").insertAdjacentHTML("beforeend", `<option value="${esc(p.vals.origin)}">${esc(p.originName || p.vals.origin)}</option>`);
for (const code of [...p.dest, ...p.ret]) if (!cityOf(code)) { moreAirports(); break; }
document.querySelector(`#tripType [data-t="${p.trip}"]`)?.click();
document.querySelector(`#whenMode [data-m="${p.mode}"]`)?.click();
for (const [id, v] of Object.entries(p.vals)) { const el = document.getElementById(id); if (!el) continue; if (el.type === "checkbox") el.checked = v; else el.value = v; }
st.months = new Set(p.months); document.querySelectorAll("#monthsBox .mon").forEach((b) => b.classList.toggle("on", st.months.has(b.dataset.k)));
st.dest = new Set(p.dest); st.ret = new Set(p.ret); st.pax = p.pax; st.cityNights = p.cityNights || {};
document.querySelector(`#mnMode [data-m="${p.mnMode}"]`)?.click();
stopsTouched = !!p.stops;
if (p.o2) try { sessionStorage.setItem("ff.origin2", p.o2); } catch {}
renderPax(); applyTrip(); renderCities(); renderCal(); renderPerCity();
$("#origin").dispatchEvent(new Event("change", { bubbles: true }));
return true;
} catch (e) { console.warn(e); return false; }
}
$("#nPresets").addEventListener("click", (e) => {
const b = e.target.closest(".tab"); if (!b) return;
const [a, c] = b.dataset.p.split(","); $("#nMin").value = a; $("#nMax").value = c;
for (const x of document.querySelectorAll("#nPresets .tab")) x.classList.toggle("on", x === b);
});
if (saved?.adults) { st.pax = paxOf(saved); renderPax(); }
if (saved?.mode === "multi") {
st.trip = "multi"; st.mnMode = saved.nightsMode === "perCity" ? "perCity" : "total";
if (saved.cityNights) st.cityNights = { ...saved.cityNights };
if (st.mnMode === "total") { $("#mMin").value = saved.nightsMin; $("#mMax").value = saved.nightsMax; $("#nMin").value = 2; $("#nMax").value = 3; }
for (const x of document.querySelectorAll("#tripType button")) x.classList.toggle("on", x.dataset.t === "multi");
for (const x of document.querySelectorAll("#mnMode .tab")) x.classList.toggle("on", x.dataset.m === st.mnMode);
$("#mnTotal").style.display = st.mnMode === "total" ? "" : "none";
$("#mnPer").style.display = st.mnMode === "perCity" ? "" : "none";
applyTrip();
}
showStep(0);
// Al entrar sin recargar la página (correo y contraseña): se lanza la búsqueda guardada
let waitT = 0;
function waitLogin() {
clearInterval(waitT);
waitT = setInterval(() => {
if (!st.session) { const ss = store.get("ff.session"); if (ss?.access) { st.session = ss; renderAccount(); } else return; }
clearInterval(waitT);
const p = store.get(SNAP); if (!p) return;
store.set(SNAP, null);
$("#authDlg").open && $("#authDlg").close();
const k = order(); showStep(k.length - 1); $("#form").requestSubmit();
}, 500);
}
// Al volver a la página ya con cuenta (Google, Apple o el enlace del correo): se recupera y se lanza
{
const p = store.get(SNAP);
if (p && Date.now() - p.at < 2 * 864e5 && !/[?&]viaje=/.test(location.search)) {
if (st.session) {
store.set(SNAP, null);
if (restoreSnapshot(p)) { const go = () => setTimeout(() => { showStep(order().length - 1); $("#form").requestSubmit(); }, 600); document.readyState === "complete" ? go() : addEventListener("load", go); }
} else if (restoreSnapshot(p)) { showStep(order().length - 1); waitLogin(); }
}
}

$("#form").addEventListener("submit", async (e) => {
e.preventDefault();
if (stepI < order().length - 1) {
const err = stepError(order()[stepI]);
if (err) { $("#formMsg").className = "err"; $("#formMsg").textContent = err; return; }
showStep(stepI + 1);
$("#form").scrollIntoView({ behavior: "smooth", block: "start" });
return;
}
if (!st.session) { store.set(SNAP, snapshot()); openAuth(true); waitLogin(); return; }
if (st.account?.plan === "free" && st.account.freeLeft === 0) { openPlans(true); return; }
const req = buildRequest();
if (typeof req === "string") { $("#formMsg").textContent = req; $("#formMsg").className = "err"; return; }
store.set("ff.lastForm", req);
$("#formMsg").className = "muted"; $("#formMsg").textContent = T("Comparando todas las fechas… suele tardar entre 10 y 40 segundos.");
$("#goBtn").disabled = true;
$("#results").hidden = true; $("#loading").hidden = false;
window.FFLoader?.start($("#loadBox"));
$("#loading").scrollIntoView({ behavior: "smooth", block: "start" });
try {
const res = await callSearch(req);
await window.FFLoader?.done(); $("#loading").hidden = true;
st.last = res; st.req = req; st.city = null;
renderResults();
renderAccount();
$("#results").scrollIntoView({ behavior: "smooth", block: "start" });
} catch (err) {
window.FFLoader?.stop(); $("#loading").hidden = true;
if (err.code === "paywall") openPlans(true);
else if (err.code === "login") { st.session = null; store.set("ff.session", null); renderAccount(); openAuth(false); }
$("#formMsg").className = "err"; $("#formMsg").textContent = err.message;
} finally { $("#goBtn").disabled = false; }
});

