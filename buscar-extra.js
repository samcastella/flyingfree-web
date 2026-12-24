// FlyingFree · buscador de vuelos: «Salgo desde» con cualquier ciudad, sin mes elegido de entrada y aviso sobre dónde comprar
(function () {
if (!document.getElementById("resBox") || window.FFBuscarExtra) return;
window.FFBuscarExtra = true;
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const I = window.FFI18N || { lang: "es" };
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
const L = {
"Ciudad o aeropuerto": ["City or airport", "Ville ou aéroport", "Stadt oder Flughafen", "Cidade ou aeroporto"],
"Buscando…": ["Searching…", "Recherche…", "Suche…", "A procurar…"],
"No encontramos esa ciudad. Prueba con otro nombre o con el código del aeropuerto (p. ej. CNX).": ["We couldn’t find that city. Try another name or the airport code (e.g. CNX).", "Ville introuvable. Essayez un autre nom ou le code de l’aéroport (ex. CNX).", "Stadt nicht gefunden. Versuche einen anderen Namen oder den Flughafencode (z. B. CNX).", "Não encontrámos essa cidade. Tente outro nome ou o código do aeroporto (ex. CNX)."],
"Lo tienes todo preparado: revisa el resumen y pulsa «Buscar vuelos». Probamos todas las fechas y el orden de las ciudades; luego eliges los hoteles con el vuelo ya sumado.": ["Everything is ready: check the summary and press “Search flights”. We try every date and city order; then you pick hotels with the flight already added.", "Tout est prêt : vérifiez le résumé et appuyez sur « Chercher des vols ». Nous testons toutes les dates et l’ordre des villes ; ensuite vous choisissez les hôtels avec le vol déjà ajouté.", "Alles ist vorbereitet: Prüfe die Zusammenfassung und tippe auf „Flüge suchen“. Wir testen alle Daten und Reihenfolgen; danach wählst du die Hotels, der Flug ist schon dabei.", "Está tudo pronto: reveja o resumo e carregue em «Pesquisar voos». Testamos todas as datas e a ordem das cidades; depois escolhe os hotéis com o voo já somado."],
"Dónde comprar": ["Where to buy", "Où acheter", "Wo kaufen", "Onde comprar"],
"Tip": ["Tip", "Astuce", "Tipp", "Dica"],
"En Google Flights mira la sección «Lo más bajo»: a veces un intermediario tiene un descuento extra. Si vas a facturar equipaje o necesitas algún extra, compara bien lo que cobra cada uno.": ["On Google Flights, check the “Lowest” section: sometimes an agent has an extra discount. If you’ll check a bag or need extras, compare what each one charges.", "Sur Google Flights, regardez la section « Le moins cher » : un intermédiaire a parfois une remise en plus. Si vous enregistrez un bagage ou avez besoin d’options, comparez bien ce que chacun facture.", "Schau bei Google Flights in den Bereich „Am günstigsten“: Manchmal hat ein Vermittler einen Extra-Rabatt. Wenn du Gepäck aufgibst oder Extras brauchst, vergleiche genau, was jeder verlangt.", "No Google Flights veja a secção «Mais barato»: às vezes um intermediário tem um desconto extra. Se vai despachar bagagem ou precisa de extras, compare bem o que cada um cobra."],
"Estos precios suelen ser los de comprar directamente con la aerolínea. A veces el mismo vuelo sale más barato en agencias o portales intermediarios: los verás al abrir Google Flights, en el apartado «Más bajos».": ["These prices are usually what you pay buying directly from the airline. Sometimes the same flight is cheaper through agencies or third-party sites: you’ll see them when you open Google Flights, in the “Lowest” section.", "Ces prix sont généralement ceux de l’achat direct auprès de la compagnie. Parfois, le même vol est moins cher via des agences ou des sites intermédiaires : vous les verrez en ouvrant Google Flights, dans la rubrique « Les plus bas ».", "Diese Preise gelten meist beim Direktkauf bei der Airline. Manchmal ist derselbe Flug über Agenturen oder Vermittler günstiger: Du siehst sie, wenn du Google Flights öffnest, im Bereich „Günstigste“.", "Estes preços são normalmente os de comprar diretamente à companhia aérea. Por vezes o mesmo voo sai mais barato em agências ou sites intermediários: vê-os ao abrir o Google Flights, na secção «Mais baixos»."],
"Antes de pagar, revisa las condiciones y el precio del equipaje según lo que vayas a llevar. En vuelos largos muchas incluyen maleta facturada y aun así salen más baratos, pero asegúrate de que no te añaden cargos después.": ["Before paying, check the conditions and the baggage price for what you’ll be taking. On long-haul flights many include a checked bag and are still cheaper, but make sure no extra charges are added later.", "Avant de payer, vérifiez les conditions et le prix des bagages selon ce que vous emportez. Sur les vols long-courriers, beaucoup incluent un bagage en soute et restent moins chers, mais assurez-vous qu’aucun frais ne s’ajoute ensuite.", "Prüfe vor dem Bezahlen die Bedingungen und den Gepäckpreis für das, was du mitnimmst. Auf Langstrecken ist oft ein Koffer inklusive und es bleibt trotzdem günstiger – achte aber darauf, dass später keine Zusatzkosten dazukommen.", "Antes de pagar, verifique as condições e o preço da bagagem conforme o que vai levar. Em voos longos muitos incluem mala de porão e mesmo assim saem mais baratos, mas confirme que não lhe acrescentam encargos depois."],
};
const col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (s) => col >= 0 && L[s] ? L[s][col] : s;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const g = (f) => { try { return f(); } catch { return undefined; } };
const store = { get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

const css = document.createElement("style");
css.textContent = `.oq{position:relative}.oq input{width:100%}
.oq-l{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:40;background:#fff;border-radius:18px;box-shadow:0 18px 50px rgb(59 45 143 / .18);padding:6px;display:flex;flex-direction:column;max-height:340px;overflow:auto}
.oq-l button{border:0;background:transparent;text-align:left;padding:10px 14px;border-radius:12px;display:flex;justify-content:space-between;gap:12px;font-size:15px;color:#0B1440;cursor:pointer}
.oq-l button small{color:#4e5878;font-weight:600}.oq-l button:hover,.oq-l button.on{background:#F1EFFF}.oq-l p{margin:0;padding:10px 14px;color:#4e5878;font-size:14px}
.buynote{display:flex;gap:14px;align-items:flex-start;padding:20px 22px;border-radius:20px;background:#FFF7ED;border:1px solid #f6d9b8;font-size:14.5px;line-height:1.7;color:#5b4630;margin:22px 0 24px}
@media(max-width:640px){.buynote{padding:18px;margin:18px 0 20px}}
.buynote>span:first-child{flex:none;width:28px;text-align:center;line-height:1.3}.buynote>span:last-child{flex:1 1 auto;min-width:0}
.buynote b{color:#0B1440}`;
document.head.appendChild(css);
// Lo que queda de búsquedas solo se ve en el perfil; «Otras opciones» con el precio siempre dentro de la tarjeta
{ const c2 = document.createElement("style");
  c2.textContent = `#acct .badge{display:none!important}.altrow{flex:1 1 auto;min-width:0;display:flex;justify-content:space-between;align-items:center;gap:12px}.altrow>span:first-child{flex:1 1 auto;min-width:0;overflow-wrap:break-word}.altrow>span:last-child{flex:none}`;
  document.head.appendChild(c2); }
// Pantalla propia para la búsqueda (el mono) y otra para los resultados
{ const p = document.createElement("script"); p.src = "buscar-pantallas.js"; document.head.appendChild(p); }
// Viajes preparados: presupuesto completo (vuelos + hoteles) nada más salir los vuelos
{ const p = document.createElement("script"); p.src = "viaje-presupuesto.js"; document.head.appendChild(p); }
// Termómetro de precio y botón de seguir el precio
{ const p = document.createElement("script"); p.src = "termometro.js"; document.head.appendChild(p); }
// Comparar dos ciudades de salida
{ const p = document.createElement("script"); p.src = "origin2.js"; document.head.appendChild(p); }

// ---------- «Salgo desde»: cualquier ciudad o aeropuerto ----------
const custom = store.get("ff.customOrigins") || {};
function addOrigin(code, name) {
  const sel = document.getElementById("origin"); if (!sel || !code) return;
  if (![...sel.options].some((o) => o.value === code)) sel.insertAdjacentHTML("beforeend", `<option value="${esc(code)}">${esc(name)} (${esc(code)})</option>`);
  g(() => { if (!cityOf(code)) allCities.push({ n: name, es: name, c: [code], r: "x" }); });
}
function originUI() {
  const sel = document.getElementById("origin"); if (!sel || document.getElementById("originQ")) return;
  for (const [code, name] of Object.entries(custom)) addOrigin(code, name);
  const want = g(() => store.get("ff.lastForm")?.origin);
  if (want && !sel.value && custom[want]) sel.value = want;
  const box = document.createElement("div"); box.className = "oq";
  box.innerHTML = `<input id="originQ" type="search" autocomplete="off" placeholder="${esc(T("Ciudad o aeropuerto"))}" role="combobox" aria-autocomplete="list"><div class="oq-l" hidden role="listbox"></div>`;
  sel.after(box); sel.hidden = true; sel.style.display = "none";
  const inp = box.querySelector("input"), list = box.querySelector(".oq-l");
  const label = () => { const o = sel.selectedOptions[0]; return o ? o.textContent : ""; };
  inp.value = label();
  let items = [], on = -1, timer = 0, seq = 0;
  const local = (q) => {
    const k = norm(q), out = [], seen = new Set();
    const all = [...(g(() => CITIES.o) || []), ...(g(() => allCities) || [])];
    for (const c of all) {
      const code = c.c[0]; if (seen.has(code)) continue;
      if (norm(c.n).includes(k) || c.c.some((x) => x.toLowerCase() === k)) { seen.add(code); out.push({ name: c.n, code, sub: c.c.join(" · ") }); }
    }
    return out.sort((a, b) => norm(b.name).startsWith(k) - norm(a.name).startsWith(k)).slice(0, 6);
  };
  const paint = (arr, msg) => {
    items = arr; on = arr.length ? 0 : -1;
    list.innerHTML = arr.map((it, i) => `<button type="button" role="option" data-i="${i}" class="${i === on ? "on" : ""}"><span><b>${esc(it.name)}</b>${it.parent ? ` <small>${esc(it.parent)}</small>` : ""}</span><small>${esc(it.sub || it.code)}</small></button>`).join("") + (msg ? `<p>${esc(msg)}</p>` : "");
    list.hidden = !arr.length && !msg;
  };
  const pick = (it) => {
    if (!it) return;
    addOrigin(it.code, it.name);
    if (!(g(() => CITIES.o) || []).some((c) => c.c.includes(it.code))) { custom[it.code] = it.name; store.set("ff.customOrigins", custom); }
    sel.value = it.code; inp.value = label(); list.hidden = true;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const update = () => {
    const q = inp.value.trim(), s = ++seq; clearTimeout(timer);
    if (q.length < 2) { list.hidden = true; return; }
    const loc = local(q);
    paint(loc, DEMO ? (loc.length ? "" : T("No encontramos esa ciudad. Prueba con otro nombre o con el código del aeropuerto (p. ej. CNX).")) : T("Buscando…"));
    if (DEMO) return;
    timer = setTimeout(async () => {
      let rem = [];
      try {
        const r = await fetch(`${SB}/functions/v1/activities`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "airports", q, lang: I.lang }) });
        rem = (await r.json()).airports || [];
      } catch {}
      if (s !== seq) return;
      const seen = new Set(loc.map((x) => x.code));
      const merged = [...loc, ...rem.filter((a) => a.code && !seen.has(a.code)).map((a) => ({ name: a.name, code: a.code, sub: a.codes.join(" · "), parent: a.parent }))];
      if (/^[a-z]{3}$/i.test(q) && !merged.length) merged.push({ name: q.toUpperCase(), code: q.toUpperCase(), sub: q.toUpperCase() });
      paint(merged, merged.length ? "" : T("No encontramos esa ciudad. Prueba con otro nombre o con el código del aeropuerto (p. ej. CNX)."));
    }, 220);
  };
  inp.addEventListener("focus", () => inp.select());
  inp.addEventListener("input", update);
  inp.addEventListener("keydown", (e) => {
    if (list.hidden || !items.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); on = (on + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; list.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === on)); }
    else if (e.key === "Enter") { e.preventDefault(); pick(items[Math.max(0, on)]); }
    else if (e.key === "Escape") list.hidden = true;
  });
  inp.addEventListener("blur", () => setTimeout(() => { list.hidden = true; inp.value = label(); }, 150));
  list.addEventListener("mousedown", (e) => { e.preventDefault(); const b = e.target.closest("button"); if (b) pick(items[+b.dataset.i]); });
  sel.addEventListener("change", () => { if (document.activeElement !== inp) inp.value = label(); });
}

// ---------- Ningún mes elegido de entrada (lo elige siempre quien busca) ----------
function noMonth() {
  if (window.FFRestored) return; // búsqueda recuperada tras registrarse: se respeta tal cual
  g(() => st.months.clear());
  document.querySelectorAll("#monthsBox .mon.on").forEach((b) => b.classList.remove("on"));
}

// ---------- Aviso: dónde comprar y cuidado con los extras ----------
function buyNote() {
  const box = document.getElementById("resBox");
  const put = () => {
    if (box.querySelector(".buynote") || !box.querySelector(".card")) return;
    const n = document.createElement("div"); n.className = "buynote";
    n.innerHTML = `<span aria-hidden="true" style="font-size:20px">💡</span><span><b>${esc(T("Tip"))}.</b> ${esc(T("En Google Flights mira la sección «Lo más bajo»: a veces un intermediario tiene un descuento extra. Si vas a facturar equipaje o necesitas algún extra, compara bien lo que cobra cada uno."))}</span>`;
    const best = box.querySelector(".best");
    best ? best.after(n) : box.prepend(n);
  };
  new MutationObserver(put).observe(box, { childList: true, subtree: true });
  put();
}

// ---------- Viaje preparado (viene de viajes.html): rellena el multidestino y deja listo «Buscar vuelos» ----------
function prefill() {
  if (!/[?&]viaje=/.test(location.search)) return;
  const p = store.get("ff.prefill"); if (!p || !p.codes) return;
  const B = window.FFB || {};
  const S = B.st || g(() => st), fn = (n) => B[n] || g(() => eval(n));
  if (!S) return;
  try {
    const sel = document.getElementById("origin");
    if (p.origin) { if (![...sel.options].some((o) => o.value === p.origin)) addOrigin(p.origin, p.originName || p.origin); sel.value = p.origin; const q = document.getElementById("originQ"); if (q) q.value = sel.selectedOptions[0]?.textContent || p.origin; }
    S.trip = "multi"; S.mnMode = "perCity"; S.mode = "months";
    S.dest = new Set(p.codes); S.cityNights = { ...p.cityNights };
    S.months.clear(); for (const m of p.months) S.months.add(m);
    if (p.pax) S.pax = { adults: p.pax.adults || 1, children: p.pax.children || 0, infants: 0 };
    for (const x of document.querySelectorAll("#tripType button")) x.classList.toggle("on", x.dataset.t === "multi");
    for (const x of document.querySelectorAll("#mnMode .tab")) x.classList.toggle("on", x.dataset.m === "perCity");
    for (const x of document.querySelectorAll("#whenMode .tab")) x.classList.toggle("on", x.dataset.m === "months");
    document.getElementById("mnTotal").style.display = "none"; document.getElementById("mnPer").style.display = "";
    document.querySelectorAll("#monthsBox .mon").forEach((b) => b.classList.toggle("on", S.months.has(b.dataset.k)));
    fn("renderPax")?.(); fn("applyTrip")?.(); fn("renderCities")?.();
    const order = fn("order"), show = fn("showStep");
    if (order && show) show(order().length - 1);
    try { sessionStorage.setItem("ff.tripStars", p.stars || ""); } catch {}
    // Viajes lejanos: a muchas ciudades (Yogyakarta, Lombok…) no se llega desde Madrid con una sola escala
    { const sp = document.getElementById("stops"); if (sp && +sp.value < 2 && [...sp.options].some((o) => o.value === "2")) sp.value = "2"; }
    const form = document.getElementById("form");
    const n = document.createElement("div"); n.className = "buynote"; n.style.background = "#F1EFFF"; n.style.borderColor = "#dedaf5"; n.style.color = "#0B1440";
    n.innerHTML = `<span aria-hidden="true" style="font-size:20px">🧭</span><span><b>${esc(p.title)}</b><br>${esc(T("Lo tienes todo preparado: revisa el resumen y pulsa «Buscar vuelos». Probamos todas las fechas y el orden de las ciudades; luego eliges los hoteles con el vuelo ya sumado."))}</span>`;
    form.before(n);
    form.scrollIntoView({ block: "start" });
  } catch (e) { console.warn(e); }
}

// ---------- Sin contadores fuera del perfil ----------
function quietCounts() {
  const fix = () => {
    const a = g(() => st.account), fm = document.getElementById("formMsg");
    if (fm && a?.plan === "free" && a.freeLeft > 0 && fm.classList.contains("premnote")) fm.textContent = "";
  };
  const orig = window.renderAccount;
  if (typeof orig === "function") window.renderAccount = function () { const r = orig.apply(this, arguments); fix(); return r; };
  fix();
}
// ---------- «Otras opciones»: el texto y el precio van en una fila propia dentro de cada resumen ----------
function altRows() {
  const box = document.getElementById("resBox");
  const wrap = () => box.querySelectorAll(".alts > details > summary").forEach((sm) => {
    if (sm.querySelector(":scope > .altrow") || sm.children.length < 2) return;
    const row = document.createElement("div"); row.className = "altrow";
    while (sm.firstChild) row.appendChild(sm.firstChild);
    sm.appendChild(row);
  });
  new MutationObserver(wrap).observe(box, { childList: true, subtree: true });
  wrap();
}

function init() { noMonth(); originUI(); prefill(); buyNote(); quietCounts(); altRows(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
