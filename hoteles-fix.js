// FlyingFree · Hoteles, varias ciudades: con cambios pendientes, cada ciudad tiene su propio botón «Actualizar {ciudad}»
(function () {
if (window.FFHotelesFix) return; window.FFHotelesFix = true;
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let tries = 0;
function patch() {
  let sb, tr;
  try { sb = stopBody; tr = T; } catch { sb = null; }
  if (typeof sb !== "function" || typeof tr !== "function") { if (++tries < 100) setTimeout(patch, 100); return; }
  try { Object.assign(XA, { "Has cambiado algo: estos precios son de antes.": ["You changed something: these prices are from before.", "Vous avez modifié quelque chose : ces prix sont anciens.", "Du hast etwas geändert: Diese Preise sind von vorher.", "Mudou algo: estes preços são de antes."] }); } catch {}
  stopBody = function (s, i, c) {
    const out = sb(s, i, c);
    const old = `<div class="stale">↻ ${tr("Has cambiado algo: estos precios son de antes. Pulsa «Actualizar presupuesto».")}</div>`;
    if (!s || !s.stale || !out.includes(old)) return out;
    const cn = esc(c?.n ?? "");
    return out.replace(old, `<div class="stale" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">${tr("Has cambiado algo: estos precios son de antes.")}<button type="button" class="cta" data-upd="${i}" style="min-height:40px;padding:8px 18px;font-size:14px">${tr("Actualizar {c}", { c: cn })} ↻</button></div>`);
  };
}
if (/hoteles/.test(location.pathname) || document.getElementById("stops")) patch();
})();
// Fechas flexibles, como en Booking: ± días en el calendario y pestaña «Fechas flexibles» (fin de semana, semana, mes u otras noches en hasta 3 meses).
// El servidor (hotels, «flex») consulta hasta 15 estancias y cuenta como una búsqueda. Cada alojamiento sale con su estancia más barata.
{
const ffFlexInit = () => {
  const H = window.FFHotels;
  if (!H || window.FFFlex || !document.getElementById("oneForm")) return;
  window.FFFlex = true;
  const $ = (s, r = document) => r.querySelector(s), esc = H.esc, eur = H.eur;
  const L = ["en", "fr", "de", "pt"].indexOf(H.I.lang);
  const X = {
    "Calendario": ["Calendar", "Calendrier", "Kalender", "Calendário"],
    "Fechas flexibles": ["Flexible dates", "Dates flexibles", "Flexible Daten", "Datas flexíveis"],
    "Fechas exactas": ["Exact dates", "Dates exactes", "Genaue Daten", "Datas exatas"],
    "± 1 día": ["± 1 day", "± 1 jour", "± 1 Tag", "± 1 dia"],
    "± {n} días": ["± {n} days", "± {n} jours", "± {n} Tage", "± {n} dias"],
    "¿Cuánto tiempo?": ["How long?", "Combien de temps ?", "Wie lange?", "Quanto tempo?"],
    "Fin de semana": ["Weekend", "Week-end", "Wochenende", "Fim de semana"],
    "1 semana": ["1 week", "1 semaine", "1 Woche", "1 semana"],
    "Mes": ["Month", "Mois", "Monat", "Mês"],
    "Otro": ["Other", "Autre", "Andere", "Outro"],
    "Noches": ["Nights", "Nuits", "Nächte", "Noites"],
    "¿Cuándo?": ["When?", "Quand ?", "Wann?", "Quando?"],
    "Elige hasta 3 meses": ["Pick up to 3 months", "Choisissez jusqu'à 3 mois", "Bis zu 3 Monate wählen", "Escolha até 3 meses"],
    "Buscamos todas las fechas posibles de esos meses y te enseñamos, para cada alojamiento, sus días más baratos.": ["We check every possible date in those months and show each place's cheapest days.", "Nous testons toutes les dates possibles de ces mois et montrons les jours les moins chers de chaque logement.", "Wir prüfen alle möglichen Daten dieser Monate und zeigen für jede Unterkunft die günstigsten Tage.", "Procuramos todas as datas possíveis desses meses e mostramos os dias mais baratos de cada alojamento."],
    "{a} en {m}": ["{a} in {m}", "{a} en {m}", "{a} im {m}", "{a} em {m}"],
    "{n} noches": ["{n} nights", "{n} nuits", "{n} Nächte", "{n} noites"],
    "Elige al menos un mes": ["Pick at least one month", "Choisissez au moins un mois", "Wähle mindestens einen Monat", "Escolha pelo menos um mês"],
    "Precio más bajo de cada fecha · toca una para ver solo esa": ["Lowest price for each date · tap one to see only that", "Prix le plus bas par date · touchez-en une pour ne voir qu'elle", "Niedrigster Preis je Datum · tippe eines an, um nur dieses zu sehen", "Preço mais baixo de cada data · toque numa para ver só essa"],
    "Viendo solo estas fechas · tócala otra vez para ver todas": ["Showing only these dates · tap again to see all", "Seulement ces dates · touchez à nouveau pour tout voir", "Nur diese Daten · erneut tippen für alle", "Só estas datas · toque de novo para ver todas"],
    "Otra fecha desde {p}": ["Another date from {p}", "Autre date dès {p}", "Anderes Datum ab {p}", "Outra data desde {p}"],
    "Otras {n} fechas desde {p}": ["{n} other dates from {p}", "{n} autres dates dès {p}", "{n} andere Daten ab {p}", "Outras {n} datas desde {p}"],
    "Probando cada fecha posible…": ["Trying every possible date…", "On teste chaque date possible…", "Wir prüfen jedes mögliche Datum…", "A testar cada data possível…"],
  };
  const T = (s, v) => String(L >= 0 && X[s] ? X[s][L] : (X[s] ? s : H.T(s, v))).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
  const st = { mode: "cal", spread: 0, len: "weekend", n: 4, months: [] };
  const iso = (d) => d.toISOString().slice(0, 10);
  const D = (s) => new Date(s + "T00:00:00Z");
  const add = (d, n) => new Date(d.getTime() + n * 864e5);
  const todayD = D(new Date().toISOString().slice(0, 10));
  const monthStarts = (() => { const out = [], t = new Date(); for (let i = 0; i < 12; i++) out.push(new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + i, 1))); return out; })();
  const mKey = (d) => iso(d).slice(0, 7);
  const mName = (k, opts = { month: "short" }) => D(k + "-01").toLocaleDateString(H.I.lang || "es", { ...opts, timeZone: "UTC" });
  if (!st.months.length) st.months = [mKey(monthStarts[1])];
  const isFlex = () => st.mode === "flex" || st.spread > 0;
  function stays() {
    const ci = $("#in").value, co = $("#out").value;
    let out = [];
    if (st.mode === "cal") {
      if (!ci || !co || co <= ci) return [];
      const n = Math.round((D(co) - D(ci)) / 864e5);
      for (let k = -st.spread; k <= st.spread; k++) { const s = add(D(ci), k); if (s >= todayD) out.push([s, add(s, n)]); }
    } else {
      const ms = [...st.months].sort(), step = ms.length <= 1 ? 3 : ms.length === 2 ? 5 : 7;
      for (const k of ms) {
        const m = D(k + "-01"), next = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + 1, 1));
        if (st.len === "weekend") {
          for (let d = m; d < next; d = add(d, 1)) if (d.getUTCDay() === 5 && d >= todayD) out.push([d, add(d, 2)]);
        } else if (st.len === "month") {
          const s = m > todayD ? m : add(todayD, 1);
          if (s < next) { const e = new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth() + 1, s.getUTCDate())); out.push([s, e - s > 31 * 864e5 ? add(s, 31) : e]); }
        } else {
          const n = st.len === "week" ? 7 : st.n;
          for (let d = m; d < next; d = add(d, step)) if (d >= todayD) out.push([d, add(d, n)]);
        }
      }
    }
    if (out.length > 15) { const k = (out.length - 1) / 14; out = Array.from({ length: 15 }, (_, i) => out[Math.round(i * k)]); }
    return out.map(([a, b]) => [iso(a), iso(b)]);
  }
  const spreadTitle = (s) => s === 0 ? T("Fechas exactas") : s === 1 ? T("± 1 día") : T("± {n} días", { n: s });
  const lenTitle = { weekend: "Fin de semana", week: "1 semana", month: "Mes", other: "Otro" };
  function summary() {
    if (st.mode === "flex") {
      if (!st.months.length) return T("Elige al menos un mes");
      const a = st.len === "other" ? T("{n} noches", { n: st.n }) : T(lenTitle[st.len]);
      return T("{a} en {m}", { a, m: [...st.months].sort().map((k) => mName(k)).join(", ") });
    }
    return `${H.fmtDay($("#in").value)} – ${H.fmtDay($("#out").value)}${st.spread ? " " + spreadTitle(st.spread) : ""}`;
  }
  const css = document.createElement("style");
  css.textContent = `.ffx-tabs{display:flex;gap:4px;background:#F1EFFF;border-radius:999px;padding:4px;margin:0 0 6px}
.ffx-tabs button{flex:1;border:0;background:none;border-radius:999px;min-height:40px;font:700 15px inherit;font-family:inherit;color:#0B1440;cursor:pointer}
.ffx-tabs button[aria-pressed=true]{background:#fff;box-shadow:0 2px 8px rgb(11 20 64 / .12)}
.ffx-chips{display:flex;gap:8px;overflow-x:auto;padding:2px 0 4px;scrollbar-width:none}
.ffx-pill{flex:none;border:1.5px solid #DEDAF5;background:#fff;color:#0B1440;border-radius:999px;padding:9px 15px;font:700 14px inherit;font-family:inherit;cursor:pointer}
.ffx-pill[aria-pressed=true]{border-color:#D45BF0;background:#F4F2FF}
.ffx-panel{display:flex;flex-direction:column;gap:22px;padding:6px 0}
.ffx-panel h5{font-size:18px;margin:0 0 10px}
.ffx-row{display:flex;flex-wrap:wrap;gap:8px}
.ffx-n{display:flex;align-items:center;gap:12px;background:#F4F2FF;border-radius:16px;padding:10px 14px;margin-top:10px;font-weight:600}
.ffx-n button{width:36px;height:36px;border-radius:50%;border:1.5px solid #DEDAF5;background:#fff;font-size:18px;font-weight:700;cursor:pointer}
.ffx-n b{min-width:80px;text-align:center}
.ffx-ms{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
.ffx-ms button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 6px;border-radius:16px;border:1.5px solid #DEDAF5;background:#fff;color:#0B1440;font-family:inherit;cursor:pointer}
.ffx-ms button b{font-size:16px;text-transform:capitalize}.ffx-ms button small{color:var(--muted,#4E5878);font-size:12px}
.ffx-ms button[aria-pressed=true]{border:2px solid #D45BF0;background:#F4F2FF;color:#6b4fd8}
.ffx-ms button:disabled{opacity:.4;cursor:default}
#calDlg.ffx-on .cal-sum,#calDlg.ffx-on .cal-ms{display:none}
.ffx-stays{display:flex;flex-direction:column;gap:8px}
.ffx-stays .ffx-chips button{display:flex;flex-direction:column;align-items:center;gap:2px;border-radius:14px;padding:8px 12px;border:1.5px solid #DEDAF5;background:#fff;color:#0B1440;font-family:inherit;cursor:pointer;flex:none}
.ffx-stays .ffx-chips button small{font-size:12px;font-weight:700}.ffx-stays .ffx-chips button b{font-size:16px}
.ffx-stays .ffx-chips button.best{border-color:#16805A}.ffx-stays .ffx-chips button.best b{color:#16805A}
.ffx-stays .ffx-chips button[aria-pressed=true]{border:2px solid #D45BF0;background:#F4F2FF}
.ffx-stays .ffx-chips button:disabled{opacity:.45;cursor:default}
.hstay{font-size:14px;font-weight:700;color:#0B1440}.hother{font-size:12.5px;color:var(--muted,#4E5878)}`;
  document.head.appendChild(css);
  function decorateCal() {
    const dlg = $("#calDlg"), cal = dlg && $(".cal", dlg);
    if (!cal) return;
    dlg.classList.toggle("ffx-on", st.mode === "flex");
    const head = $(".cal-h", cal), foot = $(".cal-f", cal);
    let tabs = $(".ffx-tabs", cal);
    if (!tabs) { tabs = document.createElement("div"); tabs.className = "ffx-tabs"; head.after(tabs); }
    tabs.innerHTML = `<button type="button" data-m="cal" aria-pressed="${st.mode === "cal"}">${T("Calendario")}</button><button type="button" data-m="flex" aria-pressed="${st.mode === "flex"}">${T("Fechas flexibles")}</button>`;
    tabs.querySelectorAll("button").forEach((b) => b.onclick = () => { st.mode = b.dataset.m; decorateCal(); });
    $(".ffx-spread", cal)?.remove(); $(".ffx-panel", cal)?.remove();
    if (st.mode === "cal") {
      const row = document.createElement("div");
      row.className = "ffx-chips ffx-spread";
      row.innerHTML = [0, 1, 2, 3, 7].map((s) => `<button type="button" class="ffx-pill" data-s="${s}" aria-pressed="${st.spread === s}">${spreadTitle(s)}</button>`).join("");
      row.querySelectorAll("button").forEach((b) => b.onclick = () => { st.spread = +b.dataset.s; decorateCal(); });
      foot.before(row);
    } else {
      const p = document.createElement("div");
      p.className = "ffx-panel";
      const full = st.months.length >= 3;
      p.innerHTML = `<div><h5>${T("¿Cuánto tiempo?")}</h5><div class="ffx-row">${Object.keys(lenTitle).map((k) => `<button type="button" class="ffx-pill" data-l="${k}" aria-pressed="${st.len === k}">${T(lenTitle[k])}</button>`).join("")}</div>
${st.len === "other" ? `<div class="ffx-n"><span style="margin-right:auto">${T("Noches")}</span><button type="button" data-d="-1" aria-label="−">−</button><b>${T("{n} noches", { n: st.n })}</b><button type="button" data-d="1" aria-label="+">+</button></div>` : ""}</div>
<div><h5>${T("¿Cuándo?")}</h5><p class="muted" style="margin:-4px 0 10px;font-size:14px">${T("Elige hasta 3 meses")}</p><div class="ffx-ms">${monthStarts.map((m) => { const k = mKey(m), on = st.months.includes(k); return `<button type="button" data-k="${k}" aria-pressed="${on}" ${!on && full ? "disabled" : ""}><b>${esc(mName(k))}</b><small>${m.getUTCFullYear()}</small></button>`; }).join("")}</div>
<p class="muted" style="font-size:14px;margin-top:12px">${T("Buscamos todas las fechas posibles de esos meses y te enseñamos, para cada alojamiento, sus días más baratos.")}</p></div>
<div style="font-weight:700">${esc(summary())}</div>`;
      p.querySelectorAll("[data-l]").forEach((b) => b.onclick = () => { st.len = b.dataset.l; decorateCal(); });
      p.querySelectorAll("[data-d]").forEach((b) => b.onclick = () => { st.n = Math.min(30, Math.max(1, st.n + +b.dataset.d)); decorateCal(); });
      p.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => {
        const k = b.dataset.k;
        st.months = st.months.includes(k) ? st.months.filter((x) => x !== k) : st.months.length < 3 ? [...st.months, k] : st.months;
        decorateCal();
      });
      foot.before(p);
    }
  }
  function paintField() { const b = $("#dRange b"); if (b && isFlex()) b.textContent = summary(); }
  const watch = () => {
    const dlg = $("#calDlg");
    if (!dlg || dlg.__ffx) return !!dlg;
    dlg.__ffx = true;
    new MutationObserver(() => { if (dlg.open && !$(".ffx-tabs", dlg)) decorateCal(); }).observe(dlg, { childList: true, subtree: true });
    dlg.addEventListener("close", () => setTimeout(paintField, 0));
    if (dlg.open) decorateCal();
    return true;
  };
  if (!watch()) { const t = setInterval(() => watch() && clearInterval(t), 300); }
  $("#dRange")?.addEventListener("click", () => setTimeout(() => { watch(); decorateCal(); }, 0));
  new MutationObserver(() => { const b = $("#dRange b"); if (b && isFlex() && b.textContent !== summary()) paintField(); }).observe($("#dRange") || document.body, { childList: true, subtree: true, characterData: true });
  let R = null, pick = null;
  const s0 = H.search;
  H.search = async (p) => {
    const single = p && p.all && !p.flex && p.checkin === $("#in").value && p.checkout === $("#out").value && !$("#oneForm").hidden;
    if (single && isFlex()) {
      if (p.phase === "more") return R ? { ...R, hotels: [] } : { hotels: [] };
      const f = stays();
      if (f.length > 1) { const r = await s0({ ...p, flex: f, checkin: f[0][0], checkout: f[0][1] }); R = r; pick = null; return r; }
    }
    if (single && p.phase !== "more") R = null;
    return s0(p);
  };
  const b0 = H.book, c0 = H.check;
  H.book = (h, ci, co, ...rest) => b0(h, h?.checkin || ci, h?.checkout || co, ...rest);
  H.check = (h, ci, co, ...rest) => c0(h, h?.checkin || ci, h?.checkout || co, ...rest);
  const k0 = H.cardHTML;
  H.cardHTML = (h, ...rest) => {
    const html = k0(h, ...rest);
    if (!R || !h?.checkin) return html;
    let extra = `<span class="hstay">📅 ${esc(H.fmtDay(h.checkin))} – ${esc(H.fmtDay(h.checkout))} · ${T("{n} noches", { n: h.nights })}</span>`;
    if (pick == null && h.prices) {
      const o = h.prices.filter((x) => x != null && x > h.total + 0.5);
      if (o.length) extra += `<span class="hother">${o.length === 1 ? T("Otra fecha desde {p}", { p: eur(Math.min(...o)) }) : T("Otras {n} fechas desde {p}", { n: o.length, p: eur(Math.min(...o)) })}</span>`;
    }
    return html.replace(/(<span class="muted hmeta">[\s\S]*?<\/span>)/, `$1${extra}`);
  };
  const at = (h, i) => { const t = h.prices?.[i], o = R.options[i]; if (t == null) return null; return { ...h, total: t, pricePerNight: Math.round(t / o.nights * 100) / 100, perRoomNight: null, feesAtHotel: h.checkin === o.checkin ? h.feesAtHotel : null, checkin: o.checkin, checkout: o.checkout, nights: o.nights }; };
  function applyPick(i) {
    pick = pick === i ? null : i;
    const list = pick == null ? R.hotels : R.hotels.map((h) => at(h, pick)).filter(Boolean);
    one.list.splice(0, one.list.length, ...list.sort((a, b) => a.pricePerNight - b.pricePerNight));
    one.shown = 12;
    one.repaint ? one.repaint() : renderOne();
    document.querySelector("#out1 .ffx-stays")?.remove();
    stayBar();
  }
  function stayBar() {
    const res = $("#out1 .hres > .card");
    if (!R?.options || R.options.length < 2 || !res) return;
    if (typeof one === "undefined" || !one) return;
    const span = $("#hCount", res)?.parentElement;
    if (span && !span.__ffx) { span.__ffx = true; const first = span.firstChild; if (first?.nodeType === 3) first.textContent = summary() + " · "; }
    if ($(".ffx-stays", res)) return;
    const cheap = Math.min(...R.options.map((o) => o.min ?? Infinity));
    const box = document.createElement("div");
    box.className = "ffx-stays";
    box.innerHTML = `<span class="muted" style="font-size:14px;font-weight:600">${pick == null ? T("Precio más bajo de cada fecha · toca una para ver solo esa") : T("Viendo solo estas fechas · tócala otra vez para ver todas")}</span>
<div class="ffx-chips">${R.options.map((o, i) => `<button type="button" data-i="${i}" class="${o.min === cheap ? "best" : ""}" aria-pressed="${pick === i}" ${o.min == null ? "disabled" : ""}><small>${esc(H.fmtDay(o.checkin))} – ${esc(H.fmtDay(o.checkout))}</small><b>${o.min == null ? "—" : eur(Math.round(o.min))}</b></button>`).join("")}</div>`;
    box.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => applyPick(+b.dataset.i));
    const anchor = $("#hMore", res) || $("#hList", res);
    anchor ? anchor.before(box) : res.appendChild(box);
  }
  new MutationObserver(() => { if (R) stayBar(); }).observe($("#out1"), { childList: true, subtree: true });
  const l0 = window.FFLoader?.start;
  if (l0) window.FFLoader.start = (el, o = {}) => l0.call(window.FFLoader, el, isFlex() && !$("#oneForm").hidden ? { ...o, msgs: [T("Probando cada fecha posible…"), ...(o.msgs || [])], sub: "≈ 20–40 s" } : o);
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ffFlexInit); else ffFlexInit();
}
