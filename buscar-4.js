// ---------- resultados ----------
const time = (s) => s.slice(11, 16);
const dayLabel = (s) => { const d = new Date(s.slice(0, 10) + "T12:00:00"); return I.lang === "en" ? `${MONTHS[d.getMonth()]} ${d.getDate()}` : I.lang === "de" ? `${d.getDate()}. ${MONTHS[d.getMonth()]}` : `${d.getDate()} ${MONTHS[d.getMonth()]}`; };
const dur = (m) => `${Math.floor(m / 60)} h ${pad(m % 60)}`;
function legHTML(l, label, noPrice) {
const lay = l.layoverMin >= 180 ? ` · ${T("escala de {t}", { t: dur(l.layoverMin) })}` : "";
const stops = l.stops === 0 ? T("Directo") : `${TN(l.stops, "{n} escala", "{n} escalas")} (${l.segments.slice(0, -1).map((s) => esc(s.to)).join(", ")})${lay}` +
(l.selfTransfer ? ` · <b style="color:#d97706">${T("autotransbordo: {n} billetes", { n: (l.tickets || []).length || 2 })}</b>`
: l.airportChange ? ` · <b style="color:#d97706">${T("cambio de aeropuerto")}</b>` : "");
return `<div class="leg"><div><div class="muted" style="font-size:13px">${T(label)} · ${dayLabel(l.dep)}</div><b class="t">${time(l.dep)} → ${time(l.arr)}</b></div>
<div><div class="lairl">${l.logo ? `<img src="${esc(l.logo)}" alt="" loading="lazy" onerror="this.remove()">` : ""}${esc(l.airline)}</div><div class="muted" style="font-size:13px">${esc(l.segments[0].from)} → ${esc(l.segments.at(-1).to)} · ${stops} · ${dur(l.durationMin || 0)}</div></div>
<div class="t">${noPrice || !l.price ? "" : eur(l.price)}</div></div>`;
}
function routeSVG(o) {
return `<svg class="route" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
<path d="M10 58 Q150 -10 290 58" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 6" opacity=".55"/>
<circle cx="10" cy="58" r="6" fill="#D45BF0"/><circle cx="290" cy="58" r="6" fill="currentColor"/></svg>
<div class="row" style="justify-content:space-between;font-weight:600"><span>${esc(st.req.origin)}</span><span>${esc(o.outbound.segments.at(-1).to)}</span></div>`;
}
/** «Ámsterdam» o, si entras por una ciudad y sales por otra, «Madrid … Barcelona» */
const tripName = (o) => o.returnCity && o.returnCity !== o.destination ? `${cityName(o.destination)} … ${cityName(o.returnCity)}` : cityName(o.destination);
const backLabel = (o) => o.returnCity && o.returnCity !== o.destination ? T("Vuelta desde {city}", { city: cityName(o.returnCity) }) : "Vuelta";
function bestHTML(o, badge) {
if (!o.inbound) return `<article class="card best">
<div class="art"><span class="tag">${badge}</span>
<div><h2 style="font-size:clamp(30px,4vw,44px)">${esc(tripName(o))}</h2>
<div class="muted" style="margin-top:4px">${longDay(o.depart)} · ${T("solo ida")}</div></div>
<div>${routeSVG(o)}</div></div>
<div class="info"><div>${priceBlock(o.price, T("solo ida"))}</div>
<div>${legHTML(o.outbound, "Ida")}</div>
<div class="links"><a href="${gf([o.outbound], 2)}" target="_blank" rel="noopener">Ver en Google Flights</a></div>
</div></article>`;
return `<article class="card best">
<div class="art"><span class="tag">${badge}</span>
<div><h2 style="font-size:clamp(30px,4vw,44px)">${esc(tripName(o))}</h2>
<div class="muted" style="margin-top:4px">${dayLabel(o.depart)} → ${dayLabel(o.ret)} · ${TN(o.nights, "{n} noche", "{n} noches")}</div></div>
<div>${routeSVG(o)}</div></div>
<div class="info"><div>${priceBlock(o.price, T("ida y vuelta"))}</div>
<div>${legHTML(o.outbound, "Ida", o.ticket)}${legHTML(o.inbound, backLabel(o), o.ticket)}</div>
${o.ticket ? `<p class="muted" style="margin:0;font-size:13px">${T("Un solo billete de ida y vuelta: se compra junto.")}</p>` : ""}
<div class="links"><a href="${gf([o.outbound, o.inbound], o.returnCity && o.returnCity !== o.destination ? 3 : 1)}" target="_blank" rel="noopener">Ver ida y vuelta en Google Flights</a>
<a href="${gf([o.outbound], 2)}" target="_blank" rel="noopener">Solo la ida</a><a href="${gf([o.inbound], 2)}" target="_blank" rel="noopener">Solo la vuelta</a></div>
</div></article>`;
}
function altHTML(o, i) {
if (!o.inbound) return `<div class="card alt"><span class="n">${i}</span><div><b>${esc(tripName(o))} · ${dayLabel(o.depart)}</b>
<div class="muted" style="font-size:14px">${esc(o.outbound.airline)} ${time(o.outbound.dep)} → ${time(o.outbound.arr)} · ${o.outbound.stops ? TN(o.outbound.stops, "{n} escala", "{n} escalas") : T("Directo")}</div>
<div class="links"><a href="${gf([o.outbound], 2)}" target="_blank" rel="noopener">Google Flights</a></div></div>
<span class="p">${eur(o.price)}</span></div>`;
return `<div class="card alt"><span class="n">${i}</span><div><b>${esc(tripName(o))} · ${dayLabel(o.depart)} → ${dayLabel(o.ret)}</b>
<div class="muted" style="font-size:14px">${esc(o.outbound.airline)} ${time(o.outbound.dep)} · ${T("vuelta")} ${esc(o.inbound.airline)} ${time(o.inbound.dep)} · ${TN(o.nights, "{n} noche", "{n} noches")}</div>
<div class="links"><a href="${gf([o.outbound, o.inbound], o.returnCity && o.returnCity !== o.destination ? 3 : 1)}" target="_blank" rel="noopener">Google Flights</a></div></div>
<span class="p">${eur(o.price)}</span></div>`;
}
/** Enlaces de compra: uno por billete si hay autotransbordo; si no, el viaje entero en Google Flights */
function ticketLinks(o) {
const all = [o.outbound, o.inbound].filter(Boolean);
if (!all.some((l) => l.selfTransfer)) return `<a href="${gf(o.inbound ? [o.outbound, o.inbound] : [o.outbound], o.inbound ? (o.returnCity && o.returnCity !== o.destination ? 3 : 1) : 2)}" target="_blank" rel="noopener">Google Flights</a>`;
return all.flatMap((l) => l.tickets || [l]).map((t) => `<a href="${gf([t], 2)}" target="_blank" rel="noopener">${T("Comprar {r}", { r: `${esc(t.segments[0].from)} → ${esc(t.segments.at(-1).to)}` })} · ${eur(t.price)}</a>`).join("");
}
/** Más barato con escalas largas: aparte, con lo que se ahorra y el aviso del transbordo */
function longHTML(res) {
const list = res.longLayover || [], best = res.top?.[0];
if (st.city || !list.length || !best) return "";
const seats = Math.max(1, (st.pax.adults || 1) + (st.pax.children || 0));
const save = (o) => seats > 1 ? T("Ahorras {p} por persona", { p: eur(Math.round((best.price - o.price) / seats)) }) : T("Ahorras {p}", { p: eur(Math.round(best.price - o.price)) });
return `<h2 class="sec">${T("Más barato con escalas largas")}</h2>
<p class="muted" style="margin:-6px 0 12px">${T("Ahorras dinero a cambio de más horas de viaje.")}</p>
<div class="alts">${list.map((o, i) => `<details class="card"><summary style="display:flex;justify-content:space-between;align-items:center;gap:12px;list-style:none">
<span>${i + 1}. ${esc(tripName(o))} · ${dayLabel(o.depart)}${o.inbound ? " → " + dayLabel(o.ret) : ""}<br>
<span style="color:var(--green);font-weight:600;font-size:14px">${save(o)}</span>${o.cabin === "premium_economy" ? ` <span class="muted" style="font-size:13px">· ${T("Algún tramo en Turista Premium")}</span>` : ""} <span class="muted" style="font-weight:400;font-size:14px">· ${T("ver vuelos")} ▾</span></span>
<span style="font-size:24px;font-weight:700;white-space:nowrap">${eur(o.price)}</span></summary>
${legHTML(o.outbound, "Ida")}${o.inbound ? legHTML(o.inbound, backLabel(o)) : ""}
<div class="links">${ticketLinks(o)}</div></details>`).join("")}</div>
<p class="muted" style="font-size:13px;margin:8px 0 0">🧳 ${T("Estos precios suelen ser sin equipaje: en las low cost solo va incluido un bolso pequeño, y la maleta de cabina o facturada se paga aparte en cada billete. En los autotransbordos además tienes que recoger la maleta y volver a facturarla en el aeropuerto de la escala.")}</p>
<p class="muted" style="font-size:13px;margin:8px 0 0">⚠️ ${T("Si hay cambio de aeropuerto o son billetes separados, el transbordo corre por tu cuenta: si el primer vuelo se retrasa, el segundo no te espera. En agencias el precio puede cambiar al llegar a su web.")}</p>`;
}
/** Vista previa: una opción inventada con 2 escalas y cambio de aeropuerto para ver cómo queda */
function demoLong(res) {
const b = res.top?.[0];
if (!b || req2stops(b)) return res;
const o = structuredClone(b), s0 = o.outbound.segments[0];
o.outbound.segments = [{ ...s0, to: "LGW", arr: s0.dep.slice(0, 11) + "11:10" }, { ...s0, number: "U2 8011", from: "LTN", to: "BCN", dep: s0.dep.slice(0, 11) + "20:30", arr: s0.dep.slice(0, 11) + "23:40" },
{ ...s0, number: "VY 1202", from: "BCN", to: s0.to, dep: o.outbound.arr.slice(0, 11) + "06:30", arr: o.outbound.arr }];
Object.assign(o.outbound, { stops: 2, layoverMin: 560, airportChange: true, airline: "easyJet + Vueling", price: Math.round(b.outbound.price * 0.55), selfTransfer: true });
o.outbound.tickets = [{ ...o.outbound, segments: o.outbound.segments.slice(0, 2), price: Math.round(o.outbound.price * 0.6) }, { ...o.outbound, segments: o.outbound.segments.slice(2), price: o.outbound.price - Math.round(o.outbound.price * 0.6) }];
o.price = o.outbound.price + o.inbound.price;
return { ...res, longLayover: [o] };
}
const req2stops = (o) => o.outbound.stops >= 2;
function renderMulti(res) {
const box = $("#resBox");
const trips = res.multiTop || [], orders = res.orders || [];
if (!trips.length) { box.innerHTML = `<div class="card"><h2 style="font-size:30px">${T("Sin rutas con esos filtros")}</h2><p class="muted">${esc((ES && (res.warnings || []).at(-1)) || T("Prueba con más noches u horarios más amplios."))}</p></div>`; return; }
const routeName = (r) => r.map(cityName).join(" → ");
const legTitle = (t, i) => `${i === 0 ? T("Salida") : cityName(t.route[i - 1])} → ${i === t.route.length ? T("vuelta a casa") : cityName(t.route[i])}`;
const timeline = (t) => t.legs.map((l, i) => legHTML(l, legTitle(t, i)) + (i < t.stays.length
? `<div class="stay"><b>${TN(t.stays[i].nights, "{n} noche en {city}", "{n} noches en {city}", { city: esc(cityName(t.stays[i].city)) })}</b> <span class="muted">· ${T("{h} h útiles", { h: Math.round(t.stays[i].usefulHours) })}</span></div>` : "")).join("");
const splits = (t) => t.stays.map((s) => `${esc(cityName(s.city))} ${s.nights}`).join(" · ");
const best = trips[0];
const bestOrder = orders[0], second = orders[1];
box.innerHTML = `<article class="card best">
<div class="art"><span class="tag">${T("La ruta más barata")}</span>
<div><h2 style="font-size:clamp(28px,4vw,40px)">${esc(routeName(best.route))}</h2>
<div class="muted" style="margin-top:4px">${dayLabel(best.depart)} → ${dayLabel(best.ret)} · ${TN(best.nights, "{n} noche", "{n} noches")} · ${splits(best)}</div></div>
<div class="mroute"><span>${esc(st.req.origin)}</span>→${best.route.map((c) => `<span>${esc(cityName(c))}</span>`).join("→")}→<span>${esc(st.req.origin)}</span></div></div>
<div class="info"><div>${priceBlock(best.price, T("los {n} vuelos", { n: best.legs.length }))}</div>
<div>${timeline(best)}</div>
<div class="links">${best.legs.map((l, i) => `<a href="${gf([l], 2)}" target="_blank" rel="noopener">${esc(T("{x} en Google Flights", { x: legTitle(best, i) }))}</a>`).join("")}</div>
<p class="muted" style="margin:0;font-size:13px">${T("Son {n} billetes de solo ida: si una aerolínea cambia un vuelo, las demás no están obligadas a cambiarte el tuyo.", { n: best.legs.length })}</p>
</div></article>
${orders.length > 1 ? `<div class="card" style="margin-top:14px"><h3 style="font-size:22px;margin:0 0 6px">${T(orders.length === 2 ? "¿Y al revés?" : "Según el orden de las ciudades")}</h3>
<table><tbody id="ordRows">${orders.slice(0, 4).map((o, i) => `<tr class="click" data-o="${i}" tabindex="0"><td><b>${esc(routeName(o.route))}</b><div class="muted" style="font-size:13px">${dayLabel(o.depart)} → ${dayLabel(o.ret)}${o.estimated ? " · " + T("aprox.") : ""}</div></td>
<td class="r"><span class="price" style="background:color-mix(in srgb, ${i === 0 ? "var(--green)" : "#d97706"} 18%, transparent);font-weight:600">${eur(o.price)}</span> ›</td></tr>`).join("")}</tbody></table>
${second && second.price - bestOrder.price >= 1 ? `<p class="muted" style="margin:8px 0 0;font-size:14px">${T("Empezar por {city} te ahorra {amount}.", { city: esc(cityName(bestOrder.route[0])), amount: eur(second.price - bestOrder.price) })}</p>` : ""}</div>` : ""}
${trips.length > 1 ? `<h2 class="sec">${T("Otras opciones")}</h2><div class="alts">${trips.slice(1).map((t, i) => `<details class="card"><summary style="display:flex;justify-content:space-between;align-items:center;gap:12px;list-style:none"><span>${i + 2}. ${esc(routeName(t.route))} · ${dayLabel(t.depart)} → ${dayLabel(t.ret)}<br><span class="muted" style="font-weight:400;font-size:14px">${TN(t.nights, "{n} noche", "{n} noches")} · ${splits(t)} · ${T("ver vuelos")} ▾</span></span><span style="font-size:24px;font-weight:700;white-space:nowrap">${eur(t.price)}</span></summary>${timeline(t)}</details>`).join("")}</div>` : ""}
<div class="card app"><div style="flex:1 1 280px"><h3 style="font-size:26px">${T("¿Te aviso si baja?")}</h3><p>${T("En la app de iPhone puedes seguir esta ruta y cada mañana te digo el precio y qué orden sale mejor ese día.")}</p></div></div>`;
// «¿Y al revés?»: con la ruta comprobada se ven sus vuelos; si es una estimación, se busca ese orden en esas fechas
const openOrder = async (o) => {
const F6 = window.FT60 || T;
if (o.trip) {
const t = o.trip, box2 = $("#dateBox");
box2.innerHTML = `<button type="button" class="close" data-x aria-label="${T("Cerrar")}">×</button><h2>${esc(routeName(t.route))}</h2>
<div class="muted">${dayLabel(t.depart)} → ${dayLabel(t.ret)} · ${TN(t.nights, "{n} noche", "{n} noches")} · ${splits(t)}</div>
<div class="row" style="justify-content:space-between;margin:10px 0"><b>${T("los {n} vuelos", { n: t.legs.length })}</b><span class="serif" style="font-size:26px">${eur(t.price)}</span></div>
${timeline(t)}<div class="links">${t.legs.map((l, i) => `<a href="${gf([l], 2)}" target="_blank" rel="noopener">${esc(T("{x} en Google Flights", { x: legTitle(t, i) }))}</a>`).join("")}</div>`;
box2.querySelector("[data-x]").onclick = () => $("#dateDlg").close();
$("#dateDlg").showModal();
return;
}
const n = Math.max(1, Math.round((Date.parse(o.ret) - Date.parse(o.depart)) / 864e5));
const req = { ...st.req, destinations: [...o.route], fixedOrder: true, months: [], dateFrom: o.depart, dateTo: o.ret, nightsMin: n, nightsMax: n };
delete req.returnDateFrom; delete req.returnDateTo;
if (req.nightsMode === "perCity" && req.cityNights) { const sum = o.route.reduce((a, c) => a + (req.cityNights[c]?.min || 1), 0); if (sum > n) { req.nightsMode = "cheapest"; delete req.cityNights; } }
$("#results").hidden = true; $("#loading").hidden = false;
window.FFLoader?.start($("#loadBox"));
$("#loading").scrollIntoView({ behavior: "smooth", block: "start" });
try {
const r2 = await callSearch(req);
await window.FFLoader?.done(); $("#loading").hidden = true;
st.last = r2; st.req = req; st.city = null;
renderResults(); renderAccount();
$("#results").scrollIntoView({ behavior: "smooth", block: "start" });
} catch (err) {
window.FFLoader?.stop?.(); $("#loading").hidden = true; $("#results").hidden = false;
if (err.code === "paywall") { openPlans(true); return; }
if (err.code === "login") { st.session = null; store.set("ff.session", null); renderAccount(); openAuth(false); return; }
$("#resBox").insertAdjacentHTML("afterbegin", `<p class="err">${esc(err.message)}</p>`);
}
};
const ordRows = box.querySelector("#ordRows");
if (ordRows) {
const go = (e) => { const tr = e.target.closest("tr[data-o]"); if (tr) openOrder(orders[+tr.dataset.o]); };
ordRows.onclick = go; ordRows.onkeydown = (e) => { if (e.key === "Enter") go(e); };
}
// Hoteles para la misma ruta: se abre «Varias ciudades» con las ciudades, noches y fecha de llegada
if (window.FFHotels) {
const ruta = best.stays.map((x) => `${cityOf(x.city)?.c[0] ?? x.city}:${x.nights}`).join(",");
const ad = Math.max(1, (st.pax.adults || 1) + (st.pax.children || 0));
const start = best.legs[0]?.arr?.slice(0, 10) || best.depart;
box.insertAdjacentHTML("beforeend", `<div class="card" style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:18px">
<div style="flex:1 1 280px;display:flex;flex-direction:column;gap:4px"><h3 style="font-size:24px">${T("Hoteles para esta ruta")}</h3>
<span class="muted">${T("El hotel más barato en cada ciudad, con las mismas noches, y el presupuesto total.")}</span></div>
<a class="pill" href="hoteles.html?modo=varias&start=${start}&ruta=${encodeURIComponent(ruta)}&adults=${ad}" style="text-decoration:none">${T("VER HOTELES")} <i>→</i></a></div>`);
}
}
function demoMulti(req) {
const [a, b] = req.destinations;
const L = (o, d, dep, arr, airline, price) => ({ airline, logo: null, segments: [{ number: "XX1", airline, from: o, to: d, dep, arr }], dep, arr, stops: 0, durationMin: 150, price, key: o + d + dep, googleUrl: null });
const t = (route, d, legs, stays, price) => ({ route, depart: d[0], ret: d[1], nights: stays.reduce((x, s) => x + s.nights, 0), legs, stays, price, usefulHours: 80, effectiveCost: price, verification: { status: "verified", price } });
return { account: st.account, warnings: [], pairsSearched: 120, serpCalls: 18, top: [], calendar: [],
multiTop: [t([a, b], ["2027-02-13", "2027-02-19"], [L("MAD", a, "2027-02-13 07:15", "2027-02-13 09:50", "Iberia", 58), L(a, b, "2027-02-16 18:40", "2027-02-16 20:35", "Ryanair", 39), L(b, "MAD", "2027-02-19 19:20", "2027-02-19 22:45", "British Airways", 117)],
[{ city: a, nights: 3, arrive: "2027-02-13 09:50", leave: "2027-02-16 18:40", usefulHours: 49 }, { city: b, nights: 3, arrive: "2027-02-16 20:35", leave: "2027-02-19 19:20", usefulHours: 31 }], 214),
t([a, b], ["2027-02-20", "2027-02-25"], [L("MAD", a, "2027-02-20 06:55", "2027-02-20 09:30", "Iberia", 61), L(a, b, "2027-02-22 15:10", "2027-02-22 17:05", "Ryanair", 45), L(b, "MAD", "2027-02-25 18:00", "2027-02-25 21:25", "Iberia", 123)],
[{ city: a, nights: 2, arrive: "2027-02-20 09:30", leave: "2027-02-22 15:10", usefulHours: 40 }, { city: b, nights: 3, arrive: "2027-02-22 17:05", leave: "2027-02-25 18:00", usefulHours: 44 }], 229)],
orders: [{ route: [a, b], price: 214, estimated: false, depart: "2027-02-13", ret: "2027-02-19" }, { route: [b, a], price: 251, estimated: false, depart: "2027-02-06", ret: "2027-02-12" }] };
}
function renderResults() {
const res = st.last;
const box = $("#resBox");
$("#results").hidden = false;
if (res.multiTop) { renderMulti(res); return; }
if (!res.top?.length) { box.innerHTML = `<div class="card"><h2 style="font-size:30px">${T("Sin vuelos con esos filtros")}</h2><p class="muted">${esc((ES && (res.warnings || []).at(-1)) || T("Prueba con más noches, otras horas o más meses."))}</p></div>`; return; }
const groups = (res.byDestination || []).filter((g) => g.options.length);
const list = st.city ? groups.find((g) => g.destination === st.city)?.options ?? res.top : res.top;
const tabs = groups.length > 1 ? `<div class="tabs" id="cityTabs" style="margin-bottom:14px"><button class="tab ${!st.city ? "on" : ""}" data-d="">${T("Todos")}</button>${groups.map((g) => `<button class="tab ${st.city === g.destination ? "on" : ""}" data-d="${esc(g.destination)}">${esc(cityName(g.destination))} · ${T("desde {p}", { p: eur(g.options[0].price) })}</button>`).join("")}</div>` : "";
const cells = (res.calendar || []).filter((c) => !st.city || c.destination === st.city);
const F6 = window.FT60 || T;
box.innerHTML = `${tabs}${bestHTML(list[0], T(st.city ? "El más barato aquí" : "El más barato"))}
<div class="alts">${list.slice(1).map((o, i) => altHTML(o, i + 2)).join("")}</div>
${longHTML(res)}
<h2 class="sec">${T("Precio según el día de salida")}</h2>
<div class="card"><div class="chart" id="chart"></div><div class="axis muted" id="axis"></div><div id="tip" class="muted">${T("Toca una barra para ver el precio de ese día.")}</div>
<details><summary>${T("Ver todas las fechas ({n})", { n: cells.filter((c) => c.cheapestInWindow != null).length })}</summary>
<p class="muted" style="margin:0 0 8px;font-size:14px">${T("Toca una fecha para ver sus vuelos, aunque no sea la más barata.")} ${F6("Cada 5 días que consultes cuentan 1 búsqueda.")}</p>
<table><tbody id="dates"></tbody></table></details></div>
<div class="card app"><div style="flex:1 1 280px"><h3 style="font-size:26px">${T("¿Te aviso si baja?")}</h3><p>${T("En la app de iPhone puedes seguir este precio y te mandamos cada mañana cómo está.")}</p></div></div>`;
document.querySelector("#cityTabs")?.addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (!b) return; st.city = b.dataset.d || null; renderResults(); });
drawChart(cells);
if (list[0].inbound && !(list[0].returnCity && list[0].returnCity !== list[0].destination)) hotelsAfter(list[0]);
}
// ---------- Hoteles en el destino para las fechas del vuelo (como en la app) ----------
async function hotelsAfter(o) {
const H = window.FFHotels; if (!H || !o) return;
const code = cityOf(o.destination)?.c[0] ?? o.destination, c = H.cityByCode(code); if (!c) return;
H.injectCSS();
const ad = Math.max(1, (st.pax.adults || 1) + (st.pax.children || 0));
const sec = document.createElement("div"); sec.className = "card"; sec.id = "hotAfter"; sec.style.cssText = "display:flex;flex-direction:column;gap:16px;margin-top:18px";
const head = `<div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px"><div style="margin-right:auto;display:flex;flex-direction:column;gap:6px"><h2 style="font-size:26px">${T("Hoteles en {c} para esas fechas", { c: esc(c.n) })}</h2>
<span class="muted">${esc(H.fmtDay(o.depart))} – ${esc(H.fmtDay(o.ret))} · ${ad === 1 ? T("1 adulto") : T("{n} adultos", { n: ad })}</span></div>
<a href="hoteles.html?city=${encodeURIComponent(code)}&in=${o.depart}&out=${o.ret}&adults=${ad}" style="font-weight:700;color:#6b4fd8;text-decoration:none">${T("Ver todos los hoteles →")}</a></div>`;
sec.innerHTML = `${head}<div class="muted">${T("Buscando hoteles…")}</div>`;
$("#resBox").appendChild(sec);
try {
const r = await H.search(H.params(code, o.depart, o.ret, ad));
if (document.getElementById("hotAfter") !== sec) return;
const list = r.hotels || [];
if (!list.length) { sec.remove(); return; }
const top = H.highlights(list);
const total = o.price + list[0].total;
sec.innerHTML = `${head}<div class="hgrid">${top.map(([h, tag]) => H.cardHTML(h, list.indexOf(h), tag)).join("")}</div>
<div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:16px 18px;background:var(--bg);border-radius:20px">
<div style="display:flex;flex-direction:column;gap:2px;margin-right:auto"><span class="muted" style="font-size:14px">${T("Viaje completo · vuelo + hotel más barato")}</span>
<span style="font-size:26px;font-weight:800">${eur(total)} <span class="muted" style="font-size:15px;font-weight:600">· ${T("{p} por persona", { p: eur(total / ad) })}</span></span></div>
<a href="hoteles.html?modo=varias" style="font-weight:700;color:#6b4fd8;text-decoration:none">${T("Montar ruta con varias ciudades →")}</a></div>
<span class="muted" style="font-size:12px">${T("Las reservas de hotel las gestiona y cobra Nuitee.")}${H.DEMO ? " " + T("Hoteles de ejemplo en la vista previa.") : ""}</span>`;
sec.querySelectorAll(".hbook").forEach((b) => b.onclick = () => H.book(list[+b.dataset.i], o.depart, o.ret, ad));
} catch (e) {
if (e.code === "login") sec.remove(); else sec.innerHTML = `${head}<div class="muted">${esc(e.message)}</div>`;
}
}
function drawChart(cells) {
const byDay = new Map();
for (const c of cells) if (c.cheapestInWindow != null) { const p = byDay.get(c.depart); if (p == null || c.cheapestInWindow < p.price) byDay.set(c.depart, { price: c.cheapestInWindow, cell: c }); }
const days = [...byDay.entries()].sort((a, b) => a[0].localeCompare(b[0]));
if (!days.length) { $("#chart").innerHTML = `<p class="muted">${T("Sin datos de calendario.")}</p>`; return; }
const max = Math.max(...days.map((d) => d[1].price)), min = Math.min(...days.map((d) => d[1].price));
// Con pocos días, se añaden días vacíos antes y después para que las barras no salgan tan anchas (al menos 14)
const addD = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const span = Math.round((Date.parse(days.at(-1)[0]) - Date.parse(days[0][0])) / 864e5) + 1;
const padL = Math.floor(Math.max(0, 14 - span) / 2), padR = Math.max(0, 14 - span) - padL;
const axis = [];
for (let k = -padL; k < span + padR; k++) axis.push(addD(days[0][0], k));
$("#chart").innerHTML = axis.map((d) => { const v = byDay.get(d); return v ? `<button class="bar ${v.price === min ? "low" : ""}" style="height:${Math.max(8, (v.price / max) * 100)}%" data-d="${d}" aria-label="${dayLabel(d)}: ${eur(v.price)}"></button>` : `<span class="bar empty" aria-hidden="true"></span>`; }).join("");
$("#axis").innerHTML = `<span>${dayLabel(axis[0])}</span><span>${T("Lo más barato: {p}", { p: eur(min) })}</span><span>${dayLabel(axis.at(-1))}</span>`;
$("#chart").onclick = (e) => { const b = e.target.closest(".bar"); if (!b) return; const v = byDay.get(b.dataset.d); $("#tip").innerHTML = (v.cell.nights === 0 && v.cell.ret === v.cell.depart ? T("Salida el <b>{a}</b>: desde <b>{p}</b>", { a: dayLabel(b.dataset.d), p: eur(v.price) }) : T("Salida el <b>{a}</b>, vuelta el {b}: desde <b>{p}</b>", { a: dayLabel(b.dataset.d), b: dayLabel(v.cell.ret), p: eur(v.price) })) + ` · <a href="#" data-open="${b.dataset.d}">${T("ver vuelos")}</a>`; };
$("#tip").onclick = (e) => { const a = e.target.closest("[data-open]"); if (!a) return; e.preventDefault(); openDate(byDay.get(a.dataset.open).cell); };
const sorted = cells.filter((c) => c.cheapestInWindow != null).sort((a, b) => a.depart.localeCompare(b.depart) || a.ret.localeCompare(b.ret));
const multi = new Set(cells.map((c) => `${c.destination}>${c.returnCity ?? ""}`)).size > 1;
$("#dates").innerHTML = sorted.map((c, i) => {
const t = max > min ? (c.cheapestInWindow - min) / (max - min) : 0;
const col = t < .34 ? "var(--green)" : t < .67 ? "#d97706" : "#dc2626";
return `<tr class="click" data-i="${i}" tabindex="0"><td>${st.req?.mode === "oneway" ? longDay(c.depart) : `${dayLabel(c.depart)} → ${dayLabel(c.ret)}`}${multi ? `<div class="muted" style="font-size:13px">${esc(tripName(c))}</div>` : ""}</td>
<td class="r"><span class="price" style="background:color-mix(in srgb, ${col} 18%, transparent);font-weight:${c.cheapestInWindow === min ? 600 : 400}">${eur(c.cheapestInWindow)}</span> ›</td></tr>`;
}).join("");
const open = (e) => { const tr = e.target.closest("tr[data-i]"); if (tr) openDate(sorted[Number(tr.dataset.i)]); };
$("#dates").onclick = open;
$("#dates").onkeydown = (e) => { if (e.key === "Enter") open(e); };
}
async function openDate(cell) {
const box = $("#dateBox");
const head = `<button type="button" class="close" data-x aria-label="${T("Cerrar")}">×</button><h2>${esc(tripName(cell))}</h2>
<div class="muted">${st.req?.mode === "oneway" ? `${longDay(cell.depart)} · ${T("solo ida")}` : `${dayLabel(cell.depart)} → ${dayLabel(cell.ret)} · ${TN(cell.nights, "{n} noche", "{n} noches")}`}</div>`;
box.innerHTML = head + `<div id="dayLoad" style="margin-top:12px"></div>`;
box.querySelector("[data-x]").onclick = () => { window.FFLoader?.stop?.(); $("#dateDlg").close(); };
$("#dateDlg").showModal();
if (window.FFLoader) window.FFLoader.start($("#dayLoad")); else $("#dayLoad").innerHTML = `<p class="muted">${T("Buscando los vuelos de esas fechas…")}</p>`;
try {
const res = await callSearch({ ...st.req, pair: { destination: cell.destination, depart: cell.depart, ret: cell.ret, returnCity: cell.returnCity ?? null } });
await window.FFLoader?.done?.();
if (!$("#dateDlg").open) return;
const opts = res.top || [];
box.innerHTML = head + (opts.length ? opts.map((o, i) => `<div style="border-top:1px solid var(--line);padding-top:10px"><div class="row" style="justify-content:space-between"><b>${i === 0 ? T("Lo mejor en estas fechas") : T("Opción {n}", { n: i + 1 })}</b><span class="serif" style="font-size:26px">${eur(o.price)}</span></div>
${legHTML(o.outbound, "Ida")}${o.inbound ? legHTML(o.inbound, backLabel(o)) : ""}<div class="links"><a href="${o.inbound ? gf([o.outbound, o.inbound], 1) : gf([o.outbound], 2)}" target="_blank" rel="noopener">Ver en Google Flights</a></div></div>`).join("")
: `<p>${T("Ese día no hay vuelos en tus horarios.")}</p>`);
} catch (err) { window.FFLoader?.stop?.(); box.innerHTML = head + `<p class="err">${esc(err.message)}</p>`; }
box.querySelector("[data-x]").onclick = () => $("#dateDlg").close();
}

// ---------- enlace a Google Flights (protobuf «tfs», igual que en la app) ----------
function gf(legs, trip) {
const vint = (v) => { const o = []; do { let b = v & 0x7f; v = Math.floor(v / 128); if (v) b |= 0x80; o.push(b); } while (v); return o; };
const fV = (n, v) => [...vint(n << 3), ...vint(v)];
const fB = (n, b) => [...vint((n << 3) | 2), ...vint(b.length), ...b];
const fS = (n, s) => fB(n, [...new TextEncoder().encode(s)]);
let info = [...fV(1, 28), ...fV(2, 2)];
for (const l of legs) {
const carriers = new Set(l.segments.map((s) => s.number.slice(0, 2)));
let d = fS(2, l.dep.slice(0, 10));
if (carriers.size === 1) d = [...d, ...fS(6, [...carriers][0])];
d = [...d, ...fB(13, [...fV(1, 1), ...fS(2, l.segments[0].from)]), ...fB(14, [...fV(1, 1), ...fS(2, l.segments.at(-1).to)])];
info = [...info, ...fB(3, d)];
}
// Viajeros: un campo 8 por persona (1 = adulto · 2 = niño · 4 = bebé en brazos)
const px = paxOf(st.req);
const pax = [...Array(Math.max(px.adults, 1)).fill(1), ...Array(px.children).fill(2), ...Array(px.infants).fill(4)];
info = [...info, ...pax.flatMap((v) => fV(8, v)), ...fV(9, 1), ...fV(19, trip)];
const tfs = btoa(String.fromCharCode(...info));
return `https://www.google.com/travel/flights/search?tfs=${encodeURIComponent(tfs)}&hl=es&gl=ES&curr=EUR`;
}

// ---------- datos de ejemplo (solo en la vista previa) ----------
function demoOneWay() {
const ow = (o) => ({ ...o, ret: o.depart, nights: 0, inbound: null, price: o.outbound.price, effectiveCost: o.outbound.price });
return { ...SAMPLE, account: st.account, top: SAMPLE.top.map(ow).sort((a, b) => a.price - b.price), longLayover: [], byDestination: [],
calendar: SAMPLE.calendar.filter((c, i, a) => a.findIndex((x) => x.depart === c.depart) === i).map((c) => ({ ...c, ret: c.depart, nights: 0, cheapestInWindow: c.cheapestInWindow == null ? null : Math.round(c.cheapestInWindow * .5) })) };
}
function demoPair(p) {
const base = SAMPLE.top[0];
const c = SAMPLE.calendar.find((x) => x.depart === p.depart && x.ret === p.ret);
const price = c?.cheapestInWindow ?? base.price;
const shift = (l, date) => ({ ...l, dep: date + l.dep.slice(10), arr: date + l.arr.slice(10), segments: l.segments.map((s) => ({ ...s, dep: date + s.dep.slice(10), arr: date + s.arr.slice(10) })) });
const mk = (extra, k) => ({ ...base, depart: p.depart, ret: p.ret, price: price + extra, outbound: { ...shift(base.outbound, p.depart), price: Math.round(price * .5) + k }, inbound: { ...shift(base.inbound, p.ret), price: Math.round(price * .5) + extra - k } });
const top = [mk(0, 0), mk(14, 9), mk(31, 12)];
return { top: st.req?.mode === "oneway" ? top.map((o) => ({ ...o, ret: o.depart, nights: 0, inbound: null, price: o.outbound.price })) : top };
}
