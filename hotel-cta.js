// FlyingFree · resultados de vuelos: «Elige tus hoteles» destacado (antes de «¿Te aviso si baja?») y,
// con niños, los hoteles se buscan con los adultos y los niños aparte (no todos como adultos)
(function () {
if (!document.getElementById("resBox") || window.FFHotelCta) return;
window.FFHotelCta = true;
const g = (f) => { try { return f(); } catch { return undefined; } };
const S = () => window.FFB?.st || g(() => st);
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (es, ...o) => (col >= 0 ? o[col] : es);
const box = document.getElementById("resBox");
const css = document.createElement("style");
css.textContent = `.htcta{display:flex;flex-wrap:wrap;align-items:center;gap:20px 28px;margin-top:18px;padding:26px;border-radius:30px;background:linear-gradient(120deg,#FFE6E3,#F4DEFA 50%,#DCEBFF);border:2px solid #fff;box-shadow:0 18px 50px rgb(212 91 240 / .18)}
.htcta svg{flex:none;width:150px;height:auto}
.htcta .tx{flex:1 1 260px;display:flex;flex-direction:column;gap:8px}
.htcta .tg{align-self:flex-start;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:6px 12px;border-radius:999px;background:#fff;color:#6b4fd8}
.htcta h3{font-size:clamp(24px,3vw,30px);margin:0;color:#0B1440}.htcta p{margin:0;color:#4e5878;font-size:16px}
.htcta .go{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:#fff;font-weight:800;font-size:17px;letter-spacing:.02em;padding:16px 28px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);box-shadow:0 12px 28px rgb(212 91 240 / .3);white-space:nowrap}
#hotAfter.hlt{border:2px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF) border-box}
@media(max-width:640px){.htcta{padding:20px}.htcta svg{width:110px}.htcta .go{width:100%;justify-content:center}}`;
document.head.appendChild(css);
const ART = `<svg viewBox="0 0 160 130" aria-hidden="true"><defs><linearGradient id="htg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7B6B"/><stop offset=".5" stop-color="#D45BF0"/><stop offset="1" stop-color="#4FA8FF"/></linearGradient></defs>
<ellipse cx="80" cy="122" rx="70" ry="7" fill="#0B1440" opacity=".08"/>
<path d="M128 120c0-24 3-40 10-52" stroke="#16a36b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M138 68c-10-6-22-4-28 2 9 0 17 1 28-2zm0 0c4-11 14-16 22-14-7 4-13 9-22 14zm0 0c9-6 19-5 22 1-8-1-14-1-22-1z" fill="#16a36b"/>
<rect x="28" y="28" width="84" height="92" rx="10" fill="url(#htg)"/><rect x="40" y="16" width="60" height="18" rx="6" fill="#0B1440"/><text x="70" y="29" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif" letter-spacing="1">HOTEL</text>
${[44, 66, 88].map((y) => [40, 62, 84].map((x) => `<rect x="${x}" y="${y}" width="16" height="14" rx="3" fill="#fff" opacity=".9"/>`).join("")).join("")}
<path d="M60 120v-12a10 10 0 0 1 20 0v12z" fill="#0B1440"/>
<g transform="translate(6 76)"><rect width="38" height="30" rx="8" fill="#fff"/><path d="M8 20h22M8 20v-7h9a5 5 0 0 1 5 5v2M8 13v10M30 20v3" stroke="#0B1440" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
<g transform="translate(112 22)"><circle r="14" cx="14" cy="14" fill="#FFB547"/><path d="M14 6l2.4 5 5.4.6-4 3.7 1.1 5.4-4.9-2.8-4.9 2.8 1.1-5.4-4-3.7 5.4-.6z" fill="#fff"/></g></svg>`;
function fix() {
  const app = box.querySelector(".card.app");
  // Multidestino: tarjeta «Hoteles para esta ruta»
  const a = box.querySelector('a[href^="hoteles.html?modo=varias&start"]');
  const card = a?.closest(".card");
  if (card && !card.classList.contains("htcta")) {
    const href = a.getAttribute("href");
    card.className = "htcta";
    card.removeAttribute("style");
    card.innerHTML = `${ART}<div class="tx"><span class="tg">${T("Siguiente paso", "Next step", "Étape suivante", "Nächster Schritt", "Próximo passo")}</span><h3>${T("Ahora elige tus hoteles", "Now choose your hotels", "Choisissez maintenant vos hôtels", "Jetzt deine Hotels wählen", "Agora escolha os seus hotéis")}</h3>
<p>${T("Ya tenemos las fechas y las noches de cada ciudad: te enseñamos el hotel más barato en cada una y el total del viaje, con los vuelos sumados.", "We already have the dates and nights in each city: we show you the cheapest hotel in each one and the trip total, flights included.", "Nous avons déjà les dates et les nuits de chaque ville : voici l’hôtel le moins cher dans chacune et le total du voyage, vols compris.", "Daten und Nächte pro Stadt stehen schon: Wir zeigen dir das günstigste Hotel in jeder Stadt und die Gesamtsumme mit Flügen.", "Já temos as datas e as noites de cada cidade: mostramos o hotel mais barato em cada uma e o total da viagem, com os voos somados.")}</p></div>
<a class="go" href="${href}">${T("ELEGIR HOTELES", "CHOOSE HOTELS", "CHOISIR LES HÔTELS", "HOTELS WÄHLEN", "ESCOLHER HOTÉIS")} →</a>`;
  }
  const c2 = box.querySelector(".htcta");
  if (c2 && app && app.compareDocumentPosition(c2) & Node.DOCUMENT_POSITION_FOLLOWING) app.before(c2);
  // Un destino: «Hoteles en … para esas fechas»
  const ha = document.getElementById("hotAfter");
  if (ha) {
    ha.classList.add("hlt");
    if (!ha.querySelector(":scope > div:first-child svg")) ha.insertAdjacentHTML("afterbegin", `<div style="display:flex;align-items:center;gap:14px">${ART.replace("<svg", '<svg style="width:84px;height:auto;flex:none"')}<span style="font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:6px 12px;border-radius:999px;background:#F1EFFF;color:#6b4fd8">${T("Siguiente paso: tu hotel", "Next step: your hotel", "Étape suivante : votre hôtel", "Nächster Schritt: dein Hotel", "Próximo passo: o seu hotel")}</span></div>`);
    if (app && app.compareDocumentPosition(ha) & Node.DOCUMENT_POSITION_FOLLOWING) app.before(ha);
    // Con niños: el texto dice adultos y niños por separado
    const s = S(), k = s?.pax?.children || 0;
    if (k) for (const m of ha.querySelectorAll("span.muted")) {
      const tot = (s.pax.adults || 1) + k, re = new RegExp(`\\b${tot} (adultos|adults|adultes|Erwachsene)\\b`);
      if (re.test(m.textContent) && !m.dataset.kf) { m.dataset.kf = 1; m.textContent = m.textContent.replace(re, `${s.pax.adults} ${T("adultos", "adults", "adultes", "Erwachsene", "adultos")} · ${k} ${k === 1 ? T("niño", "child", "enfant", "Kind", "criança") : T("niños", "children", "enfants", "Kinder", "crianças")}`); }
    }
  }
}
new MutationObserver(fix).observe(box, { childList: true, subtree: true });
fix();
// Hoteles desde el buscador de vuelos: con niños, adultos aparte y niños con edad (como en la página de Hoteles)
const f0 = window.fetch.bind(window);
window.fetch = (u, o) => {
  try {
    if (typeof u === "string" && u.includes("/functions/v1/web-hotels") && o && typeof o.body === "string") {
      const s = S(), k = s?.pax?.children || 0;
      const b = JSON.parse(o.body);
      if (k && !b.children && b.adults === (s.pax.adults || 1) + k) { b.adults = Math.max(1, s.pax.adults || 1); b.children = Array(k).fill(8); o = { ...o, body: JSON.stringify(b) }; }
    }
  } catch { /* se manda tal cual */ }
  return f0(u, o);
};
})();
