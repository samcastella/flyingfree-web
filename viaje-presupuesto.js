// FlyingFree · viajes preparados: presupuesto completo nada más salir los vuelos (como una agencia).
// Con la ruta más barata ya calculada, busca el hotel más barato de cada ciudad (con las estrellas elegidas)
// y enseña vuelos + hoteles + total. Todo queda guardado como un mismo viaje (ff.trip) para la página de Hoteles.
(function () {
if (window.FFViajePresupuesto) return; window.FFViajePresupuesto = true;
const box = document.getElementById("resBox"); if (!box) return;
const g = (f) => { try { return f(); } catch { return undefined; } };
const S = () => window.FFB?.st || g(() => st);
const H = () => window.FFHotels;
// Zonas de los viajes por carretera (Sri Lanka, safari, Valle Sagrado…): un hotel en cada zona
if (!window.FFZones) { const z = document.createElement("script"); z.src = "zonas.js"; document.head.appendChild(z); }
const I = window.FFI18N || { lang: "es", loc: "es-ES" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const L = {
  "Tu viaje completo": ["Your complete trip", "Votre voyage complet", "Deine komplette Reise", "A sua viagem completa"],
  "Vuelos + hoteles, con el hotel más barato de cada ciudad. Puedes cambiar cualquier hotel.": ["Flights + hotels, with the cheapest hotel in each city. You can change any hotel.", "Vols + hôtels, avec l’hôtel le moins cher de chaque ville. Vous pouvez changer n’importe quel hôtel.", "Flüge + Hotels, mit dem günstigsten Hotel jeder Stadt. Du kannst jedes Hotel ändern.", "Voos + hotéis, com o hotel mais barato de cada cidade. Pode mudar qualquer hotel."],
  "Hoteles": ["Hotels", "Hôtels", "Hotels", "Hotéis"],
  "Cualquiera": ["Any", "Peu importe", "Egal", "Qualquer"],
  "{n}★ o más": ["{n}★ & up", "{n}★ et plus", "Ab {n}★", "{n}★ ou mais"],
  "Vuelos": ["Flights", "Vols", "Flüge", "Voos"],
  "{n} vuelos": ["{n} flights", "{n} vols", "{n} Flüge", "{n} voos"],
  "1 noche": ["1 night", "1 nuit", "1 Nacht", "1 noite"],
  "{n} noches": ["{n} nights", "{n} nuits", "{n} Nächte", "{n} noites"],
  "Buscando hotel…": ["Finding a hotel…", "Recherche d’hôtel…", "Hotel wird gesucht…", "A procurar hotel…"],
  "Sin hoteles con estos filtros": ["No hotels with these filters", "Aucun hôtel avec ces filtres", "Keine Hotels mit diesen Filtern", "Sem hotéis com estes filtros"],
  "No se pudo buscar": ["Couldn’t search", "Recherche impossible", "Suche fehlgeschlagen", "Não foi possível pesquisar"],
  "Elígelo en Hoteles": ["Choose it in Hotels", "Choisissez-le dans Hôtels", "In Hotels auswählen", "Escolha-o em Hotéis"],
  "Tren, bus o barco": ["Train, bus or boat", "Train, bus ou bateau", "Zug, Bus oder Boot", "Comboio, autocarro ou barco"],
  "por tu cuenta": ["on your own", "par vos soins", "selbst organisiert", "por sua conta"],
  "Total del viaje": ["Trip total", "Total du voyage", "Reisegesamtpreis", "Total da viagem"],
  "{p} por persona": ["{p} per person", "{p} par personne", "{p} pro Person", "{p} por pessoa"],
  "CAMBIAR HOTELES Y RESERVAR": ["CHANGE HOTELS & BOOK", "CHANGER D’HÔTEL ET RÉSERVER", "HOTELS ÄNDERN & BUCHEN", "MUDAR HOTÉIS E RESERVAR"],
  "Guardar presupuesto": ["Save budget", "Enregistrer le devis", "Angebot speichern", "Guardar orçamento"],
  "✓ Presupuesto guardado": ["✓ Budget saved", "✓ Devis enregistré", "✓ Angebot gespeichert", "✓ Orçamento guardado"],
  "Lo tienes en tu perfil, en Presupuestos.": ["It’s in your profile, under Budgets.", "Il est dans votre profil, dans Devis.", "Du findest es in deinem Profil unter Angebote.", "Está no seu perfil, em Orçamentos."],
  "Inicia sesión para ver los hoteles y el presupuesto completo.": ["Sign in to see the hotels and the full budget.", "Connectez-vous pour voir les hôtels et le devis complet.", "Melde dich an, um Hotels und das komplette Angebot zu sehen.", "Inicie sessão para ver os hotéis e o orçamento completo."],
  "Precio del grupo, impuestos incluidos. Los hoteles pueden cambiar de precio hasta que reserves.": ["Group price, taxes included. Hotel prices may change until you book.", "Prix du groupe, taxes comprises. Les prix des hôtels peuvent changer jusqu’à la réservation.", "Gruppenpreis inkl. Steuern. Hotelpreise können sich bis zur Buchung ändern.", "Preço do grupo, impostos incluídos. Os preços dos hotéis podem mudar até reservar."],
};
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = (n) => Math.round(n).toLocaleString(I.loc || "es-ES") + " €";
const ss = { get: (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } } };
const css = document.createElement("style");
css.textContent = `.tripsum{display:flex;flex-direction:column;gap:14px;margin-top:18px;padding:24px;border-radius:30px;background:#fff;border:2px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF) border-box;box-shadow:0 18px 50px rgb(212 91 240 / .14)}
.tripsum .tg{align-self:flex-start;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:6px 12px;border-radius:999px;background:#F1EFFF;color:#6b4fd8}
.tripsum h3{margin:0;font-size:clamp(22px,3vw,28px);color:#0B1440}.tripsum p{margin:0;color:#4e5878}
.tripsum .stx{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.tripsum .stx b{font-size:14px;margin-right:4px}
.tripsum .stx button{flex:none;border:1.5px solid #dedaf5;background:#fff;color:#0B1440;border-radius:999px;padding:8px 14px;min-height:40px;font-weight:600;font-size:14px;cursor:pointer}
.tripsum .stx button[aria-checked=true]{background:#0B1440;border-color:#0B1440;color:#fff}
.tripsum .rows{display:flex;flex-direction:column;border-top:1px solid #ece9fb}
.tripsum .r{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #ece9fb}
.tripsum .r .ic{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#F1EFFF;font-size:18px}
.tripsum .r .tx{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}.tripsum .r .tx small{color:#4e5878;font-size:13px;overflow-wrap:break-word}
.tripsum .r > b{flex:none;font-size:17px;white-space:nowrap}
.tripsum .r img{flex:none;width:40px;height:40px;border-radius:12px;object-fit:cover;background:#F1EFFF}
.tripsum .tot{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-top:4px}.tripsum .tot b:last-child{font-size:30px}
.tripsum .acts{display:flex;flex-wrap:wrap;gap:10px}
.tripsum .go{display:inline-flex;align-items:center;justify-content:center;gap:10px;text-decoration:none;color:#fff;font-weight:800;font-size:16px;letter-spacing:.02em;padding:15px 24px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);box-shadow:0 12px 28px rgb(212 91 240 / .25)}
.tripsum .sv{border:1px solid #dedaf5;background:#fff;border-radius:999px;padding:14px 20px;font-weight:700;font-size:15px;cursor:pointer;color:#0B1440}.tripsum .sv[disabled]{opacity:.6;cursor:default}
.tripsum .spin{display:inline-block;width:14px;height:14px;border-radius:50%;border:2px solid #E6E1FF;border-top-color:#D45BF0;animation:tsp 1s linear infinite;vertical-align:-2px;margin-right:6px}@keyframes tsp{to{transform:rotate(1turn)}}
@media(max-width:640px){.tripsum{padding:18px}.tripsum .go,.tripsum .sv{width:100%}.tripsum .go{font-size:14.5px;padding:15px 16px;white-space:nowrap}}`;
document.head.appendChild(css);

const STARS = [["", "Cualquiera"], ["3", "{n}★ o más"], ["4", "{n}★ o más"], ["5", "{n}★ o más"]];
let key = "", stars = "", rows = [], saved = false, seq = 0;
try { stars = sessionStorage.getItem("ff.tripStars") || ""; } catch {}

const isTrip = () => {
  const tt = ss.get("ff.tripTotal"), req = S()?.req;
  return !!(tt && req?.mode === "multi" && Array.isArray(req.destinations) && req.destinations.every((c) => tt.codes.includes(c) || (tt.extra || []).some((x) => x.code === c)));
};
const codeOf = (c) => g(() => cityOf(c)?.c?.[0]) ?? c;
const nameOf = (c) => g(() => cityName(c)) ?? H()?.cityByCode(c)?.n ?? c;

/** El vuelo del viaje, igual que el que viaja a la página de Hoteles */
function flightOf(t) {
  const s = S(), seats = Math.max(1, (s.pax?.adults || 1) + (s.pax?.children || 0)), origin = s.req?.origin || s.origin;
  const day = (x) => H() ? H().fmtDay(String(x).slice(0, 10)) : String(x).slice(0, 10);
  const gf = window.FFB?.gf || g(() => gf);
  const links = (t.legs || []).filter((l) => l && !l.ground).map((l) => ({ t: `${nameOf(l.segments?.[0]?.from)} → ${nameOf(l.segments?.at(-1)?.to)} · ${day(l.dep)}`, u: g(() => gf([l], 2)) })).filter((x) => x.u);
  const nums = (t.legs || []).filter((l) => l && !l.ground).flatMap((l) => (l.segments || []).map((x) => x.number)).filter(Boolean).join(" · ");
  return { label: [origin, ...t.route, origin].map(nameOf).join(" → "), dates: `${day(t.depart)} – ${day(t.ret)}`, price: t.price, seats, nums, links };
}

/** Ciudades y noches (las fechas se encadenan desde la llegada del primer vuelo, como en la página de Hoteles) */
function stopsOf(t) {
  const h = H(); let d = (t.legs?.[0]?.arr || t.depart || "").slice(0, 10);
  const Z = window.FFZones; Z?.register();
  return (t.stays || []).flatMap((x) => {
    const code = codeOf(x.city);
    // Destinos que se recorren por carretera (Sri Lanka, safari, Valle Sagrado…): un hotel en cada zona
    const parts = Z?.split(code, x.nights);
    if (parts?.length) return parts.map((z) => { const ci = d, co = h.addDays(ci, z.nights); d = co; return { code: z.code, name: z.name, nights: z.nights, ci, co }; });
    const ci = d, co = h.addDays(ci, x.nights); d = co; return [{ code, name: nameOf(code), nights: x.nights, ci, co }];
  });
}

function hotelsUrl(t, fl) {
  const s = S(), st0 = stopsOf(t), kids = Math.max(0, s.pax?.children || 0);
  const u = new URL("hoteles.html", location.href);
  u.searchParams.set("modo", "varias"); u.searchParams.set("start", st0[0]?.ci || "");
  u.searchParams.set("ruta", st0.map((x) => `${x.code}:${x.nights}`).join(","));
  u.searchParams.set("adults", String(Math.max(1, s.pax?.adults || 1)));
  if (kids) u.searchParams.set("ninos", Array(kids).fill(8).join(","));
  if (stars) u.searchParams.set("estrellas", stars);
  u.searchParams.set("vuelo", btoa(unescape(encodeURIComponent(JSON.stringify(fl)))));
  return "hoteles.html" + u.search;
}

/** El viaje entero queda guardado: la página de Hoteles lo usa si el enlace llega sin el vuelo */
function remember(t, fl) {
  const st0 = stopsOf(t);
  try { localStorage.setItem("ff.trip", JSON.stringify({ title: ss.get("ff.prefill")?.title || g(() => JSON.parse(localStorage.getItem("ff.prefill")).title) || "", ruta: st0.map((x) => `${x.code}:${x.nights}`).join(","), start: st0[0]?.ci, stars, flight: fl, at: Date.now() })); } catch {}
}

function draw(t) {
  const el = box.querySelector(".tripsum"); if (!el) return;
  const s = S(), people = Math.max(1, (s.pax?.adults || 1) + (s.pax?.children || 0)), fl = flightOf(t);
  const nF = (t.legs || []).filter((l) => !l.ground).length;
  const ready = rows.length && rows.every((r) => r.state !== "loading");
  const hot = rows.reduce((a, r) => a + (r.hotel ? r.hotel.total : 0), 0), total = t.price + hot;
  const signed = H()?.signedIn?.() ?? true;
  const title = g(() => JSON.parse(localStorage.getItem("ff.prefill")).title) || "";
  el.innerHTML = `<span class="tg">${esc(T("Tu viaje completo"))}</span>
<div style="display:flex;flex-direction:column;gap:6px"><h3>${esc(title || fl.label)}</h3><p>${esc(T("Vuelos + hoteles, con el hotel más barato de cada ciudad. Puedes cambiar cualquier hotel."))}</p></div>
<div class="stx" role="radiogroup" aria-label="${esc(T("Hoteles"))}"><b>${esc(T("Hoteles"))}</b>${STARS.map(([v, l]) => `<button type="button" role="radio" data-st="${v}" aria-checked="${stars === v}">${esc(T(l, { n: v }))}</button>`).join("")}</div>
<div class="rows">
<div class="r"><span class="ic">✈</span><span class="tx"><b>${esc(T("Vuelos"))}</b><small>${esc(T("{n} vuelos", { n: nF }))} · ${esc(fl.dates)}</small></span><b>${eur(t.price)}</b></div>
${signed ? rows.map((r) => `<div class="r">${r.hotel?.photo ? `<img src="${esc(r.hotel.thumbnail || r.hotel.photo)}" alt="" loading="lazy">` : `<span class="ic">🏨</span>`}<span class="tx"><b>${esc(r.name)} · ${esc(r.nights === 1 ? T("1 noche") : T("{n} noches", { n: r.nights }))}</b><small>${r.state === "loading" ? `<span class="spin"></span>${esc(T("Buscando hotel…"))}` : r.hotel ? `${esc(r.hotel.name)}${r.hotel.stars ? " · " + "★".repeat(Math.round(r.hotel.stars)) : ""}${r.hotel.score ? " · " + String(r.hotel.score).replace(".", ",") : ""}` : esc(r.state === "none" ? T("Sin hoteles con estos filtros") : r.state === "nocity" ? T("Elígelo en Hoteles") : T("No se pudo buscar"))}</small></span><b>${r.hotel ? eur(r.hotel.total) : "—"}</b></div>`).join("") : `<div class="r"><span class="ic">🏨</span><span class="tx"><small>${esc(T("Inicia sesión para ver los hoteles y el presupuesto completo."))}</small></span></div>`}
${(t.legs || []).some((l) => l.ground) ? `<div class="r"><span class="ic">⛴</span><span class="tx"><b>${esc(T("Tren, bus o barco"))}</b><small>${esc(T("por tu cuenta"))}</small></span><b>—</b></div>` : ""}
</div>
${signed ? `<div class="tot"><b>${esc(T("Total del viaje"))}</b><b>${ready ? eur(total) : `<span class="spin"></span>`}</b></div>
${ready ? `<span class="muted" style="margin-top:-8px">${esc(T("{p} por persona", { p: eur(total / people) }))}</span>` : ""}
<small class="muted">${esc(T("Precio del grupo, impuestos incluidos. Los hoteles pueden cambiar de precio hasta que reserves."))}</small>` : ""}
<div class="acts"><a class="go" href="${esc(hotelsUrl(t, fl))}">${esc(T("CAMBIAR HOTELES Y RESERVAR"))} →</a>${signed ? `<button type="button" class="sv" ${ready && !saved && rows.some((r) => r.hotel) ? "" : "disabled"}>${esc(saved ? T("✓ Presupuesto guardado") : T("Guardar presupuesto"))}</button>` : ""}</div>
${saved ? `<small class="muted">${esc(T("Lo tienes en tu perfil, en Presupuestos."))}</small>` : ""}`;
  el.querySelectorAll("[data-st]").forEach((b) => b.onclick = () => { if (stars === b.dataset.st) return; stars = b.dataset.st; try { sessionStorage.setItem("ff.tripStars", stars); } catch {} saved = false; hotelsFor(t); });
  el.querySelector(".sv")?.addEventListener("click", () => save(t));
  remember(t, fl);
}

async function hotelsFor(t) {
  const h = H(), s = S(), my = ++seq;
  const adults = Math.max(1, s.pax?.adults || 1), kids = Math.max(0, s.pax?.children || 0);
  rows = stopsOf(t).map((x) => ({ ...x, state: h.cityByCode(x.code) ? "loading" : "nocity", hotel: null }));
  draw(t);
  if (!(h.signedIn?.() ?? true)) return;
  await Promise.all(rows.map(async (r) => {
    if (r.state !== "loading") return;
    const p = h.params(r.code, r.ci, r.co, adults, stars ? { minStars: +stars } : {});
    if (!p) { r.state = "nocity"; return; }
    if (kids) p.children = Array(kids).fill(8);
    try { const res = await h.search(p); if (my !== seq) return; r.hotel = (res.hotels || [])[0] || null; r.state = r.hotel ? "ok" : "none"; }
    catch { if (my !== seq) return; r.state = "err"; }
    if (my === seq) draw(t);
  }));
  if (my === seq) draw(t);
}

async function save(t) {
  const h = H(), s = S(), fl = flightOf(t), list = rows.filter((r) => r.hotel);
  const btn = box.querySelector(".tripsum .sv"); if (btn) btn.disabled = true;
  try {
    await h.saveBudget({ title: `${g(() => JSON.parse(localStorage.getItem("ff.prefill")).title) || rows.map((r) => r.name).join(" · ")} · ${h.fmtDay(rows[0].ci)}`, start_date: rows[0].ci, adults: Math.max(1, s.pax?.adults || 1),
      total: list.reduce((a, r) => a + r.hotel.total, 0) + t.price,
      stops: list.map((r) => ({ cityID: r.code, city: r.name, nights: r.nights, checkin: r.ci, checkout: r.co, hotelId: r.hotel.id, hotelName: r.hotel.name, total: r.hotel.total, photo: r.hotel.photo ?? null, score: r.hotel.score ?? null, km: r.hotel.km ?? null })),
      flight: { label: fl.label, dates: fl.dates, price: +fl.price, seats: fl.seats } });
    saved = true;
  } catch (e) { saved = false; alert(e.message); }
  draw(t);
}

function run() {
  if (!H() || !isTrip()) return;
  const t = S()?.last?.multiTop?.[0], best = box.querySelector(".card.best");
  if (!t || !best) return;
  // «Siguiente paso: hoteles» de siempre: con el presupuesto completo ya no hace falta
  box.querySelector(".htcta")?.remove();
  const k = `${t.depart}|${t.route.join(",")}|${t.price}`;
  let el = box.querySelector(".tripsum");
  if (el && k === key) { if (el.previousElementSibling !== best) best.after(el); return; }
  if (!el) { el = document.createElement("div"); el.className = "tripsum"; best.after(el); }
  key = k; saved = false;
  hotelsFor(t);
}
new MutationObserver(run).observe(box, { childList: true, subtree: true });
run();
})();
