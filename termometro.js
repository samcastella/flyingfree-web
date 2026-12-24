// FlyingFree · termómetro de precio: debajo de la mejor opción, una barra entre nuestro precio
// y el más caro que hemos visto en la misma búsqueda, y el botón para seguir el precio cada día.
(function () {
if (window.FFTermometro) return; window.FFTermometro = true;
const box = document.getElementById("resBox"); if (!box) return;
const g = (f) => { try { return f(); } catch { return undefined; } };
const S = () => window.FFB?.st || g(() => st);
// Lo que gasta un seguimiento: cada mañana, 1 búsqueda por destino (multidestino, 2)
const costLine = () => { const s = S() || {}; const n = s.trip === "multi" ? 2 : Math.max(1, s.dest?.size || 1);
  return n === 1 ? T("Cada mañana gasta 1 búsqueda de tu plan (unas 30 al mes).") : T("Cada mañana gasta {n} búsquedas de tu plan (unas {m} al mes).", { n, m: n * 30 }); };
const I = window.FFI18N || { lang: "es", loc: "es-ES" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const L = {
  "Es el precio más bajo": ["It’s the lowest price", "C’est le prix le plus bas", "Das ist der niedrigste Preis", "É o preço mais baixo"],
  "de {n} combinaciones que hemos probado": ["of {n} combinations we tried", "sur {n} combinaisons testées", "von {n} geprüften Kombinationen", "de {n} combinações que testámos"],
  "tu precio": ["your price", "votre prix", "dein Preis", "o seu preço"],
  "el más caro que vimos": ["the most expensive we saw", "le plus cher vu", "der teuerste, den wir sahen", "o mais caro que vimos"],
  "¿Te gustaría todavía más barato?": ["Want it even cheaper?", "Encore moins cher ?", "Noch günstiger?", "Quer ainda mais barato?"],
  "Haz un seguimiento del precio y te iremos informando cada día.": ["Track the price and we’ll keep you posted every day.", "Suivez le prix et nous vous tiendrons informé chaque jour.", "Verfolge den Preis und wir halten dich jeden Tag auf dem Laufenden.", "Siga o preço e vamos informando todos os dias."],
  "Cada mañana gasta 1 búsqueda de tu plan (unas 30 al mes).": ["Each morning it uses 1 search from your plan (about 30 a month).", "Chaque matin, il utilise 1 recherche de votre forfait (environ 30 par mois).", "Jeden Morgen verbraucht sie 1 Suche deines Tarifs (etwa 30 im Monat).", "Todas as manhãs gasta 1 pesquisa do seu plano (cerca de 30 por mês)."],
  "Cada mañana gasta {n} búsquedas de tu plan (unas {m} al mes).": ["Each morning it uses {n} searches from your plan (about {m} a month).", "Chaque matin, il utilise {n} recherches de votre forfait (environ {m} par mois).", "Jeden Morgen verbraucht sie {n} Suchen deines Tarifs (etwa {m} im Monat).", "Todas as manhãs gasta {n} pesquisas do seu plano (cerca de {m} por mês)."],
  "Seguir este precio": ["Track this price", "Suivre ce prix", "Preis verfolgen", "Seguir este preço"],
  "Guardando…": ["Saving…", "Enregistrement…", "Wird gespeichert…", "A guardar…"],
  "✓ Lo estás siguiendo": ["✓ You’re tracking it", "✓ Vous le suivez", "✓ Du verfolgst ihn", "✓ Está a segui-lo"],
  "Lo ves en tu perfil y en la app, en Seguimiento.": ["See it in your profile and in the app, under Tracking.", "Retrouvez-le dans votre profil et dans l’app, dans Suivi.", "Du siehst ihn in deinem Profil und in der App unter Verfolgung.", "Vê-o no seu perfil e na app, em Seguimento."],
  "Seguir precios es de Premium.": ["Price tracking is a Premium feature.", "Le suivi des prix est réservé à Premium.", "Preisverfolgung gibt es mit Premium.", "Seguir preços é do Premium."],
  "Ver Premium": ["See Premium", "Voir Premium", "Premium ansehen", "Ver Premium"],
  "Solo puedes tener 3 seguimientos activos. Borra o pausa uno antes.": ["You can only have 3 active trackings. Delete or pause one first.", "Vous ne pouvez avoir que 3 suivis actifs. Supprimez-en ou mettez-en un en pause.", "Du kannst nur 3 aktive Verfolgungen haben. Lösche oder pausiere zuerst eine.", "Só pode ter 3 seguimentos ativos. Apague ou pause um antes."],
  "Sigue este precio y cada mañana te mandamos por email cómo está. En la app de iPhone, además, te llega un aviso.": ["Track this price and every morning we email you how it's doing. In the iPhone app you also get a notification.", "Suivez ce prix et chaque matin nous vous envoyons son évolution par e-mail. Dans l’app iPhone, vous recevez aussi une notification.", "Verfolge diesen Preis und wir schicken dir jeden Morgen per E-Mail, wie er steht. In der iPhone-App bekommst du zusätzlich eine Mitteilung.", "Siga este preço e todas as manhãs enviamos-lhe por email como está. Na app de iPhone recebe também um aviso."],
  "Avisarme por email": ["Email me", "Me prévenir par e-mail", "Per E-Mail benachrichtigen", "Avisar-me por email"],
  "No se pudo guardar. Prueba otra vez.": ["Couldn’t save. Please try again.", "Impossible d’enregistrer. Réessayez.", "Speichern fehlgeschlagen. Bitte erneut versuchen.", "Não foi possível guardar. Tente outra vez."],
};
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const eur = (n) => Math.round(n).toLocaleString(I.loc || "es-ES") + " €";
const num = (n) => Number(n).toLocaleString(I.loc || "es-ES");

const css = document.createElement("style");
css.textContent = `.ffthermo{display:flex;flex-direction:column;gap:12px;margin:22px 0}#resBox>.tripsum{margin-bottom:22px}
.ffthermo .th-h{font-size:17px;line-height:1.4}.ffthermo .th-h b{font-size:19px}
.ffthermo .th-bar{position:relative;height:14px;border-radius:999px;background:linear-gradient(90deg,#1fbf75,#f2c94c 55%,#ff6b5b)}
.ffthermo .th-dot{position:absolute;left:0;top:50%;width:24px;height:24px;margin-top:-12px;border-radius:50%;background:#fff;border:4px solid #1fbf75;box-shadow:0 2px 6px rgba(11,20,64,.25)}
.ffthermo .th-max{position:absolute;right:0;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:#fff;border:3px solid #ff6b5b}
.ffthermo .th-lbl{display:flex;justify-content:space-between;gap:12px;font-size:13px;color:#5b6583}
.ffthermo .th-lbl b{display:block;font-size:20px;color:#0B1440}.ffthermo .th-lbl span:last-child{text-align:right}
.ffthermo .th-lbl span:first-child b{color:#14945a}
.ffthermo .th-cta{border-top:1px solid #e6e3f7;padding-top:14px;display:flex;flex-direction:column;gap:10px}
.ffthermo .th-cta p{margin:0;font-size:15px;line-height:1.5}
.ffthermo .th-btn{align-self:flex-start;border:0;cursor:pointer;color:#fff;font-weight:700;font-size:15px;padding:12px 22px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);text-decoration:none}
.ffthermo .th-btn[disabled]{opacity:.6;cursor:default}
.ffthermo .th-msg{margin:0;font-size:14px}.ffthermo .th-msg a{color:#6b4fd8;font-weight:600}`;
document.head.appendChild(css);

/** Precio nuestro, el más caro visto y cuántas combinaciones se probaron en esta búsqueda */
function stats() {
  const s = S(), res = s?.last; if (!res) return null;
  const city = s.city || null;
  const multi = (res.multiTop || []).length > 0;
  const best = multi ? res.multiTop[0] : (res.top || []).find((o) => !city || o.destination === city);
  if (!best || !(best.price > 0)) return null;
  const prices = [];
  if (multi) {
    (res.orders || []).forEach((o) => prices.push(o.price));
    res.multiTop.forEach((o) => prices.push(o.price));
  } else {
    (res.calendar || []).filter((c) => !city || c.destination === city).forEach((c) => prices.push(c.cheapestInWindow ?? c.cheapest));
    (res.top || []).filter((o) => !city || o.destination === city).forEach((o) => prices.push(o.price));
  }
  const ok = prices.filter((p) => p > 0);
  const max = Math.max(...ok);
  const cells = multi ? 0 : (res.calendar || []).filter((c) => (!city || c.destination === city) && (c.cheapestInWindow ?? c.cheapest) > 0).length;
  const n = Math.max(res.pairsSearched || 0, cells, ok.length);
  if (n < 3 || !(max > best.price * 1.03)) return null;
  return { best, max, n };
}

/** Nombre del seguimiento, como en la app: «Florencia, Roma · Enero de 2027» */
function label(req) {
  const name = (c) => g(() => cityName(c)) || c;
  const dests = (req.destinations || []).map(name).join(", ");
  const up = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  let when = "";
  if (req.months?.length) when = req.months.map((m) => up(new Date(m + "-15").toLocaleDateString(I.loc || "es-ES", { month: "long", year: "numeric" }))).join(", ");
  else if (req.dateFrom) when = [req.dateFrom, req.dateTo].filter(Boolean).map((d) => new Date(d + "T12:00").toLocaleDateString(I.loc || "es-ES", { day: "numeric", month: "short" })).join(" – ");
  return [dests, when].filter(Boolean).join(" · ") || "Vuelos";
}

async function follow(card) {
  const s = S(), btn = card.querySelector(".th-btn"), msg = card.querySelector(".th-msg");
  // Los dos botones (termómetro y «¿Te aviso si baja?») hacen lo mismo: si uno ya lo guardó, el otro lo dice
  const done = () => box.querySelectorAll(".th-btn").forEach((b) => { b.disabled = true; b.textContent = T("✓ Lo estás siguiendo"); });
  const t = await (g(() => token()) || null);
  if (!t) { g(() => openAuth(false)); return; }
  if ((s.account?.plan || "free") === "free") {
    msg.innerHTML = `${T("Seguir precios es de Premium.")} <a href="planes.html">${T("Ver Premium")} →</a>`; return;
  }
  const st0 = stats(); if (!st0) return;
  const { pair: _p, ...params } = s.req || {};
  btn.disabled = true; btn.textContent = T("Guardando…"); msg.textContent = "";
  try {
    const r = await fetch(`${SB}/rest/v1/price_watches`, {
      method: "POST",
      headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ label: label(params), params, baseline_price: st0.best.price, last_price: st0.best.price, min_price: st0.best.price, last_best: st0.best, last_checked_at: new Date().toISOString() }),
    });
    if (!r.ok) {
      const j = await r.json().catch(() => ({}));
      throw new Error(/3 seguimientos/.test(j.message || "") ? T("Solo puedes tener 3 seguimientos activos. Borra o pausa uno antes.") : T("No se pudo guardar. Prueba otra vez."));
    }
    btn.textContent = T("✓ Lo estás siguiendo"); done();
    msg.innerHTML = `<a href="perfil.html">${T("Lo ves en tu perfil y en la app, en Seguimiento.")}</a>`;
  } catch (e) {
    btn.disabled = false; btn.textContent = T("Seguir este precio"); msg.textContent = /3 /.test(e.message) ? e.message : T("No se pudo guardar. Prueba otra vez.");
  }
}

function run() {
  const bestCard = box.querySelector(".card.best");
  const old = box.querySelector(".ffthermo");
  if (!bestCard) { old?.remove(); return; }
  const x = stats();
  const key = x ? `${x.best.price}|${x.max}|${x.n}` : "";
  if (old && old.dataset.k === key && box.contains(old)) return;
  old?.remove();
  if (!x) return;
  const card = document.createElement("div");
  card.className = "card ffthermo"; card.dataset.k = key;
  card.innerHTML = `<div class="th-h">🌡️ <b>${T("Es el precio más bajo")}</b> <span class="muted">${T("de {n} combinaciones que hemos probado", { n: num(x.n) })}</span></div>
<div class="th-bar"><span class="th-dot"></span><span class="th-max"></span></div>
<div class="th-lbl"><span><b>${eur(x.best.price)}</b>${T("tu precio")}</span><span><b>${eur(x.max)}</b>${T("el más caro que vimos")}</span></div>
<div class="th-cta"><p><b>${T("¿Te gustaría todavía más barato?")}</b> ${T("Haz un seguimiento del precio y te iremos informando cada día.")}</p>
<p class="muted" style="font-size:13px;margin:6px 0 0">${costLine()}</p>
<button type="button" class="th-btn">${T("Seguir este precio")}</button><p class="th-msg muted"></p></div>`;
  card.querySelector(".th-btn").addEventListener("click", () => follow(card));
  bestCard.after(card);
}
// «¿Te aviso si baja?»: antes solo hablaba de la app; ahora se puede seguir el precio por email desde la web
function appCard() {
  const c = box.querySelector(".card.app"); if (!c || c.dataset.ff) return;
  if (!stats()) return;
  c.dataset.ff = 1;
  const p = c.querySelector("p"); if (p) p.textContent = T("Sigue este precio y cada mañana te mandamos por email cómo está. En la app de iPhone, además, te llega un aviso.") + " " + costLine();
  const w = document.createElement("div"); w.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-top:12px";
  w.innerHTML = `<button type="button" class="th-btn" style="align-self:flex-start;border:0;cursor:pointer;color:#fff;font-weight:700;font-size:15px;padding:12px 22px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF)">✉ ${T("Avisarme por email")}</button><p class="th-msg muted" style="margin:0;font-size:14px"></p>`;
  (p?.parentElement || c).appendChild(w);
  w.querySelector(".th-btn").addEventListener("click", () => follow(w));
}
new MutationObserver(appCard).observe(box, { childList: true, subtree: true });
new MutationObserver(run).observe(box, { childList: true, subtree: true });
run();
})();
