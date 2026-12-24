// FlyingFree · Planes: «¿Merece la pena pagar?» — poco texto y muy visual: el calendario del «desde» de las agencias,
// el ahorro de cada viaje real en barras (precio por persona) y «cancelas cuando quieras».
(function () {
const box = document.getElementById("merece"); if (!box) return;
const I = window.FFI18N || { lang: "es", loc: "es-ES" };
const k = Math.max(0, ["es", "en", "fr", "de", "pt"].indexOf(I.lang));
const L = (a) => (Array.isArray(a) ? a[k] || a[0] : a);
const nf = (n) => new Intl.NumberFormat(I.loc || "es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2, useGrouping: "always" }).format(n) + " €";
const X = {
  kick: ["¿Merece la pena pagar?", "Is it worth paying?", "Est-ce que ça vaut le coup ?", "Lohnt es sich zu zahlen?", "Vale a pena pagar?"],
  h2: ["Mismo viaje, mucho menos", "Same trip, much less", "Même voyage, beaucoup moins cher", "Gleiche Reise, viel weniger", "A mesma viagem, muito menos"],
  sub: ["Viajes reales comparados con agencias. Precio por persona.", "Real trips compared with travel agencies. Price per person.", "Voyages réels comparés aux agences. Prix par personne.", "Echte Reisen im Vergleich mit Reisebüros. Preis pro Person.", "Viagens reais comparadas com agências. Preço por pessoa."],
  tag: ["El truco del «desde»", "The “from” trick", "L’astuce du « dès »", "Der „ab“-Trick", "O truque do «desde»"],
  calT: ["Anuncian 899 €. Cobran 1.695 €.", "They advertise €899. They charge €1,695.", "Ils annoncent 899 €. Ils facturent 1 695 €.", "Sie werben mit 899 €. Sie verlangen 1.695 €.", "Anunciam 899 €. Cobram 1.695 €."],
  calS: ["Bangkok y Phuket, septiembre 2027", "Bangkok and Phuket, September 2027", "Bangkok et Phuket, septembre 2027", "Bangkok und Phuket, September 2027", "Banguecoque e Phuket, setembro 2027"],
  ag: ["Agencia", "Agency", "Agence", "Reisebüro", "Agência"], ff: ["FlyingFree", "FlyingFree", "FlyingFree", "FlyingFree", "FlyingFree"],
  agF: ["Casi todo el mes", "Almost every day", "Presque tout le mois", "Fast den ganzen Monat", "Quase todo o mês"], ffF: ["Cualquier día", "Any day", "N’importe quel jour", "An jedem Tag", "Qualquer dia"],
  lAn: ["«Desde» anunciado", "Advertised “from”", "« Dès » annoncé", "Beworbenes „ab“", "«Desde» anunciado"], lAg: ["Precio real", "Real price", "Prix réel", "Echter Preis", "Preço real"],
  wk: [["L", "M", "X", "J", "V", "S", "D"], ["M", "T", "W", "T", "F", "S", "S"], ["L", "M", "M", "J", "V", "S", "D"], ["M", "D", "M", "D", "F", "S", "S"], ["S", "T", "Q", "Q", "S", "S", "D"]],
  barsT: ["Lo que ahorras en cada viaje", "What you save on each trip", "Ce que vous économisez par voyage", "Was du pro Reise sparst", "O que poupa em cada viagem"],
  cancel: ["Sin permanencia: cancelas cuando quieras", "No commitment: cancel whenever you want", "Sans engagement : résiliez quand vous voulez", "Keine Bindung: jederzeit kündbar", "Sem permanência: cancela quando quiser"],
  plan: ["Premium · 7,99 € al mes", "Premium · €7.99 a month", "Premium · 7,99 € par mois", "Premium · 7,99 € im Monat", "Premium · 7,99 € por mês"],
  when: ["Comparaciones hechas en diciembre de 2026. Los precios cambian cada día.", "Comparisons made in December 2026. Prices change every day.", "Comparaisons faites en décembre 2026. Les prix changent chaque jour.", "Vergleiche vom Dezember 2026. Die Preise ändern sich täglich.", "Comparações feitas em dezembro de 2026. Os preços mudam todos os dias."],
  helpT: ["¿Te cuesta encontrar lo que buscas?", "Struggling to find what you want?", "Du mal à trouver ce que vous cherchez ?", "Findest du nicht, was du suchst?", "Custa-lhe encontrar o que procura?"],
  helpP: ["Si eres Premium o Plus, cuéntanos tu viaje y te ayudamos a montarlo: fechas, orden de ciudades y hoteles.", "If you're Premium or Plus, tell us about your trip and we'll help you put it together: dates, city order and hotels.", "Si vous êtes Premium ou Plus, racontez-nous votre voyage et nous vous aidons à l’organiser : dates, ordre des villes et hôtels.", "Mit Premium oder Plus erzählst du uns von deiner Reise und wir helfen dir: Termine, Reihenfolge der Städte und Hotels.", "Se é Premium ou Plus, conte-nos a sua viagem e ajudamos a montá-la: datas, ordem das cidades e hotéis."],
  helpB: ["Pide ayuda", "Ask for help", "Demander de l’aide", "Hilfe anfragen", "Pedir ajuda"],
  cta: ["Hazte Premium", "Go Premium", "Passer à Premium", "Premium holen", "Passar a Premium"],
};
// Viajes reales (precio por persona)
const TRIPS = [
  [["Bangkok + Phuket", "Bangkok + Phuket", "Bangkok + Phuket", "Bangkok + Phuket", "Banguecoque + Phuket"], ["8 noches · 5★", "8 nights · 5★", "8 nuits · 5★", "8 Nächte · 5★", "8 noites · 5★"], 1447.5, 887.5],
  [["Londres", "London", "Londres", "London", "Londres"], ["3 noches · 4★", "3 nights · 4★", "3 nuits · 4★", "3 Nächte · 4★", "3 noites · 4★"], 221, 142.5],
  [["Bali", "Bali", "Bali", "Bali", "Bali"], ["15 noches · villa 5★", "15 nights · 5★ villa", "15 nuits · villa 5★", "15 Nächte · 5★-Villa", "15 noites · villa 5★"], 1468, 965],
  [["China", "China", "Chine", "China", "China"], ["12 noches · 4★–5★", "12 nights · 4★–5★", "12 nuits · 4★–5★", "12 Nächte · 4★–5★", "12 noites · 4★–5★"], 2145, 1435.5],
  [["Nueva York", "New York", "New York", "New York", "Nova Iorque"], ["7 noches · 4★", "7 nights · 4★", "7 nuits · 4★", "7 Nächte · 4★", "7 noites · 4★"], 1202.6, 823.5],
  [["Nueva York + Cancún", "New York + Cancún", "New York + Cancún", "New York + Cancún", "Nova Iorque + Cancún"], ["7 noches · 4★ y 5★", "7 nights · 4★ and 5★", "7 nuits · 4★ et 5★", "7 Nächte · 4★ und 5★", "7 noites · 4★ e 5★"], 1795, 1361],
  [["Tailandia en familia", "Thailand, family trip", "Thaïlande en famille", "Thailand mit Familie", "Tailândia em família"], ["14 noches · 5★", "14 nights · 5★", "14 nuits · 5★", "14 Nächte · 5★", "14 noites · 5★"], 1690.75, 1332.5],
  [["Cancún todo incluido", "Cancún all-inclusive", "Cancún tout compris", "Cancún all inclusive", "Cancún tudo incluído"], ["7 noches · 5★", "7 nights · 5★", "7 nuits · 5★", "7 Nächte · 5★", "7 noites · 5★"], 1405, 1269.5],
].map(([n, d, a, f]) => ({ n, d, a, f, p: Math.round((1 - f / a) * 100) })).sort((x, y) => y.p - x.p);
// Calendario de septiembre de 2027 (empieza en miércoles): agencia 899 € un día, 1.295 € otro y 1.695 € el resto; FlyingFree, vuelo + hotel de cada día
const AG = (d) => (d === 15 ? 899 : d === 2 ? 1295 : 1695);
const FF = [980, 980, 1070, 1068, 888, 1044, 1016, 940, 940, 1062, 984, 894, 998, 976, 946, 940, 1062, 952, 942, 1044, 1048, 940, 940, 1062, 952, 972, 1044, 1052, 996, 1070];
const cal = (which) => {
  let h = '<div class="bl"></div>'.repeat(2);
  for (let d = 1; d <= 30; d++) {
    const v = which === "ag" ? AG(d) : FF[d - 1];
    const cls = which === "ag" ? (d === 15 ? "an" : "") : "ff";
    h += `<div class="${cls}"><span>${d}</span><b>${new Intl.NumberFormat(I.loc || "es-ES", { useGrouping: "always" }).format(v)}</b></div>`;
  }
  return h;
};
const wk = `<div class="wk">${L(X.wk).map((x) => `<span>${x}</span>`).join("")}</div>`;
const CHECK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
box.innerHTML = `<div class="mr-h"><span class="mr-kick">${L(X.kick)}</span><h2>${L(X.h2)}</h2><p>${L(X.sub)}</p></div>
<div class="mr-cal">
<div class="mr-calh"><span class="mr-tag">${L(X.tag)}</span><h3>${L(X.calT)}</h3><span class="mr-mut">${L(X.calS)}</span></div>
<div class="cals">
<div class="cal"><div class="cal-h"><b>${L(X.ag)}</b></div>${wk}<div class="days">${cal("ag")}</div><div class="cal-f"><small>${L(X.agF)}</small><b>${nf(1695)}</b></div></div>
<div class="cal ffc"><div class="cal-h"><b>${L(X.ff)}</b></div>${wk}<div class="days">${cal("ff")}</div><div class="cal-f"><small>${L(X.ffF)}</small><b class="g">888–1.070 €</b></div></div>
</div>
<div class="leg"><span><i style="background:#2b5b94"></i>${L(X.lAn)}</span><span><i style="background:#c9cde0"></i>${L(X.lAg)}</span><span><i style="background:#2fb37a"></i>FlyingFree</span></div>
</div>
<div class="mr-casos"><div id="casosC"></div></div>
<div class="mr-end"><div class="mr-cancel">${CHECK}<span>${L(X.cancel)}</span></div><span class="mr-plan">${L(X.plan)}</span><a class="mr-cta" href="#planes">${L(X.cta)} →</a></div>
<p class="mr-when">${L(X.when)}</p>`;
const hp = document.getElementById("ayudaP");
if (hp) hp.innerHTML = `<div class="mr-help"><span class="mr-hic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg></span><div><h3>${L(X.helpT)}</h3><p>${L(X.helpP)}</p></div><a class="mr-hb" href="contacto.html?asunto=ayuda">${L(X.helpB)} →</a></div>`;
box.querySelector(".mr-cta").onclick = (e) => { const p = document.querySelector(".plans"); if (p) { e.preventDefault(); p.scrollIntoView({ behavior: "smooth", block: "start" }); } };
const css = document.createElement("style");
css.textContent = `#merece{display:flex;flex-direction:column;gap:22px}
.mr-h{text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}
.mr-kick{font-size:17px;font-weight:700;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);-webkit-background-clip:text;background-clip:text;color:transparent}
.mr-h h2{margin:0;font-size:clamp(32px,4.4vw,50px);line-height:1.08;letter-spacing:-.02em}.mr-h p{margin:0;font-size:17px;color:#4e5878}
.mr-mut{color:#4e5878;font-size:14px}
.mr-casos{background:#fff;border-radius:30px;padding:clamp(18px,3vw,32px)}
.mr-cal,.mr-bars{background:#fff;border-radius:30px;padding:clamp(18px,3vw,32px);display:flex;flex-direction:column;gap:16px}
.mr-calh{display:flex;flex-direction:column;gap:6px}.mr-calh h3,.mr-bars h3{margin:0;font-size:clamp(22px,2.8vw,30px);letter-spacing:-.01em}
.mr-tag{align-self:flex-start;font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#b4398f;background:#fbe5f6;border-radius:999px;padding:5px 12px}
.cals{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.cal{background:#F1EFFF;border-radius:22px;padding:14px}.cal.ffc{background:#EEF9F3}
.cal-h{font-size:16px;margin-bottom:8px}
.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:4px;text-align:center;font-size:11px;font-weight:700;color:#4e5878}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.days div{aspect-ratio:1/1;border-radius:9px;display:flex;flex-direction:column;justify-content:center;align-items:center;background:#e4e6f0;color:#7b819c;font-size:10px;line-height:1.15}
.days div b{font-size:11.5px;color:#444b68}.days .bl{background:none}
.days .an{background:#2b5b94;color:#fff}.days .an b{color:#fff}
.days .ff{background:#cdeedd;color:#16805a}.days .ff b{color:#11663f}
.cal-f{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid #dedaf5}
.cal-f small{font-size:12.5px;font-weight:700;color:#4e5878}.cal-f b{font-size:22px;font-weight:800}.cal-f .g{color:#16805a}
.leg,.mb-leg{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:12.5px;color:#4e5878}.leg i,.mb-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
.mb{display:grid;grid-template-columns:minmax(120px,190px) 1fr 64px;gap:14px;align-items:center}
.mb-n{display:flex;flex-direction:column}.mb-n b{font-size:15px}.mb-n span{font-size:12.5px;color:#4e5878}
.mb-g{display:flex;flex-direction:column;gap:4px}
.mb-a,.mb-f{height:24px;border-radius:8px;display:flex;align-items:center;justify-content:flex-end;padding:0 10px;box-sizing:border-box;font-size:12.5px;font-weight:800;white-space:nowrap}
.mb-a{background:#e1e3ee;color:#5b6283}.mb-f{background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);color:#fff}
.mb-p{justify-self:end;font-weight:800;color:#16805a;background:#ddf3e8;border-radius:999px;padding:6px 10px;font-size:14px;white-space:nowrap}
.mr-end{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px 20px}
.mr-cancel{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:17px;color:#16805a;background:#ddf3e8;border-radius:999px;padding:12px 20px}
.mr-plan{font-weight:700;color:#4e5878}
.mr-cta{text-decoration:none;color:#fff;font-weight:700;font-size:17px;padding:15px 30px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF)}
.mr-help{background:#fff;border-radius:30px;padding:clamp(20px,3vw,32px);display:flex;flex-wrap:wrap;align-items:center;gap:16px 22px}
.mr-help>div{flex:1 1 320px}.mr-help h3{margin:0;font-size:clamp(22px,2.6vw,28px)}.mr-help p{margin:6px 0 0;color:#4e5878;font-size:16px}
.mr-hic{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:18px;background:linear-gradient(180deg,#ffe6e3,#f4defa,#dcebff);color:#6b4fd8}
.mr-hb{flex:none;text-decoration:none;color:#fff;background:#0B1440;font-weight:700;padding:14px 26px;border-radius:999px}
.mr-when{margin:0;text-align:center;font-size:12.5px;color:#5b6583}
@media(max-width:760px){.cals{grid-template-columns:1fr}.mb{grid-template-columns:1fr auto;gap:6px 10px}.mb-g{grid-column:1/-1;order:3}.days div{font-size:9.5px}}`;
document.head.appendChild(css);
})();
