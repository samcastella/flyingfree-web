// FlyingFree · extras del buscador y de hoteles (se carga desde menu.js en Vuelos y Hoteles).
// Hoteles para cualquier destino.
// Vuelos: si el destino no está en nuestra lista de hoteles (p. ej. Honolulu), igualmente ofrecemos «Busca tu hotel» con las fechas del vuelo.
// Hoteles: hoteles.html?q=<ciudad>&in=&out=&adults= busca esa ciudad aunque no esté en la lista (la elige del buscador de sitios).
(function () {
if (window.FFMas) return; window.FFMas = true;
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (es, ...o) => (col >= 0 ? o[col] : es);
const g = (f) => { try { return f(); } catch { return undefined; } };
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const addDays = (s, n) => new Date(new Date(s + "T00:00:00Z").getTime() + n * 864e5).toISOString().slice(0, 10);

// ---------- Buscador de vuelos: ejemplos de «¿Cuándo?», sin el aviso repetido de las 24 h y textos de entrada/salida distintas ----------
if (document.getElementById("whenPick")) {
  Object.assign(window.FF_XT = window.FF_XT || {}, {"VUELTA": ["RETURN", "RETOUR", "RÜCKFLUG", "VOLTA"], "LLEGADA": ["ARRIVAL", "ARRIVÉE", "ANKUNFT", "CHEGADA"], "Elige la ciudad desde la que vuelves a casa. Puedes poner varias: te digo cuál sale mejor.": ["Choose the city you fly home from. You can pick several: I’ll tell you which works best.", "Choisissez la ville d’où vous rentrez. Vous pouvez en mettre plusieurs : je vous dis laquelle est la meilleure.", "Wähle die Stadt, von der du nach Hause fliegst. Du kannst mehrere wählen: Ich sage dir, welche am besten ist.", "Escolha a cidade de onde volta para casa. Pode pôr várias: digo-lhe qual compensa mais."], "Elige la ciudad a la que llegas. Puedes poner varias: te digo cuál sale mejor. En el siguiente paso eliges desde dónde vuelves.": ["Choose the city you fly into. You can pick several: I’ll tell you which works best. In the next step you choose where you fly home from.", "Choisissez la ville d’arrivée. Vous pouvez en mettre plusieurs : je vous dis laquelle est la meilleure. À l’étape suivante, vous choisissez d’où vous rentrez.", "Wähle die Stadt, in der du ankommst. Du kannst mehrere wählen: Ich sage dir, welche am besten ist. Im nächsten Schritt wählst du, von wo du zurückfliegst.", "Escolha a cidade onde chega. Pode pôr várias: digo-lhe qual compensa mais. No passo seguinte escolhe de onde volta."]});
  const EX = [["months", ["Ejemplo: eliges marzo y abril, de 7 a 9 noches, y te damos los mejores resultados. También puedes hacer que todos caigan en los mismos días: de viernes a domingo, de sábado a sábado…", "Example: pick March and April, 7 to 9 nights, and we give you the best results. You can also make them all fall on the same days: Friday to Sunday, Saturday to Saturday…", "Exemple : vous choisissez mars et avril, de 7 à 9 nuits, et nous vous donnons les meilleurs résultats. Vous pouvez aussi les faire tomber sur les mêmes jours : du vendredi au dimanche, du samedi au samedi…", "Beispiel: Du wählst März und April, 7 bis 9 Nächte, und wir zeigen dir die besten Ergebnisse. Du kannst auch alle auf dieselben Tage legen: Freitag bis Sonntag, Samstag bis Samstag…", "Exemplo: escolhe março e abril, de 7 a 9 noites, e damos-lhe os melhores resultados. Também pode fazer com que caiam todos nos mesmos dias: de sexta a domingo, de sábado a sábado…"]], ["range", ["Ejemplo: del 1 al 15 de septiembre, un viaje de 7 noches.", "Example: 1 to 15 September, a 7-night trip.", "Exemple : du 1er au 15 septembre, un voyage de 7 nuits.", "Beispiel: 1. bis 15. September, eine Reise mit 7 Nächten.", "Exemplo: de 1 a 15 de setembro, uma viagem de 7 noites."]], ["exact", ["Ejemplo: ida el 3 de mayo, vuelta el 10.", "Example: out on 3 May, back on the 10th.", "Exemple : aller le 3 mai, retour le 10.", "Beispiel: Hinflug am 3. Mai, Rückflug am 10.", "Exemplo: ida a 3 de maio, volta a 10."]], ["flex", ["Ejemplo: quieres salir entre el 1 y el 5 de mayo y volver entre el 8 y el 10 de mayo.", "Example: you want to leave between 1 and 5 May and come back between 8 and 10 May.", "Exemple : vous voulez partir entre le 1er et le 5 mai et rentrer entre le 8 et le 10 mai.", "Beispiel: Du willst zwischen dem 1. und 5. Mai los und zwischen dem 8. und 10. Mai zurück.", "Exemplo: quer partir entre 1 e 5 de maio e voltar entre 8 e 10 de maio."]]];
  const k = col + 1;
  for (const [m, t] of EX) { const ex = document.querySelector(`#whenPick [data-wm="${m}"] .ex`); if (ex) ex.textContent = t[k] || t[0]; }
  document.querySelector('[data-step="t"] > .note')?.remove();
}
// ---------- Hoteles: ciudades de los viajes preparados sin nombre en español (rompían la búsqueda de cualquier ciudad, p. ej. Honolulu) ----------
{
  let n = 0;
  const fix = () => {
    const H = window.FFHotels; if (!H) { if (n++ < 100) setTimeout(fix, 100); return; }
    H.cityByName = (name) => { const s = String(name).trim().toLowerCase(); return H.HC.find((c) => String(c.n || "").toLowerCase() === s || String(c.es || "").toLowerCase() === s); };
    setInterval(() => { for (const c of H.HC) if (c.es == null && c.n) c.es = c.n; }, 500);
  };
  fix();
}

// ---------- Vuelos: pantalla 0 (presentación) y luego solo las pantallas del buscador ----------
if (document.getElementById("whenPick")) {
  const hero = document.querySelector("main > section.hero, section.hero"), form = document.getElementById("form");
  const css0 = document.createElement("style");
  css0.textContent = `section.hero{display:none!important}
#ffIntro{position:relative;overflow:hidden;border-radius:32px;padding:clamp(28px,5vw,56px);background:linear-gradient(135deg,#FFE6E3 0%,#F4DEFA 45%,#DCEBFF 100%);display:flex;flex-direction:column;gap:22px;box-shadow:0 18px 50px rgb(59 45 143 / .12)}
#ffIntro .kick{align-self:flex-start;font-size:14px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;background:#fff;border-radius:999px;padding:8px 16px;color:#6b4fd8}
#ffIntro h1{font-size:clamp(34px,5.4vw,60px);max-width:15ch;margin:0}
#ffIntro p{font-size:clamp(17px,2vw,20px);line-height:1.55;max-width:56ch;margin:0;color:#3b4466}
#ffIntro .pts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:4px 0}
#ffIntro .pt{background:rgba(255,255,255,.8);border-radius:20px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start;font-size:15px;line-height:1.45}
#ffIntro .pt i{font-style:normal;font-size:22px;line-height:1}
#ffIntro .pt b{display:block;font-size:16px;margin-bottom:2px}
#ffIntro .go{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;min-height:60px;padding:0 34px;font-size:18px;font-weight:700;letter-spacing:.02em;color:#fff;border:0;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);box-shadow:0 12px 30px rgb(212 91 240 / .3);cursor:pointer}
#ffIntro .plane{position:absolute;right:-30px;top:-30px;width:220px;height:220px;opacity:.18;pointer-events:none}
@media(max-width:640px){#ffIntro{border-radius:26px}#ffIntro .go{align-self:stretch;justify-content:center}#ffIntro .plane{width:140px;height:140px}}`;
  document.head.appendChild(css0);
  const P = (es, en, fr, de, pt) => [es, en, fr, de, pt][col + 1] || es;
  const skip = () => window.FFRestored || /[?&]viaje=/.test(location.search) || /^#(entrar|crear|cuenta|plan)/.test(location.hash) || document.documentElement.classList.contains("ffauthpage") || !document.getElementById("results")?.hidden;
  if (hero && form && !skip()) {
    const box = document.createElement("div"); box.id = "ffIntro";
    box.innerHTML = `<svg class="plane" viewBox="0 0 24 24" aria-hidden="true"><path fill="#6b4fd8" d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-6z"/></svg>
<span class="kick">${P("Buscador de vuelos", "Flight search", "Recherche de vols", "Flugsuche", "Pesquisa de voos")}</span>
<h1>${esc(hero.querySelector("h1")?.textContent || "")}</h1>
<p>${esc(hero.querySelector("p")?.textContent || "")}</p>
<div class="pts">
<div class="pt"><i>📅</i><span><b>${P("Fechas flexibles", "Flexible dates", "Dates flexibles", "Flexible Daten", "Datas flexíveis")}</b>${P("Meses, una franja o días exactos.", "Months, a range or exact days.", "Des mois, une plage ou des jours précis.", "Monate, ein Zeitraum oder genaue Tage.", "Meses, um intervalo ou dias exatos.")}</span></div>
<div class="pt"><i>🕘</i><span><b>${P("Tus horarios", "Your times", "Vos horaires", "Deine Zeiten", "Os seus horários")}</b>${P("Solo vuelos a las horas que te van bien.", "Only flights at times that suit you.", "Seulement des vols aux heures qui vous conviennent.", "Nur Flüge zu Zeiten, die dir passen.", "Só voos às horas que lhe dão jeito.")}</span></div>
<div class="pt"><i>✈️</i><span><b>${P("Vuelos reales", "Real flights", "Vrais vols", "Echte Flüge", "Voos reais")}</b>${P("El más barato de todas las combinaciones.", "The cheapest of every combination.", "Le moins cher de toutes les combinaisons.", "Der günstigste aus allen Kombinationen.", "O mais barato de todas as combinações.")}</span></div>
</div>
<button type="button" class="cta go">${P("EMPEZAR BÚSQUEDA", "START SEARCHING", "COMMENCER LA RECHERCHE", "SUCHE STARTEN", "COMEÇAR A PESQUISA")} →</button>`;
    form.before(box); form.hidden = true;
    box.querySelector(".go").onclick = () => { box.remove(); form.hidden = false; form.scrollIntoView({ behavior: "smooth", block: "start" }); };
    // Si se recupera una búsqueda o salen resultados, fuera la presentación
    const t = setInterval(() => { if (!document.getElementById("ffIntro")) return clearInterval(t); if (window.FFRestored || !document.getElementById("results")?.hidden || document.documentElement.classList.contains("ffauthpage")) { box.remove(); form.hidden = false; clearInterval(t); } }, 300);
  }
  // Noches: al cambiar el mínimo, el máximo pasa a ser el mínimo + 1
  const pairUp = (minId, maxId) => {
    const a = document.getElementById(minId), b = document.getElementById(maxId); if (!a || !b) return;
    const sync = () => setTimeout(() => { const v = parseInt(a.value) || 1; b.value = Math.min(90, v + 1); }, 0);
    a.addEventListener("change", sync); a.addEventListener("input", sync);
    document.addEventListener("click", (e) => { const btn = e.target.closest("button"); if (btn && btn.parentElement?.contains(a) && btn.parentElement.classList.contains("step")) sync(); });
  };
  pairUp("nMin", "nMax"); pairUp("mMin", "mMax");
}
// Textos del proveedor de hoteles: se dice «nuestro portal de reservas asociado»
{
  const RX = /(Las reservas de hotel las gestiona y cobra Nuitee\.|Hotel bookings are handled and charged by Nuitee\.|Les réservations d’hôtel sont gérées et encaissées par Nuitee\.|Hotelbuchungen werden von Nuitee[^.]*\.|As reservas de hotel[^.]*Nuitee[^.]*\.)/;
  const NEW = [["Las reservas de hotel se hacen en nuestro portal de reservas asociado.", "Hotel bookings are made on our partner booking portal.", "Les réservations d’hôtel se font sur notre portail de réservation partenaire.", "Hotelbuchungen erfolgen über unser Partner-Buchungsportal.", "As reservas de hotel fazem-se no nosso portal de reservas parceiro."]][0];
  new MutationObserver(() => { document.querySelectorAll("#resBox span.muted, #out1 span.muted, #multiSec span.muted").forEach((el) => { if (RX.test(el.textContent) && !el.dataset.fx) { el.dataset.fx = 1; el.innerHTML = el.innerHTML.replace(RX, esc(NEW[col + 1] || NEW[0])); } }); }).observe(document.documentElement, { childList: true, subtree: true });
}

// ---------- Resultados de vuelos ----------
const box = document.getElementById("resBox");
if (box) {
  let timer = 0;
  const put = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (box.querySelector("#hotAfter, .htcta, #hotAny") || !box.querySelector(".best")) return;
      const s = window.FFB?.st || g(() => st), o = s?.last?.top?.[0];
      if (!o || !o.depart) return;
      const dest = o.destination, inD = String(o.depart).slice(0, 10);
      const outD = o.ret ? String(o.ret).slice(0, 10) : addDays(inD, 3);
      const name = g(() => cityName(dest)) || dest;
      const ad = Math.max(1, (s.pax?.adults || 1) + (s.pax?.children || 0));
      const fmt = (d) => new Intl.DateTimeFormat(I.loc || "es-ES", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(d + "T00:00:00Z"));
      const href = `hoteles.html?q=${encodeURIComponent(name)}&in=${inD}&out=${outD}&adults=${ad}`;
      const card = document.createElement("div"); card.id = "hotAny"; card.className = "htcta";
      card.innerHTML = `<div class="tx"><span class="tg">${T("Siguiente paso: tu hotel", "Next step: your hotel", "Étape suivante : votre hôtel", "Nächster Schritt: dein Hotel", "Próximo passo: o seu hotel")}</span>
<h3>${esc(T("Hoteles en {c}", "Hotels in {c}", "Hôtels à {c}", "Hotels in {c}", "Hotéis em {c}").replace("{c}", name))}</h3>
<p>${esc(fmt(inD))} – ${esc(fmt(outD))}${o.ret ? "" : " · " + T("cambia las fechas si lo necesitas", "change the dates if you need to", "modifiez les dates si besoin", "ändere die Daten bei Bedarf", "mude as datas se precisar")}</p></div>
<a class="go" href="${href}">${T("BUSCAR HOTELES", "SEARCH HOTELS", "CHERCHER DES HÔTELS", "HOTELS SUCHEN", "PESQUISAR HOTÉIS")} →</a>`;
      const app = box.querySelector(".card.app");
      app ? app.before(card) : box.appendChild(card);
    }, 2500);
  };
  new MutationObserver(() => { if (!box.querySelector("#hotAny")) put(); }).observe(box, { childList: true });
}

// ---------- Página de Hoteles: ?q=ciudad ----------
const qs = new URLSearchParams(location.search), q = qs.get("q");
if (q && !qs.get("city") && document.getElementById("city")) {
  let tries = 0;
  const go = () => {
    const H = window.FFHotels, inp = document.getElementById("city");
    if (!H || !inp) { if (tries++ < 50) setTimeout(go, 100); return; }
    if (qs.get("in")) document.getElementById("in").value = qs.get("in");
    if (qs.get("out")) document.getElementById("out").value = qs.get("out");
    const known = H.cityByName(q);
    if (known) { inp.value = known.n; document.getElementById("go")?.click(); return; }
    // Fuera de la lista: buscamos el sitio y elegimos la primera ciudad que salga
    inp.value = q; inp.focus(); inp.dispatchEvent(new Event("input", { bubbles: true }));
    let n = 0;
    const wait = setInterval(() => {
      const first = document.querySelector(".pk:not([hidden]) .pk-r");
      const spin = document.querySelector(".pk:not([hidden]) .spin");
      if (first && !spin) { clearInterval(wait); first.click(); setTimeout(() => { inp.blur(); document.getElementById("go")?.click(); }, 150); }
      else if (++n > 60) clearInterval(wait);
    }, 150);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(go, 300)); else setTimeout(go, 300);
}
})();
