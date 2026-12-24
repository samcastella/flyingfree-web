// FlyingFree · Planes: «¿Qué cuenta como una búsqueda?» — la regla, ejemplos y por qué la contamos así.
(function () {
const box = document.getElementById("cuentaP"); if (!box) return;
const I = window.FFI18N || { lang: "es" };
const k = Math.max(0, ["es", "en", "fr", "de", "pt"].indexOf(I.lang));
const L = (a) => a[k] || a[0];
const X = {
  kick: ["Antes de elegir plan", "Before you pick a plan", "Avant de choisir", "Bevor du wählst", "Antes de escolher"],
  h: ["¿Qué cuenta como una búsqueda?", "What counts as one search?", "Qu’est-ce qui compte comme une recherche ?", "Was zählt als eine Suche?", "O que conta como uma pesquisa?"],
  f: [["1 destino", "1 mes", "1 salida", "1 búsqueda"], ["1 destination", "1 month", "1 departure", "1 search"], ["1 destination", "1 mois", "1 départ", "1 recherche"], ["1 Ziel", "1 Monat", "1 Abflugort", "1 Suche"], ["1 destino", "1 mês", "1 partida", "1 pesquisa"]],
  ex: [
    [["Madrid → Tokio", "marzo", "1"], ["Madrid → Tokio y Bangkok", "enero y febrero", "4"], ["Madrid → Roma", "franja de 45 días de salida", "2"], ["Madrid y Barcelona → Nueva York", "abril", "2"]],
    [["Madrid → Tokyo", "March", "1"], ["Madrid → Tokyo and Bangkok", "January and February", "4"], ["Madrid → Rome", "a 45-day departure range", "2"], ["Madrid and Barcelona → New York", "April", "2"]],
    [["Madrid → Tokyo", "mars", "1"], ["Madrid → Tokyo et Bangkok", "janvier et février", "4"], ["Madrid → Rome", "45 jours de départ", "2"], ["Madrid et Barcelone → New York", "avril", "2"]],
    [["Madrid → Tokio", "März", "1"], ["Madrid → Tokio und Bangkok", "Januar und Februar", "4"], ["Madrid → Rom", "45 Tage Abflugzeitraum", "2"], ["Madrid und Barcelona → New York", "April", "2"]],
    [["Madrid → Tóquio", "março", "1"], ["Madrid → Tóquio e Banguecoque", "janeiro e fevereiro", "4"], ["Madrid → Roma", "45 dias de partida", "2"], ["Madrid e Barcelona → Nova Iorque", "abril", "2"]],
  ],
  srch: ["búsquedas", "searches", "recherches", "Suchen", "pesquisas"], srch1: ["búsqueda", "search", "recherche", "Suche", "pesquisa"],
  rules: [
    ["Una franja de días cuenta 1 por cada 30 días de salida.", "Una ciudad con varios aeropuertos (Tokio, Londres, Nueva York…) es un solo destino.", "Multidestino: cada ciudad a la que llegas en avión, por mes (mínimo 2); las de barco, tren o bus no cuentan. Con vuelta desde otra ciudad, cada combinación de destino y vuelta.", "Cada búsqueda abarca hasta 3 meses y, antes de buscar, te decimos cuántas gasta.", "Ver los vuelos de un día en «Ver todas las fechas» es una consulta pequeña: cada 5 cuentan como 1."],
    ["A date range counts 1 for every 30 days of departure.", "A city with several airports (Tokyo, London, New York…) is one destination.", "Multi-city: each city you fly into, per month (minimum 2); boat, train or bus stops don't count. Flying home from another city, each destination and return combination.", "Each search covers up to 3 months and we tell you how many it uses before searching.", "Checking one day’s flights in “See all dates” is a small lookup: every 5 count as 1."],
    ["Une plage de dates compte 1 par tranche de 30 jours de départ.", "Une ville avec plusieurs aéroports (Tokyo, Londres, New York…) est une seule destination.", "Multi-villes : chaque ville où vous arrivez en avion, par mois (minimum 2) ; les étapes en bateau, train ou bus ne comptent pas. Retour depuis une autre ville : chaque combinaison destination-retour.", "Chaque recherche couvre jusqu’à 3 mois et nous indiquons combien elle coûte avant de lancer.", "Voir les vols d’un jour dans « Toutes les dates » est une petite requête : 5 comptent pour 1."],
    ["Ein Datumsbereich zählt 1 pro 30 Abflugtage.", "Eine Stadt mit mehreren Flughäfen (Tokio, London, New York…) ist ein Ziel.", "Gabelflug mit mehreren Städten: jede Stadt, in die du fliegst, pro Monat (mindestens 2); Stopps per Boot, Zug oder Bus zählen nicht. Rückflug aus einer anderen Stadt: jede Kombination aus Ziel und Rückflug.", "Jede Suche umfasst bis zu 3 Monate, und wir zeigen vorher, wie viele sie verbraucht.", "Die Flüge eines Tages unter „Alle Daten“ anzusehen ist eine kleine Abfrage: 5 zählen als 1."],
    ["Um intervalo de dias conta 1 por cada 30 dias de partida.", "Uma cidade com vários aeroportos (Tóquio, Londres, Nova Iorque…) é um só destino.", "Multidestino: cada cidade a que chega de avião, por mês (mínimo 2); as de barco, comboio ou autocarro não contam. Com regresso de outra cidade, cada combinação de destino e regresso.", "Cada pesquisa abrange até 3 meses e dizemos quantas gasta antes de pesquisar.", "Ver os voos de um dia em «Ver todas as datas» é uma consulta pequena: cada 5 contam como 1."],
  ],
  whyH: ["¿Por qué lo contamos así?", "Why do we count it this way?", "Pourquoi compter ainsi ?", "Warum zählen wir so?", "Porque contamos assim?"],
  why: [
    "Porque una búsqueda en FlyingFree no es una sola consulta. Para encontrarte el mejor precio, nuestra herramienta prueba cada fecha de ida con cada vuelta, cada número de noches, cada horario y cada aeropuerto. Para un solo destino y un mes son decenas de peticiones a los sistemas de precios de las aerolíneas, y cada petición nos cuesta dinero. Contarlo así nos permite mantener planes baratos, sin publicidad y sin vender tus datos, y que cada uno pague según lo que busca.",
    "Because a FlyingFree search isn’t a single query. To find you the best price, our tool tries every outbound date with every return, every number of nights, every time slot and every airport. For a single destination and month that’s dozens of requests to the airlines’ pricing systems, and each request costs us money. Counting this way keeps plans cheap, ad-free and without selling your data, and everyone pays for what they search.",
    "Parce qu’une recherche FlyingFree n’est pas une seule requête. Pour trouver le meilleur prix, notre outil essaie chaque date aller avec chaque retour, chaque nombre de nuits, chaque horaire et chaque aéroport. Pour une destination et un mois, ce sont des dizaines de requêtes aux systèmes de prix des compagnies, et chacune nous coûte de l’argent. Compter ainsi garde des offres bon marché, sans publicité ni revente de vos données, et chacun paie selon ce qu’il cherche.",
    "Weil eine FlyingFree-Suche keine einzelne Abfrage ist. Für den besten Preis probiert unser Tool jedes Hinflugdatum mit jedem Rückflug, jede Nächtezahl, jede Uhrzeit und jeden Flughafen. Für ein Ziel und einen Monat sind das Dutzende Anfragen an die Preissysteme der Airlines, und jede kostet uns Geld. So bleiben die Tarife günstig, werbefrei und ohne Datenverkauf, und jeder zahlt für das, was er sucht.",
    "Porque uma pesquisa no FlyingFree não é uma só consulta. Para encontrar o melhor preço, a nossa ferramenta testa cada data de ida com cada regresso, cada número de noites, cada horário e cada aeroporto. Para um só destino e um mês são dezenas de pedidos aos sistemas de preços das companhias, e cada pedido custa-nos dinheiro. Contar assim mantém os planos baratos, sem publicidade e sem vender os seus dados, e cada um paga pelo que pesquisa.",
  ],
  req: ["peticiones en 1 búsqueda", "requests in 1 search", "requêtes pour 1 recherche", "Anfragen pro Suche", "pedidos numa pesquisa"],
};
const f = L(X.f), ex = L(X.ex);
const ICO = {
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  dep: '<path d="M2 20h20"/><path d="M3.5 13.5 7 15l4-2.5L6 6l2-1 8 5 3.6-1.7a1.6 1.6 0 0 1 1.3 2.9L8 16.5 3 14z"/>',
  chk: '<path d="M20 6 9 17l-5-5"/>',
};
const svg = (p, c = "currentColor") => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const tile = (ic, t, last) => `<div class="cq-t${last ? " last" : ""}"><span>${svg(ic)}</span><b>${t}</b></div>`;
let dots = ""; for (let i = 0; i < 60; i++) dots += `<i style="animation-delay:${(i % 12) * 0.08}s"></i>`;
box.innerHTML = `<div class="cq-h"><span class="cq-kick">${L(X.kick)}</span><h2>${L(X.h)}</h2></div>
<div class="cq-f">${tile(ICO.pin, f[0])}<em>×</em>${tile(ICO.cal, f[1])}<em>×</em>${tile(ICO.dep, f[2])}<em>=</em>${tile(ICO.chk, f[3], 1)}</div>
<div class="cq-ex">${ex.map(([r, w, n]) => `<div><b>${r}</b><span>${w}</span><strong>${n}<small>${n === "1" ? L(X.srch1) : L(X.srch)}</small></strong></div>`).join("")}</div>
<ul class="cq-r">${L(X.rules).map((r) => `<li>${svg(ICO.chk, "#16805a")}<span>${r}</span></li>`).join("")}</ul>
<div class="cq-why"><div class="cq-dots" aria-hidden="true"><div>${dots}</div><b>~60</b><span>${L(X.req)}</span></div><div><h3>${L(X.whyH)}</h3><p>${L(X.why)}</p></div></div>`;
const css = document.createElement("style");
css.textContent = `#cuentaP{display:flex;flex-direction:column;gap:20px}
.cq-h{text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}
.cq-kick{font-size:17px;font-weight:700;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);-webkit-background-clip:text;background-clip:text;color:transparent}
.cq-h h2{margin:0;font-size:clamp(30px,4.2vw,46px);letter-spacing:-.02em}
.cq-f{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px;background:#fff;border-radius:30px;padding:26px}
.cq-f em{font-style:normal;font-size:30px;font-weight:800;color:#9aa0b8}
.cq-t{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:120px}
.cq-t span{display:grid;place-items:center;width:58px;height:58px;border-radius:18px;background:#F1EFFF;color:#6b4fd8}
.cq-t b{font-size:17px}
.cq-t.last span{background:linear-gradient(135deg,#FF7B6B,#D45BF0,#4FA8FF);color:#fff}
.cq-ex{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}
.cq-ex>div{background:#fff;border-radius:22px;padding:18px 20px;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;column-gap:12px;align-items:center}
.cq-ex b{font-size:16px}.cq-ex span{grid-row:2;font-size:14px;color:#4e5878}
.cq-ex strong{grid-row:1/3;grid-column:2;display:flex;flex-direction:column;align-items:center;font-size:34px;font-weight:800;line-height:1;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);-webkit-background-clip:text;background-clip:text;color:transparent}
.cq-ex small{font-size:12px;font-weight:700;color:#4e5878;-webkit-text-fill-color:#4e5878;margin-top:4px}
.cq-r{list-style:none;margin:0;padding:22px 24px;background:#fff;border-radius:26px;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px 26px}
.cq-r li{display:flex;gap:10px;align-items:flex-start;font-size:15.5px;line-height:1.5}.cq-r svg{flex:none;width:20px;height:20px;margin-top:2px}
.cq-why{display:grid;grid-template-columns:260px 1fr;gap:26px;align-items:center;background:#0B1440;color:#fff;border-radius:30px;padding:clamp(20px,3vw,34px)}
.cq-why h3{margin:0 0 8px;font-size:24px}.cq-why p{margin:0;font-size:16.5px;line-height:1.65;color:#d9dcf0}
.cq-dots{display:flex;flex-direction:column;align-items:center;gap:6px}
.cq-dots>div{display:grid;grid-template-columns:repeat(12,1fr);gap:5px;width:100%}
.cq-dots i{display:block;aspect-ratio:1;border-radius:4px;background:linear-gradient(135deg,#FF7B6B,#D45BF0,#4FA8FF);opacity:.25;animation:cqp 1.6s ease-in-out infinite}
@keyframes cqp{0%,100%{opacity:.2}50%{opacity:1}}
.cq-dots b{font-size:40px;font-weight:800;margin-top:8px}.cq-dots span{font-size:14px;color:#c9cde6;text-align:center}
@media (prefers-reduced-motion:reduce){.cq-dots i{animation:none;opacity:.7}}
@media(max-width:760px){.cq-why{grid-template-columns:1fr}.cq-t{min-width:84px}.cq-f em{font-size:22px}.cq-t span{width:48px;height:48px}}`;
document.head.appendChild(css);
})();
