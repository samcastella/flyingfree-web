// FlyingFree · buscador de vuelos (v60): lo que gasta cada búsqueda y hasta 3 meses a la vez.
// Igual que el servidor: cada salida × cada destino × cada mes (o cada 30 días de posibles salidas) = 1 búsqueda.
// Los aeropuertos de una misma ciudad (Tokio, Londres…) cuentan como 1 destino.
(function () {
if (window.FF60) return; window.FF60 = true;
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const L = {
  "Gasta 1 búsqueda.": ["Uses 1 search.", "Utilise 1 recherche.", "Verbraucht 1 Suche.", "Gasta 1 pesquisa."],
  "Gasta {n} búsquedas: cada salida, destino y mes (o 30 días) cuentan 1.": ["Uses {n} searches: each departure, destination and month (or 30 days) counts 1.", "Utilise {n} recherches : chaque départ, destination et mois (ou 30 jours) compte 1.", "Verbraucht {n} Suchen: jeder Abflugort, jedes Ziel und jeder Monat (oder 30 Tage) zählt 1.", "Gasta {n} pesquisas: cada partida, destino e mês (ou 30 dias) contam 1."],
  "Puedes elegir como mucho 3 meses a la vez.": ["You can choose up to 3 months at a time.", "Vous pouvez choisir jusqu’à 3 mois à la fois.", "Du kannst bis zu 3 Monate auf einmal wählen.", "Pode escolher até 3 meses de cada vez."],
  "Solo para el primer y el último vuelo.": ["Only for the first and last flights.", "Seulement pour le premier et le dernier vol.", "Nur für den ersten und den letzten Flug.", "Só para o primeiro e o último voo."],
  "Tip": ["Tip", "Astuce", "Tipp", "Dica"],
  "En Google Flights mira la sección «Lo más bajo»: a veces un intermediario tiene un descuento extra. Si vas a facturar equipaje o necesitas algún extra, compara bien lo que cobra cada uno.": ["On Google Flights, check the “Lowest” section: sometimes an agent has an extra discount. If you’ll check a bag or need extras, compare what each one charges.", "Sur Google Flights, regardez la section « Le moins cher » : un intermédiaire a parfois une remise en plus. Si vous enregistrez un bagage ou avez besoin d’options, comparez bien ce que chacun facture.", "Schau bei Google Flights in den Bereich „Am günstigsten“: Manchmal hat ein Vermittler einen Extra-Rabatt. Wenn du Gepäck aufgibst oder Extras brauchst, vergleiche genau, was jeder verlangt.", "No Google Flights veja a secção «Mais barato»: às vezes um intermediário tem um desconto extra. Se vai despachar bagagem ou precisa de extras, compare bem o que cada um cobra."],
  "Cada 5 días que consultes cuentan 1 búsqueda.": ["Every 5 days you check count as 1 search.", "Tous les 5 jours consultés comptent pour 1 recherche.", "Je 5 abgefragte Tage zählen als 1 Suche.", "Cada 5 dias que consultar contam 1 pesquisa."],
  "Ver los vuelos de este orden": ["See the flights in this order", "Voir les vols dans cet ordre", "Flüge in dieser Reihenfolge ansehen", "Ver os voos nesta ordem"],
  "Buscar este orden": ["Search this order", "Chercher cet ordre", "Diese Reihenfolge suchen", "Pesquisar esta ordem"],
  "Guardar": ["Save", "Enregistrer", "Speichern", "Guardar"],
  "Guardado": ["Saved", "Enregistré", "Gespeichert", "Guardado"],
};
const T0 = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
window.FT60 = (s, v) => (L[s] ? T0(s, v) : (I.t ? I.t(s, v) : T0(s, v)));
const MET={AEP:"BUE",AMS:"AMS",ARN:"STO",BER:"BER",BGY:"MIL",BJS:"BJS",BKK:"BKK",BMA:"STO",BOG:"BOG",BRU:"BRU",BUE:"BUE",BUR:"LAX",BVA:"PAR",BWI:"WAS",CDG:"PAR",CGH:"SAO",CGK:"JKT",CHI:"CHI",CIA:"ROM",CRL:"BRU",CTS:"SPK",DCA:"WAS",DME:"MOW",DMK:"BKK",DTT:"DTT",DTW:"DTT",DWC:"DXB",DXB:"DXB",EIN:"AMS",EWR:"NYC",EZE:"BUE",FCO:"ROM",FLL:"MIA",FRA:"FRA",GIG:"RIO",GMP:"SEL",GRU:"SAO",HHN:"FRA",HLP:"JKT",HND:"TYO",HOU:"HOU",IAD:"WAS",IAH:"HOU",ICN:"SEL",IST:"IST",ITM:"OSA",JFK:"NYC",JKT:"JKT",KIX:"OSA",KUL:"KUL",LAX:"LAX",LCY:"LON",LGA:"NYC",LGW:"LON",LHR:"LON",LIM:"LIM",LIN:"MIL",LON:"LON",LTN:"LON",MDW:"CHI",MEX:"MEX",MIA:"MIA",MIL:"MIL",MOW:"MOW",MXP:"MIL",NLU:"MEX",NRT:"TYO",NYC:"NYC",NYO:"STO",OAK:"SFO",ORD:"CHI",ORY:"PAR",OSA:"OSA",OSL:"OSL",PAR:"PAR",PEK:"BJS",PKX:"BJS",PVG:"SHA",RIO:"RIO",ROM:"ROM",RTM:"AMS",SAO:"SAO",SAW:"IST",SDU:"RIO",SEL:"SEL",SEN:"LON",SFO:"SFO",SHA:"SHA",SJC:"SFO",SPK:"SPK",STN:"LON",STO:"STO",SVO:"MOW",SZB:"KUL",TPE:"TPE",TRF:"OSL",TSA:"TPE",TSF:"VCE",TYO:"TYO",UKB:"OSA",VCE:"VCE",VCP:"SAO",VKO:"MOW",WAS:"WAS",WAW:"WAW",WMI:"WAW",YMQ:"YMQ",YTO:"YTO",YTZ:"YTO",YUL:"YMQ",YYZ:"YTO"};const MC1=x=>MET[String(x).toUpperCase()]??String(x).toUpperCase();const NC=a=>new Set((a??[]).map(MC1)).size;
window.FFMetroCount = NC;
const $q = (s) => document.querySelector(s);
const day = (s) => Date.parse(String(s).slice(0, 10) + "T00:00:00Z");
/** Lo que gasta la petición (igual que el servidor) */
function units(req) {
  if (!req || typeof req !== "object") return 0;
  let m = 1;
  if ((req.months || []).length) m = req.months.length;
  else if (req.dateFrom && req.dateTo) {
    let a = day(req.dateFrom), b = day(req.dateTo);
    if (!req.returnDateFrom && req.mode !== "oneway") b -= Math.max(0, req.nightsMin || 0) * 864e5;
    const span = Math.max(1, Math.round((b - a) / 864e5) + 1);
    m = Math.max(1, Math.ceil(span / 30));
  }
  // Viaje preparado: las ciudades a las que se llega en barco, tren o bus no cuentan (igual que el servidor)
  let dests = req.destinations || [];
  if (req.mode === "multi") { try { const tt = JSON.parse(sessionStorage.getItem("ff.tripTotal") || "null"); if (tt && dests.every((c) => tt.codes.includes(c)) && tt.codes.filter((c) => !(tt.extra || []).some((x) => x.code === c)).every((c) => dests.includes(c))) { const skip = new Set([...(tt.extra || []).map((x) => x.code), ...(tt.ground || []).map((g) => g[1])]); dests = dests.filter((c) => !skip.has(c)); } } catch {} }
  const d = req.mode === "multi" ? Math.max(2, NC(dests)) : Math.max(1, NC(req.destinations)) * (req.mode === "openjaw" ? Math.max(1, NC(req.returnCities)) : 1);
  let o = 1; try { if (sessionStorage.getItem("ff.origin2")) o = 2; } catch {}
  return m * d * o;
}
window.FFUnits = units;
function note() {
  const el = $q("#costNote"); if (!el) return;
  let req = null; try { req = typeof buildRequest === "function" ? buildRequest() : null; } catch { req = null; }
  const n = units(req);
  if (!n) { el.hidden = true; return; }
  el.hidden = false;
  el.textContent = n === 1 ? T0("Gasta 1 búsqueda.") : T0("Gasta {n} búsquedas: cada salida, destino y mes (o 30 días) cuentan 1.", { n });
}
let raf = 0; const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setTimeout(note, 0)); };
// Hasta 3 meses: el cuarto no se marca
function capMonths() {
  const box = $q("#monthsBox"); if (!box) return;
  box.addEventListener("click", (e) => {
    const b = e.target.closest(".mon"); if (!b) return;
    let S = null; try { S = st; } catch {}
    if (S && !S.months.has(b.dataset.k) && S.months.size >= 3) {
      e.stopImmediatePropagation(); e.preventDefault();
      const m = $q("#formMsg"); if (m) { m.className = "err"; m.textContent = T0("Puedes elegir como mucho 3 meses a la vez."); }
    } else { const m = $q("#formMsg"); if (m && m.textContent === T0("Puedes elegir como mucho 3 meses a la vez.")) { m.textContent = ""; m.className = "muted"; } }
  }, true);
}
function init() {
  capMonths();
  const f = $q("#form"); if (f) ["click", "input", "change"].forEach((ev) => f.addEventListener(ev, later));
  document.addEventListener("click", later);
  note();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
// ---------- Buscador de ciudades: primero lo que mejor encaja con lo escrito, y siempre con su país ----------
(function () {
const CC = {ACE:"ES",AEP:"AR",AGA:"MA",AGP:"ES",AKL:"NZ",ALC:"ES",AMM:"JO",AMS:"NL",ARN:"SE",ATH:"GR",AUH:"AE",BCN:"ES",BEG:"RS",BER:"DE",BFS:"GB",BGO:"NO",BGY:"IT",BIO:"ES",BKK:"TH",BLQ:"IT",BMA:"SE",BNE:"AU",BOD:"FR",BOG:"CO",BOM:"IN",BOS:"US",BRI:"IT",BRS:"GB",BRU:"BE",BTS:"SK",BUD:"HU",BVA:"FR",CAG:"IT",CAI:"EG",CDG:"FR",CGN:"DE",CIA:"IT",CMB:"LK",CMN:"MA",CNX:"TH",CPH:"DK",CPT:"ZA",CRL:"BE",CTA:"IT",CTG:"CO",CUN:"MX",CUZ:"PE",DBV:"HR",DEL:"IN",DOH:"QA",DPS:"ID",DSS:"SN",DUB:"IE",DUS:"DE",DXB:"AE",EDI:"GB",EIN:"NL",EWR:"US",EZE:"AR",FAO:"PT",FCO:"IT",FEZ:"MA",FLR:"IT",FNC:"PT",FRA:"DE",FUE:"ES",GDN:"PL",GIG:"BR",GLA:"GB",GRU:"BR",GRX:"ES",GVA:"CH",HAM:"DE",HAN:"VN",HAV:"CU",HEL:"FI",HER:"GR",HKG:"HK",HKT:"TH",HND:"JP",IAD:"US",IBZ:"ES",ICN:"KR",IST:"TR",JFK:"US",JMK:"GR",JNB:"ZA",JTR:"GR",KEF:"IS",KIX:"JP",KRK:"PL",KTM:"NP",KUL:"MY",LAS:"US",LAX:"US",LCA:"CY",LCY:"GB",LGA:"US",LGW:"GB",LHR:"GB",LIM:"PE",LIN:"IT",LIS:"PT",LJU:"SI",LPA:"ES",LPL:"GB",LTN:"GB",LUX:"LU",LYS:"FR",MAD:"ES",MAH:"ES",MAN:"GB",MCO:"US",MDE:"CO",MEL:"AU",MEX:"MX",MIA:"US",MLA:"MT",MLE:"MV",MNL:"PH",MRS:"FR",MRU:"MU",MUC:"DE",MVD:"UY",MXP:"IT",NAN:"FJ",NAP:"IT",NBO:"KE",NCE:"FR",NRT:"JP",NYO:"SE",OPO:"PT",ORD:"US",ORY:"FR",OSL:"NO",OTP:"RO",OVD:"ES",PDL:"PT",PEK:"CN",PER:"AU",PMI:"ES",PMO:"IT",PPT:"PF",PRG:"CZ",PSA:"IT",PUJ:"DO",PVG:"CN",RAK:"MA",RIX:"LV",RTM:"NL",RVN:"FI",SAW:"TR",SCL:"CL",SCQ:"ES",SDR:"ES",SFO:"US",SGN:"VN",SID:"CV",SIN:"SG",SJO:"CR",SKG:"GR",SOF:"BG",SPC:"ES",SPU:"HR",STN:"GB",SVQ:"ES",SYD:"AU",TFS:"ES",TIA:"AL",TLL:"EE",TLS:"FR",TLV:"IL",TNG:"MA",TOS:"NO",TPE:"TW",TRF:"NO",TSF:"IT",TUN:"TN",UIO:"EC",VCE:"IT",VIE:"AT",VLC:"ES",VNO:"LT",WAW:"PL",WMI:"PL",XRY:"ES",YUL:"CA",YYZ:"CA",ZAG:"HR",ZNZ:"TZ",ZQN:"NZ",ZRH:"CH",
  TYO:"JP",BUE:"AR",LON:"GB",PAR:"FR",ROM:"IT",MIL:"IT",NYC:"US",STO:"SE"};
const I = window.FFI18N || { lang: "es" };
let dn = null; try { dn = new Intl.DisplayNames([I.lang || "es"], { type: "region" }); } catch {}
window.FFCountry = (c) => { const iso = (c?.c || []).map((x) => CC[x]).find(Boolean); return iso && dn ? dn.of(iso) : ""; };
const norm = (s) => String(s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
/** 0 = el nombre o el código exactos · 1 = el nombre empieza así · 2 = una palabra empieza así · 3 = lo contiene */
window.FFRank = (c, q) => {
  const names = [c.n, c.es].map(norm);
  if (names.includes(q) || (c.c || []).some((x) => x.toLowerCase() === q)) return 0;
  if (names.some((n) => n.startsWith(q))) return 1;
  if (names.some((n) => n.split(/[\s\-(]+/).some((w) => w.startsWith(q)))) return 2;
  return 3;
};
})();
// ---------- Ciudades con varios aeropuertos: al elegir la ciudad entran todos; en «Has elegido» se puede dejar solo uno ----------
(function () {
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const TODOS = ["Todos", "All", "Tous", "Alle", "Todos"][col + 1] || "Todos";
const QUITAR = ["Quitar {city}", "Remove {city}", "Retirer {city}", "{city} entfernen", "Remover {city}"][col + 1];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Códigos de ciudad que Ignav entiende como «todos los aeropuertos» (una sola consulta)
const CITYCODE = new Set(["TYO", "LON", "PAR", "ROM", "MIL", "NYC", "STO", "BUE"]);
// Aeropuertos de cada ciudad (los cercanos que se eligen aparte, como Beauvais o Eindhoven, no entran)
const G = { TYO: "HND NRT", LON: "LHR LGW STN LTN LCY", PAR: "CDG ORY", ROM: "FCO CIA", MIL: "MXP LIN BGY", NYC: "JFK EWR LGA", STO: "ARN BMA", BUE: "EZE AEP",
  BKK: "BKK DMK", IST: "IST SAW", ICN: "ICN GMP", PEK: "PEK PKX", PVG: "PVG SHA", KIX: "KIX ITM", SVO: "SVO DME VKO", ORD: "ORD MDW", IAD: "IAD DCA BWI", GRU: "GRU CGH VCP",
  GIG: "GIG SDU", KUL: "KUL SZB", CGK: "CGK HLP", TPE: "TPE TSA", YYZ: "YYZ YTZ", DXB: "DXB DWC", LAX: "LAX BUR", SFO: "SFO OAK SJC", MIA: "MIA FLL", IAH: "IAH HOU", MEX: "MEX NLU" };
const norm = (s) => String(s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const list = () => { try { return allCities; } catch { return null; } };
function seed() {
  const L = list(); if (!L) return false;
  for (const c of L) {
    if (c.a || c.x) continue;
    const k = c.c.find((x) => G[x]); if (!k) { if (c.c.length > 1) c.a = [...c.c]; continue; }
    c.a = G[k].split(" ");
    if (!CITYCODE.has(k)) c.c = [...new Set([...c.c, ...c.a])];   // sin código de ciudad: «Todos» son todos sus aeropuertos
  }
  return true;
}
window.FFMerge = (name, codes) => {
  const L = list(); if (!L) return false;
  const n = norm(name), c = L.find((x) => !x.x && (norm(x.n) === n || norm(x.es) === n));
  if (!c) return false;
  const add = codes.filter((x) => !c.c.includes(x) && !(c.a || []).includes(x));
  if (!c.a) c.a = c.c.filter((x) => !CITYCODE.has(x));
  if (add.length) { c.a.push(...add); if (!c.c.some((x) => CITYCODE.has(x))) c.c.push(...add); }
  return true;
};
window.FFChip = (city, set) => {
  const sel = [...city.c, ...(city.a || [])].filter((x) => set.has(x));
  const all = city.c.every((x) => set.has(x));
  const aps = city.a && city.a.length > 1 ? city.a : null;
  const i = list().indexOf(city);
  return `<span class="chipw"><button type="button" class="chip" data-c="${esc(sel.join(","))}" aria-label="${esc(QUITAR.replace("{city}", city.n))}">${esc(city.n)} ✕</button>${aps ? `<span class="apts" role="group">${[["*", TODOS], ...aps.map((a) => [a, a])].map(([k, l]) => `<button type="button" class="apt${(k === "*" ? all : !all && sel.length === 1 && sel[0] === k) ? " on" : ""}" data-ci="${i}" data-ap="${k}">${esc(l)}</button>`).join("")}</span>` : ""}</span>`;
};
function init() {
  if (!seed()) return;
  const ch = document.getElementById("chosen"); if (!ch) return;
  ch.addEventListener("click", (e) => {
    const b = e.target.closest(".apt"); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    const city = list()[+b.dataset.ci]; if (!city) return;
    const set = pickSet();
    for (const x of [...city.c, ...(city.a || [])]) set.delete(x);
    for (const x of b.dataset.ap === "*" ? city.c : [b.dataset.ap]) set.add(x);
    renderCities();
  }, true);
  const css = document.createElement("style");
  css.textContent = `.chipw{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 10px 8px 0}
.apts{display:inline-flex;gap:4px;background:#fff;border:1px solid #dedaf5;border-radius:999px;padding:3px}
.apt{border:0;background:none;border-radius:999px;padding:6px 11px;font:600 13px 'Plus Jakarta Sans',system-ui,sans-serif;color:#4e5878;cursor:pointer}
.apt.on{background:#0B1440;color:#fff}`;
  document.head.appendChild(css);
  try { renderCities(); } catch {}
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
