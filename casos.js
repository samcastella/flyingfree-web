// FlyingFree · portada: «Casos reales» con pestañas por destino, barras de precio y paso automático (opción C).
// Comparaciones reales hechas en diciembre de 2026 (precio por persona primero y, si sabemos cuántos viajaban, el total).
(function () {
const box = document.getElementById("casosC"); if (!box) return;
const I = window.FFI18N || { lang: "es", loc: "es-ES" };
const k = Math.max(0, ["es", "en", "fr", "de", "pt"].indexOf(I.lang));
const L = (a) => (Array.isArray(a) ? a[k] || a[0] : a);
const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (_, x) => v?.[x] ?? "");
const nf = (n) => new Intl.NumberFormat(I.loc || "es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2, useGrouping: "always" }).format(n) + " €";
const TX = {
  kicker: ["Casos reales", "Real examples", "Cas réels", "Echte Beispiele", "Casos reais"],
  h2: ["¿Cuánto se ahorra de verdad?", "How much do you really save?", "Combien économise-t-on vraiment ?", "Wie viel spart man wirklich?", "Quanto se poupa de verdade?"],
  title: ["{d}: {s} menos por persona", "{d}: {s} less per person", "{d} : {s} de moins par personne", "{d}: {s} weniger pro Person", "{d}: menos {s} por pessoa"],
  ag: ["Agencia", "Travel agency", "Agence", "Reisebüro", "Agência"],
  ff: ["Con FlyingFree", "With FlyingFree", "Avec FlyingFree", "Mit FlyingFree", "Com FlyingFree"],
  pp: ["por persona", "per person", "par personne", "pro Person", "por pessoa"],
  save: ["Te ahorras {s} por persona", "You save {s} per person", "Vous économisez {s} par personne", "Du sparst {s} pro Person", "Poupa {s} por pessoa"],
  tot: ["{t} menos en total ({n} personas) · un {p} % menos", "{t} less in total ({n} people) · {p}% less", "{t} de moins au total ({n} personnes) · {p} % de moins", "{t} weniger insgesamt ({n} Personen) · {p} % weniger", "menos {t} no total ({n} pessoas) · menos {p} %"],
  pct: ["un {p} % menos", "{p}% less", "{p} % de moins", "{p} % weniger", "menos {p} %"],
  fine: ["Comparaciones reales hechas en diciembre de 2026 con el mismo tipo de viaje. Los precios cambian cada día.", "Real comparisons made in December 2026 for the same kind of trip. Prices change every day.", "Comparaisons réelles faites en décembre 2026 pour le même type de voyage. Les prix changent chaque jour.", "Echte Vergleiche vom Dezember 2026 für die gleiche Art von Reise. Die Preise ändern sich täglich.", "Comparações reais feitas em dezembro de 2026 para o mesmo tipo de viagem. Os preços mudam todos os dias."],
  try: ["Probar gratis", "Try it free", "Essayer gratuitement", "Kostenlos testen", "Experimentar grátis"],
};
const CASES = [
  { d: ["Bali", "Bali", "Bali", "Bali", "Bali"], ag: 1468, ff: 965,
    agL: ["15 noches · villa 5★", "15 nights · 5★ villa", "15 nuits · villa 5★", "15 Nächte · 5★-Villa", "15 noites · villa 5★"],
    ffL: ["15 noches · villa 5★", "15 nights · 5★ villa", "15 nuits · villa 5★", "15 Nächte · 5★-Villa", "15 noites · villa 5★"],
    lead: ["Quince noches en mayo de 2027, con vuelos desde Madrid y una villa de 5★. La agencia pedía 1.468 € por persona. Con FlyingFree salió por 965 €.",
      "Fifteen nights in May 2027, with flights from Madrid and a 5★ villa. The agency asked €1,468 per person. With FlyingFree it came to €965.",
      "Quinze nuits en mai 2027, avec vols depuis Madrid et une villa 5★. L’agence demandait 1 468 € par personne. Avec FlyingFree : 965 €.",
      "Fünfzehn Nächte im Mai 2027, mit Flügen ab Madrid und einer 5★-Villa. Das Reisebüro wollte 1.468 € pro Person. Mit FlyingFree: 965 €.",
      "Quinze noites em maio de 2027, com voos desde Madrid e uma villa 5★. A agência pedia 1.468 € por pessoa. Com a FlyingFree ficou em 965 €."] },
  { d: ["China", "China", "Chine", "China", "China"], ag: 2145, ff: 1435.5, n: 2, agT: 4290, ffT: 2871,
    agL: ["10 noches · hoteles 3★–4★", "10 nights · 3★–4★ hotels", "10 nuits · hôtels 3★–4★", "10 Nächte · 3★–4★-Hotels", "10 noites · hotéis 3★–4★"],
    ffL: ["12 noches · 4★, Shanghái 5★", "12 nights · 4★, Shanghai 5★", "12 nuits · 4★, Shanghai 5★", "12 Nächte · 4★, Shanghai 5★", "12 noites · 4★, Xangai 5★"],
    lead: ["Dos personas en mayo de 2027. Una agencia low cost ofrecía 10 noches en hoteles de 3★ y 4★ por 4.290 €. Con FlyingFree: 12 noches, todo 4★ y Shanghái en 5★, por 2.871 €.",
      "Two people in May 2027. A budget agency offered 10 nights in 3★ and 4★ hotels for €4,290. With FlyingFree: 12 nights, all 4★ and Shanghai in 5★, for €2,871.",
      "Deux personnes en mai 2027. Une agence low cost proposait 10 nuits en hôtels 3★ et 4★ pour 4 290 €. Avec FlyingFree : 12 nuits, tout en 4★ et Shanghai en 5★, pour 2 871 €.",
      "Zwei Personen im Mai 2027. Ein Billig-Reisebüro bot 10 Nächte in 3★- und 4★-Hotels für 4.290 €. Mit FlyingFree: 12 Nächte, alles 4★ und Shanghai 5★, für 2.871 €.",
      "Duas pessoas em maio de 2027. Uma agência low cost oferecia 10 noites em hotéis 3★ e 4★ por 4.290 €. Com a FlyingFree: 12 noites, tudo 4★ e Xangai 5★, por 2.871 €."] },
  { d: ["Tailandia", "Thailand", "Thaïlande", "Thailand", "Tailândia"], ag: 1691, ff: 1332, n: 4, agT: 6763, ffT: 5330,
    agL: ["12 noches · hoteles 5★", "12 nights · 5★ hotels", "12 nuits · hôtels 5★", "12 Nächte · 5★-Hotels", "12 noites · hotéis 5★"],
    ffL: ["14 noches · hoteles 5★", "14 nights · 5★ hotels", "14 nuits · hôtels 5★", "14 Nächte · 5★-Hotels", "14 noites · hotéis 5★"],
    lead: ["Una familia en septiembre de 2027: dos adultos, dos niños y hoteles de 5★ en Bangkok, Chiang Rai, Chiang Mai, Phuket y Phi Phi. La agencia pedía 6.763 € por 12 noches. Con FlyingFree, 5.330 € y con 2 noches más.",
      "A family in September 2027: two adults, two children and 5★ hotels in Bangkok, Chiang Rai, Chiang Mai, Phuket and Phi Phi. The agency asked €6,763 for 12 nights. With FlyingFree, €5,330 and 2 more nights.",
      "Une famille en septembre 2027 : deux adultes, deux enfants et des hôtels 5★ à Bangkok, Chiang Rai, Chiang Mai, Phuket et Phi Phi. L’agence demandait 6 763 € pour 12 nuits. Avec FlyingFree : 5 330 €, et 2 nuits de plus.",
      "Eine Familie im September 2027: zwei Erwachsene, zwei Kinder und 5★-Hotels in Bangkok, Chiang Rai, Chiang Mai, Phuket und Phi Phi. Das Reisebüro wollte 6.763 € für 12 Nächte. Mit FlyingFree 5.330 € und 2 Nächte mehr.",
      "Uma família em setembro de 2027: dois adultos, duas crianças e hotéis 5★ em Banguecoque, Chiang Rai, Chiang Mai, Phuket e Phi Phi. A agência pedia 6.763 € por 12 noites. Com a FlyingFree, 5.330 € e mais 2 noites."] },
  { d: ["Nueva York + Cancún", "New York + Cancún", "New York + Cancún", "New York + Cancún", "Nova Iorque + Cancún"], ag: 1795, ff: 1361, n: 2, agT: 3590, ffT: 2722,
    agL: ["Logitravel · 3★ y 4★", "Logitravel · 3★ and 4★", "Logitravel · 3★ et 4★", "Logitravel · 3★ und 4★", "Logitravel · 3★ e 4★"],
    ffL: ["4★ y 5★ todo incluido", "4★ and 5★ all-inclusive", "4★ et 5★ tout compris", "4★ und 5★ all inclusive", "4★ e 5★ tudo incluído"],
    lead: ["Dos personas en marzo: 4 noches en Nueva York y 3 en la Riviera Maya con todo incluido. Logitravel pedía 3.590 € con 3★ en Nueva York y 4★ en Cancún. Con FlyingFree, 2.722 € con 4★ y 5★.",
      "Two people in March: 4 nights in New York and 3 all-inclusive on the Riviera Maya. Logitravel asked €3,590 with 3★ in New York and 4★ in Cancún. With FlyingFree, €2,722 with 4★ and 5★.",
      "Deux personnes en mars : 4 nuits à New York et 3 en tout compris sur la Riviera Maya. Logitravel demandait 3 590 € avec 3★ à New York et 4★ à Cancún. Avec FlyingFree : 2 722 € en 4★ et 5★.",
      "Zwei Personen im März: 4 Nächte in New York und 3 all inclusive an der Riviera Maya. Logitravel wollte 3.590 € mit 3★ in New York und 4★ in Cancún. Mit FlyingFree 2.722 € mit 4★ und 5★.",
      "Duas pessoas em março: 4 noites em Nova Iorque e 3 em tudo incluído na Riviera Maya. A Logitravel pedia 3.590 € com 3★ em Nova Iorque e 4★ em Cancún. Com a FlyingFree, 2.722 € com 4★ e 5★."] },
  { d: ["Nueva York", "New York", "New York", "New York", "Nova Iorque"], ag: 1202.6, ff: 823.5,
    agL: ["Logitravel · 7 noches · 4★", "Logitravel · 7 nights · 4★", "Logitravel · 7 nuits · 4★", "Logitravel · 7 Nächte · 4★", "Logitravel · 7 noites · 4★"],
    ffL: ["7 noches · hotel 4★", "7 nights · 4★ hotel", "7 nuits · hôtel 4★", "7 Nächte · 4★-Hotel", "7 noites · hotel 4★"],
    lead: ["Siete noches con hotel de 4★ en los dos casos. Logitravel anuncia «desde 699 €», pero en las mismas fechas pedía 1.202,60 € por persona. Con FlyingFree, 823,50 €.",
      "Seven nights with a 4★ hotel in both cases. Logitravel advertises “from €699”, but for the same dates it asked €1,202.60 per person. With FlyingFree, €823.50.",
      "Sept nuits avec hôtel 4★ dans les deux cas. Logitravel annonce « dès 699 € », mais aux mêmes dates demandait 1 202,60 € par personne. Avec FlyingFree : 823,50 €.",
      "Sieben Nächte mit 4★-Hotel in beiden Fällen. Logitravel wirbt mit „ab 699 €“, verlangte zu denselben Daten aber 1.202,60 € pro Person. Mit FlyingFree 823,50 €.",
      "Sete noites com hotel 4★ nos dois casos. A Logitravel anuncia «desde 699 €», mas nas mesmas datas pedia 1.202,60 € por pessoa. Com a FlyingFree, 823,50 €."] },
  { d: ["Cancún", "Cancún", "Cancún", "Cancún", "Cancún"], ag: 1405, ff: 1269.5, n: 2, agT: 2810, ffT: 2539,
    agL: ["Logitravel · 7 noches · 5★ TI", "Logitravel · 7 nights · 5★ AI", "Logitravel · 7 nuits · 5★ TC", "Logitravel · 7 Nächte · 5★ AI", "Logitravel · 7 noites · 5★ TI"],
    ffL: ["7 noches · 5★ todo incluido", "7 nights · 5★ all-inclusive", "7 nuits · 5★ tout compris", "7 Nächte · 5★ all inclusive", "7 noites · 5★ tudo incluído"],
    lead: ["Siete noches en un 5★ con todo incluido en enero de 2027, con vuelo directo. En la misma fecha, Logitravel pedía 1.405 € por persona. Con FlyingFree, 1.269,50 €.",
      "Seven nights at an all-inclusive 5★ in January 2027, with a direct flight. On the same date Logitravel asked €1,405 per person. With FlyingFree, €1,269.50.",
      "Sept nuits dans un 5★ tout compris en janvier 2027, vol direct. À la même date, Logitravel demandait 1 405 € par personne. Avec FlyingFree : 1 269,50 €.",
      "Sieben Nächte in einem 5★ All-inclusive-Hotel im Januar 2027, mit Direktflug. Am selben Datum wollte Logitravel 1.405 € pro Person. Mit FlyingFree 1.269,50 €.",
      "Sete noites num 5★ tudo incluído em janeiro de 2027, com voo direto. Na mesma data, a Logitravel pedia 1.405 € por pessoa. Com a FlyingFree, 1.269,50 €."] },
  { d: ["Londres", "London", "Londres", "London", "Londres"], ag: 221, ff: 142.5,
    agL: ["3 noches · hotel 4★", "3 nights · 4★ hotel", "3 nuits · hôtel 4★", "3 Nächte · 4★-Hotel", "3 noites · hotel 4★"],
    ffL: ["3 noches · hotel 4★", "3 nights · 4★ hotel", "3 nuits · hôtel 4★", "3 Nächte · 4★-Hotel", "3 noites · hotel 4★"],
    lead: ["Tres noches con hotel de 4★: 142,50 € por persona con FlyingFree (32 € de vuelo y 110,50 € de hotel), frente a 221 € de la agencia.",
      "Three nights with a 4★ hotel: €142.50 per person with FlyingFree (€32 flight and €110.50 hotel), versus €221 from the agency.",
      "Trois nuits en hôtel 4★ : 142,50 € par personne avec FlyingFree (32 € de vol et 110,50 € d’hôtel), contre 221 € à l’agence.",
      "Drei Nächte im 4★-Hotel: 142,50 € pro Person mit FlyingFree (32 € Flug und 110,50 € Hotel) statt 221 € beim Reisebüro.",
      "Três noites com hotel 4★: 142,50 € por pessoa com a FlyingFree (32 € de voo e 110,50 € de hotel), contra 221 € da agência."] },
];

box.innerHTML = `${box.dataset.compact ? "" : `<span class="cc-kick">${L(TX.kicker)}</span><h2 class="cc-h2">${L(TX.h2)}</h2>`}
<div class="cc-panel" aria-live="polite"></div>
<div class="cc-nav"><div class="cc-tabs" role="tablist"></div><div class="cc-arrows"><button type="button" class="cc-arr" data-d="-1" aria-label="←">←</button><button type="button" class="cc-arr" data-d="1" aria-label="→">→</button></div></div><p class="cc-fine">${L(TX.fine)}</p>`;
const tabs = box.querySelector(".cc-tabs"), panel = box.querySelector(".cc-panel");
let i = 0, timer = 0, paused = false;
function draw() {
  tabs.innerHTML = CASES.map((c, j) => `<button type="button" role="tab" class="cc-tab${j === i ? " on" : ""}" aria-selected="${j === i}" aria-label="${L(c.d)}" title="${L(c.d)}" data-j="${j}"><i></i></button>`).join("");
  const c = CASES[i], s = c.ag - c.ff, p = Math.round((s / c.ag) * 100);
  const sub = c.n ? fill(L(TX.tot), { t: nf(c.agT - c.ffT), n: c.n, p }) : fill(L(TX.pct), { p });
  panel.classList.remove("anim"); void panel.offsetWidth; panel.classList.add("anim");
  panel.innerHTML = `<div class="cc-left"><h3>${fill(L(TX.title), { d: L(c.d), s: nf(s) })}</h3><p>${L(c.lead)}</p>
${box.dataset.compact ? "" : `<a class="cc-cta cc-cta-d" href="buscar.html">${L(TX.try)} →</a>`}</div>
<div class="cc-right">
<div class="cc-bar ag"><div class="cc-top"><span>${L(TX.ag)}</span><span class="m">${L(c.agL)}</span></div><div class="cc-track"><div class="cc-fill" style="width:0">${nf(c.ag)}</div></div></div>
<div class="cc-bar ff"><div class="cc-top"><span>${L(TX.ff)}</span><span class="m">${L(c.ffL)}</span></div><div class="cc-track"><div class="cc-fill" style="width:0">${nf(c.ff)}</div></div></div>
<span class="m" style="font-size:14px;margin-top:-10px">${L(TX.pp)}</span>
<div class="cc-save"><b>${fill(L(TX.save), { s: nf(s) })}</b><span>${sub}</span></div></div>
${box.dataset.compact ? "" : `<div class="cc-ctaw"><a class="cc-cta" href="buscar.html">${L(TX.try)} →</a></div>`}`;
  requestAnimationFrame(() => setTimeout(() => { const f = panel.querySelectorAll(".cc-fill"); f[0].style.width = "100%"; f[1].style.width = Math.max(18, Math.round((c.ff / c.ag) * 100)) + "%"; }, 60));
  clearTimeout(timer); if (!paused) timer = setTimeout(() => { i = (i + 1) % CASES.length; draw(); }, 7000);
}
const go = (n) => { i = (n + CASES.length) % CASES.length; draw(); };
tabs.onclick = (e) => { const b = e.target.closest("[data-j]"); if (b) go(+b.dataset.j); };
box.querySelectorAll(".cc-arr").forEach((b) => b.onclick = () => go(i + +b.dataset.d));
// En el móvil se pasa también deslizando el dedo
let x0 = null;
panel.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
panel.addEventListener("touchend", (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); });
box.addEventListener("mouseenter", () => { paused = true; clearTimeout(timer); tabs.classList.add("paused"); });
box.addEventListener("mouseleave", () => { paused = false; tabs.classList.remove("paused"); draw(); });
const css = document.createElement("style");
css.textContent = `#casosC{display:flex;flex-direction:column}
.cc-kick{font-size:18px;font-weight:600;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);-webkit-background-clip:text;background-clip:text;color:transparent;align-self:flex-start}
.cc-h2{margin:10px 0 0;font-size:clamp(36px,4.6vw,56px);line-height:1.1;font-weight:700;letter-spacing:-.02em}
.cc-nav{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:26px}
.cc-tabs{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.cc-tab{position:relative;overflow:hidden;width:10px;height:10px;padding:0;border:0;border-radius:999px;background:#d8d3f3;cursor:pointer;transition:width .3s}
.cc-tab.on{width:42px}
.cc-tab i{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF)}
.cc-tab.on i{animation:ccfill 7s linear forwards}.cc-tabs.paused .cc-tab.on i{animation-play-state:paused}
.cc-arrows{display:flex;gap:10px}.cc-arr{width:48px;height:48px;border-radius:50%;border:1px solid #dedaf5;background:#fff;font-size:20px;color:#0B1440;cursor:pointer}.cc-arr:hover{border-color:#D45BF0}
@keyframes ccfill{to{width:100%}}
.cc-panel{display:flex;flex-wrap:wrap;gap:40px;align-items:center;margin-top:30px;touch-action:pan-y}#casosC[data-compact] .cc-panel{margin-top:0}
.cc-panel.anim{animation:ccfade .45s ease}@keyframes ccfade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.cc-left{flex:1 1 380px;display:flex;flex-direction:column;gap:16px}
.cc-left h3{margin:0;font-size:clamp(26px,2.6vw,32px);letter-spacing:-.01em}
.cc-left p{margin:0;font-size:18px;line-height:1.6;color:#4e5878}
.cc-ctaw{flex:1 1 100%;display:none;justify-content:center;margin-top:-14px}
@media(max-width:899px){.cc-ctaw{display:flex}.cc-cta-d{display:none}}
.cc-cta{align-self:flex-start;text-decoration:none;color:#fff;font-weight:700;font-size:17px;padding:15px 30px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF)}
.cc-right{flex:1 1 480px;display:flex;flex-direction:column;gap:20px;border-radius:28px;padding:28px;background:#F1EFFF}
.cc-right .m{color:#4e5878}
.cc-bar{display:flex;flex-direction:column;gap:8px}.cc-top{display:flex;justify-content:space-between;gap:10px;font-weight:700;flex-wrap:wrap}
.cc-top .m{font-weight:600;font-size:14px}
.cc-track{height:46px;border-radius:14px;background:#fff;overflow:hidden}
.cc-fill{box-sizing:border-box;height:100%;border-radius:14px;display:flex;align-items:center;justify-content:flex-end;padding:0 14px;font-weight:800;color:#fff;white-space:nowrap;transition:width .8s cubic-bezier(.2,.8,.2,1)}
.cc-bar.ag .cc-fill{background:#9aa0bb}.cc-bar.ff .cc-fill{background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF)}
.cc-save{border-radius:20px;padding:18px 22px;background:#0B1440;color:#fff;display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center}
.cc-save b{font-size:24px}.cc-save span{opacity:.85;font-size:16px}
.cc-fine{margin:22px 0 0;font-size:13px;line-height:1.5;color:#5b6583}`;
document.head.appendChild(css);
draw();
})();
