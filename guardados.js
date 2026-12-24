// FlyingFree · guardar vuelos, hoteles y actividades en la cuenta (los mismos que en la app: tablas saved_items y saved_activities)
// y la ficha completa de una actividad antes de ir a Viator.
(function () {
if (window.FFSave) return;
const SB = "https://egeltlddxzzoldhhckho.supabase.co", ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
const I = window.FFI18N || { lang: "es", loc: "es-ES" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const L = {
  "Guardar": ["Save", "Enregistrer", "Speichern", "Guardar"], "Guardado": ["Saved", "Enregistré", "Gespeichert", "Guardado"],
  "Entra en tu cuenta para guardar.": ["Sign in to save.", "Connectez-vous pour enregistrer.", "Melde dich an, um zu speichern.", "Entre na sua conta para guardar."],
  "Lo tienes en tu perfil, en Guardado.": ["It’s in your profile, under Saved.", "C’est dans votre profil, dans Enregistré.", "Du findest es in deinem Profil unter Gespeichert.", "Está no seu perfil, em Guardado."],
  "No se pudo guardar. Prueba otra vez.": ["Couldn’t save. Please try again.", "Impossible d’enregistrer. Réessayez.", "Speichern fehlgeschlagen. Versuch es noch einmal.", "Não foi possível guardar. Tente outra vez."],
  "Qué incluye": ["What’s included", "Ce qui est inclus", "Inbegriffen", "O que inclui"], "No incluye": ["Not included", "Non inclus", "Nicht inbegriffen", "Não inclui"],
  "Itinerario": ["Itinerary", "Itinéraire", "Ablauf", "Itinerário"], "Punto de encuentro": ["Meeting point", "Point de rendez-vous", "Treffpunkt", "Ponto de encontro"],
  "Cancelación": ["Cancellation", "Annulation", "Stornierung", "Cancelamento"], "Información importante": ["Important information", "Informations importantes", "Wichtige Informationen", "Informação importante"],
  "Idiomas": ["Languages", "Langues", "Sprachen", "Idiomas"], "Ver fechas y reservar": ["See dates and book", "Voir les dates et réserver", "Termine ansehen und buchen", "Ver datas e reservar"],
  "Cargando la actividad…": ["Loading the activity…", "Chargement de l’activité…", "Aktivität wird geladen…", "A carregar a atividade…"],
  "No se pudo cargar la actividad.": ["Couldn’t load the activity.", "Impossible de charger l’activité.", "Aktivität konnte nicht geladen werden.", "Não foi possível carregar a atividade."],
  "Leer más": ["Read more", "Lire la suite", "Mehr lesen", "Ler mais"], "Cerrar": ["Close", "Fermer", "Schließen", "Fechar"],
  "{n} opiniones": ["{n} reviews", "{n} avis", "{n} Bewertungen", "{n} opiniões"], "Cancelación gratis": ["Free cancellation", "Annulation gratuite", "Kostenlose Stornierung", "Cancelamento grátis"],
  "Reservas gestionadas por Viator.": ["Bookings handled by Viator.", "Réservations gérées par Viator.", "Buchungen über Viator.", "Reservas geridas pela Viator."],
};
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = (n) => n == null ? "" : new Intl.NumberFormat(I.loc || "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
async function token() {
  const s = get("ff.session"); if (!s) return null;
  if (Date.now() < (s.exp || 0) - 60000) return s.access;
  try {
    const r = await fetch(`${SB}/auth/v1/token?grant_type=refresh_token`, { method: "POST", headers: { apikey: ANON, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: s.refresh }) });
    const j = await r.json(); if (!r.ok || !j.access_token) throw 0;
    const ns = { ...s, access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in ?? 3600) * 1000 };
    localStorage.setItem("ff.session", JSON.stringify(ns)); return ns.access;
  } catch { return null; }
}
async function api(path, o = {}) {
  const t = await token(); if (!t) throw Object.assign(new Error("login"), { code: "login" });
  const r = await fetch(`${SB}/${path}`, { ...o, headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json", ...(o.headers || {}) } });
  if (!r.ok) throw new Error(String(r.status));
  return r.status === 204 || r.status === 201 ? null : r.json().catch(() => null);
}
// ---------- Lo guardado ----------
const saved = new Set(), reg = new Map();
let loaded = null;
function load() {
  if (loaded) return loaded;
  loaded = (async () => {
    if (DEMO || !get("ff.session")) return;
    try {
      const [a, b] = await Promise.all([api("rest/v1/saved_items?select=kind,key&limit=500"), api("rest/v1/saved_activities?select=code&limit=500")]);
      for (const x of a || []) saved.add(`${x.kind}|${x.key}`);
      for (const x of b || []) saved.add(`act|${x.code}`);
    } catch {}
    paint();
  })();
  return loaded;
}
const ICON = (on) => `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
function btn(kind, key, data, cls = "") {
  const id = `${kind}|${key}`; reg.set(id, data);
  const on = saved.has(id);
  return `<button type="button" class="ffsave ${cls}" data-sv="${esc(id)}" aria-pressed="${on}" aria-label="${esc(T(on ? "Guardado" : "Guardar"))}" title="${esc(T(on ? "Guardado" : "Guardar"))}">${ICON(on)}${/wide|onph/.test(cls) && cls !== "onph" ? `<span>${esc(T(on ? "Guardado" : "Guardar"))}</span>` : ""}</button>`;
}
function paint() {
  document.querySelectorAll(".ffsave[data-sv]").forEach((b) => { const on = saved.has(b.dataset.sv); b.setAttribute("aria-pressed", on); b.innerHTML = ICON(on) + (b.classList.contains("wide") ? `<span>${esc(T(on ? "Guardado" : "Guardar"))}</span>` : ""); b.title = T(on ? "Guardado" : "Guardar"); b.setAttribute("aria-label", b.title); });
}
let toastT = 0;
function toast(msg, link) {
  let el = document.getElementById("ffToast");
  if (!el) { el = document.createElement("div"); el.id = "ffToast"; document.body.appendChild(el); }
  el.innerHTML = esc(msg) + (link ? ` <a href="${link}">→</a>` : ""); el.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 3200);
}
async function toggle(id) {
  if (!get("ff.session") && !DEMO) {
    if (typeof window.openAuth === "function") { try { window.openAuth(false); return; } catch {} }
    toast(T("Entra en tu cuenta para guardar."), "perfil.html"); return;
  }
  const [kind, ...rest] = id.split("|"), key = rest.join("|"), on = saved.has(id);
  on ? saved.delete(id) : saved.add(id); paint();
  if (!on) toast(T("Lo tienes en tu perfil, en Guardado."), "perfil.html#guardado");
  if (DEMO) return;
  try {
    if (kind === "act") {
      if (on) await api(`rest/v1/saved_activities?code=eq.${encodeURIComponent(key)}`, { method: "DELETE" });
      else await api("rest/v1/saved_activities?on_conflict=user_id,code", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ code: key, data: reg.get(id) }) });
    } else {
      if (on) await api(`rest/v1/saved_items?kind=eq.${kind}&key=eq.${encodeURIComponent(key)}`, { method: "DELETE" });
      else await api("rest/v1/saved_items?on_conflict=user_id,kind,key", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ kind, key, data: reg.get(id) }) });
    }
  } catch (e) {
    on ? saved.add(id) : saved.delete(id); paint();
    toast(e.code === "login" ? T("Entra en tu cuenta para guardar.") : T("No se pudo guardar. Prueba otra vez."), e.code === "login" ? "perfil.html" : null);
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".ffsave[data-sv]"); if (!b) return;
  e.preventDefault(); e.stopPropagation(); toggle(b.dataset.sv);
}, true);
// Claves iguales que en la app
const flightKey = (o) => `${o.destination}-${o.returnCity ?? ""}-${o.depart}-${o.ret}-${o.outbound?.key ?? ""}-${o.inbound?.key ?? ""}`;
const hotelKey = (h, ci, co) => `${h.id ?? h.name}|${ci}|${co}`;
window.FFSave = { btn, load, paint, flightKey, hotelKey, hotel: (h, ci, co, ad, rooms) => btn("hotel", hotelKey(h, ci, co), { hotel: h, checkin: ci, checkout: co, adults: ad || 2, rooms: rooms || 1 }, "wide") };

// ---------- Vuelos: marcador en el resultado principal y en las alternativas ----------
function flightsHook() {
  let S = null; try { S = st; } catch { return; }
  if (typeof renderResults !== "function" || renderResults.__sv) return;
  const orig = renderResults;
  renderResults = function () {
    orig.apply(this, arguments);
    try {
      const res = S.last; if (!res || res.multiTop || !res.top?.length) return;
      const groups = (res.byDestination || []).filter((g) => g.options.length);
      const list = S.city ? groups.find((g) => g.destination === S.city)?.options ?? res.top : res.top;
      const pax = (() => { const r = S.req || {}; return { adults: r.adults || S.pax?.adults || 1, children: r.children || S.pax?.children || 0, infants: r.infants || S.pax?.infants || 0 }; })();
      const add = (el, o) => { if (!el || !o || el.querySelector(".ffsave")) return; el.style.position = el.style.position || "relative"; el.insertAdjacentHTML("afterbegin", btn("flight", flightKey(o), { option: o, passengers: pax }, "corner")); };
      add(document.querySelector("#resBox .card.best"), list[0]);
      [...(document.querySelector("#resBox .alts")?.children || [])].forEach((el, i) => add(el, list[i + 1]));
    } catch {}
  };
  renderResults.__sv = true;
}

// ---------- Actividades: marcador en cada tarjeta y ficha completa ----------
const acts = new Map();
window.FFActReg = (p) => { if (p?.code) acts.set(p.code, p); return p; };
window.FFActBtn = (p) => p?.code ? btn("act", p.code, { code: p.code, title: p.title, img: p.img ?? null, rating: p.rating ?? null, reviews: p.reviews ?? null, price: p.price ?? null, minMin: p.minMin ?? null, maxMin: p.maxMin ?? null, freeCancel: p.freeCancel ?? null, url: p.url }, "onph") : "";
const detCache = new Map();
async function detail(code) {
  if (detCache.has(code)) return detCache.get(code);
  const p = (async () => {
    if (DEMO) { await new Promise((r) => setTimeout(r, 300)); const a = acts.get(code) || {}; return { code, title: a.title, description: "Actividad de ejemplo en la vista previa.\n\nEn la web publicada aquí salen la descripción, las fotos, el itinerario y lo que incluye.", images: [a.img].filter(Boolean), includes: ["Guía local", "Entradas"], excludes: ["Comida"], info: [], itinerary: { items: [], days: [] }, meeting: ["Punto de encuentro en el centro"], cancellation: "Cancelación gratis hasta 24 horas antes.", languages: ["es", "en"], rating: a.rating, reviews: a.reviews, url: a.url }; }
    const r = await fetch(`${SB}/functions/v1/activities`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "product", code, lang: I.lang }) });
    const j = await r.json().catch(() => ({})); if (!r.ok || j.error) throw new Error(T("No se pudo cargar la actividad."));
    return j;
  })();
  detCache.set(code, p); p.catch(() => detCache.delete(code));
  return p;
}
const durTxt = (a, b) => { const f = (m) => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? " " + (m % 60) + " min" : ""}` : `${m} min`; return !a ? "" : a === b || !b ? f(a) : `${f(a)} – ${f(b)}`; };
let langDN = null; try { langDN = new Intl.DisplayNames([I.lang || "es"], { type: "language" }); } catch {}
function openAct(code) {
  const a = acts.get(code) || { code };
  let dlg = document.getElementById("actDlg");
  if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "actDlg"; document.body.appendChild(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); }
  const draw = (d, err) => {
    const x = { ...a, ...(d || {}) };
    const imgs = [...new Set([...(d?.images || []), a.img].filter(Boolean))];
    const list = (t, arr, mark) => arr?.length ? `<section><h3>${esc(T(t))}</h3><ul class="ad-ul">${arr.map((y) => `<li>${mark}${esc(y)}</li>`).join("")}</ul></section>` : "";
    const itin = d?.itinerary?.items?.length ? d.itinerary.items.map((y, i) => `<li><b>${i + 1}.</b> ${esc(y.text)}${y.minutes ? ` <span class="muted">· ${esc(durTxt(y.minutes))}</span>` : ""}</li>`).join("")
      : (d?.itinerary?.days || []).map((y) => `<li><b>${esc(y.title)}</b>${y.items.length ? "<br>" + y.items.map(esc).join("<br>") : ""}</li>`).join("");
    dlg.innerHTML = `<div class="ad">
<button type="button" class="ad-x" aria-label="${esc(T("Cerrar"))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
${imgs.length ? `<div class="ad-gal"><img class="ad-main" src="${esc(imgs[0])}" alt="">${imgs.length > 1 ? `<div class="ad-th">${imgs.map((u, k) => `<button type="button" data-im="${k}"${k ? "" : ' class="on"'}><img src="${esc(u)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}</div>` : ""}
<div class="ad-body">
<div class="ad-top"><div style="flex:1 1 300px;display:flex;flex-direction:column;gap:6px">
<h2 style="font-size:26px;margin:0">${esc(x.title || "")}</h2>
<span class="muted" style="font-size:14px">${[x.rating ? `★ ${String(Math.round(x.rating * 10) / 10).replace(".", ",")}${x.reviews ? " · " + T("{n} opiniones", { n: Number(x.reviews).toLocaleString(I.loc) }) : ""}` : null, x.minMin ? "⏱ " + durTxt(x.minMin, x.maxMin) : null, x.freeCancel ? "✓ " + T("Cancelación gratis") : null].filter(Boolean).map(esc).join(" · ")}</span></div>
<div class="ad-price">${a.price != null ? `<b style="font-size:28px">${esc(eur(a.price))}</b>` : ""}
${x.url ? `<a class="cta" href="${esc(x.url)}" target="_blank" rel="sponsored noopener" style="justify-content:center">${esc(T("Ver fechas y reservar"))} ↗</a>` : ""}
${btn("act", code, { code, title: x.title, img: a.img ?? imgs[0] ?? null, rating: x.rating ?? null, reviews: x.reviews ?? null, price: a.price ?? null, minMin: x.minMin ?? null, maxMin: x.maxMin ?? null, freeCancel: x.freeCancel ?? null, url: x.url }, "wide")}</div></div>
${err ? `<p class="muted">${esc(err)}</p>` : !d ? `<p class="muted">${esc(T("Cargando la actividad…"))}</p>` : `
${d.description ? `<section><div class="ad-desc${d.description.length > 600 ? " cut" : ""}">${d.description.split(/\n{2,}/).map((p) => `<p>${p.split("\n").map(esc).join("<br>")}</p>`).join("")}</div>${d.description.length > 600 ? `<button type="button" class="ad-more">${esc(T("Leer más"))}</button>` : ""}</section>` : ""}
${list("Qué incluye", d.includes, "✓ ")}${list("No incluye", d.excludes, "✕ ")}
${itin ? `<section><h3>${esc(T("Itinerario"))}</h3><ol class="ad-ul" style="list-style:none">${itin}</ol></section>` : ""}
${list("Punto de encuentro", d.meeting, "")}
${d.cancellation ? `<section><h3>${esc(T("Cancelación"))}</h3><p style="margin:0">${esc(d.cancellation)}</p></section>` : ""}
${d.languages?.length ? `<section><h3>${esc(T("Idiomas"))}</h3><p style="margin:0">${d.languages.map((l) => esc((langDN && (() => { try { return langDN.of(l); } catch { return l; } })()) || l)).join(", ")}</p></section>` : ""}
${d.info?.length ? `<details><summary style="font-weight:700;cursor:pointer">${esc(T("Información importante"))}</summary><ul class="ad-ul">${d.info.map((y) => `<li>${esc(y)}</li>`).join("")}</ul></details>` : ""}`}
<span class="muted" style="font-size:12px">${esc(T("Reservas gestionadas por Viator."))}</span>
</div></div>`;
    dlg.querySelector(".ad-x").onclick = () => dlg.close();
    dlg.querySelectorAll("[data-im]").forEach((b) => b.onclick = () => { dlg.querySelector(".ad-main").src = imgs[+b.dataset.im]; dlg.querySelectorAll("[data-im]").forEach((y) => y.classList.toggle("on", y === b)); });
    dlg.querySelector(".ad-more")?.addEventListener("click", (e) => { dlg.querySelector(".ad-desc").classList.remove("cut"); e.target.remove(); });
  };
  draw(null);
  if (!dlg.open) dlg.showModal();
  detail(code).then((d) => { if (dlg.open) draw(d); }, (e) => { if (dlg.open) draw(null, e.message); });
}
window.FFActOpen = openAct;
// Tocar la foto, el título o «Ver y reservar» abre la ficha de la actividad; desde ella se va a Viator
document.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
  const a = e.target.closest(".acard .at, .acard .aph, .acard a.cta"); if (!a) return;
  const card = a.closest(".acard[data-code]"); if (!card || !acts.has(card.dataset.code)) return;
  e.preventDefault(); openAct(card.dataset.code);
}, true);

// ---------- Estilos ----------
const css = `.ffsave{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;border:1px solid var(--line,#e5e2f0);background:#fff;color:#1d1640;cursor:pointer;padding:0;flex:none}
.ffsave[aria-pressed="true"]{color:#6b4fd8}.ffsave:hover{border-color:#6b4fd8}
.ffsave.corner{position:absolute;top:14px;right:14px;z-index:2;box-shadow:0 2px 8px rgba(20,10,60,.12)}
.acard{position:relative}.ffsave.onph{position:absolute;top:10px;right:10px;z-index:2;box-shadow:0 2px 8px rgba(20,10,60,.18)}
.hd-price .ffsave.wide,.ad-price .ffsave.wide{position:static;width:100%;border-radius:999px;height:44px;box-shadow:none;gap:8px;font-weight:700;font-size:15px}
#ffToast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);background:#1d1640;color:#fff;padding:12px 18px;border-radius:999px;font-size:15px;opacity:0;pointer-events:none;transition:.25s;z-index:9999}
#ffToast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}#ffToast a{color:#c9b8ff;font-weight:700;text-decoration:none}
#actDlg{border:0;border-radius:24px;padding:0;width:min(760px,94vw);max-height:92vh}#actDlg::backdrop{background:rgba(20,10,60,.45)}
.ad{position:relative;display:flex;flex-direction:column}.ad-x{position:absolute;top:12px;right:12px;z-index:3;width:38px;height:38px;border-radius:50%;border:0;display:grid;place-items:center;padding:0;color:#0B1440;background:#fff;font-size:22px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.ad-gal{display:flex;flex-direction:column;gap:6px}.ad-main{width:100%;height:clamp(220px,40vh,380px);object-fit:cover}
.ad-th{display:flex;gap:6px;overflow-x:auto;padding:0 14px}.ad-th button{border:2px solid transparent;border-radius:10px;padding:0;background:none;cursor:pointer;flex:none}.ad-th button.on{border-color:#6b4fd8}.ad-th img{width:72px;height:52px;object-fit:cover;border-radius:8px;display:block}
.ad-body{padding:18px 22px 24px;display:flex;flex-direction:column;gap:16px}.ad-top{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start}
.ad-price{display:flex;flex-direction:column;gap:8px;min-width:200px}.ad h3{font-size:17px;margin:0 0 6px}
.ad-ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:15px}
.ad-desc p{margin:0 0 8px;line-height:1.5}.ad-desc.cut{max-height:150px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 60%,transparent)}
.ad-more{border:0;background:none;color:#6b4fd8;font-weight:700;padding:0;cursor:pointer}`;
const st0 = document.createElement("style"); st0.textContent = css; document.head.appendChild(st0);

function init() { flightsHook(); load(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
