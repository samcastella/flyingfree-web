// FlyingFree · Hoteles en varias ciudades (rediseño dic 2026)
// - Una tarjeta corta por parada: ciudad, fechas con noches, «Personalizar filtros» + ordenar, y el hotel elegido.
// - Los filtros son siempre la misma ventana (la de «Una ciudad»), con pestañas «Los del viaje» y una por ciudad,
//   y «Actualizar filtros» abajo para aplicar todo de una vez. Se filtra en el navegador sobre la lista de cada ciudad.
// - En el móvil, las fechas de cada parada se eligen en un calendario con scroll (sin fechas flexibles).
(function boot(tries) {
if (window.FFVarias) return;
const H = window.FFHotels;
const g = (f) => { try { return f(); } catch { return undefined; } };
// Este archivo se carga aparte y a veces llega antes que la página de hoteles: se espera a que esté lista (si no, salía el formato antiguo)
if (!H || !document.getElementById("stops") || g(() => typeof stops) !== "object" || g(() => typeof renderStops) !== "function" || g(() => typeof searchMulti) !== "function") { if ((tries || 0) < 150) setTimeout(() => boot((tries || 0) + 1), 100); return; }
window.FFVarias = true;
const $ = (s) => document.querySelector(s), esc = H.esc, eur = H.eur;
const col = ["en", "fr", "de", "pt"].indexOf(H.I?.lang || (window.FFI18N || {}).lang);
const X = {
  "Personalizar filtros": ["Customise filters", "Personnaliser les filtres", "Filter anpassen", "Personalizar filtros"],
  "Filtros del viaje": ["Trip filters", "Filtres du voyage", "Filter der Reise", "Filtros da viagem"],
  "todas las ciudades": ["all cities", "toutes les villes", "alle Städte", "todas as cidades"],
  "Filtros": ["Filters", "Filtres", "Filter", "Filtros"],
  "Los del viaje": ["Whole trip", "Tout le voyage", "Ganze Reise", "Da viagem"],
  "Valen para todas las ciudades que no tengan filtros propios.": ["They apply to every city without its own filters.", "Ils valent pour toutes les villes sans filtres propres.", "Sie gelten für alle Städte ohne eigene Filter.", "Valem para todas as cidades sem filtros próprios."],
  "{c} tiene filtros propios. Las demás ciudades no cambian.": ["{c} has its own filters. The other cities don't change.", "{c} a ses propres filtres. Les autres villes ne changent pas.", "{c} hat eigene Filter. Die anderen Städte ändern sich nicht.", "{c} tem filtros próprios. As outras cidades não mudam."],
  "{c} usa los filtros del viaje. Si tocas uno, pasan a ser solo para {c}.": ["{c} uses the trip filters. Change one and they become {c}'s own.", "{c} utilise les filtres du voyage. Si vous en modifiez un, ils deviennent propres à {c}.", "{c} nutzt die Filter der Reise. Änderst du einen, gelten sie nur für {c}.", "{c} usa os filtros da viagem. Se mudar um, passam a ser só de {c}."],
  "Filtros propios en {c} · el resto, los del viaje": ["Own filters in {c} · the rest use the trip filters", "Filtres propres à {c} · le reste, ceux du voyage", "Eigene Filter in {c} · der Rest nutzt die Reisefilter", "Filtros próprios em {c} · o resto, os da viagem"],
  "Todas las ciudades usan los filtros del viaje": ["Every city uses the trip filters", "Toutes les villes utilisent les filtres du voyage", "Alle Städte nutzen die Filter der Reise", "Todas as cidades usam os filtros da viagem"],
  " y ": [" and ", " et ", " und ", " e "],
  "Actualizar filtros": ["Update filters", "Mettre à jour les filtres", "Filter aktualisieren", "Atualizar filtros"],
  "Elegido": ["Chosen", "Choisi", "Gewählt", "Escolhido"],
  "Ver más hoteles": ["See more hotels", "Voir plus d'hôtels", "Mehr Hotels", "Ver mais hotéis"],
  "Ver presupuesto": ["See budget", "Voir le budget", "Budget ansehen", "Ver orçamento"],
  "Viaje completo": ["Whole trip", "Voyage complet", "Ganze Reise", "Viagem completa"],
  "{p} por persona": ["{p} per person", "{p} par personne", "{p} pro Person", "{p} por pessoa"],
  "Vuelo + {h}": ["Flight + {h}", "Vol + {h}", "Flug + {h}", "Voo + {h}"],
  "Presupuesto del viaje": ["Trip budget", "Budget du voyage", "Reisebudget", "Orçamento da viagem"],
  "Vuelos": ["Flights", "Vols", "Flüge", "Voos"], "Hotel": ["Hotel", "Hôtel", "Hotel", "Hotel"],
  "Ver vuelos": ["See flights", "Voir les vols", "Flüge ansehen", "Ver voos"],
  "Reservar el hotel": ["Book the hotel", "Réserver l'hôtel", "Hotel buchen", "Reservar o hotel"],
  "Ver hoteles": ["See hotels", "Voir les hôtels", "Hotels ansehen", "Ver hotéis"],
  "Actualizar hoteles": ["Update hotels", "Mettre à jour les hôtels", "Hotels aktualisieren", "Atualizar hotéis"],
  "Borrar": ["Clear", "Effacer", "Löschen", "Apagar"],
  "Cerrar": ["Close", "Fermer", "Schließen", "Fechar"],
  "Nombre del hotel": ["Hotel name", "Nom de l’hôtel", "Hotelname", "Nome do hotel"],
  "Buscar por nombre": ["Search by name", "Chercher par nom", "Nach Name suchen", "Pesquisar pelo nome"],
  "Tu presupuesto (por noche)": ["Your budget (per night)", "Votre budget (par nuit)", "Dein Budget (pro Nacht)", "O seu orçamento (por noite)"],
  "Menos de {b}": ["Under {b}", "Moins de {b}", "Unter {b}", "Menos de {b}"],
  "Más de {a}": ["Over {a}", "Plus de {a}", "Über {a}", "Mais de {a}"],
  "Estrellas": ["Stars", "Étoiles", "Sterne", "Estrelas"],
  "{n} estrellas": ["{n} stars", "{n} étoiles", "{n} Sterne", "{n} estrelas"],
  "Nota de los huéspedes": ["Guest rating", "Note des clients", "Gästebewertung", "Nota dos hóspedes"],
  "Fantástico: 9 o más": ["Wonderful: 9+", "Exceptionnel : 9+", "Hervorragend: 9+", "Fantástico: 9 ou mais"],
  "Muy bien: 8 o más": ["Very good: 8+", "Très bien : 8+", "Sehr gut: 8+", "Muito bom: 8 ou mais"],
  "Bien: 7 o más": ["Good: 7+", "Bien : 7+", "Gut: 7+", "Bom: 7 ou mais"],
  "Aceptable: 6 o más": ["Pleasant: 6+", "Agréable : 6+", "Angenehm: 6+", "Aceitável: 6 ou mais"],
  "Distancia al centro": ["Distance from centre", "Distance du centre", "Entfernung zum Zentrum", "Distância ao centro"],
  "Menos de {n} km": ["Under {n} km", "Moins de {n} km", "Unter {n} km", "Menos de {n} km"],
  "Comidas y cancelación": ["Meals and cancellation", "Repas et annulation", "Verpflegung und Stornierung", "Refeições e cancelamento"],
  "Desayuno incluido": ["Breakfast included", "Petit-déjeuner inclus", "Frühstück inklusive", "Pequeno-almoço incluído"],
  "Cancelación gratis": ["Free cancellation", "Annulation gratuite", "Kostenlose Stornierung", "Cancelamento grátis"],
  "Servicios": ["Facilities", "Équipements", "Ausstattung", "Serviços"],
  "Admite mascotas": ["Pets allowed", "Animaux acceptés", "Haustiere erlaubt", "Aceita animais"], "Piscina": ["Swimming pool", "Piscine", "Pool", "Piscina"], "Parking": ["Parking", "Parking", "Parkplatz", "Estacionamento"], "Wifi": ["Wi‑Fi", "Wi‑Fi", "WLAN", "Wi‑Fi"], "Aire acondicionado": ["Air conditioning", "Climatisation", "Klimaanlage", "Ar condicionado"], "Gimnasio": ["Gym", "Salle de sport", "Fitnessraum", "Ginásio"], "Spa o sauna": ["Spa or sauna", "Spa ou sauna", "Spa oder Sauna", "Spa ou sauna"], "Restaurante": ["Restaurant", "Restaurant", "Restaurant", "Restaurante"], "Cerca de la playa": ["Near the beach", "Près de la plage", "Strandnah", "Perto da praia"], "Habitaciones familiares": ["Family rooms", "Chambres familiales", "Familienzimmer", "Quartos familiares"], "Traslado al aeropuerto": ["Airport shuttle", "Navette aéroport", "Flughafentransfer", "Transfer do aeroporto"],
  "Más barato": ["Cheapest", "Le moins cher", "Am günstigsten", "Mais barato"], "Mejor valoración": ["Best rated", "Mieux noté", "Beste Bewertung", "Melhor avaliação"], "Más céntrico": ["Most central", "Le plus central", "Am zentralsten", "Mais central"],
  "Ordenar hoteles de {c}": ["Sort hotels in {c}", "Trier les hôtels de {c}", "Hotels in {c} sortieren", "Ordenar hotéis de {c}"],
  "✓ Elegido · el más barato": ["✓ Chosen · the cheapest", "✓ Choisi · le moins cher", "✓ Gewählt · das günstigste", "✓ Escolhido · o mais barato"],
  "✓ Elegido · el mejor valorado": ["✓ Chosen · the best rated", "✓ Choisi · le mieux noté", "✓ Gewählt · das bestbewertete", "✓ Escolhido · o mais bem avaliado"],
  "✓ Elegido · el más céntrico": ["✓ Chosen · the most central", "✓ Choisi · le plus central", "✓ Gewählt · das zentralste", "✓ Escolhido · o mais central"],
  "✓ Elegido por ti": ["✓ Your choice", "✓ Votre choix", "✓ Deine Wahl", "✓ Escolhido por si"],
  "Qué hacer en {c}": ["Things to do in {c}", "Que faire à {c}", "Was man in {c} machen kann", "O que fazer em {c}"],
  "Cambiar": ["Change", "Changer", "Ändern", "Mudar"], "Elegir": ["Choose", "Choisir", "Wählen", "Escolher"], "Ver detalles": ["Details", "Détails", "Details", "Detalhes"],
  "Elige hotel en {c}": ["Choose a hotel in {c}", "Choisissez un hôtel à {c}", "Wähle ein Hotel in {c}", "Escolha hotel em {c}"],
  "{a} de {b} hoteles": ["{a} of {b} hotels", "{a} sur {b} hôtels", "{a} von {b} Hotels", "{a} de {b} hotéis"],
  "Ningún hotel de {c} cumple estos filtros.": ["No hotel in {c} matches these filters.", "Aucun hôtel à {c} ne correspond à ces filtres.", "Kein Hotel in {c} passt zu diesen Filtern.", "Nenhum hotel em {c} cumpre estes filtros."],
  "Quitar filtros de {c}": ["Clear filters for {c}", "Retirer les filtres de {c}", "Filter für {c} entfernen", "Tirar filtros de {c}"],
  "Ciudad": ["City", "Ville", "Stadt", "Cidade"], "Quitar ciudad": ["Remove city", "Retirer la ville", "Stadt entfernen", "Remover cidade"],
  "+ Añadir ciudad": ["+ Add city", "+ Ajouter une ville", "+ Stadt hinzufügen", "+ Adicionar cidade"],
  "1 noche": ["1 night", "1 nuit", "1 Nacht", "1 noite"], "{n} noches": ["{n} nights", "{n} nuits", "{n} Nächte", "{n} noites"],
  "noche": ["night", "nuit", "Nacht", "noite"], "noches": ["nights", "nuits", "Nächte", "noites"],
  "Fechas en {c}": ["Dates in {c}", "Dates à {c}", "Daten in {c}", "Datas em {c}"],
  "Llegas el {d}, al salir de {p}. Solo eliges cuántas noches.": ["You arrive on {d}, after leaving {p}. Just choose how many nights.", "Vous arrivez le {d}, en quittant {p}. Choisissez juste le nombre de nuits.", "Du kommst am {d} an, wenn du {p} verlässt. Wähle nur die Nächte.", "Chega a {d}, ao sair de {p}. Só escolhe quantas noites."],
  "El viaje empieza el {d}. Toca otro día para cambiarlo.": ["The trip starts on {d}. Tap another day to change it.", "Le voyage commence le {d}. Touchez un autre jour pour le changer.", "Die Reise beginnt am {d}. Tippe auf einen anderen Tag, um ihn zu ändern.", "A viagem começa a {d}. Toque noutro dia para mudar."],
  "Sales el": ["You leave on", "Départ le", "Abreise am", "Sai a"], "Listo": ["Done", "OK", "Fertig", "Pronto"],
  "Una noche menos": ["One night fewer", "Une nuit de moins", "Eine Nacht weniger", "Uma noite a menos"], "Una noche más": ["One more night", "Une nuit de plus", "Eine Nacht mehr", "Mais uma noite"],
};
const L = (s, v) => String(col >= 0 && (X[s] || window.FFTGL?.[s]) ? (X[s] || window.FFTGL[s])[col] : (X[s] ? s : (g(() => T(s, v)) ?? s))).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const mob = () => matchMedia("(max-width: 760px)").matches;
const cityN = (s) => H.cityByCode(s?.code)?.n ?? "";

// ---------- Filtros (mismo modelo que «Una ciudad») ----------
const PR = [[0, 50], [50, 100], [100, 150], [150, 200], [200, 300], [300, Infinity]];
const SC = [[9, "Fantástico: 9 o más"], [8, "Muy bien: 8 o más"], [7, "Bien: 7 o más"], [6, "Aceptable: 6 o más"]];
const KM = [1, 3, 5], ST = [5, 4, 3, 2];
const AM = [["pets", "Admite mascotas"], ["pool", "Piscina"], ["parking", "Parking"], ["wifi", "Wifi"], ["ac", "Aire acondicionado"], ["gym", "Gimnasio"], ["spa", "Spa o sauna"], ["restaurant", "Restaurante"], ["beach", "Cerca de la playa"], ["family", "Habitaciones familiares"], ["shuttle", "Traslado al aeropuerto"]];
const BF = /breakfast|desayuno|half board|full board|all.?inclusive|media pensi|pensi[oó]n completa|todo inclu|bed and breakfast|petit|frühstück/i;
const norm = (x) => String(x || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const blank = () => ({ q: "", price: [], stars: [], score: 0, km: 0, bf: false, free: false, amen: [], types: [] });
const clone = (f) => JSON.parse(JSON.stringify(f));
const P = {
  q: (h, f) => !f.q || norm(h.name).includes(norm(f.q)),
  price: (h, f) => !f.price.length || f.price.some((i) => h.pricePerNight >= PR[i][0] && h.pricePerNight < PR[i][1]),
  stars: (h, f) => !f.stars.length || f.stars.includes(Math.round(h.stars || 0)),
  score: (h, f) => !f.score || (h.score || 0) >= f.score,
  km: (h, f) => !f.km || (h.km != null && h.km < f.km),
  bf: (h, f) => !f.bf || BF.test(h.board || ""),
  free: (h, f) => !f.free || h.refundable === true,
  amen: (h, f) => !f.amen.length || f.amen.every((a) => (h.amen || []).includes(a)),
  types: (h, f) => !(f.types || []).length || f.types.includes(window.FFTG ? window.FFTG(h.hotelType) : "hotels"),
};
const pass = (h, f, skip) => Object.keys(P).every((k) => k === skip || P[k](h, f));
const nF = (f) => (f.q ? 1 : 0) + f.price.length + f.stars.length + (f.score ? 1 : 0) + (f.km ? 1 : 0) + (f.bf ? 1 : 0) + (f.free ? 1 : 0) + f.amen.length + (f.types || []).length;
let TF = blank();
const eff = (s) => s.ff || TF;
const SORT = { price: (a, b) => a.total - b.total, score: (a, b) => (b.score || 0) - (a.score || 0) || a.total - b.total, km: (a, b) => (a.km ?? 99) - (b.km ?? 99) || a.total - b.total };
const visible = (s) => (s.list || []).filter((h) => pass(h, eff(s))).sort(SORT[s.sort] || SORT.price);
/** El hotel elegido: el que escogió la persona si sigue cumpliendo los filtros; si no, el primero según el orden */
function ensureSel() {
  for (const s of stops) {
    if (!s.list) continue;
    const v = visible(s);
    if (s.manual && v.some((h) => h.id === s.selId)) continue;
    s.manual = false; s.selId = v[0]?.id ?? null;
  }
}
const chosen = (s) => s.list?.find((h) => h.id === s.selId) || null;

// Los filtros del servidor quedan sin límite: se filtra aquí, sobre la lista completa de cada ciudad
function neutral() {
  for (const id of ["#fPrice", "#fStars", "#fScore", "#fKm"]) { const el = $(id); if (el) el.value = ""; }
  for (const s of stops) s.f = {};
}

// ---------- Estilos ----------
const css = document.createElement("style");
css.textContent = `#fTog,#fBox{display:none!important}
#tripF{display:flex;align-items:center;gap:10px;border:1.5px solid var(--line);background:#fff;border-radius:18px;padding:0 16px;min-height:52px;font:inherit;font-size:15px;font-weight:700;color:var(--ink);cursor:pointer;width:100%;box-sizing:border-box}
#tripF .n{background:#D45BF0;color:#fff;font-size:12px;font-weight:800;border-radius:999px;min-width:20px;height:20px;display:inline-grid;place-items:center;padding:0 6px}
#tripF .m{margin-left:auto;font-size:13px;font-weight:600;color:var(--muted)}
.vs{background:#fff;border-radius:24px;padding:14px;display:flex;flex-direction:column;gap:12px;border:1px solid var(--line)}
.vs-top{display:flex;align-items:center;gap:10px}
.vs-num{flex:none;width:30px;height:30px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px}
.vs-city{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:20px;font-weight:800;color:var(--ink);min-height:44px;padding:0;outline:0}
.vs-city::placeholder{color:#9aa0b8;font-weight:700}
.vs-x{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:#fff;display:grid;place-items:center;cursor:pointer;color:var(--muted)}
.vs-dates{display:flex;align-items:center;gap:10px;border:1.5px solid var(--line);border-radius:16px;padding:10px 12px;min-height:52px;background:#fff;font:inherit;color:var(--ink);cursor:pointer;width:100%;box-sizing:border-box;text-align:left}
.vs-dates b{font-size:15px}.vs-dates .pill{margin-left:auto;background:#F1EFFF;border-radius:999px;padding:4px 10px;font-size:13px;font-weight:700}
.vs-row{display:flex;align-items:center;gap:10px}
.vs-pf{flex:1;min-width:0;display:flex;align-items:center;gap:8px;min-height:44px;border:0;background:transparent;font:inherit;font-size:14px;font-weight:700;color:#6b4fd8;cursor:pointer;padding:0;text-align:left}
.vs-pf.own{background:#FBF3FE;color:var(--ink);border-radius:14px;padding:0 12px}.vs-pf.own i{font-style:normal;color:#8a2aa3;font-weight:600;font-size:13px}
.vs-sort{flex:none;position:relative;display:flex;align-items:center}
.vs-sort select{appearance:none;-webkit-appearance:none;border:1.5px solid var(--line);background:#fff;border-radius:999px;min-height:40px;padding:0 32px 0 14px;font:inherit;font-size:13px;font-weight:700;color:var(--ink);cursor:pointer}
.vs-sort svg{position:absolute;right:12px;pointer-events:none}
.vs-h{display:flex;gap:12px;align-items:center;background:#F8F7FF;border-radius:18px;padding:10px}
.vs-h .ph{flex:none;width:64px;height:64px;border-radius:14px;background:#E6E1FF center/cover no-repeat;cursor:pointer;border:0;padding:0}
.vs-h .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.vs-h .ok{font-size:12px;font-weight:700;color:#16805A}
.vs-h .nm{font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:0;background:none;padding:0;font-family:inherit;color:inherit;text-align:left;cursor:pointer}
.vs-h .mt{font-size:13px;color:var(--muted)}
.vs-h .pr{flex:none;text-align:right;display:flex;flex-direction:column;gap:2px;align-items:flex-end}
.vs-h .pr b{font-size:17px}.vs-h .pr button{border:0;background:none;color:#6b4fd8;font:inherit;font-size:13px;font-weight:700;text-decoration:underline;cursor:pointer;padding:4px 0}
.vs .stale{font-size:14px}
.vs-acts summary{cursor:pointer;font-size:14px;font-weight:700;color:#6b4fd8;min-height:40px;display:flex;align-items:center;list-style:none}.vs-acts summary::-webkit-details-marker{display:none}.vs-acts summary::after{content:"›";margin-left:6px;transition:transform .2s}.vs-acts[open] summary::after{transform:rotate(90deg)}
.vs-add{border:1.5px dashed #b9aef0;background:transparent;border-radius:20px;min-height:52px;font:inherit;font-size:15px;font-weight:700;color:#6b4fd8;cursor:pointer;width:100%}
#stops{display:flex;flex-direction:column;gap:12px}
.vdlg{border:0;padding:0;background:#fff;color:var(--ink);font-family:inherit;box-shadow:0 30px 80px rgb(11 20 64 / .3)}
.vdlg::backdrop{background:rgb(11 20 64 / .45)}
.vdlg .vhd{display:flex!important;flex-direction:row!important;flex-wrap:nowrap;align-items:center;gap:10px;padding:18px 20px 10px;text-align:left}.vdlg .vhd h2{flex:1;min-width:0;margin:0;font-size:22px;letter-spacing:-.02em;text-align:left}
.vdlg .vx{margin-left:auto;display:grid;place-items:center;padding:0;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:22px;cursor:pointer;color:var(--ink);flex:none}
#vfDlg{width:min(460px,100vw);max-width:100vw;height:min(860px,100dvh);max-height:100dvh;border-radius:26px;display:none;flex-direction:column}
#vfDlg[open]{display:flex}
#vfDlg .tabs{display:flex;gap:8px;overflow-x:auto;padding:2px 20px 10px;scrollbar-width:none}
#vfDlg .tabs button{flex:none;display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;min-height:44px;padding:0 16px;font:inherit;font-size:15px;font-weight:700;white-space:nowrap;cursor:pointer}
#vfDlg .tabs button[aria-selected=true]{background:var(--ink);border-color:var(--ink);color:#fff}
#vfDlg .tabs i{font-style:normal;min-width:20px;height:20px;border-radius:999px;display:inline-grid;place-items:center;font-size:12px;font-weight:800;padding:0 6px;background:#F1EFFF;color:var(--ink)}
#vfDlg .tabs i.own{background:#D45BF0;color:#fff}
#vfDlg .hint{margin:0;padding:0 20px 12px;font-size:13px;line-height:1.45;color:var(--muted);border-bottom:1px solid var(--line)}
#vfDlg .body{flex:1;min-height:0;overflow:auto;padding:0 20px}
#vfDlg .fg{display:flex;flex-direction:column;gap:2px;padding:14px 0;border-bottom:1px solid var(--line)}#vfDlg .fg>b{font-size:16px;margin-bottom:6px}
#vfDlg label.fo{display:flex;align-items:center;gap:12px;min-height:40px;font-size:15.5px;cursor:pointer}
#vfDlg label.fo input{width:20px;height:20px;margin:0;accent-color:#D45BF0;flex:none}#vfDlg label.fo span{flex:1}#vfDlg label.fo small{color:var(--muted);font-size:13px}
#vfDlg label.fo.off{opacity:.45}
#vfDlg .fq{border:1.5px solid var(--line);border-radius:14px;min-height:46px;padding:0 14px;font:inherit;font-size:15px;width:100%;box-sizing:border-box}
#vfDlg .ft{border-top:1px solid var(--line);padding:12px 20px 18px;display:flex;flex-direction:column;gap:8px;box-shadow:0 -10px 24px rgb(11 20 64 / .06)}
#vfDlg .ft .sm{font-size:13px;color:var(--muted);text-align:center}
#vfDlg .ft .r{display:flex;gap:10px;align-items:center}
#vfDlg .ft .clr{border:0;background:none;color:#6b4fd8;font:inherit;font-size:15px;font-weight:700;min-height:52px;padding:0 8px;cursor:pointer}
#vfDlg .ft .go{flex:1;border:0;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);color:#fff;font:inherit;font-weight:800;font-size:16px;min-height:54px;cursor:pointer}
#vcDlg,#vdDlg{width:min(560px,100vw);max-width:100vw;max-height:min(860px,100dvh);border-radius:26px;display:none;flex-direction:column}#vdDlg{height:min(820px,90vh)}
#vcDlg[open],#vdDlg[open]{display:flex}
#vcDlg .body{overflow:auto;padding:0 16px 16px;display:flex;flex-direction:column;gap:10px}
#vcDlg .tl{display:flex;align-items:center;gap:10px;padding:0 20px 10px;flex-wrap:wrap}
#vcDlg .tl span{margin-right:auto;font-size:14px;color:var(--muted)}
#vcDlg .opt{display:flex;gap:12px;align-items:center;border:1.5px solid var(--line);border-radius:18px;padding:10px}
#vcDlg .opt.sel{border-color:#D45BF0;background:#FBF8FF}
#vcDlg .opt .ph{flex:none;width:72px;height:72px;border-radius:14px;background:#E6E1FF center/cover no-repeat}
#vcDlg .opt .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.vcm{font-size:13px;color:var(--muted)}
#vcDlg .opt .tx b{font-size:15px}
#vcDlg .opt .pr{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
#vcDlg .opt .pr button{border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-weight:700;font-size:14px;min-height:40px;padding:0 16px;cursor:pointer}
#vcDlg .opt .pr button[disabled]{background:#16805A}
#vdDlg .info{margin:0 20px 12px;display:flex;gap:10px;align-items:center;background:#F1EFFF;border-radius:16px;padding:12px 14px;font-size:14px;line-height:1.4}
#vdDlg .step{margin:0 20px 10px;display:flex;align-items:center;justify-content:space-between;border:1.5px solid var(--line);border-radius:20px;padding:8px}
#vdDlg .step button{width:52px;height:52px;border-radius:50%;border:0;background:#F1EFFF;font:inherit;font-size:26px;font-weight:700;color:var(--ink);cursor:pointer}
#vdDlg .step button.p{background:var(--ink);color:#fff}#vdDlg .step button[disabled]{opacity:.35}
#vdDlg .step div{display:flex;flex-direction:column;align-items:center}#vdDlg .step b{font-size:30px;line-height:1}#vdDlg .step span{font-size:13px;color:var(--muted)}
#vdDlg .wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center;font-size:12px;font-weight:700;color:var(--muted);padding:0 20px 8px;border-bottom:1px solid var(--line)}
#vdDlg .cal{flex:1;min-height:0;overflow:auto;padding:8px 20px;display:flex;flex-direction:column;gap:16px}
#vdDlg .mo b{display:block;font-size:16px;margin-bottom:6px}
#vdDlg .gr{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));row-gap:4px}
#vdDlg .d{height:44px;display:grid;place-items:center}
#vdDlg .d button{width:40px;height:40px;border-radius:50%;border:0;background:transparent;font:inherit;font-size:15px;font-weight:600;color:var(--ink);cursor:pointer}
#vdDlg .d button[disabled]{color:#9aa0b8;cursor:default}
#vdDlg .d.in{background:#EDE7FF}#vdDlg .d.s{background:linear-gradient(90deg,transparent 50%,#EDE7FF 50%)}#vdDlg .d.e{background:linear-gradient(90deg,#EDE7FF 50%,transparent 50%)}#vdDlg .d.s.e{background:none}
#vdDlg .d.s button,#vdDlg .d.e button{background:var(--ink);color:#fff;font-weight:800}
#vdDlg .ft{border-top:1px solid var(--line);padding:14px 20px 18px;display:flex;align-items:center;gap:12px}
#vdDlg .ft span{font-size:13px;color:var(--muted)}#vdDlg .ft b{font-size:16px}
#vdDlg .ft button{margin-left:auto;border:0;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);color:#fff;font:inherit;font-weight:800;font-size:15px;min-height:52px;padding:0 26px;cursor:pointer}
@media(max-width:760px){.hero h1{font-size:28px!important;max-width:none}.hero p.muted,.hero>.wrap>p{display:none}.hero{padding:14px 0 10px!important}
section:has(#oneForm)>.wrap>.card{padding:12px!important;gap:10px!important;border-radius:22px!important}
.seg:has(#tOne){display:grid!important;grid-template-columns:1fr 1fr;width:100%;box-sizing:border-box}.seg:has(#tOne) button{min-height:40px!important;padding:6px 8px!important;font-size:14px!important}
#oneForm,#multiHead{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:8px!important}#oneForm[hidden],#multiHead[hidden]{display:none!important}
#oneForm>*,#multiHead>*{grid-column:span 2;min-width:0}#oneForm>.f:first-child,#oneForm>.dsel{grid-column:1/-1}#multiHead>.f:first-child{grid-column:1/-1}
#oneForm .f,#multiHead .f{padding:7px 12px!important;border-radius:14px!important;font-size:11.5px!important;gap:2px!important;min-height:0!important}
#oneForm .f input,#oneForm .f select,#multiHead .f input,#multiHead .f select{font-size:16px!important;min-height:24px!important;padding:0!important;text-overflow:ellipsis}
#oneForm .dsel b,#multiHead .dsel b{font-size:15px!important;min-height:24px!important}
#oneForm .kids,#multiHead .kids{grid-column:1/-1}
section:has(#oneForm) .row:has(#go){gap:8px}section:has(#oneForm) #go{width:100%;justify-content:center;min-height:50px!important}
#tripF{min-height:46px;border-radius:14px;font-size:14px}
#vfDlg,#vcDlg{width:100vw;height:100dvh;max-height:100dvh;border-radius:0;margin:0}
#vdDlg{width:100vw;margin:auto 0 0;border-radius:26px 26px 0 0;height:92dvh;max-height:92dvh}}`;
document.head.appendChild(css);

// ---------- Botón «Filtros del viaje» en la cabecera ----------
function tripBtn() {
  let b = $("#tripF");
  if (!b) {
    b = document.createElement("button"); b.type = "button"; b.id = "tripF";
    ($("#fBox") || $("#multiHead")).insertAdjacentElement("afterend", b);
    b.onclick = () => openFilters(0);
  }
  const multi = g(() => mode) === "multi";
  b.hidden = !multi;
  const n = nF(TF);
  b.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span>${esc(L("Filtros del viaje"))}</span>${n ? `<span class="n">${n}</span>` : ""}<span class="m">${esc(L("todas las ciudades"))}</span>`;
}

// ---------- Pintar las paradas ----------
const SVG_F = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
const SVG_C = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b4fd8" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
const SVG_X = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const SVG_D = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const shortDay = (d) => { const x = new Date(d + "T12:00:00Z"); return new Intl.DateTimeFormat(H.I?.loc || "es-ES", { weekday: "short", day: "numeric", timeZone: "UTC" }).format(x).replace(".", ""); };
const monthS = (d) => new Intl.DateTimeFormat(H.I?.loc || "es-ES", { month: "short", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z")).replace(".", "");
const nn = (n) => n === 1 ? L("1 noche") : L("{n} noches", { n });
const okLabel = (s) => s.manual ? L("✓ Elegido por ti") : L({ price: "✓ Elegido · el más barato", score: "✓ Elegido · el mejor valorado", km: "✓ Elegido · el más céntrico" }[s.sort || "price"]);
const metaH = (h) => [h.score ? String(h.score).replace(".", ",") : "", h.stars ? `${Math.round(h.stars)}★` : "", h.km != null ? `${String(h.km).replace(".", ",")} km` : "", BF.test(h.board || "") ? L("Desayuno incluido").toLowerCase() : ""].filter(Boolean).join(" · ");

function body(s, i) {
  const cn = esc(cityN(s));
  if (s.loading) return `<div class="loading"><span class="spin"></span>${esc(g(() => T("Buscando…")) || "…")}</div>`;
  if (s.err) return `<div class="muted">${g(() => errText(s.err)) || esc(s.err.message || "")}</div>`;
  if (!s.list) {
    const cd = g(() => calcDone), dt = g(() => dirty);
    return cd && !dt && s.code ? `<div class="stale" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">${esc(g(() => T("Aún no hemos buscado hoteles en {c}.", { c: cityN(s) })))}<button type="button" class="cta" data-upd="${i}" style="min-height:40px;padding:8px 18px;font-size:14px">${esc(g(() => T("Buscar hoteles en {c}", { c: cityN(s) })))} ↻</button></div>`
      : `<div class="muted" style="font-size:14px">${esc(g(() => T(cd ? "Pulsa «Actualizar presupuesto» para ver los hoteles de esta ciudad." : "Pulsa «Calcular presupuesto» para ver el hotel más barato.")))}</div>`;
  }
  const v = visible(s), h = chosen(s);
  const stale = s.stale ? `<div class="stale">↻ ${esc(g(() => T("Has cambiado algo: estos precios son de antes. Pulsa «Actualizar presupuesto».")))}</div>` : "";
  if (!v.length || !h) return stale + `<div class="empty" style="display:flex;flex-direction:column;gap:8px;align-items:flex-start"><b>${esc(L("Ningún hotel de {c} cumple estos filtros.", { c: cityN(s) }))}</b>${s.ff ? `<button type="button" class="ghost" data-ffclr="${i}" style="border-color:var(--ink)">${esc(L("Quitar filtros de {c}", { c: cityN(s) }))}</button>` : `<button type="button" class="ghost" data-pf="${i}" style="border-color:var(--ink)">${esc(L("Personalizar filtros"))}</button>`}</div>`;
  {
    const lim = s.lim || (stops.length === 1 ? 12 : 6), shown = v.slice(0, lim), tags = new Map(g(() => H.highlights(v)) || []);
    s._shown = shown;
    return stale + `<div class="vl-n">${esc(L("{a} de {b} hoteles", { a: v.length, b: s.list.length }))}</div><div class="hgrid vgrid" data-grid="${i}">${shown.map((x, k) => { const on = x.id === s.selId; return H.cardHTML(x, k, tags.get(x) || "", { sel: on, btn: on ? "✓ " + esc(L("Elegido")) : esc(L("Elegir")), attr: `data-pick1="${i}|${esc(x.id)}" ${on ? "disabled" : ""}` }); }).join("")}</div>
${v.length > lim ? `<button type="button" class="ghost vl-more" data-more1="${i}">${esc(L("Ver más hoteles"))} (${v.length - lim})</button>` : ""}`;
  }
  return stale + `<div class="vs-h"><button type="button" class="ph" data-det="${i}" aria-label="${esc(L("Ver detalles"))}" ${h.photo ? `style="background-image:url('${esc(h.photo)}')"` : ""}></button>
<div class="tx"><span class="ok">${esc(okLabel(s))}</span><button type="button" class="nm" data-det="${i}">${esc(h.name)}</button><span class="mt">${esc(metaH(h))}</span></div>
<div class="pr"><b>${esc(eur(h.total))}</b><button type="button" data-chg="${i}">${esc(L("Cambiar"))}</button></div></div>`;
}
function card(s, i, dates) {
  const [a, b] = dates[i], n = H.nightsBetween(a, b), cn = cityN(s), own = !!s.ff;
  const gap = i ? (g(() => gapHTML(dates[i - 1][1], a, cityN(stops[i - 1]), cn)) || "") : "";
  const sorts = [["price", "Más barato"], ["score", "Mejor valoración"], ["km", "Más céntrico"]];
  return `${gap}<div class="vs">
<div class="vs-top"><span class="vs-num">${i + 1}</span><input class="vs-city" list="cityList" data-city="${i}" value="${esc(cn)}" placeholder="${esc(L("Ciudad"))}" aria-label="${esc(L("Ciudad"))} ${i + 1}" autocomplete="off">
${stops.length > 1 ? `<button type="button" class="vs-x" data-rm="${i}" aria-label="${esc(L("Quitar ciudad"))}">${SVG_X}</button>` : ""}</div>
<button type="button" class="vs-dates" data-cal="${i}">${SVG_C}<b>${esc(shortDay(a))} → ${esc(shortDay(b))} ${esc(monthS(b))}</b><span class="pill">${esc(nn(n))}</span></button>
<div class="vs-row"><button type="button" class="vs-pf${own ? " own" : ""}" data-pf="${i}">${SVG_F}<span style="white-space:nowrap">${esc(L("Personalizar filtros"))}</span>${own ? `<i>· ${nF(s.ff)}</i>` : ""}</button>
<label class="vs-sort"><span style="position:absolute;left:-9999px">${esc(L("Ordenar hoteles de {c}", { c: cn }))}</span><select data-sort="${i}">${sorts.map(([k, l]) => `<option value="${k}" ${(s.sort || "price") === k ? "selected" : ""}>${esc(L(l))}</option>`).join("")}</select>${SVG_D}</label></div>
${body(s, i)}${s.list?.length && window.FFActs ? `<details class="vs-acts" data-ao="${i}" ${s.actsOpen !== false ? "open" : ""}><summary><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right:8px"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>${esc(L("Qué hacer en {c}", { c: cn }))}</summary><div data-acts="${i}"></div></details>` : ""}</div>`;
}
function newRender() {
  const dates = stopDates(), ad = +$("#mAdults").value;
  ensureSel();
  const gl = g(() => goLabel()) || "";
  $("#stops").innerHTML = stops.map((s, i) => card(s, i, dates)).join("")
    + (stops.length < 8 ? `<button type="button" class="vs-add" id="addStop">${esc(L("+ Añadir ciudad"))}</button>` : "")
    + `<button type="button" class="cta" id="go2" style="width:100%;justify-content:center;min-height:58px;font-size:17px">${esc(gl)}</button>`;
  if (gl) $("#go").textContent = gl;
  g(() => renderSum(dates, ad));
  tripBtn();
  const S = $("#stops");
  const redo = (i) => { g(() => markDirty(i)); window.renderStops(); };
  S.querySelectorAll("[data-city]").forEach((el) => el.onchange = () => { const c = H.cityByName(el.value), s = stops[+el.dataset.city]; if (c && c.c !== s.code) { s.code = c.c; s.list = null; s.selId = null; s.manual = false; s.stale = false; g(() => markDirty(+el.dataset.city)); } window.renderStops(); });
  S.querySelectorAll("[data-rm]").forEach((el) => el.onclick = () => { stops.splice(+el.dataset.rm, 1); redo(); });
  S.querySelectorAll("[data-cal]").forEach((el) => el.onclick = () => openDates(+el.dataset.cal));
  S.querySelectorAll("[data-pf]").forEach((el) => el.onclick = () => openFilters(+el.dataset.pf + 1));
  S.querySelectorAll("[data-ffclr]").forEach((el) => el.onclick = () => { stops[+el.dataset.ffclr].ff = null; window.renderStops(); });
  S.querySelectorAll("[data-sort]").forEach((el) => el.onchange = () => { const s = stops[+el.dataset.sort]; s.sort = el.value; s.manual = false; budgetSaved = false; window.renderStops(); });
  S.querySelectorAll("[data-chg]").forEach((el) => el.onclick = () => openChange(+el.dataset.chg));
  S.querySelectorAll("[data-det]").forEach((el) => el.onclick = () => { const i = +el.dataset.det, s = stops[i], h = chosen(s), [a, b] = stopDates()[i]; if (h) g(() => openHotel(h, { ci: a, co: b, ad, chosen: true, choose: () => {} })); });
  S.querySelectorAll("[data-upd]").forEach((el) => el.onclick = async () => { budgetSaved = false; await searchStop(+el.dataset.upd); window.renderStops(); });
  {
    const at = (v) => { const k = v.indexOf("|"); return [+v.slice(0, k), v.slice(k + 1)]; };
    const pick = (i, id) => { const st = stops[i]; st.selId = id; st.manual = true; budgetSaved = false; window.renderStops(); };
    S.querySelectorAll("[data-pick1]").forEach((el) => el.onclick = () => pick(...at(el.dataset.pick1)));
    S.querySelectorAll("[data-grid]").forEach((gr) => { const i = +gr.dataset.grid, st = stops[i], [a0, b0] = dates[i]; g(() => deco(gr, st._shown || [], (h) => ({ ci: a0, co: b0, ad, chosen: h.id === st.selId, choose: () => pick(i, h.id) }))); });
    S.querySelectorAll("[data-more1]").forEach((el) => el.onclick = () => { const st = stops[+el.dataset.more1]; st.lim = (st.lim || (stops.length === 1 ? 12 : 6)) + (stops.length === 1 ? 12 : 6); window.renderStops(); });
  }
  // Barra del vuelo: «Ver presupuesto» lleva al presupuesto completo (con el detalle y «Reservar»)
  const fb = document.getElementById("flightBar");
  if (fb && !fb.querySelector(".vpres")) { const bt = document.createElement("button"); bt.type = "button"; bt.className = "vpres"; bt.textContent = L("Ver presupuesto"); bt.onclick = () => document.getElementById("sum")?.scrollIntoView({ behavior: "smooth", block: "start" }); fb.appendChild(bt); }
  $("#addStop")?.addEventListener("click", () => { stops.push({ code: null, nights: 2, list: null, selId: null, f: {} }); g(() => markDirty()); window.renderStops(); S.querySelector(`[data-city="${stops.length - 1}"]`)?.focus(); });
  $("#go2").onclick = () => searchMulti();
  const fillActs = (el) => { const i = +el.dataset.acts; if (el.dataset.done) return; el.dataset.done = 1; window.FFActs.strip(el, cityN(stops[i]), dates[i][0], dates[i][1], true, () => window.renderStops()); };
  S.querySelectorAll("[data-ao]").forEach((d) => { const i = +d.dataset.ao; if (d.open) fillActs(d.querySelector("[data-acts]")); d.ontoggle = () => { stops[i].actsOpen = d.open; if (d.open) fillActs(d.querySelector("[data-acts]")); }; });
}

// ---------- Ventana de filtros (viaje y cada ciudad) ----------
let fd = null; // borrador mientras la ventana está abierta: { tab, trip, own: [ff|null por parada] }
function dlg(id) {
  let d = document.getElementById(id);
  if (!d) { d = document.createElement("dialog"); d.id = id; d.className = "vdlg"; document.body.appendChild(d); d.addEventListener("click", (e) => { if (e.target === d) d.close(); }); }
  return d;
}
function openFilters(tab) {
  fd = { tab, trip: clone(TF), own: stops.map((s) => (s.ff ? clone(s.ff) : null)) };
  const d = dlg("vfDlg"); drawFilters(); if (!d.open) d.showModal();
  if (!mob()) { document.documentElement.classList.add("vfopen"); d.addEventListener("close", () => document.documentElement.classList.remove("vfopen"), { once: true }); }
}
// En el ordenador los filtros se aplican al momento (la ventana se queda abierta a la izquierda y los hoteles cambian a la derecha)
function liveApply() {
  TF = clone(fd.trip); stops.forEach((s, i) => { s.ff = fd.own[i] ? clone(fd.own[i]) : null; });
  budgetSaved = false; window.renderStops();
  if (stops.some((x) => x.code && !x.list && !x.loading)) g(() => searchMulti());
}
function drawFilters() {
  const d = dlg("vfDlg"), t = fd.tab, s = t ? stops[t - 1] : null, cn = s ? cityN(s) : "";
  const cur = t ? (fd.own[t - 1] || fd.trip) : fd.trip;
  const lists = t ? [s.list || []] : stops.map((x, i) => (fd.own[i] ? [] : x.list || []));
  const all = lists.flat();
  const cnt = (k, test) => all.filter((h) => pass(h, cur, k) && test(h)).length;
  const hasData = all.length > 0;
  const ck = (key, val, on, label, n) => `<label class="fo${hasData && !n && !on ? " off" : ""}"><input type="checkbox" data-k="${key}" data-v="${val}" ${on ? "checked" : ""}><span>${esc(label)}</span>${hasData ? `<small>${n}</small>` : ""}</label>`;
  const tabs = [["", L("Los del viaje"), nF(fd.trip), false], ...stops.map((x, i) => [i + 1, cityN(x) || L("Ciudad") + " " + (i + 1), fd.own[i] ? nF(fd.own[i]) : 0, !!fd.own[i]])];
  const owners = stops.map((x, i) => (fd.own[i] ? cityN(x) : null)).filter(Boolean);
  const hint = !t ? L("Valen para todas las ciudades que no tengan filtros propios.") : fd.own[t - 1] ? L("{c} tiene filtros propios. Las demás ciudades no cambian.", { c: cn }) : L("{c} usa los filtros del viaje. Si tocas uno, pasan a ser solo para {c}.", { c: cn });
  const keep = d.querySelector(".body")?.scrollTop || 0;
  d.innerHTML = `<div class="vhd"><h2>${esc(L("Filtros"))}</h2><button type="button" class="vx" data-close aria-label="${esc(L("Cerrar"))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="tabs" role="tablist">${tabs.map(([k, l, n, own], j) => `<button type="button" role="tab" aria-selected="${j === t}" data-tab="${j}">${esc(l)}${n ? `<i class="${own ? "own" : ""}">${n}</i>` : ""}</button>`).join("")}</div>
<p class="hint">${esc(hint)}</p>
<div class="body">
<div class="fg"><b>${esc(L("Nombre del hotel"))}</b><input class="fq" data-q value="${esc(cur.q)}" placeholder="${esc(L("Buscar por nombre"))}"></div>
${(() => { const ty = (window.FFTGK || []).map(([k, l]) => [k, l, cnt("types", (h) => window.FFTG(h.hotelType) === k)]).filter(([k, , n]) => n || (cur.types || []).includes(k)); return ty.length > 1 || (cur.types || []).length ? `<div class="fg"><b>${esc(L("Tipo de alojamiento"))}</b>${ty.map(([k, l, n]) => ck("types", k, (cur.types || []).includes(k), L(l), n)).join("")}</div>` : ""; })()}
<div class="fg"><b>${esc(L("Tu presupuesto (por noche)"))}</b>${PR.map(([a, b], i) => ck("price", i, cur.price.includes(i), a === 0 ? L("Menos de {b}", { b: eur(b) }) : b === Infinity ? L("Más de {a}", { a: eur(a) }) : `${eur(a)} – ${eur(b)}`, cnt("price", (h) => h.pricePerNight >= a && h.pricePerNight < b))).join("")}</div>
<div class="fg"><b>${esc(L("Estrellas"))}</b>${ST.map((n) => ck("stars", n, cur.stars.includes(n), L("{n} estrellas", { n }), cnt("stars", (h) => Math.round(h.stars || 0) === n))).join("")}</div>
<div class="fg"><b>${esc(L("Nota de los huéspedes"))}</b>${SC.map(([n, l]) => ck("score", n, cur.score === n, L(l), cnt("score", (h) => (h.score || 0) >= n))).join("")}</div>
<div class="fg"><b>${esc(L("Distancia al centro"))}</b>${KM.map((n) => ck("km", n, cur.km === n, L("Menos de {n} km", { n }), cnt("km", (h) => h.km != null && h.km < n))).join("")}</div>
<div class="fg"><b>${esc(L("Comidas y cancelación"))}</b>${ck("bf", 1, cur.bf, L("Desayuno incluido"), cnt("bf", (h) => BF.test(h.board || "")))}${ck("free", 1, cur.free, L("Cancelación gratis"), cnt("free", (h) => h.refundable === true))}</div>
<div class="fg"><b>${esc(L("Servicios"))}</b>${AM.map(([k, l]) => ck("amen", k, cur.amen.includes(k), L(l), cnt("amen", (h) => (h.amen || []).includes(k)))).join("")}</div>
</div>
<div class="ft"><span class="sm">${esc(owners.length ? L("Filtros propios en {c} · el resto, los del viaje", { c: owners.join(L(" y ")) }) : L("Todas las ciudades usan los filtros del viaje"))}</span>
<div class="r"><button type="button" class="clr" data-clear>${esc(L("Borrar"))}</button><button type="button" class="go" data-apply>${esc(L(mob() ? "Actualizar hoteles" : "Ver hoteles"))}</button></div></div>`;
  d.querySelector(".body").scrollTop = keep;
  d.querySelector(`[aria-selected=true]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  const edit = () => { if (!fd.tab) return fd.trip; const i = fd.tab - 1; if (!fd.own[i]) fd.own[i] = clone(fd.trip); return fd.own[i]; };
  d.querySelector("[data-close]").onclick = () => d.close();
  d.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => { fd.tab = +b.dataset.tab; drawFilters(); d.querySelector(".body").scrollTop = 0; });
  d.querySelector("[data-q]").onchange = (e) => { edit().q = e.target.value.trim(); drawFilters(); };
  d.querySelectorAll("[data-k]").forEach((el) => el.onchange = () => {
    const f = edit(), k = el.dataset.k, v = el.dataset.v;
    if (k === "price" || k === "stars") { const x = +v, a = f[k]; f[k] = el.checked ? [...a, x] : a.filter((y) => y !== x); }
    else if (k === "amen") f.amen = el.checked ? [...f.amen, v] : f.amen.filter((y) => y !== v);
    else if (k === "types") f.types = el.checked ? [...(f.types || []), v] : (f.types || []).filter((y) => y !== v);
    else if (k === "score" || k === "km") f[k] = el.checked ? +v : 0;
    else f[k] = el.checked;
    drawFilters();
  });
  d.querySelector("[data-clear]").onclick = () => { if (fd.tab) fd.own[fd.tab - 1] = null; else fd.trip = blank(); drawFilters(); };
  d.querySelector("[data-apply]").onclick = () => {
    const q = d.querySelector("[data-q]"); if (q && q.value.trim() !== cur.q) edit().q = q.value.trim();
    TF = fd.trip; stops.forEach((s, i) => { s.ff = fd.own[i]; });
    budgetSaved = false; d.close(); window.renderStops();
    // Si alguna ciudad aún no tiene hoteles, se buscan ya (sin pasar por «Calcular presupuesto»)
    if (stops.some((x) => x.code && !x.list && !x.loading)) g(() => searchMulti());
  };
  if (!mob() && d.open) liveApply();
}

// ---------- «Cambiar»: elegir otro hotel de la ciudad ----------
function openChange(i) {
  const d = dlg("vcDlg"), s = stops[i], cn = cityN(s), [a, b] = stopDates()[i], ad = +$("#mAdults").value;
  let lim = 20;
  const draw = () => {
    const v = visible(s), tot = (s.list || []).length;
    d.innerHTML = `<div class="vhd"><h2>${esc(L("Elige hotel en {c}", { c: cn }))}</h2><button type="button" class="vx" data-close aria-label="${esc(L("Cerrar"))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="tl"><span>${esc(L("{a} de {b} hoteles", { a: v.length, b: tot }))}</span><button type="button" class="vs-pf${s.ff ? " own" : ""}" data-pf style="flex:none">${SVG_F}${esc(L("Personalizar filtros"))}</button>
<label class="vs-sort"><span style="position:absolute;left:-9999px">${esc(L("Ordenar hoteles de {c}", { c: cn }))}</span><select data-sort>${[["price", "Más barato"], ["score", "Mejor valoración"], ["km", "Más céntrico"]].map(([k, l]) => `<option value="${k}" ${(s.sort || "price") === k ? "selected" : ""}>${esc(L(l))}</option>`).join("")}</select>${SVG_D}</label></div>
<div class="body">${v.slice(0, lim).map((h) => `<div class="opt${h.id === s.selId ? " sel" : ""}"><div class="ph" ${h.photo ? `style="background-image:url('${esc(h.photo)}')"` : ""}></div>
<div class="tx"><b>${esc(h.name)}</b><span class="vcm">${esc(metaH(h))}</span><button type="button" class="lnk" data-det="${esc(h.id)}" style="align-self:flex-start;border:0;background:none;padding:2px 0;color:#6b4fd8;font:inherit;font-size:13px;font-weight:700;cursor:pointer">${esc(L("Ver detalles"))} →</button></div>
<div class="pr"><b>${esc(eur(h.total))}</b><button type="button" data-pick="${esc(h.id)}" ${h.id === s.selId ? "disabled" : ""}>${h.id === s.selId ? "✓" : esc(L("Elegir"))}</button></div></div>`).join("")}
${v.length > lim ? `<button type="button" class="ghost" data-more style="align-self:center">+ ${v.length - lim}</button>` : ""}</div>`;
    d.querySelector("[data-close]").onclick = () => d.close();
    d.querySelector("[data-pf]").onclick = () => { d.close(); openFilters(i + 1); };
    d.querySelector("[data-sort]").onchange = (e) => { s.sort = e.target.value; lim = 20; draw(); };
    d.querySelector("[data-more]")?.addEventListener("click", () => { lim += 20; draw(); });
    d.querySelectorAll("[data-pick]").forEach((el) => el.onclick = () => { s.selId = el.dataset.pick; s.manual = true; budgetSaved = false; d.close(); window.renderStops(); });
    d.querySelectorAll("[data-det]").forEach((el) => el.onclick = () => { const h = s.list.find((x) => x.id === el.dataset.det); if (h) g(() => openHotel(h, { ci: a, co: b, ad, chosen: h.id === s.selId, choose: () => { s.selId = h.id; s.manual = true; budgetSaved = false; d.close(); window.renderStops(); } })); });
  };
  draw(); if (!d.open) d.showModal();
}

// ---------- Fechas de una parada: calendario con scroll en el móvil; en el ordenador, el selector de siempre ----------
function openDates(i) {
  const s = stops[i], [a0, b0] = stopDates()[i];
  const d = dlg("vdDlg"), first = i === 0, prev = first ? "" : cityN(stops[i - 1]);
  const minD = H.addDays(g(() => today) || new Date().toISOString().slice(0, 10), 1);
  let start = a0, n = Math.max(1, H.nightsBetween(a0, b0));
  const fmtL = (x) => new Intl.DateTimeFormat(H.I?.loc || "es-ES", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(x + "T12:00:00Z"));
  const draw = () => {
    const end = H.addDays(start, n), keep = d.querySelector(".cal")?.scrollTop;
    const months = []; { const m = new Date(start.slice(0, 7) + "-01T12:00:00Z"); for (let k = 0; k < 4; k++) months.push(new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + k, 1, 12))); }
    const day = (y, mo, dd) => `${y}-${String(mo + 1).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
    d.innerHTML = `<div class="vhd"><h2>${esc(L("Fechas en {c}", { c: cityN(s) || L("Ciudad") }))}</h2><button type="button" class="vx" data-close aria-label="${esc(L("Cerrar"))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="info">${SVG_C}<span>${esc(first ? L("El viaje empieza el {d}. Toca otro día para cambiarlo.", { d: fmtL(start) }) : L("Llegas el {d}, al salir de {p}. Solo eliges cuántas noches.", { d: fmtL(start), p: prev }))}</span></div>
<div class="step"><button type="button" data-n="-1" aria-label="${esc(L("Una noche menos"))}" ${n <= 1 ? "disabled" : ""}>−</button><div><b>${n}</b><span>${esc(L(n === 1 ? "noche" : "noches"))}</span></div><button type="button" class="p" data-n="1" aria-label="${esc(L("Una noche más"))}" ${n >= 30 ? "disabled" : ""}>+</button></div>
<div class="wk">${(col === -1 ? "LMXJVSD" : col === 2 ? "MDMDFSS" : "MTWTFSS").split("").map((x) => `<span>${x}</span>`).join("")}</div>
<div class="cal">${months.map((m) => { const y = m.getUTCFullYear(), mo = m.getUTCMonth(), off = (m.getUTCDay() + 6) % 7, dn = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
  let cells = "<div class=\"d\"></div>".repeat(off);
  for (let k = 1; k <= dn; k++) { const x = day(y, mo, k), dis = x < minD || (!first && x <= start); const cls = [x === start ? "s" : "", x === end ? "e" : "", x > start && x < end ? "in" : ""].filter(Boolean).join(" ");
    cells += `<div class="d ${cls}"><button type="button" data-day="${x}" ${dis && x !== start ? "disabled" : ""}>${k}</button></div>`; }
  return `<div class="mo"><b>${esc(((t) => t.charAt(0).toUpperCase() + t.slice(1))(new Intl.DateTimeFormat(H.I?.loc || "es-ES", { month: "long", year: "numeric", timeZone: "UTC" }).format(m)))}</b><div class="gr">${cells}</div></div>`; }).join("")}</div>
<div class="ft"><div><span>${esc(L("Sales el"))}</span><br><b>${esc(fmtL(end))}</b></div><button type="button" data-ok>${esc(L("Listo"))}</button></div>`;
    if (keep != null) d.querySelector(".cal").scrollTop = keep;
    d.querySelector("[data-close]").onclick = () => d.close();
    d.querySelectorAll("[data-n]").forEach((b) => b.onclick = () => { n = Math.min(30, Math.max(1, n + +b.dataset.n)); draw(); });
    d.querySelectorAll("[data-day]").forEach((b) => b.onclick = () => {
      const x = b.dataset.day;
      if (x > start) { n = Math.min(30, H.nightsBetween(start, x)); }
      else if (first && x >= minD) { start = x; }
      draw();
    });
    d.querySelector("[data-ok]").onclick = () => {
      if (first && start !== a0) { const ms = $("#mStart"); if (ms) { ms.value = start; ms.dispatchEvent(new Event("change")); } g(() => window.FFCal.paint()); }
      s.ci = null; s.co = null; s.nights = n;
      g(() => markDirty()); d.close(); window.renderStops();
    };
  };
  draw(); if (!d.open) d.showModal();
}

// ---------- «Personas»: adultos, niños (con edades) y habitaciones en un solo campo con + y − ----------
const PX = { es: ["Personas", "Adultos", "Niños", "Habitaciones", "Desde 18 años", "De 0 a 17 años", "Edad del niño {n}", "Listo", "hab.", "{n} años", "Menos de 1 año", "1 año", "El hotel necesita la edad para darte el precio."],
  en: ["Guests", "Adults", "Children", "Rooms", "18 or older", "Ages 0 to 17", "Age of child {n}", "Done", "rm.", "{n} years", "Under 1", "1 year", "The hotel needs each age to quote the price."],
  fr: ["Voyageurs", "Adultes", "Enfants", "Chambres", "18 ans et plus", "De 0 à 17 ans", "Âge de l'enfant {n}", "OK", "ch.", "{n} ans", "Moins d'1 an", "1 an", "L'hôtel a besoin de l'âge pour le prix."],
  de: ["Personen", "Erwachsene", "Kinder", "Zimmer", "Ab 18 Jahren", "0 bis 17 Jahre", "Alter von Kind {n}", "Fertig", "Zi.", "{n} Jahre", "Unter 1", "1 Jahr", "Das Hotel braucht das Alter für den Preis."],
  pt: ["Pessoas", "Adultos", "Crianças", "Quartos", "18 anos ou mais", "Dos 0 aos 17 anos", "Idade da criança {n}", "Pronto", "qt.", "{n} anos", "Menos de 1 ano", "1 ano", "O hotel precisa da idade para o preço."] };
const PL = PX[(window.FFI18N?.lang) || "es"] || PX.es;
const pxCss = document.createElement("style");
pxCss.textContent = `.pxh{display:none!important}
.ppl{cursor:pointer;text-align:left;font:inherit;background:#fff}.ppl b{display:block;font-size:17px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:30px;line-height:30px}
#vpDlg{width:min(440px,100vw);max-width:100vw;border-radius:26px;display:none;flex-direction:column;max-height:100dvh}#vpDlg[open]{display:flex}
#vpDlg .bd{padding:4px 20px 8px;overflow:auto;display:flex;flex-direction:column}
#vpDlg .rw{display:flex;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid var(--line)}#vpDlg .rw:last-child{border-bottom:0}
#vpDlg .rw div{flex:1;display:flex;flex-direction:column;gap:2px}#vpDlg .rw div b{font-size:17px}#vpDlg .rw div span{font-size:13px;color:var(--muted)}
#vpDlg .rw button{width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line);background:#fff;font:inherit;font-size:22px;font-weight:700;color:var(--ink);cursor:pointer;line-height:1}
#vpDlg .rw button:disabled{opacity:.3;cursor:default}#vpDlg .rw output{min-width:24px;text-align:center;font-size:18px;font-weight:800}
#vpDlg .ag{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 0 12px}#vpDlg .ag label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted)}
#vpDlg .ag select{border:1.5px solid var(--line);border-radius:12px;padding:9px 10px;font:inherit;font-size:15px;font-weight:700;color:var(--ink);background:#fff}
#vpDlg .ag p{grid-column:1/-1;margin:0;font-size:12.5px;color:var(--muted)}
#vpDlg .ft{border-top:1px solid var(--line);padding:14px 20px 18px;display:flex}
#vpDlg .ft button{flex:1;border:0;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);color:#fff;font:inherit;font-weight:800;font-size:16px;min-height:52px;cursor:pointer}
@media(max-width:760px){#vpDlg{width:100vw;margin:auto 0 0;border-radius:26px 26px 0 0}
#oneForm>.ppl{grid-column:span 3!important}#oneForm>.dsel{grid-column:span 3!important}#multiHead>*{grid-column:span 3!important}
#oneForm .ppl b,#multiHead .ppl b{font-size:15px!important;min-height:24px;line-height:24px}}`;
pxCss.textContent += `
@media(max-width:760px){input,select,textarea{font-size:16px!important}
.hres .card>.row:first-child{display:grid!important;grid-template-columns:auto auto 1fr;align-items:center;gap:8px}.hres .card>.row:first-child>div:first-child{grid-column:1/-1}
.hres .vseg{display:none!important}
.hres .hfbtn,.hres .hmapbtn{width:46px;height:46px;min-height:0!important;padding:0!important;border-radius:50%!important;display:flex!important;align-items:center;justify-content:center;font-size:0!important;position:relative}
.hres .hfbtn svg,.hres .hmapbtn svg{width:20px;height:20px}.hres #hFilN{position:absolute;top:-4px;right:-4px;font-size:11px;font-weight:800;background:#6b4fd8;color:#fff;border-radius:999px;min-width:18px;height:18px;display:grid;place-items:center;padding:0 4px}.hres #hFilN:empty{display:none}
.hres label.f:has(#hSort){display:none!important}.hres .ffsort{grid-column:3}
#hDlg{width:100vw!important;max-width:100vw!important;height:100dvh;max-height:100dvh!important;margin:0;border-radius:0!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.vs-acts .ah h3{display:none}#hDlg .hd-price{flex:1 1 100%!important}#hDlg .hd-x{position:sticky!important;top:12px;right:auto;align-self:flex-end;margin:12px 12px -56px 0;box-shadow:0 4px 14px rgb(11 20 64 / .18)}}
html:has(dialog[open]){overflow:hidden}
.hpick{border:0;border-radius:999px;background:#0B1440;color:#fff;font:inherit;font-weight:800;font-size:15px;min-height:46px;padding:0 18px;cursor:pointer;width:100%}.hpick[disabled]{background:#16805A;cursor:default}
.hcard.hsel{outline:2px solid #D45BF0;outline-offset:-2px}
#flightBar .ftot1{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;border-top:1px solid rgb(255 255 255 / .15);padding-top:12px}
#flightBar .ftot1 .l{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin-right:auto}#flightBar .ftot1 .l span{opacity:.8}#flightBar .ftot1 .l b{font-size:24px}#flightBar .ftot1 .l small{opacity:.75}#flightBar .ftot1 .l .h{flex-basis:100%}
#vbDlg{width:min(520px,100vw);max-width:100vw;border-radius:26px;display:none;flex-direction:column;max-height:92vh}#vbDlg[open]{display:flex}
#vbDlg .bd{padding:4px 20px 22px;overflow:auto;display:flex;flex-direction:column;gap:12px}
#vbDlg .it{display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-bottom:1px solid var(--line)}#vbDlg .it div{flex:1;display:flex;flex-direction:column;gap:2px}#vbDlg .it small{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}#vbDlg .it span{font-size:13px;color:var(--muted)}#vbDlg .it .p{font-size:18px}
#vbDlg .ln{font-weight:700;color:#6b4fd8;text-decoration:none;font-size:14px}#vbDlg .bk{justify-content:center}
#vbDlg .tt{display:flex;justify-content:space-between;align-items:baseline;padding-top:6px}#vbDlg .tt b{font-size:30px}#vbDlg .pp{color:var(--muted)}
@media(max-width:760px){#vbDlg{width:100vw;margin:auto 0 0;border-radius:26px 26px 0 0}}

@media(min-width:761px){#vfDlg{margin:0;position:fixed;left:0;top:0;height:100vh;max-height:100vh;width:400px;border-radius:0 26px 26px 0;box-shadow:12px 0 40px rgb(11 20 64 / .18)}#vfDlg::backdrop{background:transparent}
html.vfopen body{padding-left:400px;transition:padding .2s}html.vfopen{overflow:auto!important}}

.vl-n{font-size:13px;color:var(--muted)}.vl{display:flex;flex-direction:column;gap:10px}
.vl-o{display:flex;gap:12px;align-items:center;border:1.5px solid var(--line);border-radius:18px;padding:10px;background:#fff}.vl-o.sel{border-color:#D45BF0;background:#FBF8FF}
.vl-o .ph{flex:none;width:72px;height:72px;border-radius:14px;background:#E6E1FF center/cover no-repeat;border:0;padding:0;cursor:pointer}
.vl-o .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.vl-o .nm{font:inherit;font-size:15px;font-weight:700;color:var(--ink);text-align:left;border:0;background:none;padding:0;cursor:pointer;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.vl-o .mt{font-size:12.5px;color:var(--muted)}.vl-o .dl{align-self:flex-start;border:0;background:none;padding:2px 0;color:#6b4fd8;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
.vl-o .pr{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}.vl-o .pr b{font-size:17px}
.vl-o .pr button{border:0;border-radius:999px;background:var(--ink);color:#fff;font:inherit;font-weight:700;font-size:14px;min-height:40px;padding:0 16px;cursor:pointer}.vl-o .pr button[disabled]{background:#16805A;cursor:default}
.vl-more{align-self:center}.vgrid .hbook[disabled]{background:#16805A;border-color:#16805A;color:#fff;cursor:default}.vgrid .hbook:not([disabled]){background:#0B1440;color:#fff}.vgrid .hcard.sel{outline:2px solid #D45BF0;outline-offset:-2px}
#flightBar .vpres{border:0!important;background:#fff!important;color:#0B1440!important;font-weight:800!important;border-radius:999px;padding:10px 18px!important}
#hFl{display:none!important}
.hres .hfbtn,.hres .hmapbtn{line-height:0!important}.hres .hfbtn svg,.hres .hmapbtn svg{display:block;margin:0!important}.hres .hfbtn .t{display:none}
.hres .hmapbtn{gap:0!important}
.ffsort{position:relative;justify-self:end}.ffsort>button{display:flex;align-items:center;gap:8px;min-height:46px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font:inherit;font-size:15px;font-weight:700;color:var(--ink);cursor:pointer}
.ffsort ul{position:absolute;right:0;top:calc(100% + 6px);z-index:30;list-style:none;margin:0;padding:6px;background:#fff;border-radius:18px;box-shadow:0 18px 50px rgb(11 20 64 / .2);border:1px solid #ece9fb;min-width:210px}
.ffsort li button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;border:0;background:none;font:inherit;font-size:15px;font-weight:600;color:var(--ink);padding:12px 12px;border-radius:12px;cursor:pointer}.ffsort li button[aria-checked=true]{background:#F1EFFF;color:#6b4fd8;font-weight:800}

`;
document.head.appendChild(pxCss);
const FIL_IC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
const SORT_L = { es: "Ordenar por…", en: "Sort by…", fr: "Trier par…", de: "Sortieren…", pt: "Ordenar por…" }[(window.FFI18N?.lang) || "es"] || "Ordenar por…";
function resBar() {
  const b = document.getElementById("hFilBtn");
  if (b && !b.dataset.ic) { const n = b.querySelector("#hFilN"); b.dataset.ic = "1"; b.setAttribute("aria-label", b.textContent.replace("☰", "").trim()); b.innerHTML = FIL_IC + `<span class="t">${esc(b.getAttribute("aria-label"))}</span>`; if (n) b.appendChild(n); }
  const fn = document.getElementById("hFilN"); if (fn && /^\(\d+\)$/.test(fn.textContent)) fn.textContent = fn.textContent.slice(1, -1);
  const m = document.querySelector(".hres .hmapbtn"); if (m && !m.getAttribute("aria-label")) m.setAttribute("aria-label", m.textContent.trim());
  const so = document.getElementById("hSort"), lab = so?.closest("label");
  if (so && lab && !lab.dataset.dd && mob()) {
    lab.dataset.dd = "1"; lab.style.display = "none";
    const w = document.createElement("div"); w.className = "ffsort";
    const draw = (open) => { w.innerHTML = `<button type="button" aria-expanded="${open}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></svg>${esc(SORT_L)}</button>${open ? `<ul role="menu">${[...so.options].map((o) => `<li><button type="button" role="menuitemradio" aria-checked="${o.value === so.value}" data-v="${esc(o.value)}">${o.value === so.value ? "✓ " : ""}${esc(o.textContent)}</button></li>`).join("")}</ul>` : ""}`;
      w.firstChild.onclick = (e) => { e.stopPropagation(); draw(!open); };
      w.querySelectorAll("[data-v]").forEach((b) => b.onclick = () => { so.value = b.dataset.v; so.dispatchEvent(new Event("change", { bubbles: true })); draw(false); }); };
    draw(false); lab.after(w);
    document.addEventListener("click", (e) => { if (w.isConnected && !w.contains(e.target) && w.querySelector("ul")) draw(false); });
  }
}
const o1 = document.getElementById("out1"); if (o1) new MutationObserver(resBar).observe(o1, { childList: true, subtree: true });
const ageTxt = (y) => y === 0 ? PL[10] : y === 1 ? PL[11] : PL[9].replace("{n}", y);
function peopleField(adSel, rmId, kdId) {
  const ad = document.getElementById(adSel), rm = document.getElementById(rmId), kd = document.getElementById(kdId);
  if (!ad || !rm || !kd || ad.dataset.ppl) return !!ad?.dataset.ppl;
  ad.dataset.ppl = "1";
  const labs = [ad, rm, kd].map((x) => x.closest("label"));
  labs.forEach((l) => l.classList.add("pxh"));
  document.getElementById(kdId + "Ages")?.classList.add("pxh");
  const b = document.createElement("button"); b.type = "button"; b.className = "f ppl";
  labs[0].before(b);
  const paint = () => { const a = +ad.value, k = +kd.value, r = +rm.value;
    b.innerHTML = `${esc(PL[0])}<b>${esc(L(a === 1 ? "1 adulto" : "{n} adultos", { n: a }))}${k ? ` · ${esc(L(k === 1 ? "1 niño" : "{n} niños", { n: k }))}` : ""}${r > 1 ? ` · ${r} ${esc(PL[8])}` : ""}</b>`; };
  [ad, rm, kd].forEach((x) => x.addEventListener("change", () => setTimeout(paint, 0)));
  paint();
  b.onclick = () => {
    const ages = () => [...document.querySelectorAll(`#${kdId}Ages [data-kid]`)].map((x) => +x.value);
    const st = { a: +ad.value, r: +rm.value, k: ages() };
    const d = dlg("vpDlg");
    const draw = () => {
      const maxA = Math.min(40, st.r * 4), minA = st.r;
      const row = (key, t, sub, v, min, max) => `<div class="rw"><div><b>${esc(t)}</b><span>${esc(sub)}</span></div><button type="button" data-k="${key}" data-d="-1" ${v <= min ? "disabled" : ""} aria-label="−">−</button><output>${v}</output><button type="button" data-k="${key}" data-d="1" ${v >= max ? "disabled" : ""} aria-label="+">+</button></div>`;
      d.innerHTML = `<div class="vhd"><h2>${esc(PL[0])}</h2><button type="button" class="vx" data-close aria-label="${esc(L("Cerrar"))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="bd">${row("a", PL[1], PL[4], st.a, minA, maxA)}${row("k", PL[2], PL[5], st.k.length, 0, 6)}${st.k.length ? `<div class="ag">${st.k.map((y, i) => `<label>${esc(PL[6].replace("{n}", i + 1))}<select data-age="${i}">${Array.from({ length: 18 }, (_, n) => `<option value="${n}" ${n === y ? "selected" : ""}>${esc(ageTxt(n))}</option>`).join("")}</select></label>`).join("")}<p>${esc(PL[12])}</p></div>` : ""}${row("r", PL[3], "", st.r, 1, 10)}</div>
<div class="ft"><button type="button" data-ok>${esc(PL[7])}</button></div>`;
      d.querySelector("[data-close]").onclick = () => d.close();
      d.querySelectorAll("[data-d]").forEach((x) => x.onclick = () => { const k = x.dataset.k, dd = +x.dataset.d;
        if (k === "a") st.a += dd; else if (k === "r") { st.r += dd; st.a = Math.max(st.r, Math.min(st.r * 4, st.a)); } else if (dd > 0) st.k.push(8); else st.k.pop();
        draw(); });
      d.querySelectorAll("[data-age]").forEach((x) => x.onchange = () => { st.k[+x.dataset.age] = +x.value; });
      d.querySelector("[data-ok]").onclick = () => {
        d.close();
        if (+rm.value !== st.r) { rm.value = st.r; rm.dispatchEvent(new Event("change")); }
        ad.value = st.a; ad.dispatchEvent(new Event("change"));
        kd.value = st.k.length; kd.dispatchEvent(new Event("change"));
        st.k.forEach((y, i) => { const s = document.querySelector(`#${kdId}Ages [data-kid="${i}"]`); if (s && +s.value !== y) { s.value = y; s.dispatchEvent(new Event("change")); } });
        paint();
      };
    };
    draw(); d.showModal();
  };
  return true;
}
const pplInit = () => peopleField("adults", "rooms", "kids") & peopleField("mAdults", "mRooms", "mKids");
if (!pplInit()) { let n = 0; const t = setInterval(() => { if (pplInit() || ++n > 40) clearInterval(t); }, 250); }

// (el calendario grande ya va con scroll en el móvil: hoteles-plus.js)

// ---------- «Empieza el» en varias ciudades: misma ventana que las fechas de cada ciudad (sin fechas flexibles) ----------
document.addEventListener("click", (e) => {
  if (!e.target.closest?.("#dStart") || g(() => mode) !== "multi" || !stops.length) return;
  e.preventDefault(); e.stopImmediatePropagation(); openDates(0);
}, true);

// ---------- Una ciudad con vuelo (desde los resultados de vuelos): «Elegir» en cada hotel y presupuesto arriba ----------
const OF = { sel: null, list: [], ctx: null };
const ofHotel = () => { const one1 = g(() => one); const l = one1?.list || []; return l.find((h) => h.id === OF.sel) || null; };
function ofPaint() {
  const fl = window.FFFlight?.get(), fb = document.getElementById("flightBar"), one1 = g(() => one);
  if (!fl || !fb || g(() => mode) !== "one" || !one1?.list?.length) { fb?.querySelector(".ftot1")?.remove(); return; }
  if (!ofHotel()) OF.sel = [...one1.list].sort((a, b) => a.total - b.total)[0]?.id ?? null;
  const h = ofHotel(), ad = one1.ad || +$("#adults").value || 1, people = ad + (window.FFKids?.ages().length || 0), tot = +fl.price + (h?.total || 0);
  let t = fb.querySelector(".ftot1");
  if (!t) { t = document.createElement("div"); t.className = "ftot1"; fb.appendChild(t); }
  t.innerHTML = `<div class="l"><span>${esc(L("Viaje completo"))}</span><b>${esc(eur(tot))}</b>${people > 1 ? `<small>${esc(L("{p} por persona", { p: eur(tot / people) }))}</small>` : ""}<small class="h">${h ? esc(L("Vuelo + {h}", { h: h.name })) : ""}</small></div><button type="button" class="vpres">${esc(L("Ver presupuesto"))}</button>`;
  t.querySelector(".vpres").onclick = ofBudget;
  document.querySelectorAll("#hList .hcard").forEach((c) => {
    const b = c.querySelector(".hpick"); if (!b) return; const on = b.dataset.id === OF.sel;
    b.disabled = on; b.textContent = on ? "✓ " + L("Elegido") : L("Elegir"); c.classList.toggle("hsel", on);
  });
}
function ofBudget() {
  const fl = window.FFFlight?.get(), h = ofHotel(), one1 = g(() => one); if (!fl || !h || !one1) return;
  const ad = one1.ad || 1, people = ad + (window.FFKids?.ages().length || 0), n = H.nightsBetween(one1.ci, one1.co), tot = +fl.price + h.total;
  const d = dlg("vbDlg");
  d.innerHTML = `<div class="vhd"><h2>${esc(L("Presupuesto del viaje"))}</h2><button type="button" class="vx" data-close aria-label="${esc(L("Cerrar"))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="bd"><div class="it"><div><small>${esc(L("Vuelos"))}</small><b>${esc(fl.label || "")}</b><span>${esc([fl.dates, fl.nums].filter(Boolean).join(" · "))}</span></div><b class="p">${esc(eur(fl.price))}</b></div>
${(fl.links || []).map((x) => `<a class="ln" href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t || L("Ver vuelos"))} ↗</a>`).join("")}
<div class="it"><div><small>${esc(L("Hotel"))}</small><b>${esc(h.name)}</b><span>${esc(H.fmtDay(one1.ci))} – ${esc(H.fmtDay(one1.co))} · ${esc(nn(n))}</span></div><b class="p">${esc(eur(h.total))}</b></div>
<button type="button" class="ghost bk" data-book>${esc(L("Reservar el hotel"))} ↗</button>
<div class="tt"><span>${esc(L("Viaje completo"))}</span><b>${esc(eur(tot))}</b></div>${people > 1 ? `<small class="pp">${esc(L("{p} por persona", { p: eur(tot / people) }))}</small>` : ""}</div>`;
  d.querySelector("[data-close]").onclick = () => d.close();
  d.querySelector("[data-book]").onclick = () => g(() => H.book(h, one1.ci, one1.co, ad));
  d.showModal();
}
if (typeof deco === "function") {
  const od = deco;
  deco = function (root, items, ctx) {
    const r = od.apply(this, arguments);
    try {
      if (window.FFFlight?.get() && g(() => mode) === "one" && root?.closest?.("#hList")) {
        root.querySelectorAll(".hcard").forEach((c, k) => {
          const h = items[k]; if (!h || c.querySelector(".hpick")) return;
          const b = document.createElement("button"); b.type = "button"; b.className = "hpick"; b.dataset.id = h.id;
          b.onclick = () => { OF.sel = h.id; ofPaint(); };
          (c.querySelector(".hbook") || c.querySelector(".hbody"))?.before(b);
        });
        ofPaint();
      }
    } catch {}
    return r;
  };
}
window.addEventListener("ff-flight", () => setTimeout(ofPaint, 0));

// ---------- Arranque ----------
neutral();
window.renderStops = newRender;
const sync = () => { tripBtn(); };
// Al cambiar entre «Una ciudad» y «Varias ciudades» se conservan la ciudad y las fechas
const carry = (to) => {
  const inp = $("#in"), out = $("#out"), ms = $("#mStart"), city = $("#city");
  if (to === "multi") {
    const c = H.cityByName(city?.value || "");
    if (inp?.value && ms) { ms.value = inp.value; ms.dispatchEvent(new Event("change")); }
    if (c && stops.length && !stops.some((x) => x.code)) { stops[0].code = c.c; stops[0].list = null; stops[0].selId = null; }
    if (stops[0] && inp?.value && out?.value && (!stops[0].code || stops[0].code === c?.c)) { stops[0].nights = Math.max(1, H.nightsBetween(inp.value, out.value)); stops[0].ci = null; stops[0].co = null; }
  } else if (stops[0]?.code && city) {
    const d0 = g(() => stopDates()[0]);
    city.value = cityN(stops[0]); city.dispatchEvent(new Event("change"));
    if (d0 && inp && out) { inp.value = d0[0]; out.value = d0[1]; inp.dispatchEvent(new Event("change")); out.dispatchEvent(new Event("change")); }
  }
  g(() => window.FFCal.paint());
};
document.getElementById("tMulti")?.addEventListener("click", () => carry("multi"), true);
document.getElementById("tOne")?.addEventListener("click", () => carry("one"), true);
for (const id of ["tOne", "tMulti"]) document.getElementById(id)?.addEventListener("click", () => setTimeout(() => { neutral(); sync(); if (g(() => mode) === "multi") window.renderStops(); }, 0));
if (g(() => mode) === "multi") newRender(); else sync();
})(0);
