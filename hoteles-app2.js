// FlyingFree · página Hoteles (2/2): varias ciudades, presupuesto, ficha del hotel y arranque
// ---------- Varias ciudades ----------
// Cada ciudad: noches, fechas (automáticas o elegidas a mano) y filtros propios («como arriba» por defecto)
const stops = [{ code: null, nights: 3, list: null, selId: null, f: {} }, { code: null, nights: 2, list: null, selId: null, f: {} }];
Object.assign(XA, { "Ej: {c}": ["E.g. {c}", "Ex. : {c}", "z. B. {c}", "Ex.: {c}"], "Escribe la ciudad de cada parada.": ["Type the city for each stop.", "Indiquez la ville de chaque étape.", "Gib für jeden Halt die Stadt ein.", "Escreva a cidade de cada paragem."], "Ciudad {n}": ["City {n}", "Ville {n}", "Stadt {n}", "Cidade {n}"], "Aún no hemos buscado hoteles en {c}.": ["We haven’t searched hotels in {c} yet.", "Nous n’avons pas encore cherché d’hôtels à {c}.", "Wir haben in {c} noch keine Hotels gesucht.", "Ainda não procurámos hotéis em {c}."], "Buscar hoteles en {c}": ["Search hotels in {c}", "Chercher des hôtels à {c}", "Hotels in {c} suchen", "Procurar hotéis em {c}"], "Has cambiado los filtros de {c}: estos precios son de antes.": ["You changed the filters for {c}: these prices are from before.", "Vous avez modifié les filtres de {c} : ces prix sont anciens.", "Du hast die Filter für {c} geändert: diese Preise sind alt.", "Mudou os filtros de {c}: estes preços são de antes."], "Actualizar {c}": ["Update {c}", "Mettre à jour {c}", "{c} aktualisieren", "Atualizar {c}"], "Actualiza las ciudades marcadas para ver el total nuevo.": ["Update the marked cities to see the new total.", "Mettez à jour les villes signalées pour voir le nouveau total.", "Aktualisiere die markierten Städte, um die neue Summe zu sehen.", "Atualize as cidades assinaladas para ver o novo total."] });
const EJ = ["Roma", "Florencia", "Venecia", "Milán", "Nápoles", "Bolonia", "Verona", "Pisa"];
$("#city").placeholder = T("Ej: {c}", { c: "Roma" });
const FKEYS = ["maxPrice", "minStars", "minScore", "maxKm"];
const FSEL = { maxPrice: "#fPrice", minStars: "#fStars", minScore: "#fScore", maxKm: "#fKm" };
/** Filtros de una ciudad: los suyos si los tiene; si no, los de arriba. 0 = sin filtro */
const effF = (s) => { const g = filters(), o = {}; for (const k of FKEYS) { const v = s.f?.[k]; o[k] = v === undefined ? g[k] : (v || null); } return o; };
const ownF = (s) => FKEYS.some((k) => s.f?.[k] !== undefined);
function fText(f) {
const t = [f.maxPrice ? T("hasta {p}/noche", { p: eur(f.maxPrice) }) : null, f.minStars ? T("{n}★ o más", { n: f.minStars }) : null, f.minScore ? T("nota {n} o más", { n: f.minScore }) : null, f.maxKm ? T("a menos de {n} km del centro", { n: f.maxKm }) : null].filter(Boolean);
return t.length ? t.join(" · ") : T("sin filtros");
}
/** Fechas de cada ciudad: encadenadas desde «Empieza el», salvo las que se cambian a mano */
const stopDates = () => { let d = $("#mStart").value; return stops.map((s) => { const a = s.ci || d; const b = s.co && s.co > a ? s.co : H.addDays(a, s.nights); d = b; return [a, b]; }); };
const chosenOf = (s) => s.list?.find((x) => x.id === s.selId) ?? s.list?.[0];
let calcDone = false, dirty = false;
/** Tras calcular, cualquier cambio deja los resultados a la vista y el botón pasa a «Actualizar presupuesto» */
function markDirty(i) {
budgetSaved = false;
if (!calcDone) return;
if (i == null) { dirty = true; stops.forEach((s) => { if (s.list) s.stale = true; }); return; }
if (stops[i]?.list) stops[i].stale = true;   // un cambio en una sola ciudad: se actualiza solo esa ciudad
}
const pendingStop = (s) => calcDone && (s.stale || !s.list) && !s.loading;
const goLabel = () => mode === "one" ? T("BUSCAR HOTELES →") : dirty ? T("ACTUALIZAR PRESUPUESTO →") : T("CALCULAR PRESUPUESTO →");
const fOpts = (k, v) => `<option value="inh" ${v === undefined ? "selected" : ""}>${T("Como arriba")}</option>` + [...$(FSEL[k]).options].map((o) => `<option value="${o.value}" ${v !== undefined && String(v || "") === o.value ? "selected" : ""}>${esc(o.textContent)}</option>`).join("");
function stopBody(s, i, c) {
if (s.loading) return `<div class="loading"><span class="spin"></span>${T("Buscando…")}</div>`;
if (s.err) return `<div class="muted">${errText(s.err)}</div>`;
const f = effF(s), cn = esc(c?.n ?? "");
if (s.list && !s.list.length) {
const any = FKEYS.some((k) => f[k]);
return `<div class="empty"><b>${T("No hay hoteles en {c} con estos filtros", { c: cn })}</b>
<span class="muted">${T("Filtros de esta ciudad")}: ${esc(fText(f))}</span>
${f.maxKm ? `<span class="muted" style="font-size:14px">📍 ${T("La distancia se mide desde el punto que el mapa marca como centro de {c}. Si es una provincia o región, ese punto puede quedar lejos de los hoteles: mejor elige la ciudad.", { c: cn })}</span>` : ""}
${any ? `<button type="button" class="ghost" data-clr="${i}" style="align-self:flex-start;border-color:var(--ink)">${T("Quitar filtros de esta ciudad")}</button>` : ""}</div>`;
}
if (!s.list) return calcDone && !dirty && c ? `<div class="stale" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">${T("Aún no hemos buscado hoteles en {c}.", { c: cn })}<button type="button" class="cta" data-upd="${i}" style="min-height:40px;padding:8px 18px;font-size:14px">${T("Buscar hoteles en {c}", { c: cn })} ↻</button></div>` : `<div class="muted" style="font-size:14px">${T(calcDone ? "Pulsa «Actualizar presupuesto» para ver los hoteles de esta ciudad." : "Pulsa «Calcular presupuesto» para ver el hotel más barato.")}</div>`;
const ch = chosenOf(s);
const sorted = [...s.list].sort(SORTS[s.sort || "price"]);
let shown = sorted.slice(0, s.shown || 4);
if (ch && !shown.includes(ch)) shown = [ch, ...shown.slice(0, -1)];
s._shown = shown;
const chip = (k, l) => `<button type="button" class="chip${(s.sort || "price") === k ? " on" : ""}" data-ss="${i}" data-k="${k}">${T(l)}</button>`;
return `${s.stale ? (dirty ? `<div class="stale">↻ ${T("Has cambiado algo: estos precios son de antes. Pulsa «Actualizar presupuesto».")}</div>` : `<div class="stale" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">${T("Has cambiado los filtros de {c}: estos precios son de antes.", { c: cn })}<button type="button" class="cta" data-upd="${i}" style="min-height:40px;padding:8px 18px;font-size:14px">${T("Actualizar {c}", { c: cn })} ↻</button></div>`) : ""}
<div class="row" style="gap:8px"><span class="muted" style="font-size:14px;margin-right:auto">${T("{n} hoteles en {c} · elige uno y el presupuesto se actualiza", { n: s.list.length, c: cn })}</span>
<div class="chips">${chip("price", "Más barato")}${chip("score", "Mejor nota")}${chip("km", "Más céntrico")}</div></div>
<div class="hgrid ${view === "list" ? "list" : "small"}${s.stale ? " old" : ""}" data-g="${i}">${shown.map((x) => H.cardHTML(x, 0, "", x === ch ? { sel: true, attr: "disabled", btn: T("✓ Elegido") } : { btn: T("Elegir este"), attr: `data-st="${i}" data-id="${esc(x.id)}"` })).join("")}</div>
${s.list.length > 4 ? `<div style="display:flex;justify-content:center;gap:16px">${(s.shown || 4) < s.list.length ? `<button type="button" class="ghost" data-more="${i}" style="border:0;color:#6b4fd8;font-weight:700">${(s.shown || 4) === 4 ? T("Ver más hoteles de {c} ({n})", { c: cn, n: s.list.length }) : T("Ver {n} hoteles más", { n: Math.min(12, s.list.length - s.shown) })}</button>` : ""}${(s.shown || 4) > 4 ? `<button type="button" class="ghost" data-less="${i}" style="border:0;color:var(--muted);font-weight:700">${T("Ver menos")}</button>` : ""}</div>` : ""}`;
}
function gapHTML(prevB, a, prev, cur) {
const g = H.nightsBetween(prevB, a);
if (!g) return "";
return g > 0 ? `<div class="gap">🌙 ${g === 1 ? T("1 noche sin hotel entre {a} y {b} (viaje de noche, casa de un amigo…)", { a: esc(prev), b: esc(cur) }) : T("{n} noches sin hotel entre {a} y {b} (viaje de noche, casa de un amigo…)", { n: g, a: esc(prev), b: esc(cur) })}</div>`
: `<div class="gap warn">⚠️ ${T("{c} empieza antes de salir de {p}: se solapan {n} noche(s)", { c: esc(cur), p: esc(prev), n: -g })}</div>`;
}
function renderStops() {
const dates = stopDates(), ad = +$("#mAdults").value, today1 = H.addDays(today, 1);
const V = (k, icon, label) => `<button type="button" aria-pressed="${view === k}" data-view="${k}">${icon}${T(label)}</button>`;
$("#stops").innerHTML = (stops.some((s) => s.list?.length) ? `<div class="row" style="justify-content:flex-end"><div class="vseg" role="group" aria-label="${T("Vista")}">${V("grid", GRID_IC, "Cuadrícula")}${V("list", LIST_IC, "Lista")}</div></div>` : "")
+ stops.map((s, i) => {
const c = H.cityByCode(s.code), [a, b] = dates[i], n = H.nightsBetween(a, b);
const gap = i ? gapHTML(dates[i - 1][1], a, H.cityByCode(stops[i - 1].code)?.n ?? "", c?.n ?? "") : "";
const nOpts = [...new Set([...Array.from({ length: 14 }, (_, k) => k + 1), n])].sort((x, y) => x - y);
return `${gap}<div class="stop"><div class="top"><span class="num">${i + 1}</span>
<div class="fields"><label class="f">${T("Ciudad")}<input list="cityList" data-city="${i}" value="${esc(c?.n ?? "")}" title="${esc(c?.n ?? "")}" placeholder="${esc(T("Ej: {c}", { c: EJ[i % EJ.length] }))}"></label>
<button type="button" class="f dsel" data-cal="${i}">${T("Fechas")}<b>${esc(H.fmtDay(a))} <i>→</i> ${esc(H.fmtDay(b))}</b></button>
<label class="f">${T("Noches")}<select data-n="${i}">${nOpts.map((x) => `<option value="${x}" ${x === n ? "selected" : ""}>${x}</option>`).join("")}</select></label></div>
${stops.length > 1 ? `<button type="button" class="x" data-rm="${i}" aria-label="${T("Quitar ciudad")}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>` : ""}</div>
<div class="row" style="gap:10px 16px;font-size:14px">${s.ci || s.co ? `<span class="muted">✎ ${T("Fechas elegidas a mano")}</span><button type="button" class="lnk" data-auto="${i}">↺ ${T("Volver a fechas automáticas")}</button>` : ""}</div>
<details class="sf" ${s.fOpen ? "open" : ""} data-fo="${i}"><summary>⚙️ ${T("Filtros de esta ciudad")}: <b>${ownF(s) ? esc(fText(effF(s))) : T("como arriba")}</b></summary>
<div class="filters" style="margin-top:10px">${[["maxPrice", "Precio por noche"], ["minStars", "Estrellas"], ["minScore", "Nota de los huéspedes"], ["maxKm", "Distancia al centro"]].map(([k, l]) => `<label class="f">${T(l)}<select data-sf="${i}" data-k="${k}">${fOpts(k, s.f?.[k])}</select></label>`).join("")}</div>
${ownF(s) ? `<button type="button" class="lnk" data-fr="${i}" style="margin-top:8px">↺ ${T("Usar los filtros de arriba")}</button>` : ""}</details>
${stopBody(s, i, c)}${s.list?.length && window.FFActs ? `<div data-acts="${i}"></div>` : ""}</div>`;
}).join("") + (stops.length < 8 ? `<button type="button" class="add" id="addStop"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>${T("Añadir ciudad (empieza el {d})", { d: H.fmtDay(dates.at(-1)[1]) })}</button>` : "")
+ `<button type="button" class="cta" id="go2" style="width:100%;justify-content:center;min-height:58px;font-size:17px">${goLabel()}</button>`;
$("#go").textContent = goLabel();
renderSum(dates, ad);
const S = $("#stops");
const redo = (i) => { markDirty(i); renderStops(); };
S.querySelectorAll("[data-view]").forEach((b) => b.onclick = () => { view = b.dataset.view; try { localStorage.setItem("ff.hview", view); } catch {} renderStops(); });
S.querySelectorAll("[data-city]").forEach((el) => el.onchange = () => { const c = H.cityByName(el.value); const s = stops[+el.dataset.city]; if (c && c.c !== s.code) { s.code = c.c; s.list = null; s.selId = null; s.stale = false; markDirty(+el.dataset.city); } renderStops(); });
S.querySelectorAll("[data-n]").forEach((el) => el.onchange = () => { const s = stops[+el.dataset.n]; s.nights = +el.value; s.co = null; redo(); });
S.querySelectorAll("[data-ci]").forEach((el) => el.onchange = () => { const s = stops[+el.dataset.ci], [, b] = stopDates()[+el.dataset.ci]; if (!el.value) return; s.ci = el.value; if (b > el.value) s.nights = H.nightsBetween(el.value, b); s.co = null; redo(); });
S.querySelectorAll("[data-co]").forEach((el) => el.onchange = () => { const s = stops[+el.dataset.co], [a] = stopDates()[+el.dataset.co]; if (!el.value || el.value <= a) { renderStops(); return; } s.co = el.value; s.nights = H.nightsBetween(a, el.value); redo(); });
S.querySelectorAll("[data-cal]").forEach((el) => el.onclick = () => { const i = +el.dataset.cal, s = stops[i], [a, b] = stopDates()[i]; FFCal.open({ mode: "range", start: a, end: b, min: today1, onDone: (x, y) => { s.ci = x; s.co = y; s.nights = H.nightsBetween(x, y); redo(); } }); });
S.querySelectorAll("[data-auto]").forEach((el) => el.onclick = () => { const s = stops[+el.dataset.auto]; s.ci = s.co = null; redo(); });
S.querySelectorAll("[data-rm]").forEach((el) => el.onclick = () => { stops.splice(+el.dataset.rm, 1); redo(); });
S.querySelectorAll("[data-fo]").forEach((el) => el.ontoggle = () => { stops[+el.dataset.fo].fOpen = el.open; });
S.querySelectorAll("[data-sf]").forEach((el) => el.onchange = () => { const s = stops[+el.dataset.sf]; s.f = { ...s.f }; if (el.value === "inh") delete s.f[el.dataset.k]; else s.f[el.dataset.k] = +el.value || 0; redo(+el.dataset.sf); });
S.querySelectorAll("[data-fr]").forEach((el) => el.onclick = () => { stops[+el.dataset.fr].f = {}; redo(+el.dataset.fr); });
S.querySelectorAll("[data-clr]").forEach((el) => el.onclick = () => { const i = +el.dataset.clr, s = stops[i]; s.f = { maxPrice: 0, minStars: 0, minScore: 0, maxKm: 0 }; s.fOpen = true; searchStop(i).then(() => { dirty = stops.some((x) => x.stale); renderStops(); }); });
S.querySelectorAll("[data-ss]").forEach((el) => el.onclick = () => { const s = stops[+el.dataset.ss]; s.sort = el.dataset.k; renderStops(); });
S.querySelectorAll("[data-more]").forEach((el) => el.onclick = () => { const s = stops[+el.dataset.more]; s.shown = (s.shown || 4) === 4 ? 12 : s.shown + 12; renderStops(); });
S.querySelectorAll("[data-less]").forEach((el) => el.onclick = () => { stops[+el.dataset.less].shown = 4; renderStops(); });
const pick = (i, id) => { const s = stops[i]; s.selId = id; budgetSaved = false; renderStops(); };
S.querySelectorAll("[data-st]").forEach((el) => el.onclick = () => pick(+el.dataset.st, el.dataset.id));
S.querySelectorAll("[data-g]").forEach((g) => { const i = +g.dataset.g, s = stops[i], [a, b] = dates[i]; deco(g, s._shown || [], (h) => ({ ci: a, co: b, ad, chosen: h === chosenOf(s), choose: () => pick(i, h.id) })); });
$("#addStop")?.addEventListener("click", () => { stops.push({ code: null, nights: 2, list: null, selId: null, f: {} }); markDirty(); renderStops(); S.querySelector(`[data-city="${stops.length - 1}"]`)?.select(); });
$("#go2").onclick = () => searchMulti();
S.querySelectorAll("[data-upd]").forEach((el) => el.onclick = async () => { const i = +el.dataset.upd; budgetSaved = false; await searchStop(i); renderStops(); });
S.querySelectorAll("[data-acts]").forEach((el) => { const i = +el.dataset.acts; window.FFActs.strip(el, H.cityByCode(stops[i].code)?.n, dates[i][0], dates[i][1], true, () => renderStops()); });
}
function renderSum(dates, ad) {
const chosen = stops.map(chosenOf);
const total = chosen.reduce((a, h) => a + (h?.total ?? 0), 0);
const nights = dates.reduce((a, [x, y]) => a + H.nightsBetween(x, y), 0);
const span = H.nightsBetween(dates[0][0], dates.at(-1)[1]), free = Math.max(0, span - nights);
const done = chosen.every(Boolean), pend = stops.some(pendingStop);
const first = H.cityByCode(stops[0].code), last = H.cityByCode(stops.at(-1).code);
const fl = window.FFFlight?.get(), kt = window.FFKids?.text() || "", people = ad + (window.FFKids?.ages().length || 0), acts = window.FFActs?.total(people) || 0, grand = total + (fl ? +fl.price : 0) + acts, extra = fl || acts;
$("#sum").innerHTML = `<h2 style="font-size:22px">${T("Presupuesto del viaje")}</h2>
<span class="muted" style="font-size:14px">${esc(H.fmtDay(dates[0][0]))} – ${esc(H.fmtDay(dates.at(-1)[1]))} · ${T("{n} noches", { n: nights })}${free ? ` · ${free === 1 ? T("1 noche sin hotel") : T("{n} noches sin hotel", { n: free })}` : ""} · ${ad === 1 ? T("1 adulto") : T("{n} adultos", { n: ad })}${kt ? " · " + esc(kt) : ""}</span>
${dirty ? `<div class="stale">↻ ${T("Has hecho cambios: pulsa «Actualizar presupuesto» para ver los precios nuevos.")}</div>` : pend ? `<div class="stale">↻ ${T("Actualiza las ciudades marcadas para ver el total nuevo.")}</div>` : ""}
<div style="display:flex;flex-direction:column;gap:10px;padding:14px 0;border-top:1px solid #ece9fb;border-bottom:1px solid #ece9fb">
${stops.map((s, i) => { const n = H.nightsBetween(dates[i][0], dates[i][1]); return `<div class="sumrow"><span>${esc(H.cityByCode(s.code)?.n ?? T("Ciudad {n}", { n: i + 1 }))} · ${n === 1 ? T("1 noche") : T("{n} noches", { n })}</span><b${s.stale ? ' style="opacity:.45"' : ""}>${chosen[i] ? eur(chosen[i].total) : "—"}</b></div>`; }).join("")}</div>
<div class="sumrow" style="align-items:baseline"><b style="font-size:${extra ? 15 : 16}px">${T("Total hoteles")}</b><b style="font-size:${extra ? 20 : 30}px${dirty ? ";opacity:.45" : ""}">${done ? eur(total) : "—"}</b></div>
${fl ? `<div class="sumrow" style="align-items:baseline"><span><b>✈ ${T("Vuelos")}</b><br><span class="muted" style="font-size:13px">${esc(fl.label || "")}</span></span><b style="font-size:20px">${eur(fl.price)}</b></div>` : ""}
${window.FFActs?.sumHTML(people) || ""}
${extra ? `<div class="sumrow" style="align-items:baseline;border-top:1px solid #ece9fb;padding-top:12px"><b style="font-size:16px">${T("Viaje completo")}</b><b style="font-size:30px${dirty ? ";opacity:.45" : ""}">${done ? eur(grand) : "—"}</b></div>` : ""}
${done ? `<span class="muted" style="font-size:14px">${T("{p} por persona", { p: eur(grand / people) })}</span>` : ""}
${fl ? "" : `<div style="display:flex;flex-direction:column;gap:6px;padding:12px 14px;background:var(--bg);border-radius:16px;font-size:14px">
<b>${T("¿Añadimos los vuelos?")}</b><span class="muted">${T("Ida a {a} y vuelta desde {b}, con tus horarios", { a: esc(first?.n ?? ""), b: esc(last?.n ?? "") })}</span>
<a href="buscar.html" style="font-weight:700;color:#6b4fd8">${T("Buscar vuelos para esta ruta →")}</a></div>`}
<button type="button" class="cta" id="bookAll" style="justify-content:center" ${done && !dirty && !pend ? "" : "disabled"}>${T("RESERVAR")} →</button>
<button type="button" class="ghost" id="saveBudget" style="justify-content:center;display:flex;gap:8px;align-items:center" ${done && !dirty && !pend && !budgetSaved ? "" : "disabled"}>${budgetSaved ? "✓ " + T("Presupuesto guardado") : T("Guardar presupuesto")}</button>
<span class="muted" id="saveMsg" style="font-size:13px">${budgetSaved ? T("Lo verás en el Historial de la app, en Hoteles.") : ""}</span>`;
{ // Arriba, en la barra del vuelo, el viaje completo se va actualizando con los hoteles elegidos
const fb = document.getElementById("flightBar");
if (fb && fl) { let t = fb.querySelector(".ftot"); if (!t) { t = document.createElement("div"); t.className = "ftot"; t.style.cssText = "flex:1 1 100%;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline;border-top:1px solid rgb(255 255 255 / .15);padding-top:10px;font-size:15px"; const x = fb.querySelector(".fl"); x ? x.before(t) : fb.appendChild(t); }
t.innerHTML = done ? `<span style="opacity:.8">${T("Viaje completo")}</span><b style="font-size:22px">${eur(grand)}</b>${people > 1 ? `<span style="opacity:.8">${T("{p} por persona", { p: eur(grand / people) })}</span>` : ""}` : ""; }
}
$("#bookAll").onclick = openSteps;
window.FFActs?.bindSum($("#sum"), () => renderStops());
$("#saveBudget").onclick = doSaveBudget;
}
function chosenStops() {
const dates = stopDates();
return stops.map((s, i) => { const c = H.cityByCode(s.code), h = chosenOf(s); return h && c ? { cityID: c.c, city: c.n, nights: H.nightsBetween(dates[i][0], dates[i][1]), checkin: dates[i][0], checkout: dates[i][1], hotelId: h.id, hotelName: h.name, total: h.total, photo: h.photo ?? null, score: h.score ?? null, km: h.km ?? null, _h: h } : null; }).filter(Boolean);
}
const budgetTitle = () => `${stops.map((s) => H.cityByCode(s.code)?.n ?? "").join(" · ")} · ${H.fmtDay($("#mStart").value)}`;
async function doSaveBudget() {
const list = chosenStops();
try {
const fl = window.FFFlight?.get(), rooms = +($("#mRooms")?.value || 1);
await H.saveBudget({ title: budgetTitle(), start_date: $("#mStart").value, adults: +$("#mAdults").value, total: list.reduce((a, s) => a + s.total, 0) + (fl ? +fl.price : 0), stops: list.map(({ _h, ...s }) => s), ...(rooms > 1 ? { rooms } : {}), ...(fl ? { flight: { label: fl.label || "", dates: fl.dates || "", price: +fl.price, seats: +fl.seats || 1 } } : {}) });
budgetSaved = true; renderSum(stopDates(), +$("#mAdults").value);
} catch (e) { $("#saveMsg").textContent = e.message; }
}
const bookedKey = (s) => `${s.hotelId}|${s.checkin}`;
const bookedSet = () => { try { return new Set(JSON.parse(localStorage.getItem("ff.booked") || "[]")); } catch { return new Set(); } };
function openSteps() {
const list = chosenStops(), ad = +$("#mAdults").value;
let dlg = $("#stepsDlg");
if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "stepsDlg"; document.body.appendChild(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); }
const status = {};
const draw = () => {
const booked = bookedSet();
const sum = list.reduce((a, s) => a + (status[s.hotelId]?.total ?? s.total), 0);
dlg.innerHTML = `<div style="padding:22px;display:flex;flex-direction:column;gap:16px;max-height:92vh;overflow:auto">
<div style="display:flex;align-items:flex-start;gap:12px"><div style="flex:1;display:flex;flex-direction:column;gap:8px;background:linear-gradient(180deg,#FFE6E3,#F4DEFA,#DCEBFF);border-radius:22px;padding:18px">
<span class="muted" style="font-size:13px;font-weight:600">${esc(budgetTitle())}</span>
<h2 style="font-size:26px">${T("Reserva tus hoteles en {n} pasos", { n: list.length })}</h2>
<p class="muted" style="margin:0;font-size:15px">${T("FlyingFree es un comparador: buscamos y comparamos los hoteles por ti, pero no vendemos las habitaciones. Cada hotel se reserva y se paga por separado en nuestro portal de reservas, con tus fechas ya puestas.")}</p></div>
<button type="button" class="x" id="stepsClose" aria-label="${T("Cerrar")}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="steps3"><div><i>1</i>${T("Comprobamos que queda habitación")}</div><div><i>2</i>${T("Reservas cada hotel en el portal")}</div><div><i>3</i>${T("El hotel te confirma por email")}</div></div>
${list.map((s, i) => {
const st2 = status[s.hotelId], done = booked.has(bookedKey(s));
const av = !st2 ? `<span class="muted" style="font-size:13px">${T("Comprobando habitaciones…")}</span>` : st2.available === false ? `<span class="av-no">✕ ${T("Sin habitaciones")}</span>` : st2.available ? `<span class="av-ok">✓ ${T(st2.total != null && Math.abs(st2.total - s.total) >= 1 ? "Quedan habitaciones · el precio ha cambiado" : "Quedan habitaciones")}</span>` : `<span class="muted" style="font-size:13px">${T("No se pudo comprobar ahora")}</span>`;
return `<div class="bstop${done ? " done" : ""}">
<div style="display:flex;align-items:center;gap:10px"><span class="num">${i + 1}</span><div style="flex:1"><b style="font-size:17px">${esc(s.city)}</b><br><span class="muted" style="font-size:13px">${esc(H.fmtDay(s.checkin))} → ${esc(H.fmtDay(s.checkout))} · ${s.nights === 1 ? T("1 noche") : T("{n} noches", { n: s.nights })}</span></div>${done ? `<span class="av-ok">✓ ${T("Reservado")}</span>` : ""}</div>
<div style="display:flex;align-items:center;gap:12px"><div class="ph">${s.photo ? `<img src="${esc(s.photo)}" alt="" loading="lazy">` : "🛏"}</div><div style="flex:1;display:flex;flex-direction:column;gap:3px"><b>${esc(s.hotelName)}</b>${av}</div><b style="font-size:20px">${eur(st2?.total ?? s.total)}</b></div>
${st2?.available === false ? `<span class="av-no" style="font-weight:500">${T("Este hotel se ha quedado sin habitaciones para esas fechas. Vuelve atrás y elige otro en esta ciudad.")}</span>`
: `<button type="button" class="cta" data-go="${i}" style="justify-content:space-between">${T("Reservar en el portal")} <span>↗</span></button>`}
<button type="button" class="ghost" data-done="${i}" style="border:0;color:var(--muted);font-weight:600;align-self:flex-start">${done ? "↩ " + T("Marcar como pendiente") : "✓ " + T("Ya lo he reservado")}</button></div>`;
}).join("")}
<div class="card" style="display:flex;flex-direction:column;gap:8px"><div class="sumrow" style="align-items:baseline"><b style="font-size:16px">${T("Total hoteles")}</b><b style="font-size:30px">${eur(sum)}</b></div>
${ad > 1 ? `<span class="muted" style="font-size:14px">${T("{p} por persona", { p: eur(sum / ad) })}</span>` : ""}
<button type="button" class="ghost" id="stepsSave" ${budgetSaved ? "disabled" : ""}>${budgetSaved ? "✓ " + T("Presupuesto guardado") : T("Guardar presupuesto")}</button></div></div>`;
dlg.querySelector("#stepsClose").onclick = () => dlg.close();
dlg.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => { const s = list[+b.dataset.go]; H.book(s._h, s.checkin, s.checkout, ad, undefined, true); });
dlg.querySelectorAll("[data-done]").forEach((b) => b.onclick = () => { const set = bookedSet(), k = bookedKey(list[+b.dataset.done]); set.has(k) ? set.delete(k) : set.add(k); try { localStorage.setItem("ff.booked", JSON.stringify([...set])); } catch {} draw(); });
dlg.querySelector("#stepsSave").onclick = async () => { await doSaveBudget(); draw(); };
};
draw();
if (!dlg.open) dlg.showModal();
list.forEach(async (s) => {
try { const r = await H.check(s._h, s.checkin, s.checkout, ad); status[s.hotelId] = { available: !!r.available, total: r.total ?? null }; }
catch { status[s.hotelId] = { available: null }; }
if (dlg.open) draw();
});
}
async function searchStop(i) {
const s = stops[i], [a, b] = stopDates()[i], ad = +$("#mAdults").value;
s.loading = true; s.err = null; renderStops();
try { const r = await H.search({ ...H.params(s.code, a, b, ad, effF(s)), ...(stops.length === 1 ? { all: true } : {}) }); s.list = r.hotels || []; if (!s.list.some((x) => x.id === s.selId)) s.selId = s.list[0]?.id ?? null; s.stale = false; }
catch (e) { s.err = e; s.list = null; }
s.loading = false;
}
async function searchMulti() {
if (!$("#mStart").value) { $("#formMsg").textContent = T("Elige el día de inicio."); return; }
const miss = stops.findIndex((s) => !H.cityByCode(s.code));
if (miss >= 0) { $("#formMsg").textContent = T("Escribe la ciudad de cada parada."); $(`[data-city="${miss}"]`)?.focus(); return; }
$("#formMsg").textContent = "";
budgetSaved = false; calcDone = true; dirty = false;
await Promise.all(stops.map(async (s, i) => { await searchStop(i); renderStops(); }));
dirty = stops.some((s) => s.stale); renderStops();
}
// ---------- Ficha del hotel (ventana aparte) ----------
/** Añade «Ver detalles» a cada tarjeta; la foto también abre la ficha */
function deco(root, items, ctx) {
root.querySelectorAll(".hcard").forEach((el, k) => {
const h = items[k]; if (!h || el.querySelector(".hmore")) return;
const b = document.createElement("button"); b.type = "button"; b.className = "hmore"; b.textContent = T("Ver detalles") + " →";
b.onclick = () => openHotel(h, ctx(h));
el.querySelector(".hinfo")?.appendChild(b);
const ph = el.querySelector(".hph"); if (ph) { ph.style.cursor = "pointer"; ph.onclick = b.onclick; }
});
}
const to24 = (t) => { const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec(String(t || "").trim()); if (!m) return t || ""; let h = +m[1]; if (m[3]) { if (/pm/i.test(m[3]) && h < 12) h += 12; if (/am/i.test(m[3]) && h === 12) h = 0; } return `${String(h).padStart(2, "0")}:${m[2]}`; };
const hotelCache = new Map();
async function hotelInfo(id) {
if (hotelCache.has(id)) return hotelCache.get(id);
let d;
if (H.DEMO) { await new Promise((r) => setTimeout(r, 300)); d = { description: "Hotel de ejemplo en la vista previa.\n\nEn la web publicada aquí salen la descripción, las fotos y los servicios reales del hotel.", facilities: ["Wifi gratis", "Recepción 24 horas", "Aire acondicionado", "Ascensor", "Desayuno"], checkin: "03:00 PM", checkout: "11:00 AM", images: [], important: "" }; }
else {
const r = await fetch(`https://egeltlddxzzoldhhckho.supabase.co/functions/v1/web-hotels`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "hotel", hotelId: id, lang: H.I.lang }) });
d = await r.json().catch(() => ({})); if (!r.ok || d.error) throw new Error(d.error || T("No se pudo cargar la ficha del hotel."));
}
hotelCache.set(id, d); return d;
}
function openHotel(h, ctx) {
let dlg = $("#hDlg");
if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "hDlg"; document.body.appendChild(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); }
const n = H.nightsBetween(ctx.ci, ctx.co);
const draw = (d, err) => {
const imgs = [...new Set([h.photo, ...(d?.images || [])].filter(Boolean))];
const score = h.score ?? d?.rating, reviews = h.reviews ?? d?.reviews, stars = h.stars ?? d?.stars;
const map = h.lat != null || d?.lat != null ? `https://www.google.com/maps/search/?api=1&query=${(h.lat ?? d.lat)},${(h.lon ?? d.lon)}` : h.link;
const act = ctx.choose ? (ctx.chosen ? `<button type="button" class="cta" disabled style="justify-content:center">✓ ${T("Elegido")}</button>` : `<button type="button" class="cta" id="hdGo" style="justify-content:center">${T("Elegir este hotel")}</button>`)
: `<button type="button" class="cta" id="hdGo" style="justify-content:center">${T("Reservar")} ↗</button>`;
dlg.innerHTML = `<div class="hd">
<button type="button" class="x hd-x" aria-label="${T("Cerrar")}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<div class="hd-gal">${imgs.length ? `<img class="hd-main" src="${esc(imgs[0])}" alt="">${imgs.length > 1 ? `<div class="hd-th">${imgs.map((u, k) => `<button type="button" data-im="${k}"${k ? "" : ' class="on"'}><img src="${esc(u)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}` : `<div class="hd-noph">🛏</div>`}</div>
<div class="hd-body">
<div class="hd-top"><div style="flex:1 1 300px;display:flex;flex-direction:column;gap:6px">
<span class="muted" style="font-size:14px">${[stars ? "★".repeat(stars) : null, score ? T("nota {s}", { s: String(score).replace(".", ",") }) + (reviews ? ` (${T("{n} opiniones", { n: reviews })})` : "") : null].filter(Boolean).join(" · ")}</span>
<h2 style="font-size:28px">${esc(h.name)}</h2>
<span class="muted" style="font-size:14px">📍 ${[d?.address || h.address ? esc(d?.address || h.address) : null, h.km != null ? T("{k} km del centro", { k: String(h.km).replace(".", ",") }) : null, map ? `<a href="${esc(map)}" target="_blank" rel="noopener" style="color:#6b4fd8;font-weight:700">${T("Ver en el mapa")}</a>` : null].filter(Boolean).join(" · ")}</span></div>
<div class="hd-price"><span class="muted" style="font-size:13px">${esc(H.fmtDay(ctx.ci))} – ${esc(H.fmtDay(ctx.co))} · ${n === 1 ? T("1 noche") : T("{n} noches", { n })}</span>
<b style="font-size:30px">${eur(h.total)}</b><span class="muted" style="font-size:13px">${h.perRoomNight && h.perRoomNight < h.pricePerNight ? T("{p} / habitación y noche", { p: eur(h.perRoomNight) }) : T("{p} / noche", { p: eur(h.pricePerNight) })}</span>
${h.board || h.refundable ? `<span style="font-size:13px;font-weight:600">${[h.board && !/room only/i.test(h.board) ? esc(h.board) : null, h.refundable ? "✓ " + T("Cancelación gratuita") : null].filter(Boolean).join(" · ")}</span>` : ""}
${act}${window.FFSave ? window.FFSave.hotel(h, ctx.ci, ctx.co, ctx.ad, ctx.rooms) : ""}</div></div>
${err ? `<p class="muted">${esc(err)}</p>` : !d ? `<div class="loading"><span class="spin"></span>${T("Cargando la ficha del hotel…")}</div>` : `
${d.description ? `<section><h3>${T("Descripción")}</h3><div class="hd-desc${d.description.length > 700 ? " cut" : ""}">${d.description.split(/\n{2,}/).map((p) => `<p>${p.split("\n").map(esc).join("<br>")}</p>`).join("")}</div>${d.description.length > 700 ? `<button type="button" class="lnk" id="hdMore">${T("Leer más")}</button>` : ""}</section>` : ""}
${d.facilities?.length ? `<section><h3>${T("Servicios")}</h3><div class="chips">${d.facilities.map((x) => `<span class="chip" style="cursor:default">${esc(x)}</span>`).join("")}</div></section>` : ""}
${d.checkin || d.checkout ? `<section><h3>${T("Horarios")}</h3><p style="margin:0">${[d.checkin ? T("Entrada desde las {h}", { h: to24(d.checkin) }) : null, d.checkout ? T("Salida hasta las {h}", { h: to24(d.checkout) }) : null].filter(Boolean).join(" · ")}</p></section>` : ""}
${d.important ? `<details><summary style="font-weight:700;cursor:pointer">${T("Información importante del hotel")}</summary><p class="muted" style="white-space:pre-line;font-size:14px">${esc(d.important)}</p></details>` : ""}`}
<span class="muted" style="font-size:12px">${T("Datos y fotos del hotel: Nuitee (LiteAPI). Los precios pueden cambiar al reservar.")}</span>
</div></div>`;
dlg.querySelector(".hd-x").onclick = () => dlg.close();
dlg.querySelectorAll("[data-im]").forEach((b) => b.onclick = () => { dlg.querySelector(".hd-main").src = imgs[+b.dataset.im]; dlg.querySelectorAll("[data-im]").forEach((x) => x.classList.toggle("on", x === b)); });
dlg.querySelector("#hdMore")?.addEventListener("click", (e) => { dlg.querySelector(".hd-desc").classList.remove("cut"); e.target.remove(); });
dlg.querySelector("#hdGo")?.addEventListener("click", () => { if (ctx.choose) { ctx.choose(); dlg.close(); } else H.book(h, ctx.ci, ctx.co, ctx.ad); });
};
draw(null);
if (!dlg.open) dlg.showModal();
hotelInfo(h.id).then((d) => { if (dlg.open) draw(d); }, (e) => { if (dlg.open) draw({}, e.message); });
}
$("#go").onclick = () => (mode === "one" ? searchOne() : searchMulti());
$("#mStart").onchange = () => { markDirty(); renderStops(); };
$("#mAdults").onchange = () => { markDirty(); renderStops(); };
window.addEventListener("ff-flight", () => { if (mode === "multi") renderStops(); else if (one) renderOne(); });
for (const sel of Object.values(FSEL)) $(sel).addEventListener("change", () => { if (mode === "multi") { markDirty(); renderStops(); } });
H.injectCSS();
if (/^[345]$/.test(qs.get("estrellas") || "")) $("#fStars").value = qs.get("estrellas");
if (qs.get("modo") === "varias") {
const ruta = (qs.get("ruta") || "").split(",").map((x) => x.split(":")).filter(([c, n]) => H.cityByCode(c) && +n > 0);
if (ruta.length) { stops.length = 0; for (const [c, n] of ruta) stops.push({ code: c, nights: Math.min(+n, 30), list: null, selId: null, f: {} }); }
if (/^\d{4}-\d{2}-\d{2}$/.test(qs.get("start") || "")) $("#mStart").value = qs.get("start");
if (qs.get("adults")) $("#mAdults").value = qs.get("adults");
setMode("multi");
if (ruta.length) searchMulti();
}
else if (qs.get("city")) { let n = 0; const go = () => ((window.FFHFil && /all:!0|all: true/.test(String(searchOne))) || ++n > 40) ? (document.getElementById("go") ? document.getElementById("go").click() : searchOne()) : setTimeout(go, 100); go(); } // con todos los hoteles, como al buscar a mano
