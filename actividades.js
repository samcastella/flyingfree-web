// FlyingFree · Actividades (Viator): página «Actividades» y bloque «Qué hacer en…» dentro de Hoteles
(function () {
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const H = window.FFHotels;
const I = window.FFI18N || H?.I || { lang: "es", loc: "es-ES" };
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = (n) => new Intl.NumberFormat(I.loc || "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.round(n));
const L = {
"Palabra clave": ["Keyword", "Mot-clé", "Stichwort", "Palavra-chave"],
"kayak, cocina, Coliseo…": ["kayak, cooking, Colosseum…", "kayak, cuisine, Colisée…", "Kajak, Kochen, Kolosseum…", "caiaque, cozinha, Coliseu…"],
"Qué te apetece": ["What do you fancy?", "Qu’est-ce qui vous tente ?", "Worauf hast du Lust?", "O que lhe apetece"],
"Más filtros": ["More filters", "Plus de filtres", "Weitere Filter", "Mais filtros"],
"Filtrar por": ["Filter by", "Filtrer par", "Filtern nach", "Filtrar por"],
"Opciones": ["Options", "Options", "Optionen", "Opções"],
"Cancelación gratis": ["Free cancellation", "Annulation gratuite", "Kostenlose Stornierung", "Cancelamento grátis"],
"Ver actividades": ["Show activities", "Voir les activités", "Aktivitäten anzeigen", "Ver atividades"],
"☰ Filtros": ["☰ Filters", "☰ Filtres", "☰ Filter", "☰ Filtros"],
"Cerrar": ["Close", "Fermer", "Schließen", "Fechar"],
"Las mejores primero. Hay más de {n}: afina con los filtros.": ["Best first. There are more than {n}: narrow them down with the filters.", "Les meilleures d’abord. Il y en a plus de {n} : affinez avec les filtres.", "Die besten zuerst. Es gibt mehr als {n}: grenze sie mit den Filtern ein.", "As melhores primeiro. Há mais de {n}: afine com os filtros."],
"Duración": ["Duration", "Durée", "Dauer", "Duração"],
"Precio por persona": ["Price per person", "Prix par personne", "Preis pro Person", "Preço por pessoa"],
"Valoración": ["Rating", "Note", "Bewertung", "Avaliação"],
"Sin colas": ["Skip the line", "Coupe-file", "Ohne Anstehen", "Sem filas"],
"Tour privado": ["Private tour", "Visite privée", "Private Tour", "Tour privado"],
"Con oferta": ["On offer", "En promotion", "Im Angebot", "Em promoção"],
"Quitar filtros": ["Clear filters", "Effacer les filtres", "Filter löschen", "Limpar filtros"],
"Todas": ["All", "Toutes", "Alle", "Todas"],
"Visitas y tours": ["Tours & sightseeing", "Visites et circuits", "Touren & Besichtigungen", "Visitas e tours"],
"Excursiones de un día": ["Day trips", "Excursions d’une journée", "Tagesausflüge", "Excursões de um dia"],
"Comida y bebida": ["Food & drink", "Gastronomie", "Essen & Trinken", "Comida e bebida"],
"Aire libre y naturaleza": ["Outdoors & nature", "Plein air et nature", "Natur & Outdoor", "Ar livre e natureza"],
"Barcos y agua": ["Boats & water", "Bateaux et eau", "Boote & Wasser", "Barcos e água"],
"Entradas y museos": ["Tickets & museums", "Billets et musées", "Tickets & Museen", "Bilhetes e museus"],
"Arte y espectáculos": ["Art & shows", "Art et spectacles", "Kunst & Shows", "Arte e espetáculos"],
"Clases y talleres": ["Classes & workshops", "Cours et ateliers", "Kurse & Workshops", "Aulas e workshops"],
"Con niños": ["With kids", "Avec des enfants", "Mit Kindern", "Com crianças"],
"Cualquiera": ["Any", "Peu importe", "Egal", "Qualquer"],
"Menos de 1 h": ["Under 1 h", "Moins d’1 h", "Unter 1 Std.", "Menos de 1 h"],
"1 a 4 h": ["1 to 4 h", "1 à 4 h", "1 bis 4 Std.", "1 a 4 h"],
"Medio día o día entero": ["Half or full day", "Demi-journée ou journée", "Halber oder ganzer Tag", "Meio dia ou dia inteiro"],
"Varios días": ["Several days", "Plusieurs jours", "Mehrere Tage", "Vários dias"],
"Hasta 25 €": ["Up to €25", "Jusqu’à 25 €", "Bis 25 €", "Até 25 €"],
"Hasta 50 €": ["Up to €50", "Jusqu’à 50 €", "Bis 50 €", "Até 50 €"],
"Hasta 100 €": ["Up to €100", "Jusqu’à 100 €", "Bis 100 €", "Até 100 €"],
"Más de 100 €": ["Over €100", "Plus de 100 €", "Über 100 €", "Mais de 100 €"],
"4★ o más": ["4★ & up", "4★ et plus", "Ab 4★", "4★ ou mais"],
"4,5★ o más": ["4.5★ & up", "4,5★ et plus", "Ab 4,5★", "4,5★ ou mais"],
"Las mejores primero. Hay más de {n}: afina con «Qué te apetece» o «Más filtros».": ["Best first. There are over {n}: narrow down with “What do you fancy?” or “More filters”.", "Les meilleures d’abord. Il y en a plus de {n} : affinez avec « Qu’est-ce qui vous tente ? » ou « Plus de filtres ».", "Die besten zuerst. Es gibt über {n}: grenze mit „Worauf hast du Lust?“ oder „Weitere Filter“ ein.", "As melhores primeiro. Há mais de {n}: afine com «O que lhe apetece» ou «Mais filtros»."],
"Actividades": ["Activities", "Activités", "Aktivitäten", "Atividades"],
"Qué hacer en tu destino": ["Things to do at your destination", "Que faire à destination", "Was du an deinem Ziel unternehmen kannst", "O que fazer no seu destino"],
"Excursiones, entradas y tours en cualquier ciudad del mundo, con opiniones reales y, casi siempre, cancelación gratis.": ["Day trips, tickets and tours in any city in the world, with real reviews and, almost always, free cancellation.", "Excursions, billets et visites dans n’importe quelle ville du monde, avec de vrais avis et, presque toujours, l’annulation gratuite.", "Ausflüge, Tickets und Touren in jeder Stadt der Welt, mit echten Bewertungen und fast immer kostenloser Stornierung.", "Excursões, bilhetes e tours em qualquer cidade do mundo, com opiniões reais e, quase sempre, cancelamento grátis."],
"Destino": ["Destination", "Destination", "Reiseziel", "Destino"],
"Desde el": ["From", "Du", "Ab dem", "De"],
"Hasta el": ["Until", "Au", "Bis zum", "Até"],
"Ordenar por": ["Sort by", "Trier par", "Sortieren nach", "Ordenar por"],
"Recomendadas": ["Recommended", "Recommandées", "Empfohlen", "Recomendadas"],
"Mejor valoradas": ["Top rated", "Mieux notées", "Bestbewertet", "Mais bem avaliadas"],
"Más baratas": ["Cheapest", "Moins chères", "Günstigste", "Mais baratas"],
"Solo con cancelación gratis": ["Free cancellation only", "Annulation gratuite uniquement", "Nur mit kostenloser Stornierung", "Só com cancelamento grátis"],
"BUSCAR ACTIVIDADES →": ["SEARCH ACTIVITIES →", "CHERCHER DES ACTIVITÉS →", "AKTIVITÄTEN SUCHEN →", "PROCURAR ATIVIDADES →"],
"Escribe una ciudad": ["Type a city", "Saisissez une ville", "Gib eine Stadt ein", "Escreva uma cidade"],
"Buscando actividades en {c}…": ["Searching activities in {c}…", "Recherche d’activités à {c}…", "Suche Aktivitäten in {c}…", "A procurar atividades em {c}…"],
"Qué hacer en {c}": ["Things to do in {c}", "Que faire à {c}", "Was man in {c} unternehmen kann", "O que fazer em {c}"],
"{n} actividades": ["{n} activities", "{n} activités", "{n} Aktivitäten", "{n} atividades"],
"No encontramos ese destino. Prueba con el nombre de la ciudad.": ["We couldn’t find that destination. Try the city name.", "Destination introuvable. Essayez le nom de la ville.", "Ziel nicht gefunden. Versuch es mit dem Stadtnamen.", "Não encontrámos esse destino. Tente o nome da cidade."],
"No hay actividades con estos filtros.": ["No activities match these filters.", "Aucune activité ne correspond à ces filtres.", "Keine Aktivitäten mit diesen Filtern.", "Não há atividades com estes filtros."],
"Ver más actividades": ["See more activities", "Voir plus d’activités", "Mehr Aktivitäten", "Ver mais atividades"],
"desde": ["from", "dès", "ab", "desde"],
"por persona": ["per person", "par personne", "pro Person", "por pessoa"],
"Cancelación gratis": ["Free cancellation", "Annulation gratuite", "Kostenlose Stornierung", "Cancelamento grátis"],
"Privado": ["Private", "Privé", "Privat", "Privado"],
"Se agota pronto": ["Likely to sell out", "Bientôt complet", "Bald ausverkauft", "Esgota depressa"],
"{n} opiniones": ["{n} reviews", "{n} avis", "{n} Bewertungen", "{n} opiniões"],
"Ver y reservar →": ["View and book →", "Voir et réserver →", "Ansehen und buchen →", "Ver e reservar →"],
"Añadir al viaje": ["Add to trip", "Ajouter au voyage", "Zur Reise hinzufügen", "Adicionar à viagem"],
"✓ En el viaje": ["✓ In your trip", "✓ Dans le voyage", "✓ In der Reise", "✓ Na viagem"],
"Ver todas las de {c} →": ["See all in {c} →", "Tout voir à {c} →", "Alle in {c} ansehen →", "Ver todas em {c} →"],
"Actividades del viaje": ["Trip activities", "Activités du voyage", "Aktivitäten der Reise", "Atividades da viagem"],
"Las reservas las gestiona Viator, con su cancelación y atención al cliente. Si reservas desde aquí, FlyingFree puede recibir una comisión sin que pagues más.": ["Bookings are handled by Viator, with its own cancellation policy and customer service. If you book from here, FlyingFree may earn a commission at no extra cost to you.", "Les réservations sont gérées par Viator, avec ses conditions d’annulation et son service client. Si vous réservez ici, FlyingFree peut toucher une commission sans surcoût pour vous.", "Buchungen werden von Viator abgewickelt, mit eigenen Stornobedingungen und Kundenservice. Wenn du hier buchst, kann FlyingFree eine Provision erhalten – ohne Mehrkosten für dich.", "As reservas são geridas pela Viator, com o seu cancelamento e apoio ao cliente. Se reservar a partir daqui, a FlyingFree pode receber uma comissão sem que pague mais."],
"Vista previa: aquí no se puede conectar con el servidor, así que las actividades son de ejemplo. En la web publicada son reales.": ["Preview: the server can’t be reached here, so these activities are examples. They’re real on the live site.", "Aperçu : le serveur n’est pas accessible ici, ces activités sont des exemples. Elles sont réelles sur le site publié.", "Vorschau: Der Server ist hier nicht erreichbar, daher sind die Aktivitäten Beispiele. Auf der Live-Seite sind sie echt.", "Pré-visualização: aqui não é possível ligar ao servidor, por isso as atividades são de exemplo. Na web publicada são reais."],
"No se pudieron cargar las actividades. Inténtalo de nuevo.": ["Couldn’t load activities. Please try again.", "Impossible de charger les activités. Réessayez.", "Aktivitäten konnten nicht geladen werden. Bitte erneut versuchen.", "Não foi possível carregar as atividades. Tente de novo."],
"Precio desde, por persona. Se suma por cada viajero.": ["Price from, per person. Added for each traveller.", "Prix à partir de, par personne. Ajouté pour chaque voyageur.", "Ab-Preis pro Person. Wird für jeden Reisenden addiert.", "Preço desde, por pessoa. Soma-se por cada viajante."],
"Quitar": ["Remove", "Retirer", "Entfernen", "Remover"],
};
const col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const dur = (a, b) => {
  if (!a) return "";
  const f = (m) => m >= 1440 ? `${Math.round(m / 1440)} d` : m >= 60 ? `${Math.round(m / 60 * 2) / 2} h`.replace(".5", ",5") : `${m} min`;
  return a === b || !b ? f(a) : `${f(a)} – ${f(b)}`;
};

// ---------- Datos ----------
const cache = new Map();
async function call(body) {
  const k = JSON.stringify(body);
  if (cache.has(k)) return cache.get(k);
  const p = (async () => {
    if (DEMO) { await new Promise((r) => setTimeout(r, 350)); return demo(body); }
    const r = await fetch(`${SB}/functions/v1/activities`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, lang: I.lang }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error || r.status);
    return j;
  })();
  cache.set(k, p);
  p.catch(() => cache.delete(k));
  return p;
}
const DEMO_P = [
  ["Excursión de un día a las islas Phi Phi con almuerzo", 4.8, 3577, 78, 540, 540, true, false, false],
  ["Tour en canoa por la bahía de Phang Nga y la isla James Bond", 4.9, 5604, 86, 480, 480, true, false, true],
  ["Clase de cocina tailandesa con visita al mercado", 4.9, 1210, 39, 240, 300, true, false, false],
  ["Templos y casco antiguo a pie con guía local", 4.7, 864, 24, 180, 180, true, false, false],
  ["Santuario de elefantes ético con almuerzo", 4.8, 2310, 65, 360, 420, true, false, true],
  ["Cena espectáculo y cabaret", 4.5, 412, 52, 150, 150, false, false, false],
  ["Excursión privada en barco de cola larga", 4.9, 290, 145, 240, 300, true, true, false],
  ["Masaje tradicional de 2 horas", 4.6, 520, 31, 120, 120, true, false, false],
];
const DEMO_C = ["#FFB3A7", "#E3B5F5", "#A9CFFF", "#FFD59E", "#B6E8C9", "#F7B6D2", "#B9C4FF", "#FFC9A8"];
function demo(b) {
  if (b.action === "places") {
    const q = String(b.q || "").trim().toLowerCase();
    const all = [["Phuket", "Tailandia"], ["Bangkok", "Tailandia"], ["Chiang Mai", "Tailandia"], ["Roma", "Italia"], ["París", "Francia"], ["Londres", "Reino Unido"], ["Lisboa", "Portugal"], ["Nueva York", "Estados Unidos"]];
    return { places: q.length < 2 ? [] : all.filter(([n]) => n.toLowerCase().includes(q)).map(([name, parent], i) => ({ id: 349 + i, name, type: "CITY", parent })) };
  }
  const name = b.q || "Phuket", start = b.start || 1, n = b.count || 12;
  let list = DEMO_P.map((p, i) => ({ code: "D" + i, title: p[0], img: null, ph: DEMO_C[i], rating: p[1], reviews: p[2], price: p[3], minMin: p[4], maxMin: p[5], freeCancel: p[6], private: p[7], likely: p[8], url: "https://www.viator.com/" }));
  if (b.freeCancel) list = list.filter((x) => x.freeCancel);
  if (b.private) list = list.filter((x) => x.private);
  if (b.durMin) list = list.filter((x) => (x.maxMin || 0) >= b.durMin);
  if (b.durMax) list = list.filter((x) => (x.minMin || 0) <= b.durMax);
  if (b.priceMin) list = list.filter((x) => x.price >= b.priceMin);
  if (b.priceMax) list = list.filter((x) => x.price <= b.priceMax);
  if (b.ratingMin) list = list.filter((x) => x.rating >= b.ratingMin);
  if (b.kw) list = list.filter((x) => x.title.toLowerCase().includes(String(b.kw).toLowerCase()));
  if (b.tags) list = list.filter((_, i) => i % 2 === (b.tags[0] % 2));
  if (b.sort === "price") list.sort((a, c) => a.price - c.price);
  if (b.sort === "rating") list.sort((a, c) => c.rating - a.rating);
  return { products: list.slice(start - 1, start - 1 + n), total: list.length, dest: { id: 349, name } };
}

// ---------- Tarjeta ----------
const STAR = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="#F5A524" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`;
function cardHTML(p, o = {}) {
  const ph = p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy" onerror="this.remove()">` : "";
  const badges = [p.freeCancel ? `<span class="ab ok">✓ ${T("Cancelación gratis")}</span>` : "", p.private ? `<span class="ab">${T("Privado")}</span>` : "", p.likely ? `<span class="ab hot">${T("Se agota pronto")}</span>` : ""].join("");
  window.FFActReg?.(p);
  return `<article class="acard${o.small ? " sm" : ""}${o.on ? " on" : ""}" data-code="${esc(p.code)}">${window.FFActBtn ? window.FFActBtn(p) : ""}
<a class="aph" href="${esc(p.url)}" target="_blank" rel="sponsored noopener" style="background:${p.ph || "linear-gradient(135deg,#FFE6E3,#F4DEFA,#DCEBFF)"}" tabindex="-1" aria-hidden="true">${ph}</a>
<div class="abody">
<a class="at" href="${esc(p.url)}" target="_blank" rel="sponsored noopener">${esc(p.title)}</a>
<div class="ameta">${p.rating ? `<span>${STAR}<b>${(Math.round(p.rating * 10) / 10).toLocaleString(I.loc)}</b> <span class="muted">(${T("{n} opiniones", { n: p.reviews.toLocaleString(I.loc) })})</span></span>` : ""}${p.minMin ? `<span class="muted">⏱ ${dur(p.minMin, p.maxMin)}</span>` : ""}</div>
${o.small ? "" : `<div class="abadges">${badges}</div>`}
<div class="afoot"><span class="apr">${p.price != null ? `<span class="muted">${T("desde")}</span> <b>${eur(p.price)}</b> <span class="muted">${T("por persona")}</span>` : ""}</span>
${o.btn || `<a class="cta sm" href="${esc(p.url)}" target="_blank" rel="sponsored noopener">${T("Ver y reservar →")}</a>`}</div>
</div></article>`;
}
const CSS = `
.agrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.acard{background:#fff;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line,#dedaf5);transition:box-shadow .2s,transform .2s}
.acard:hover{box-shadow:0 14px 36px rgb(59 45 143 / .12);transform:translateY(-2px)}
.acard.on{border:2px solid #D45BF0}
.aph{display:block;aspect-ratio:3/2;overflow:hidden}.aph img{width:100%;height:100%;object-fit:cover;display:block}
.abody{padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px;flex:1}
.at{font-weight:700;font-size:16px;line-height:1.3;color:var(--ink,#0B1440);text-decoration:none;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.at:hover{text-decoration:underline}
.ameta{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:14px;align-items:center}.ameta>span{display:inline-flex;align-items:center;gap:4px}
.abadges{display:flex;flex-wrap:wrap;gap:6px}
.ab{font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#F1EFFF;color:#4e5878}.ab.ok{background:#E3F6EA;color:#17804a}.ab.hot{background:#FFE9E4;color:#c2412d}
.afoot{margin-top:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:6px}
.apr{font-size:14px}.apr b{font-size:20px}
.cta.sm{min-height:42px;padding:10px 16px;font-size:14px;letter-spacing:0}
.acts{display:flex;flex-direction:column;gap:12px;padding:14px;background:#F8F7FF;border-radius:20px}
.acts .ah{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px}.acts .ah h3{font-size:18px;margin-right:auto}
.arow{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(220px,1fr);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 4px}
.arow .acard{scroll-snap-align:start}
.acard.sm .at{font-size:15px}.acard.sm .apr b{font-size:17px}
.addact{border:1.5px solid var(--ink,#0B1440);background:#fff;border-radius:999px;padding:8px 14px;font-weight:700;font-size:13px;min-height:40px}
.addact[aria-pressed=true]{background:var(--ink,#0B1440);color:#fff}
.alnk{font-weight:700;color:#6b4fd8;text-decoration:none;font-size:14px}
@media(max-width:640px){.arow{grid-auto-columns:78%}}
`;
function injectCSS() { if (!$("#ffActsCSS")) { const st = document.createElement("style"); st.id = "ffActsCSS"; st.textContent = CSS; document.head.appendChild(st); } }
const spin = (t) => `<div class="loading"><span class="spin"></span>${esc(t)}</div>`;

// ---------- Bloque «Qué hacer en…» (página de Hoteles) ----------
const picked = new Map(); // code -> { p, city }
const pageLink = (city, from, to) => `actividades.html?q=${encodeURIComponent(city)}${from ? `&desde=${from}` : ""}${to ? `&hasta=${to}` : ""}`;
function paintStrip(el, r, city, from, to, withAdd, onChange) {
  el.innerHTML = `<div class="ah"><h3>🎟️ ${T("Qué hacer en {c}", { c: esc(r.dest?.name || city) })}</h3><a class="alnk" href="${pageLink(city, from, to)}">${T("Ver todas las de {c} →", { c: esc(r.dest?.name || city) })}</a></div>
<div class="arow">${r.products.map((p) => { const on = picked.has(p.code); return cardHTML(p, { small: true, on, btn: withAdd ? `<button type="button" class="addact" aria-pressed="${on}" data-act="${esc(p.code)}">${on ? T("✓ En el viaje") : "+ " + T("Añadir al viaje")}</button>` : undefined }); }).join("")}</div>`;
  el.querySelectorAll("[data-act]").forEach((b) => b.onclick = () => {
    const p = r.products.find((x) => x.code === b.dataset.act);
    if (picked.has(p.code)) picked.delete(p.code); else picked.set(p.code, { p, city: r.dest?.name || city });
    onChange?.();
  });
}
async function strip(el, city, from, to, withAdd, onChange) {
  if (!el || !city) return;
  injectCSS();
  el.className = "acts";
  const key = `${city}|${from}|${to}`;
  el.dataset.k = key;
  const body = { action: "search", q: city, from, to, count: 6 };
  if (!cache.has(JSON.stringify(body))) el.innerHTML = spin(T("Buscando actividades en {c}…", { c: city }));
  let r;
  try { r = await call(body); } catch { if (el.dataset.k === key) el.innerHTML = `<span class="muted">${T("No se pudieron cargar las actividades. Inténtalo de nuevo.")}</span>`; return; }
  if (el.dataset.k !== key) return;
  if (!r.products?.length) { el.remove(); return; }
  paintStrip(el, r, city, from, to, withAdd, onChange);
}
const total = (people) => [...picked.values()].reduce((a, { p }) => a + (p.price || 0) * people, 0);
function sumHTML(people) {
  if (!picked.size) return "";
  return `<div style="display:flex;flex-direction:column;gap:8px"><b style="font-size:15px">🎟️ ${T("Actividades del viaje")}</b>
${[...picked.values()].map(({ p, city }) => `<div class="sumrow"><span style="font-size:14px">${esc(p.title)} <span class="muted">· ${esc(city)}</span> <button type="button" class="lnk" data-unact="${esc(p.code)}" style="font-size:13px">${T("Quitar")}</button></span><b>${eur((p.price || 0) * people)}</b></div>`).join("")}
<span class="muted" style="font-size:12px">${T("Precio desde, por persona. Se suma por cada viajero.")}</span></div>`;
}
function bindSum(root, onChange) { root.querySelectorAll("[data-unact]").forEach((b) => b.onclick = () => { picked.delete(b.dataset.unact); onChange?.(); }); }
const list = () => [...picked.values()].map(({ p, city }) => ({ code: p.code, title: p.title, city, price: p.price, url: p.url }));

window.FFActs = { strip, total, sumHTML, bindSum, list, cardHTML, injectCSS, T, call, pageLink };

// ---------- Página «Actividades» ----------
if (!$("#actPage")) return;
injectCSS();
if (col >= 0) { const w = document.createTreeWalker($("#actPage"), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.nodeValue.trim(); if (L[t]) n.nodeValue = n.nodeValue.replace(t, T(t)); } }
if (DEMO) { const d = $("#demo"); if (d) { d.querySelector(".wrap").textContent = T("Vista previa: aquí no se puede conectar con el servidor, así que las actividades son de ejemplo. En la web publicada son reales."); d.classList.add("on"); } }
const qs = new URLSearchParams(location.search);
const st = { dest: null, sort: "top", free: false, from: "", to: "", items: [], total: 0, q: "", cat: "", dur: "", price: "", rating: "", skip: false, priv: false, offer: false, kw: "" };
// Filtros: categoría (etiquetas de Viator), duración, precio, valoración e interruptores
const CATS = [["", "Todas"], ["21913", "Visitas y tours"], ["11889", "Excursiones de un día"], ["21911", "Comida y bebida"], ["21909", "Aire libre y naturaleza"], ["21442", "Barcos y agua"], ["21912", "Entradas y museos"], ["21910", "Arte y espectáculos"], ["21915", "Clases y talleres"], ["11919", "Con niños"]];
const DURS = [["", "Cualquiera"], ["0-60", "Menos de 1 h"], ["60-240", "1 a 4 h"], ["240-1440", "Medio día o día entero"], ["1440-", "Varios días"]];
const PRICES = [["", "Cualquiera"], ["-25", "Hasta 25 €"], ["-50", "Hasta 50 €"], ["-100", "Hasta 100 €"], ["100-", "Más de 100 €"]];
const RATINGS = [["", "Cualquiera"], ["4", "4★ o más"], ["4.5", "4,5★ o más"]];
function chips(id, opts, key) {
  const box = $(id); if (!box) return;
  box.innerHTML = opts.map(([v, t]) => `<label class="fo"><input type="radio" name="af-${key}" value="${v}" ${st[key] === v ? "checked" : ""}><span>${esc(T(t))}</span></label>`).join("");
  box.onchange = (e) => { const i = e.target.closest("input"); if (!i) return; st[key] = i.value; paintFilters(); if (st.q) run(); };
}
function paintFilters() {
  chips("#acat", CATS, "cat"); chips("#adur", DURS, "dur"); chips("#aprice", PRICES, "price"); chips("#arating", RATINGS, "rating");
  $("#afree").checked = st.free; $("#askip").checked = st.skip; $("#apriv").checked = st.priv; $("#aoffer").checked = st.offer;
  const n = [st.cat, st.dur, st.price, st.rating, st.kw].filter(Boolean).length + [st.free, st.skip, st.priv, st.offer].filter(Boolean).length;
  const c = $("#acount"); c.hidden = !n; c.textContent = n;
}
// En el móvil los filtros se abren a pantalla completa
const fil = $("#afil");
$("#afbtn").onclick = () => { fil.classList.add("open"); document.body.style.overflow = "hidden"; };
const closeFil = () => { fil.classList.remove("open"); document.body.style.overflow = ""; };
$("#afx").onclick = closeFil; $("#adone").onclick = () => { const v = $("#akw").value.trim(); if (v !== st.kw) { st.kw = v; paintFilters(); if (st.q) run(); } closeFil(); $("#alay").scrollIntoView({ behavior: "smooth", block: "start" }); };
const range = (v) => { if (!v) return [null, null]; const [a, b] = v.split("-"); return [a ? +a : null, b ? +b : null]; };
function filterBody() {
  const [dMin, dMax] = range(st.dur), [pMin, pMax] = range(st.price);
  return { tags: st.cat ? [+st.cat] : undefined, durMin: dMin || undefined, durMax: dMax || undefined, priceMin: pMin || undefined, priceMax: pMax || undefined,
    ratingMin: st.rating ? +st.rating : undefined, skipLine: st.skip || undefined, private: st.priv || undefined, offer: st.offer || undefined, kw: st.kw || undefined };
}
const inp = $("#aq"), sug = $("#asug"), today = new Date().toISOString().slice(0, 10);
$("#afrom").min = $("#ato").min = today;
let sugT, sugList = [], sugI = -1;
function showSug(list) {
  sugList = list; sugI = -1;
  sug.hidden = !list.length;
  sug.innerHTML = list.map((p, i) => `<button type="button" role="option" data-i="${i}"><b>${esc(p.name)}</b><span class="muted">${esc(p.parent || "")}</span></button>`).join("");
  sug.querySelectorAll("button").forEach((b) => b.onmousedown = (e) => { e.preventDefault(); choose(sugList[+b.dataset.i]); });
}
function choose(p) { st.dest = p; inp.value = p.name; showSug([]); run(); }
inp.addEventListener("input", () => {
  st.dest = null; clearTimeout(sugT);
  const q = inp.value.trim();
  if (q.length < 2) { showSug([]); return; }
  sugT = setTimeout(async () => { try { const r = await call({ action: "places", q }); if (inp.value.trim() === q) showSug(r.places || []); } catch {} }, 220);
});
inp.addEventListener("keydown", (e) => {
  if (sug.hidden) { if (e.key === "Enter") run(); return; }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sugI = (sugI + (e.key === "ArrowDown" ? 1 : -1) + sugList.length) % sugList.length; sug.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === sugI)); }
  else if (e.key === "Enter") { e.preventDefault(); choose(sugList[Math.max(sugI, 0)]); }
  else if (e.key === "Escape") showSug([]);
});
inp.addEventListener("blur", () => setTimeout(() => showSug([]), 120));
$("#asort").onchange = (e) => { st.sort = e.target.value; if (st.q) run(); };
for (const [id, k] of [["#afree", "free"], ["#askip", "skip"], ["#apriv", "priv"], ["#aoffer", "offer"]]) $(id).onchange = (e) => { st[k] = e.target.checked; paintFilters(); if (st.q) run(); };
$("#aclear").onclick = () => { Object.assign(st, { cat: "", dur: "", price: "", rating: "", free: false, skip: false, priv: false, offer: false, kw: "" }); $("#akw").value = ""; paintFilters(); if (st.q) run(); };
$("#akw").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); st.kw = e.target.value.trim(); paintFilters(); run(); } });
$("#akw").addEventListener("change", (e) => { const v = e.target.value.trim(); if (v !== st.kw) { st.kw = v; paintFilters(); if (st.q) run(); } });
$("#akw").placeholder = T("kayak, cocina, Coliseo…");
paintFilters();
$("#afrom").onchange = (e) => { st.from = e.target.value; if (st.to && st.to < st.from) { st.to = ""; $("#ato").value = ""; } $("#ato").min = st.from || today; };
$("#ato").onchange = (e) => { st.to = e.target.value; };
$("#ago").onclick = () => run();

async function run(more) {
  const q = st.dest?.name || inp.value.trim();
  const out = $("#aout"); $("#alay").hidden = false;
  if (!q) { $("#amsg").textContent = T("Escribe una ciudad"); inp.focus(); return; }
  $("#amsg").textContent = "";
  if (!more) { st.items = []; st.q = q; out.innerHTML = `<div class="card">${spin(T("Buscando actividades en {c}…", { c: q }))}</div>`; }
  const body = { action: "search", ...(st.dest ? { destId: st.dest.id } : { q }), sort: st.sort, freeCancel: st.free || undefined, from: st.from || undefined, to: st.to || undefined, ...filterBody(), count: 24, start: st.items.length + 1 };
  if (DEMO) body.q = q;
  let r;
  try { r = await call(body); } catch { out.innerHTML = `<div class="card">${T("No se pudieron cargar las actividades. Inténtalo de nuevo.")}</div>`; return; }
  if (!r.dest) { out.innerHTML = `<div class="card">${T("No encontramos ese destino. Prueba con el nombre de la ciudad.")}</div>`; return; }
  st.items.push(...r.products); st.total = r.total;
  const u = new URL(location.href); u.search = ""; u.searchParams.set("q", r.dest.name); u.searchParams.set("d", r.dest.id); if (st.from) u.searchParams.set("desde", st.from); if (st.to) u.searchParams.set("hasta", st.to); history.replaceState(null, "", u);
  if (!st.dest) { st.dest = { id: r.dest.id, name: r.dest.name }; inp.value = r.dest.name; }
  out.innerHTML = `<div class="card" style="display:flex;flex-direction:column;gap:18px">
<div style="display:flex;flex-direction:column;gap:4px"><h2 style="font-size:26px">${T("Qué hacer en {c}", { c: esc(r.dest.name) })}</h2><span class="muted">${st.total > 300 ? T("Las mejores primero. Hay más de {n}: afina con los filtros.", { n: (Math.floor(st.total / 100) * 100).toLocaleString(I.loc) }) : T("{n} actividades", { n: st.total.toLocaleString(I.loc) })}</span></div>
${st.items.length ? `<div class="agrid">${st.items.map((p) => cardHTML(p)).join("")}</div>` : `<span class="muted">${T("No hay actividades con estos filtros.")}</span>`}
${st.items.length < st.total ? `<div style="display:flex;justify-content:center"><button type="button" class="ghost" id="amore" style="border-color:var(--ink);padding:12px 26px">${T("Ver más actividades")}</button></div>` : ""}
<span class="muted" style="font-size:13px">${T("Las reservas las gestiona Viator, con su cancelación y atención al cliente. Si reservas desde aquí, FlyingFree puede recibir una comisión sin que pagues más.")}</span></div>`;
  $("#amore")?.addEventListener("click", (e) => { e.target.disabled = true; run(true); });
}
for (const [id, v] of [["#afrom", qs.get("desde")], ["#ato", qs.get("hasta")]]) if (/^\d{4}-\d{2}-\d{2}$/.test(v || "") && v >= today) { $(id).value = v; st[id === "#afrom" ? "from" : "to"] = v; }
if (qs.get("q")) { inp.value = qs.get("q"); if (+qs.get("d")) st.dest = { id: +qs.get("d"), name: qs.get("q") }; run(); }
// ---------- Un solo campo «Fechas» que abre un calendario con scroll (como en Hoteles), en móvil y ordenador ----------
(() => {
  const fi = $("#afrom"), ti = $("#ato"); if (!fi || !ti) return;
  const lang = (window.FFI18N?.lang) || "es", loc = { es: "es-ES", en: "en-GB", fr: "fr-FR", de: "de-DE", pt: "pt-PT" }[lang] || "es-ES";
  const W = { es: ["Fechas", "Cualquier día", "Elige las fechas", "Toca el primer día y luego el último", "Borrar", "Listo"], en: ["Dates", "Any day", "Choose dates", "Tap the first day, then the last", "Clear", "Done"], fr: ["Dates", "N'importe quel jour", "Choisissez les dates", "Touchez le premier jour puis le dernier", "Effacer", "OK"], de: ["Daten", "Beliebiger Tag", "Daten wählen", "Ersten und dann letzten Tag antippen", "Löschen", "Fertig"], pt: ["Datas", "Qualquer dia", "Escolha as datas", "Toque no primeiro dia e depois no último", "Limpar", "Pronto"] }[lang] || [];
  const day = (x) => new Intl.DateTimeFormat(loc, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(x + "T12:00:00Z"));
  const css = document.createElement("style");
  css.textContent = `@media(max-width:760px){input,select,textarea{font-size:16px!important}#acDlg{width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;margin:0;border-radius:0}}.adates{cursor:pointer;text-align:left;font:inherit;background:#fff}.adates b{display:block;font-size:16px;font-weight:700;color:var(--ink);min-height:26px;line-height:26px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#acDlg{border:0;padding:0;width:min(480px,96vw);max-width:96vw;height:min(800px,90vh);max-height:90vh;border-radius:26px;box-shadow:0 30px 80px rgb(11 20 64 / .3);background:#fff;color:var(--ink);display:none;flex-direction:column;font-family:inherit}#acDlg[open]{display:flex}#acDlg::backdrop{background:rgb(11 20 64 / .45)}
#acDlg .h{display:flex;align-items:flex-start;gap:10px;padding:18px 20px 8px}#acDlg .h div{flex:1}#acDlg .h b{display:block;font-size:22px}#acDlg .h span{font-size:13px;color:var(--muted)}
#acDlg .x{display:grid;place-items:center;padding:0;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:22px;cursor:pointer;color:var(--ink)}
#acDlg .sum{margin:0 20px 8px;padding:10px 14px;border-radius:16px;background:#F1EFFF;font-weight:700;font-size:15px}
#acDlg .wk{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:12px;font-weight:700;color:var(--muted);padding:0 20px 8px;border-bottom:1px solid var(--line)}
#acDlg .cal{flex:1;min-height:0;overflow:auto;padding:8px 20px;display:flex;flex-direction:column;gap:18px;overscroll-behavior:contain}
#acDlg .mo b{display:block;font-size:16px;margin-bottom:6px}#acDlg .gr{display:grid;grid-template-columns:repeat(7,1fr);row-gap:4px}
#acDlg .d{height:44px;display:grid;place-items:center}#acDlg .d.in{background:#EEE9FF}#acDlg .d.s{background:linear-gradient(90deg,transparent 50%,#EEE9FF 50%)}#acDlg .d.e{background:linear-gradient(90deg,#EEE9FF 50%,transparent 50%)}#acDlg .d.s.e{background:none}
#acDlg .d button{width:40px;height:40px;border-radius:50%;border:0;background:transparent;font:inherit;font-size:15px;font-weight:600;color:var(--ink);cursor:pointer}#acDlg .d.s button,#acDlg .d.e button{background:var(--ink);color:#fff}#acDlg .d button:disabled{color:#c3c0d8}
#acDlg .ft{border-top:1px solid var(--line);padding:14px 20px 18px;display:flex;align-items:center;gap:12px}#acDlg .ft .clr{border:0;background:none;color:#6b4fd8;font:inherit;font-weight:700;cursor:pointer}
#acDlg .ft .ok{margin-left:auto;border:0;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);color:#fff;font:inherit;font-weight:800;font-size:15px;min-height:52px;padding:0 30px;cursor:pointer}`;
  document.head.appendChild(css);
  const lf = fi.closest("label"), lt = ti.closest("label");
  lf.style.display = lt.style.display = "none";
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "f adates";
  lf.before(btn);
  const paint = () => { btn.innerHTML = `${W[0]}<b>${fi.value ? `${day(fi.value)}${ti.value && ti.value !== fi.value ? ` → ${day(ti.value)}` : ""}` : W[1]}</b>`; };
  fi.addEventListener("change", paint); ti.addEventListener("change", paint); paint(); setTimeout(paint, 300);
  let d = null;
  btn.onclick = () => {
    if (!d) { d = document.createElement("dialog"); d.id = "acDlg"; document.body.appendChild(d); }
    const min = fi.min || new Date().toISOString().slice(0, 10);
    let a = fi.value || null, b = ti.value || null, first = true;
    const wd = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(loc, { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + i))));
    const draw = () => {
      const keep = d.querySelector(".cal")?.scrollTop;
      const m0 = new Date(min.slice(0, 7) + "-01T12:00:00Z");
      let months = "";
      for (let k = 0; k < 12; k++) {
        const y = m0.getUTCFullYear(), mo = m0.getUTCMonth() + k, f = new Date(Date.UTC(y, mo, 1)), off = (f.getUTCDay() + 6) % 7, n = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
        let cells = '<div class="d"></div>'.repeat(off);
        for (let i = 1; i <= n; i++) { const x = new Date(Date.UTC(y, mo, i)).toISOString().slice(0, 10), c = [x === a ? "s" : "", x === b || (x === a && !b) ? "e" : "", a && b && x > a && x < b ? "in" : ""].filter(Boolean).join(" ");
          cells += `<div class="d ${c}"><button type="button" data-day="${x}" ${x < min ? "disabled" : ""}>${i}</button></div>`; }
        months += `<div class="mo"><b>${((t) => t.charAt(0).toUpperCase() + t.slice(1))(new Intl.DateTimeFormat(loc, { month: "long", year: "numeric", timeZone: "UTC" }).format(f))}</b><div class="gr">${cells}</div></div>`;
      }
      d.innerHTML = `<div class="h"><div><b>${W[2]}</b><span>${W[3]}</span></div><button type="button" class="x" data-x aria-label="×"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="sum">${a ? `${day(a)}${b && b !== a ? ` → ${day(b)}` : ""}` : W[1]}</div><div class="wk">${wd.map((x) => `<span>${x}</span>`).join("")}</div>
<div class="cal">${months}</div><div class="ft"><button type="button" class="clr" data-c>${W[4]}</button><button type="button" class="ok" data-ok>${W[5]}</button></div>`;
      const cal = d.querySelector(".cal");
      if (keep != null && !first) cal.scrollTop = keep; else if (first) { first = false; d.querySelector(".d.s")?.scrollIntoView({ block: "center" }); }
      d.querySelector("[data-x]").onclick = () => d.close();
      d.querySelector("[data-c]").onclick = () => { a = b = null; draw(); };
      d.querySelectorAll("[data-day]").forEach((el) => el.onclick = () => { const k = el.dataset.day; if (!a || b) { a = k; b = null; } else if (k < a) a = k; else b = k; draw(); });
      d.querySelector("[data-ok]").onclick = () => { d.close(); fi.value = a || ""; fi.dispatchEvent(new Event("change")); ti.value = b || a || ""; ti.dispatchEvent(new Event("change")); paint(); };
    };
    draw(); d.showModal();
  };
})();
})();
