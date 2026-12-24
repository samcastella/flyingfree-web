// FlyingFree · Hoteles: botones para comprar cada vuelo (vienen de los resultados de vuelos en ?vuelo=…)
(function () {
if (window.FFFlightLinks) return; window.FFFlightLinks = true;
let links = [];
try {
  const q = new URLSearchParams(location.search).get("vuelo");
  if (q) links = (JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g, "+").replace(/_/g, "/"))))).links || []).filter((x) => /^https:\/\/www\.google\.com\//.test(x.u || ""));
} catch {}
if (!links.length) return;
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (es, ...o) => (col >= 0 ? o[col] : es);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const note = T("Cada vuelo se compra aparte en Google Flights (o con la aerolínea), con la fecha ya puesta.", "Each flight is bought separately on Google Flights (or with the airline), with the date already set.", "Chaque vol s’achète séparément sur Google Flights (ou auprès de la compagnie), avec la date déjà indiquée.", "Jeder Flug wird einzeln bei Google Flights (oder bei der Airline) gekauft, das Datum ist schon eingetragen.", "Cada voo compra-se à parte no Google Flights (ou com a companhia), com a data já indicada.");
const tip = T("En Google Flights mira la sección «Lo más bajo»: a veces un intermediario tiene un descuento extra. Si vas a facturar equipaje o necesitas algún extra, compara bien lo que cobra cada uno.", "On Google Flights, check the “Lowest” section: sometimes an agent has an extra discount. If you’ll check a bag or need extras, compare what each one charges.", "Sur Google Flights, regardez la section « Le moins cher » : un intermédiaire a parfois une remise en plus. Si vous enregistrez un bagage ou avez besoin d’options, comparez bien ce que chacun facture.", "Schau bei Google Flights in den Bereich „Am günstigsten“: Manchmal hat ein Vermittler einen Extra-Rabatt. Wenn du Gepäck aufgibst oder Extras brauchst, vergleiche genau, was jeder verlangt.", "No Google Flights veja a secção «Mais barato»: às vezes um intermediário tem um desconto extra. Se vai despachar bagagem ou precisa de extras, compare bem o que cada um cobra.");
const css = document.createElement("style");
css.textContent = `#flightBar .fl{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-top:1px solid rgb(255 255 255 / .15);padding-top:12px}
#flightBar .fl a,.flinks a{display:inline-flex;align-items:center;gap:6px;text-decoration:none;font-weight:700;font-size:14px;border-radius:999px;padding:9px 14px;background:#fff;color:#0B1440}
.flinks{display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:20px;background:#0B1440;color:#fff}.flinks div{display:flex;flex-wrap:wrap;gap:8px}
.flinks .tip{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:#FFF7ED;color:#5b4630;font-size:13.5px;line-height:1.5}`;
document.head.appendChild(css);
const A = () => links.map((x) => `<a href="${esc(x.u)}" target="_blank" rel="noopener">✈ ${esc(x.t)} ↗</a>`).join("");
function put() {
  const bar = document.getElementById("flightBar");
  if (bar && !bar.querySelector(".fl")) bar.insertAdjacentHTML("beforeend", `<div class="fl"><small style="opacity:.75;flex:1 1 100%">${esc(note)}</small>${A()}</div>`);
  const dlg = document.getElementById("stepsDlg");
  if (dlg && !dlg.querySelector(".flinks")) {
    const card = [...dlg.querySelectorAll(".card")].at(-1);
    if (card) card.insertAdjacentHTML("beforebegin", `<div class="flinks"><b>${esc(T("Comprar los vuelos", "Buy the flights", "Acheter les vols", "Flüge kaufen", "Comprar os voos"))}</b><small style="opacity:.75">${esc(note)}</small><div>${A()}</div><p class="tip" style="margin:0"><span aria-hidden="true">💡</span><span>${esc(tip)}</span></p></div>`);
  }
}
new MutationObserver(put).observe(document.documentElement, { childList: true, subtree: true });
put();
})();
