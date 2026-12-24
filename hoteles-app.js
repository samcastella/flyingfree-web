// FlyingFree · página Hoteles (1/2): una ciudad, textos y utilidades. Sigue en hoteles-app2.js
const H = window.FFHotels, esc = H.esc, eur = H.eur;
// Textos nuevos de esta página (en, fr, de, pt); el resto viene de hotels.js / i18n.js
const XA = {"Como arriba": ["Same as above", "Comme ci-dessus", "Wie oben", "Como acima"], "como arriba": ["same as above", "comme ci-dessus", "wie oben", "como acima"], "Filtros de esta ciudad": ["Filters for this city", "Filtres de cette ville", "Filter für diese Stadt", "Filtros desta cidade"], "Usar los filtros de arriba": ["Use the filters above", "Utiliser les filtres ci-dessus", "Filter von oben verwenden", "Usar os filtros de cima"], "Quitar filtros de esta ciudad": ["Clear filters for this city", "Retirer les filtres de cette ville", "Filter dieser Stadt entfernen", "Limpar filtros desta cidade"], "No hay hoteles en {c} con estos filtros": ["No hotels in {c} with these filters", "Aucun hôtel à {c} avec ces filtres", "Keine Hotels in {c} mit diesen Filtern", "Sem hotéis em {c} com estes filtros"], "La distancia se mide desde el punto que el mapa marca como centro de {c}. Si es una provincia o región, ese punto puede quedar lejos de los hoteles: mejor elige la ciudad.": ["Distance is measured from the point the map marks as the centre of {c}. If it is a province or region, that point may be far from the hotels: better choose the city.", "La distance se mesure depuis le point que la carte indique comme centre de {c}. S'il s'agit d'une province ou d'une région, ce point peut être loin des hôtels : choisissez plutôt la ville.", "Die Entfernung wird vom Punkt gemessen, den die Karte als Zentrum von {c} markiert. Bei einer Provinz oder Region kann er weit von den Hotels liegen: wähle lieber die Stadt.", "A distância mede-se a partir do ponto que o mapa marca como centro de {c}. Se for uma província ou região, esse ponto pode ficar longe dos hotéis: escolha antes a cidade."], "hasta {p}/noche": ["up to {p}/night", "jusqu'à {p}/nuit", "bis {p}/Nacht", "até {p}/noite"], "{n}★ o más": ["{n}★ or more", "{n}★ ou plus", "{n}★ oder mehr", "{n}★ ou mais"], "nota {n} o más": ["rating {n}+", "note {n}+", "Bewertung {n}+", "nota {n}+"], "a menos de {n} km del centro": ["under {n} km from the centre", "à moins de {n} km du centre", "unter {n} km vom Zentrum", "a menos de {n} km do centro"], "sin filtros": ["no filters", "aucun filtre", "keine Filter", "sem filtros"], "ACTUALIZAR PRESUPUESTO →": ["UPDATE BUDGET →", "METTRE À JOUR LE BUDGET →", "BUDGET AKTUALISIEREN →", "ATUALIZAR ORÇAMENTO →"], "Pulsa «Actualizar presupuesto» para ver los hoteles de esta ciudad.": ["Press «Update budget» to see this city's hotels.", "Appuyez sur « Mettre à jour le budget » pour voir les hôtels de cette ville.", "Tippe auf „Budget aktualisieren“, um die Hotels dieser Stadt zu sehen.", "Carregue em «Atualizar orçamento» para ver os hotéis desta cidade."], "Has cambiado algo: estos precios son de antes. Pulsa «Actualizar presupuesto».": ["You changed something: these prices are from before. Press «Update budget».", "Vous avez modifié quelque chose : ces prix sont anciens. Appuyez sur « Mettre à jour le budget ».", "Du hast etwas geändert: diese Preise sind alt. Tippe auf „Budget aktualisieren“.", "Mudou algo: estes preços são de antes. Carregue em «Atualizar orçamento»."], "Has hecho cambios: pulsa «Actualizar presupuesto» para ver los precios nuevos.": ["You made changes: press «Update budget» to see the new prices.", "Vous avez fait des modifications : appuyez sur « Mettre à jour le budget » pour voir les nouveaux prix.", "Du hast Änderungen gemacht: tippe auf „Budget aktualisieren“ für die neuen Preise.", "Fez alterações: carregue em «Atualizar orçamento» para ver os novos preços."], "1 noche sin hotel entre {a} y {b} (viaje de noche, casa de un amigo…)": ["1 night without hotel between {a} and {b} (overnight travel, a friend's place…)", "1 nuit sans hôtel entre {a} et {b} (voyage de nuit, chez un ami…)", "1 Nacht ohne Hotel zwischen {a} und {b} (Nachtfahrt, bei Freunden…)", "1 noite sem hotel entre {a} e {b} (viagem noturna, casa de um amigo…)"], "{n} noches sin hotel entre {a} y {b} (viaje de noche, casa de un amigo…)": ["{n} nights without hotel between {a} and {b} (overnight travel, a friend's place…)", "{n} nuits sans hôtel entre {a} et {b} (voyage de nuit, chez un ami…)", "{n} Nächte ohne Hotel zwischen {a} und {b} (Nachtfahrt, bei Freunden…)", "{n} noites sem hotel entre {a} e {b} (viagem noturna, casa de um amigo…)"], "{c} empieza antes de salir de {p}: se solapan {n} noche(s)": ["{c} starts before you leave {p}: {n} night(s) overlap", "{c} commence avant de quitter {p} : {n} nuit(s) se chevauchent", "{c} beginnt, bevor du {p} verlässt: {n} Nacht/Nächte überschneiden sich", "{c} começa antes de sair de {p}: {n} noite(s) sobrepõem-se"], "Fechas elegidas a mano": ["Dates set by hand", "Dates choisies à la main", "Daten von Hand gewählt", "Datas escolhidas à mão"], "Volver a fechas automáticas": ["Back to automatic dates", "Revenir aux dates automatiques", "Zurück zu automatischen Daten", "Voltar às datas automáticas"], "1 noche sin hotel": ["1 night without hotel", "1 nuit sans hôtel", "1 Nacht ohne Hotel", "1 noite sem hotel"], "{n} noches sin hotel": ["{n} nights without hotel", "{n} nuits sans hôtel", "{n} Nächte ohne Hotel", "{n} noites sem hotel"], "Ver detalles": ["See details", "Voir les détails", "Details ansehen", "Ver detalhes"], "Elegir este hotel": ["Choose this hotel", "Choisir cet hôtel", "Dieses Hotel wählen", "Escolher este hotel"], "Elegido": ["Chosen", "Choisi", "Gewählt", "Escolhido"], "{n} opiniones": ["{n} reviews", "{n} avis", "{n} Bewertungen", "{n} opiniões"], "Ver en el mapa": ["See on map", "Voir sur la carte", "Auf der Karte", "Ver no mapa"], "Cancelación gratuita": ["Free cancellation", "Annulation gratuite", "Kostenlose Stornierung", "Cancelamento gratuito"], "Cargando la ficha del hotel…": ["Loading hotel details…", "Chargement de la fiche…", "Hoteldetails werden geladen…", "A carregar a ficha do hotel…"], "Descripción": ["Description", "Description", "Beschreibung", "Descrição"], "Leer más": ["Read more", "Lire la suite", "Mehr lesen", "Ler mais"], "Servicios": ["Facilities", "Services", "Ausstattung", "Serviços"], "Horarios": ["Times", "Horaires", "Zeiten", "Horários"], "Entrada desde las {h}": ["Check-in from {h}", "Arrivée dès {h}", "Check-in ab {h}", "Entrada a partir das {h}"], "Salida hasta las {h}": ["Check-out until {h}", "Départ jusqu'à {h}", "Check-out bis {h}", "Saída até às {h}"], "Información importante del hotel": ["Important hotel information", "Informations importantes", "Wichtige Hotelinformationen", "Informação importante do hotel"], "Datos y fotos del hotel: Nuitee (LiteAPI). Los precios pueden cambiar al reservar.": ["Hotel data and photos: Nuitee (LiteAPI). Prices may change when booking.", "Données et photos : Nuitee (LiteAPI). Les prix peuvent changer à la réservation.", "Hoteldaten und Fotos: Nuitee (LiteAPI). Preise können sich bei der Buchung ändern.", "Dados e fotos: Nuitee (LiteAPI). Os preços podem mudar ao reservar."], "No se pudo cargar la ficha del hotel.": ["Couldn't load the hotel details.", "Impossible de charger la fiche.", "Hoteldetails konnten nicht geladen werden.", "Não foi possível carregar a ficha do hotel."], "Vuelos": ["Flights", "Vols", "Flüge", "Voos"], "Viaje completo": ["Whole trip", "Voyage complet", "Gesamte Reise", "Viagem completa"], "Fechas": ["Dates", "Dates", "Daten", "Datas"], "Vuelo {f} + hotel más barato {h}": ["Flight {f} + cheapest hotel {h}", "Vol {f} + hôtel le moins cher {h}", "Flug {f} + günstigstes Hotel {h}", "Voo {f} + hotel mais barato {h}"], "Viaje completo desde": ["Whole trip from", "Voyage complet à partir de", "Gesamte Reise ab", "Viagem completa desde"]};
const XAC = ["en", "fr", "de", "pt"].indexOf(H.I.lang);
const T = (s, v) => (XAC >= 0 && XA[s] ? String(XA[s][XAC]).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "") : H.T(s, v));
const $ = (s) => document.querySelector(s);
if (H.DEMO) $("#demo").classList.add("on");
$("#city").placeholder = H.HC.find((c) => c.c === "ROM")?.n ?? "Roma";
$("#cityList").innerHTML = H.HC.map((c) => `<option value="${esc(c.n)}">`).join("");
const paxOpts = [1,2,3,4,5,6].map((n) => `<option value="${n}" ${n === 2 ? "selected" : ""}>${n === 1 ? T("1 adulto") : T("{n} adultos", { n })}</option>`).join("");
$("#adults").innerHTML = paxOpts; $("#mAdults").innerHTML = paxOpts;
function renderAcct() {
const s = (() => { try { return JSON.parse(localStorage.getItem("ff.session")); } catch { return null; } })();
$("#acct").innerHTML = s ? `<a class="ghost" href="perfil.html" title="${esc(s.email || "")}" style="display:inline-flex;align-items:center;gap:8px;${s.avatar ? "padding-left:5px" : ""}">${s.avatar ? `<img src="${esc(s.avatar)}" alt="" width="32" height="32" style="width:32px;height:32px;border-radius:50%;object-fit:cover">` : ""}${esc(s.name ? s.name.split(" ")[0] : (s.email || ""))}</a>` : `<a class="ghost" href="buscar.html#entrar-hoteles">${T("Entrar")}</a><a class="cta" style="min-height:44px;padding:10px 18px;font-size:14px" href="buscar.html#cuenta-hoteles">${T("CREAR CUENTA")}</a>`;
$("#formMsg").textContent = s || H.DEMO ? "" : T("Necesitas una cuenta gratis para ver los precios de hotel.");
}
renderAcct();
const today = new Date().toISOString().slice(0, 10);
const qs = new URLSearchParams(location.search);
const def = H.addDays(today, 21);
$("#in").value = qs.get("in") || def; $("#out").value = qs.get("out") || H.addDays($("#in").value, 3);
$("#in").min = $("#out").min = $("#mStart").min = H.addDays(today, 1);
$("#mStart").value = def;
if (qs.get("city")) { const c = H.cityByCode(qs.get("city")); if (c) $("#city").value = c.n; }
if (qs.get("adults")) $("#adults").value = qs.get("adults");
$("#in").addEventListener("change", () => { if ($("#out").value <= $("#in").value) $("#out").value = H.addDays($("#in").value, 1); });
const filters = () => ({ maxPrice: +$("#fPrice").value || null, minStars: +$("#fStars").value || null, minScore: +$("#fScore").value || null, maxKm: +$("#fKm").value || null, board: $("#fBoard")?.value || "ANY" });
// Régimen (todo incluido, desayuno…): se añade junto al filtro de distancia
(() => {
Object.assign(XA, { "Régimen": ["Board", "Pension", "Verpflegung", "Regime"], "Cualquiera": ["Any", "Tous", "Beliebig", "Qualquer"], "Todo incluido": ["All inclusive", "Tout compris", "All inclusive", "Tudo incluído"], "Con desayuno": ["Breakfast included", "Petit-déjeuner inclus", "Mit Frühstück", "Com pequeno-almoço"], "Media pensión": ["Half board", "Demi-pension", "Halbpension", "Meia pensão"], "Pensión completa": ["Full board", "Pension complète", "Vollpension", "Pensão completa"] });
const km = $("#fKm"); if (!km || $("#fBoard")) return;
const lab = km.closest("label") || km.parentElement;
const el = document.createElement(lab.tagName === "LABEL" ? "label" : "div");
el.className = lab.className;
el.innerHTML = `${T("Régimen")}<select id="fBoard"><option value="ANY">${T("Cualquiera")}</option><option value="AI">${T("Todo incluido")}</option><option value="BI">${T("Con desayuno")}</option><option value="HB">${T("Media pensión")}</option><option value="FB">${T("Pensión completa")}</option></select>`;
lab.after(el);
// Al elegir una zona con régimen de serie (Riviera Maya: todo incluido) se marca; se puede cambiar
$("#city")?.addEventListener("change", () => { const c = H.cityByName($("#city").value); if (c?.board) $("#fBoard").value = c.board; });
})();
let mode = "one";
function setMode(m) {
mode = m;
$("#tOne").setAttribute("aria-selected", m === "one"); $("#tMulti").setAttribute("aria-selected", m === "multi");
$("#oneForm").hidden = m !== "one"; $("#multiHead").hidden = m !== "multi";
$("#out1").hidden = m !== "one"; $("#multiSec").hidden = m !== "multi";
$("#go").textContent = goLabel();
if (m === "multi") renderStops();
}
$("#tOne").onclick = () => setMode("one"); $("#tMulti").onclick = () => setMode("multi");
const loadingHTML = (txt) => `<div class="card loading"><span class="spin"></span>${esc(txt)}</div>`;
function errText(e) {
if (e.code === "login") return `${esc(T("Inicia sesión para ver los hoteles."))} <a href="buscar.html#entrar-hoteles">${T("Entrar")}</a>`;
if (e.code === "paywall") return `<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start"><b>${esc(T(e.message))}</b><a class="cta" style="min-height:46px;padding:10px 22px" href="buscar.html#plan-premium">${T("Ver planes")} →</a></div>`;
return esc(T(e.message));
}
let one = null;
let budgetSaved = false;   // presupuesto de varias ciudades ya guardado (se reinicia al cambiar algo)
async function searchOne() {
const c = H.cityByName($("#city").value);
if (!c) { $("#formMsg").textContent = T("Elige un destino de la lista."); $("#city").focus(); return; }
const ci = $("#in").value, co = $("#out").value, ad = +$("#adults").value;
if (!ci || !co || co <= ci) { $("#formMsg").textContent = T("La salida tiene que ser después de la entrada."); return; }
$("#formMsg").textContent = "";
$("#out1").innerHTML = loadingHTML(T("Buscando hoteles en {c}…", { c: c.n }));
try {
const r = await H.search(H.params(c.c, ci, co, ad, filters()));
one = { c, ci, co, ad, list: r.hotels || [], found: r.found, sort: "price", shown: 12 };
renderOne();
} catch (e) { $("#out1").innerHTML = `<div class="card">${errText(e)}</div>`; }
}
const GRID_IC = `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`;
const LIST_IC = `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>`;
let view = (() => { try { return localStorage.getItem("ff.hview") || "grid"; } catch { return "grid"; } })();
const SORTS = { price: (a, b) => a.total - b.total, score: (a, b) => (b.score || 0) - (a.score || 0) || a.total - b.total, km: (a, b) => (a.km ?? 99) - (b.km ?? 99) || a.total - b.total };
const sortSel = (id, v) => `<label class="f" style="padding:6px 14px">${T("Ordenar por")}<select id="${id}">${[["price", "Precio más bajo"], ["score", "Mejor nota"], ["km", "Más céntrico"]].map(([k, l]) => `<option value="${k}" ${k === v ? "selected" : ""}>${T(l)}</option>`).join("")}</select></label>`;
function renderOne() {
const { c, ci, co, ad, list } = one;
const n = H.nightsBetween(ci, co);
if (!list.length) { $("#out1").innerHTML = `<div class="card"><h2 style="font-size:26px">${T("No hay hoteles con esos filtros")}</h2><p class="muted">${T("Prueba con otro precio, menos estrellas o más distancia al centro.")}</p></div>`; return; }
const tags = new Map(H.highlights(list).map(([h, t]) => [h, t]));
const sorted = [...list].sort(SORTS[one.sort]);
const shown = sorted.slice(0, one.shown);
const V = (k, icon, label) => `<button type="button" aria-pressed="${view === k}" data-view="${k}">${icon}${T(label)}</button>`;
const fl = window.FFFlight?.get(), cheap = Math.min(...list.map((h) => h.total)), people = ad + (window.FFKids?.ages().length || 0);
const flBox = fl ? `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:16px 18px;background:var(--bg);border-radius:20px"><div style="display:flex;flex-direction:column;gap:2px;margin-right:auto"><span class="muted" style="font-size:14px">✈ ${T("Vuelo {f} + hotel más barato {h}", { f: eur(fl.price), h: eur(cheap) })}</span><span style="font-size:26px;font-weight:800">${T("Viaje completo desde")} ${eur(+fl.price + cheap)}${people > 1 ? ` <span class="muted" style="font-size:15px;font-weight:600">· ${T("{p} por persona", { p: eur((+fl.price + cheap) / people) })}</span>` : ""}</span></div></div>` : "";
$("#out1").innerHTML = `<div class="card" style="display:flex;flex-direction:column;gap:18px">
<div class="row" style="align-items:flex-end"><div style="margin-right:auto;display:flex;flex-direction:column;gap:4px"><h2 style="font-size:26px">${T("Hoteles en {c}", { c: esc(c.n) })}</h2>
<span class="muted">${esc(H.fmtDay(ci))} – ${esc(H.fmtDay(co))} · ${n === 1 ? T("1 noche") : T("{n} noches", { n })} · ${ad === 1 ? T("1 adulto") : T("{n} adultos", { n: ad })} · <b style="color:var(--ink)">${T("{n} hoteles cumplen tus filtros", { n: list.length })}</b></span></div>
${sortSel("hSort", one.sort)}
<div class="vseg" role="group" aria-label="${T("Vista")}">${V("grid", GRID_IC, "Cuadrícula")}${V("list", LIST_IC, "Lista")}</div></div>
${flBox}
<div class="hgrid${view === "list" ? " list" : ""}">${shown.map((h, i) => H.cardHTML(h, i, tags.get(h))).join("")}</div>
${moreHTML(shown.length, list.length, "oneMore")}</div><div id="acts1" style="margin-top:18px"></div>`;
const O = $("#out1");
window.FFActs?.strip($("#acts1"), c.n, ci, co, false);
O.querySelectorAll(".hbook").forEach((b) => b.onclick = () => H.book(shown[+b.dataset.i], ci, co, ad));
deco(O.querySelector(".hgrid"), shown, () => ({ ci, co, ad }));
O.querySelector("#hSort").onchange = (e) => { one.sort = e.target.value; one.shown = 12; renderOne(); };
O.querySelectorAll("[data-view]").forEach((b) => b.onclick = () => { view = b.dataset.view; try { localStorage.setItem("ff.hview", view); } catch {} renderOne(); });
O.querySelector("#oneMore")?.addEventListener("click", () => { one.shown += 12; renderOne(); });
}
function moreHTML(n, total, id) {
if (total <= 12 && n >= total) return "";
return `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding-top:6px">
<span class="muted" style="font-size:14px">${T("Mostrando {a} de {b} hoteles", { a: n, b: total })}</span>
<div style="width:260px;max-width:100%;height:6px;border-radius:9px;background:var(--line);overflow:hidden"><div style="width:${Math.round(n / total * 100)}%;height:100%;background:#6b4fd8"></div></div>
${n < total ? `<button type="button" class="ghost" id="${id}" style="border-color:var(--ink);padding:12px 26px">${T("Ver {n} hoteles más", { n: Math.min(12, total - n) })}</button>` : ""}</div>`;
}
