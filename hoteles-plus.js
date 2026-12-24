// FlyingFree · página Hoteles: calendario grande, niños y vuelo incluido en el presupuesto.
// Se carga después de hotels.js y antes de hoteles-app.js / hoteles-app2.js.
(function () {
const H = window.FFHotels; if (!H) return;
// Zonas de los viajes por carretera (Sigiriya, Kandy, Masái Mara…): se cargan antes que hoteles-app para que la ruta las reconozca
if (!window.FFZones && document.readyState === "loading") document.write('<script src="zonas.js"><\/script>');
// Búsquedas de hotel: si sale otra búsqueda de la misma ciudad y fechas (p. ej. al cambiar las estrellas mientras
// aún carga la primera), la respuesta vieja se descarta y no pisa los resultados nuevos
{ const s0 = H.search, seq = {};
  H.search = (p) => { const k = `${p?.city}|${p?.placeId || ""}|${p?.checkin}|${p?.checkout}`, my = (seq[k] = (seq[k] || 0) + 1);
    const late = () => new Promise(() => {});
    return s0(p).then((r) => (seq[k] === my ? r : late()), (e) => (seq[k] === my ? Promise.reject(e) : late())); }; }
const { esc, eur, I } = H;
// Tasas que se pagan en el hotel (tasa turística, resort fee…): ya van sumadas en el precio y se dice cuánto son
{ const LF = { en: "Includes {p} in taxes paid at the hotel", fr: "Dont {p} de taxes à payer à l’hôtel", de: "Inkl. {p} Steuern, zahlbar im Hotel", pt: "Inclui {p} de taxas pagas no hotel" };
  const feeTxt = (h) => h && h.feesAtHotel > 0 ? (LF[H.I.lang] || "Incluye {p} de tasas que se pagan en el hotel").replace("{p}", H.eur(h.feesAtHotel)) : "";
  const st = document.createElement("style"); st.textContent = ".hfee{display:block;font-size:12.5px;line-height:1.35;font-weight:600;color:#9a3412}"; document.head.appendChild(st);
  const c0 = H.cardHTML;
  H.cardHTML = (h, ...a) => { const s = c0(h, ...a), f = feeTxt(h); return f ? s.replace(/(<div class="hprice">[\s\S]*?)(<\/div>)/, `$1<span class="hfee">${H.esc(f)}</span>$2`) : s; };
  const byName = new Map(), s1 = H.search;
  H.search = (p) => s1(p).then((r) => { (r?.hotels || []).forEach((h) => byName.set(h.name, h)); return r; });
  new MutationObserver(() => {
    const box = document.querySelector("#hDlg .hd-price"); if (!box || box.querySelector(".hfee")) return;
    const f = feeTxt(byName.get(document.querySelector("#hDlg h2")?.textContent.trim()));
    if (f) box.querySelector("b")?.insertAdjacentHTML("afterend", `<span class="hfee">${H.esc(f)}</span>`);
  }).observe(document.documentElement, { childList: true, subtree: true }); }
const $ = (s) => document.querySelector(s);
const XP = {
"Elige las fechas": ["Choose your dates", "Choisissez les dates", "Daten wählen", "Escolha as datas"],
"Elige el día": ["Choose the day", "Choisissez le jour", "Tag wählen", "Escolha o dia"],
"Toca el día de entrada y luego el de salida": ["Tap your check-in day, then your check-out day", "Touchez le jour d’arrivée puis celui de départ", "Tippe auf den Anreise- und dann auf den Abreisetag", "Toque no dia de entrada e depois no de saída"],
"Listo": ["Done", "Valider", "Fertig", "Pronto"],
"Borrar": ["Clear", "Effacer", "Löschen", "Limpar"],
"Fechas": ["Dates", "Dates", "Daten", "Datas"],
"Mes anterior": ["Previous month", "Mois précédent", "Vorheriger Monat", "Mês anterior"],
"Mes siguiente": ["Next month", "Mois suivant", "Nächster Monat", "Mês seguinte"],
"Niños": ["Children", "Enfants", "Kinder", "Crianças"],
"Sin niños": ["No children", "Sans enfants", "Keine Kinder", "Sem crianças"],
"1 niño": ["1 child", "1 enfant", "1 Kind", "1 criança"],
"{n} niños": ["{n} children", "{n} enfants", "{n} Kinder", "{n} crianças"],
"Niño {n}": ["Child {n}", "Enfant {n}", "Kind {n}", "Criança {n}"],
"{n} años": ["{n} years", "{n} ans", "{n} Jahre", "{n} anos"],
"1 año": ["1 year", "1 an", "1 Jahr", "1 ano"],
"Menos de 1 año": ["Under 1", "Moins d’1 an", "Unter 1 Jahr", "Menos de 1 ano"],
"Edad de cada niño (el hotel la necesita para el precio):": ["Age of each child (the hotel needs it for the price):", "Âge de chaque enfant (l’hôtel en a besoin pour le prix) :", "Alter jedes Kindes (das Hotel braucht es für den Preis):", "Idade de cada criança (o hotel precisa dela para o preço):"],
"Vuelo incluido": ["Flight included", "Vol inclus", "Flug inklusive", "Voo incluído"],
"Quitar el vuelo": ["Remove the flight", "Retirer le vol", "Flug entfernen", "Retirar o voo"],
"{p} en total": ["{p} in total", "{p} au total", "{p} insgesamt", "{p} no total"],
"Lo sumamos al presupuesto del viaje.": ["We add it to the trip budget.", "Nous l’ajoutons au budget du voyage.", "Wir rechnen ihn ins Reisebudget ein.", "Somamo-lo ao orçamento da viagem."],
};
const XC = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (s, v) => String(XC >= 0 && XP[s] ? XP[s][XC] : H.T(s, v)).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const TN = (n, one, many) => n === 1 ? T(one) : T(many, { n });

// ---------- Estilos (también los de hoteles-app2.js) ----------
{ const st = document.createElement("style"); st.textContent = `.empty{display:flex;flex-direction:column;gap:8px;padding:14px;background:#FFF7ED;border-radius:16px}
.gap{margin:-4px 0;padding:10px 16px;border-radius:16px;background:#fff;border:1.5px dashed #c9c1f3;color:#4e5878;font-size:14px;font-weight:600}.gap.warn{border-color:#f0b37e;background:#FFF7ED;color:#9a3412}
.stale{font-size:13px;font-weight:600;color:#9a3412;background:#FFF7ED;border-radius:12px;padding:8px 12px}.hgrid.old{opacity:.55}
.sf summary{cursor:pointer;font-size:14px;color:#4e5878;list-style:none}.sf summary::-webkit-details-marker{display:none}.sf summary b{color:#0B1440}
.lnk{border:0;background:none;padding:0;color:#6b4fd8;font-weight:700;font-size:14px;cursor:pointer}
.stop .fields{grid-template-columns:minmax(170px,1.5fr) minmax(200px,1.3fr) minmax(100px,.6fr)}@media(max-width:700px){.stop .fields{grid-template-columns:1fr 1fr}.stop .fields label:first-child,.stop .fields .dsel{grid-column:1/-1}}.stop .fields .f input{text-overflow:ellipsis}
.hmore{align-self:flex-start;border:0;background:none;padding:0;color:#6b4fd8;font-weight:700;font-size:14px;cursor:pointer}
#hDlg{border:0;padding:0;border-radius:28px;width:min(880px,96vw);max-height:94vh;background:#fff;overflow:auto}#hDlg::backdrop{background:rgb(11 20 64 / .5)}
.hd{position:relative;display:flex;flex-direction:column}.hd-x{position:absolute;top:14px;right:14px;z-index:2;background:#fff}
.hd-gal{background:#E6E1FF}.hd-main{display:block;width:100%;height:min(420px,48vh);object-fit:cover}.hd-noph{height:200px;display:grid;place-items:center;font-size:48px}
.hd-th{display:flex;gap:6px;padding:8px;overflow-x:auto;background:#F1EFFF}.hd-th button{flex:none;border:2px solid transparent;border-radius:10px;padding:0;overflow:hidden;width:86px;height:62px;cursor:pointer;background:none}.hd-th button.on{border-color:#6b4fd8}.hd-th img{width:100%;height:100%;object-fit:cover}
.hd-body{padding:22px;display:flex;flex-direction:column;gap:18px}.hd-body h3{font-size:19px;margin:0 0 8px}
.hd-top{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start}.hd-price{flex:0 1 260px;display:flex;flex-direction:column;gap:4px;padding:16px;background:#F8F7FF;border-radius:20px}.hd-price .cta{margin-top:8px}
.hd-desc p{margin:0 0 10px;line-height:1.6}.hd-desc.cut{max-height:220px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 70%,transparent)}
.dsel{cursor:pointer;text-align:left;font:inherit}.dsel b{font-size:17px;font-weight:700;color:var(--ink);min-height:30px;display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dsel b i{font-style:normal;color:#6b4fd8}
.kids{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:14px;color:var(--muted)}.kids[hidden]{display:none}
.kids select{border:1.5px solid var(--line);border-radius:999px;padding:8px 12px;background:#fff;font-weight:700;color:var(--ink)}
#calDlg{border:0;padding:0;border-radius:28px;width:min(820px,96vw);max-height:94vh;background:#fff;overflow:auto;box-shadow:0 30px 80px rgb(11 20 64 / .3)}#calDlg::backdrop{background:rgb(11 20 64 / .45)}
.cal{display:flex;flex-direction:column;gap:14px;padding:22px}
.cal-h{display:flex;align-items:flex-start;gap:12px}.cal-h div{flex:1;display:flex;flex-direction:column;gap:4px}.cal-h b{font-size:24px;letter-spacing:-.02em}
.cal-sum{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 16px;border-radius:18px;background:linear-gradient(180deg,#FFE6E3,#F4DEFA,#DCEBFF);font-weight:700}
.cal-sum span{display:flex;flex-direction:column;gap:2px;min-width:120px}.cal-sum small{font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}.cal-sum em{font-style:normal;margin-left:auto;background:#fff;border-radius:999px;padding:6px 14px;font-size:14px}
.cal-ms{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;position:relative}
.cal-m h4{margin:0 0 10px;font-size:18px;text-align:center}
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);gap:4px 0}
.cal-g .wd{font-size:12px;font-weight:700;color:var(--muted);text-align:center;padding-bottom:6px;text-transform:uppercase}
.cal-g button{height:46px;border:0;background:transparent;font:inherit;font-size:16px;font-weight:600;color:var(--ink);cursor:pointer;position:relative}
.cal-g button span{display:grid;place-items:center;width:44px;height:44px;margin:auto;border-radius:50%}
.cal-g button:hover:not(:disabled) span{background:#F1EFFF}
.cal-g button:disabled{color:#c3c0d8;cursor:default;text-decoration:line-through}
.cal-g button.in{background:#EEE9FF}.cal-g button.a{background:linear-gradient(90deg,transparent 50%,#EEE9FF 50%)}.cal-g button.b{background:linear-gradient(90deg,#EEE9FF 50%,transparent 50%)}.cal-g button.a.b{background:transparent}
.cal-g button.a span,.cal-g button.b span{background:var(--ink)!important;color:#fff}
.cal-g button.today span{box-shadow:inset 0 0 0 2px #D45BF0}
.cal-nav{position:absolute;top:-4px;left:0;right:0;display:flex;justify-content:space-between;pointer-events:none}.cal-nav button{pointer-events:auto;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:20px;cursor:pointer}.cal-nav button:disabled{opacity:.3;cursor:default}
.cal-f{display:flex;align-items:center;gap:12px;border-top:1px solid #ece9fb;padding-top:14px}.cal-f .cta{margin-left:auto}
@media(max-width:760px){#calDlg .cal-h,#calDlg .ffx-tabs{position:sticky;background:#fff;z-index:3}#calDlg .cal-h{top:-16px;padding-top:16px;margin-top:-16px}#calDlg .ffx-tabs{top:58px}#calDlg .cal-ms{gap:18px}}
@media(max-width:640px){#calDlg{width:100vw;max-width:100vw;max-height:100dvh;height:100dvh;border-radius:0;margin:0}.cal{padding:16px;min-height:100%}.cal-g button{height:44px}.cal-g button span{width:40px;height:40px}.cal-f{position:sticky;bottom:0;background:#fff;padding-bottom:10px}}
#flightBar{display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:16px 20px;border-radius:22px;background:#0B1440;color:#fff}
#flightBar .fi{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:linear-gradient(135deg,#FF7B6B,#D45BF0,#4FA8FF);font-size:20px}
#flightBar .ft{flex:1 1 240px;display:flex;flex-direction:column;gap:2px}#flightBar .ft small{opacity:.75}#flightBar b.fp{font-size:24px}
#flightBar button{border:1px solid rgb(255 255 255 / .35);background:transparent;color:#fff;border-radius:999px;padding:8px 14px;font-weight:600;cursor:pointer}`; document.head.appendChild(st); }

// ---------- Calendario grande ----------
const MONTHS = (y, m) => { const t = new Intl.DateTimeFormat(I.loc, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y, m, 1))); return t.charAt(0).toUpperCase() + t.slice(1); };
const WD = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(I.loc, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + i))).replace(".", "").slice(0, 3));
const iso = (y, m, d) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);
const todayISO = new Date().toISOString().slice(0, 10);
const longDay = (s) => s ? new Intl.DateTimeFormat(I.loc, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(s + "T12:00:00Z")) : "—";
const shortDay = (s) => s ? new Intl.DateTimeFormat(I.loc, { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(s + "T12:00:00Z")) : "—";
let cal = null;
/** Abre el calendario. mode «range» (entrada y salida) o «single». onDone(a, b) */
function openCal(o) {
  let dlg = $("#calDlg");
  if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "calDlg"; document.body.appendChild(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); }
  const min = o.min || H.addDays(todayISO, 1);
  cal = { ...o, min, a: o.start || null, b: o.mode === "range" ? o.end || null : null };
  const first = cal.a || min;
  cal.y = +first.slice(0, 4); cal.m = +first.slice(5, 7) - 1;
  draw();
  if (!dlg.open) dlg.showModal();
}
function draw() {
  const dlg = $("#calDlg"), c = cal, range = c.mode === "range";
  // En el móvil: todos los meses seguidos, con scroll (sin flechas)
  const mob = matchMedia("(max-width: 760px)").matches, keep = dlg.scrollTop;
  const n = range && c.a && c.b ? H.nightsBetween(c.a, c.b) : 0;
  const month = (y, m) => {
    const lead = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    let cells = WD.map((w) => `<span class="wd">${esc(w)}</span>`).join("") + "<span></span>".repeat(lead);
    for (let d = 1; d <= days; d++) {
      const k = iso(y, m, d), off = k < c.min || (c.max && k > c.max);
      const cls = [k === c.a ? "a" : "", k === c.b || (!range && k === c.a) ? "b" : "", range && c.a && c.b && k > c.a && k < c.b ? "in" : "", k === todayISO ? "today" : ""].filter(Boolean).join(" ");
      cells += `<button type="button" data-k="${k}" class="${cls}" ${off ? "disabled" : ""} aria-label="${esc(longDay(k))}"><span>${d}</span></button>`;
    }
    return `<div class="cal-m"><h4>${esc(MONTHS(y, m))}</h4><div class="cal-g">${cells}</div></div>`;
  };
  const y2 = c.m === 11 ? c.y + 1 : c.y, m2 = (c.m + 1) % 12;
  const canPrev = iso(c.y, c.m, 1) > c.min.slice(0, 8) + "01";
  dlg.innerHTML = `<div class="cal">
<div class="cal-h"><div><b>${T(range ? "Elige las fechas" : "Elige el día")}</b>${range ? `<span class="muted" style="font-size:14px">${T("Toca el día de entrada y luego el de salida")}</span>` : ""}</div>
<button type="button" class="x" id="calX" aria-label="${T("Cerrar")}"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<div class="cal-sum">${range ? `<span><small>${T("Entrada")}</small>${esc(longDay(c.a))}</span><span><small>${T("Salida")}</small>${esc(longDay(c.b))}</span>${n ? `<em>${n === 1 ? T("1 noche") : T("{n} noches", { n })}</em>` : ""}` : `<span><small>${esc(c.title || T("Fechas"))}</small>${esc(longDay(c.a))}</span>`}</div>
<div class="cal-ms">${mob ? Array.from({ length: 12 }, (_, k) => { const t = new Date(Date.UTC(+c.min.slice(0, 4), +c.min.slice(5, 7) - 1 + k, 1)); return month(t.getUTCFullYear(), t.getUTCMonth()); }).join("") : `<div class="cal-nav"><button type="button" id="calP" ${canPrev ? "" : "disabled"} aria-label="${T("Mes anterior")}">‹</button><button type="button" id="calN" aria-label="${T("Mes siguiente")}">›</button></div>${month(c.y, c.m)}${month(y2, m2)}`}</div>
<div class="cal-f">${range ? `<button type="button" class="ghost" id="calClr">${T("Borrar")}</button>` : ""}<button type="button" class="cta" id="calOk" ${range ? (c.a && c.b ? "" : "disabled") : (c.a ? "" : "disabled")}>${T("Listo")} →</button></div></div>`;
  dlg.querySelector("#calX").onclick = () => dlg.close();
  dlg.querySelector("#calP")?.addEventListener("click", () => { if (c.m === 0) { c.m = 11; c.y--; } else c.m--; draw(); });
  dlg.querySelector("#calN")?.addEventListener("click", () => { if (c.m === 11) { c.m = 0; c.y++; } else c.m++; draw(); });
  if (mob) { if (c._shown) dlg.scrollTop = keep; else { c._shown = true; requestAnimationFrame(() => dlg.querySelector(".cal-g button.a, .cal-g button.b")?.scrollIntoView({ block: "center" })); } }
  dlg.querySelector("#calClr")?.addEventListener("click", () => { c.a = c.b = null; draw(); });
  dlg.querySelector("#calOk").onclick = () => { dlg.close(); c.onDone(c.a, c.b); };
  dlg.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => {
    const k = b.dataset.k;
    if (!range) c.a = k;
    else if (!c.a || c.b) { c.a = k; c.b = null; }
    else if (k <= c.a) c.a = k;
    else c.b = k;
    draw();
  });
}
window.FFCal = { open: openCal, longDay };

/** Cambia los campos de fecha del formulario (#in, #out, #mStart) por botones que abren el calendario */
function dateFields() {
  const inp = $("#in"), out = $("#out"), ms = $("#mStart");
  if (!inp || !out || !ms || $("#dRange")) return;
  const lab = inp.closest("label"), lab2 = out.closest("label");
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "f dsel"; btn.id = "dRange";
  lab.before(btn); lab.hidden = true; lab2.hidden = true;
  const msLab = ms.closest("label");
  const btn2 = document.createElement("button"); btn2.type = "button"; btn2.className = "f dsel"; btn2.id = "dStart";
  msLab.before(btn2); msLab.hidden = true;
  const paint = () => {
    btn.innerHTML = `${esc(T("Fechas"))}<b>${esc(shortDay(inp.value))} <i>→</i> ${esc(shortDay(out.value))}</b>`;
    btn2.innerHTML = `${esc(T("Empieza el"))}<b>${esc(longDay(ms.value))}</b>`;
  };
  btn.onclick = () => openCal({ mode: "range", start: inp.value, end: out.value, min: inp.min || undefined, onDone: (a, b) => {
    inp.value = a; out.value = b; inp.dispatchEvent(new Event("change")); out.dispatchEvent(new Event("change")); paint();
  } });
  btn2.onclick = () => openCal({ mode: "single", start: ms.value, min: ms.min || undefined, title: T("Empieza el"), onDone: (a) => {
    ms.value = a; ms.dispatchEvent(new Event("change")); paint();
  } });
  paint();
  window.FFCal.paint = paint;
}

// ---------- Niños (edades 0–17), los mismos en «Una ciudad» y «Varias ciudades» ----------
let kids = (() => { try { const q = new URLSearchParams(location.search).get("ninos"); if (q) return q.split(",").map((x) => Math.min(17, Math.max(0, +x || 0))).slice(0, 6); return JSON.parse(localStorage.getItem("ff.kids") || "[]"); } catch { return []; } })();
const saveKids = () => { try { localStorage.setItem("ff.kids", JSON.stringify(kids)); } catch {} };
const ageText = (a) => a === 0 ? T("Menos de 1 año") : a === 1 ? T("1 año") : T("{n} años", { n: a });
function kidsUI() {
  for (const [rm, id] of [["#rooms", "kids"], ["#mRooms", "mKids"]]) {
    const r = $(rm); if (!r || $("#" + id)) continue;
    const lab = document.createElement("label"); lab.className = "f";
    lab.innerHTML = `${esc(T("Niños"))}<select id="${id}">${Array.from({ length: 7 }, (_, n) => `<option value="${n}">${n === 0 ? esc(T("Sin niños")) : esc(TN(n, "1 niño", "{n} niños"))}</option>`).join("")}</select>`;
    r.closest("label").after(lab);
    const ages = document.createElement("div"); ages.className = "kids"; ages.id = id + "Ages";
    lab.closest(".fields").appendChild(ages);
    lab.querySelector("select").onchange = (e) => { const n = +e.target.value; while (kids.length < n) kids.push(8); kids = kids.slice(0, n); saveKids(); paintKids(true); };
  }
  paintKids(false);
}
function paintKids(changed) {
  for (const id of ["kids", "mKids"]) {
    const sel = $("#" + id), box = $("#" + id + "Ages"); if (!sel || !box) continue;
    sel.value = String(kids.length);
    box.hidden = !kids.length;
    box.innerHTML = kids.length ? `<span>${esc(T("Edad de cada niño (el hotel la necesita para el precio):"))}</span>` + kids.map((a, i) => `<label>${esc(T("Niño {n}", { n: i + 1 }))} <select data-kid="${i}">${Array.from({ length: 18 }, (_, y) => `<option value="${y}" ${y === a ? "selected" : ""}>${esc(ageText(y))}</option>`).join("")}</select></label>`).join("") : "";
    box.querySelectorAll("[data-kid]").forEach((s) => s.onchange = () => { kids[+s.dataset.kid] = +s.value; saveKids(); paintKids(true); });
  }
  // Varias ciudades: cualquier cambio pide «Actualizar presupuesto»
  if (changed) $("#mAdults")?.dispatchEvent(new Event("change"));
}
window.FFKids = { ages: () => kids.slice(), text: () => kids.length ? TN(kids.length, "1 niño", "{n} niños") : "" };

// Las peticiones de hoteles (búsqueda, comprobar habitación y enlace de reserva) llevan las edades de los niños
const fetch0 = window.fetch.bind(window);
window.fetch = (u, o) => {
  try {
    if (kids.length && typeof u === "string" && u.includes("/functions/v1/web-hotels") && o && typeof o.body === "string") {
      const b = JSON.parse(o.body);
      if (b.city || b.action === "check" || b.action === "link") { b.children = kids.slice(); o = { ...o, body: JSON.stringify(b) }; }
    }
  } catch { /* se manda tal cual */ }
  return fetch0(u, o);
};

// ---------- Vuelo incluido (viene de los resultados de vuelos con ?vuelo=…) ----------
let flight = null;
try {
  const q = new URLSearchParams(location.search).get("vuelo");
  if (q) flight = JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g, "+").replace(/_/g, "/")))));
  if (flight && !(Number(flight.price) > 0)) flight = null;
} catch { flight = null; }
// Sin vuelo en el enlace: si es la misma ruta del último viaje calculado, el vuelo sigue en el presupuesto
if (!flight) try {
  const qs = new URLSearchParams(location.search), trip = JSON.parse(localStorage.getItem("ff.trip") || "null");
  if (trip?.flight && qs.get("modo") === "varias" && qs.get("ruta") === trip.ruta && (!qs.get("start") || qs.get("start") === trip.start) && Date.now() - (trip.at || 0) < 3 * 864e5 && Number(trip.flight.price) > 0) flight = trip.flight;
} catch { flight = null; }
// Con vuelo: se recuerda como el viaje en curso (para volver a esta ruta sin perderlo)
if (flight) try { const qs = new URLSearchParams(location.search); if (qs.get("ruta")) { const old = JSON.parse(localStorage.getItem("ff.trip") || "null"); localStorage.setItem("ff.trip", JSON.stringify({ ...(old?.ruta === qs.get("ruta") ? old : {}), ruta: qs.get("ruta"), start: qs.get("start") || old?.start, flight, at: Date.now() })); } } catch {}
function flightBar() {
  $("#flightBar")?.remove();
  if (!flight) return;
  const card = document.querySelector("main section .card"); if (!card) return;
  const seats = Math.max(1, +flight.seats || 1);
  const bar = document.createElement("div"); bar.id = "flightBar";
  bar.innerHTML = `<span class="fi">✈</span><div class="ft"><small>${esc(T("Vuelo incluido"))} · ${esc(T("Lo sumamos al presupuesto del viaje."))}</small><b>${esc(flight.label || "")}</b><small>${esc([flight.dates, flight.nums].filter(Boolean).join(" · "))}</small></div>
<div style="text-align:right"><b class="fp">${esc(eur(flight.price))}</b><br><small style="opacity:.75">${seats > 1 ? esc(T("{p} por persona", { p: eur(flight.price / seats) })) : esc(T("{p} en total", { p: eur(flight.price) }))}</small></div>
<button type="button" id="flightX">${esc(T("Quitar el vuelo"))}</button>`;
  card.before(bar);
  bar.querySelector("#flightX").onclick = () => { flight = null; flightBar(); window.dispatchEvent(new Event("ff-flight")); };
}
window.FFFlight = { get: () => flight };

function init() { dateFields(); kidsUI(); flightBar(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
