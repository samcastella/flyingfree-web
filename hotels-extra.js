// FlyingFree · extras: carga la parte de hoteles (hotels-extra0.js) y añade lo del buscador de vuelos
{ const m = document.createElement("script"); m.src = "menu.js"; document.head.appendChild(m); }
(function () { const s = document.createElement("script"); s.src = "hotels-extra0.js"; document.head.appendChild(s); })();
{ const s = document.createElement("script"); s.src = "viaje-total.js"; document.head.appendChild(s); }
{ const s = document.createElement("script"); s.src = "ff51.js"; document.head.appendChild(s); }
{ const s = document.createElement("script"); s.src = "guardados.js"; document.head.appendChild(s); }
{ const s = document.createElement("script"); s.src = "ff-icons.js"; document.head.appendChild(s); }
if (/[?&]vuelo=/.test(location.search)) { const s = document.createElement("script"); s.src = "flight-links.js"; document.head.appendChild(s); }
// ---------- Buscador de vuelos: el vuelo viaja a la página de Hoteles, perfil e historial ----------
(function () {
if (!document.getElementById("resBox")) return;
{ const x = document.createElement("script"); x.src = "buscar-extra.js"; document.head.appendChild(x); }
{ const x = document.createElement("script"); x.src = "hotel-cta.js"; document.head.appendChild(x); }
const H = window.FFHotels;
const g = (f) => { try { return f(); } catch { return undefined; } };
const name = (c) => g(() => cityName(c)) ?? c;
const day = (s) => H ? H.fmtDay(String(s).slice(0, 10)) : String(s).slice(0, 10);
const nums = (legs) => legs.filter(Boolean).flatMap((l) => (l.segments || []).map((x) => x.number)).filter(Boolean).join(" · ");
// Enlaces de compra (Google Flights) de cada vuelo, para poder comprarlos desde la página de Hoteles
const GF = (legs, trip) => { try { const f = window.FFB?.gf || g(() => gf); return f ? f(legs, trip) : null; } catch { return null; } };
const legLinks = (legs) => legs.filter((l) => l && !l.ground).map((l) => ({ t: `${name(l.segments?.[0]?.from)} → ${name(l.segments?.at(-1)?.to)} · ${day(l.dep)}`, u: GF([l], 2) })).filter((x) => x.u);
// Al ir a Hoteles desde unos resultados, el vuelo va en el enlace (?vuelo=…) y se suma al presupuesto
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest('a[href^="hoteles.html"]');
  if (!a || !document.getElementById("resBox").contains(a)) return;
  try {
    const res = st.last; if (!res) return;
    const u = new URL(a.getAttribute("href"), location.href);
    if (u.searchParams.has("vuelo")) return;
    const seats = Math.max(1, (st.pax?.adults || 1) + (st.pax?.children || 0));
    const origin = st.req?.origin || st.origin;
    let f = null;
    if (u.searchParams.get("ruta") && res.multiTop?.[0]) {
      const t = res.multiTop[0];
      f = { label: [origin, ...t.route, origin].map(name).join(" → "), dates: `${day(t.depart)} – ${day(t.ret)}`, price: t.price, seats, nums: nums(t.legs || []), links: legLinks(t.legs || []) };
    } else if (u.searchParams.get("city")) {
      const d = u.searchParams.get("in"), r = u.searchParams.get("out");
      const all = [...(res.top || []), ...(res.byDestination || []).flatMap((x) => x.options || [])];
      const o = all.find((x) => x.depart?.slice(0, 10) === d && x.ret?.slice(0, 10) === r) || all[0];
      if (o) {
        const back = o.returnCity && o.returnCity !== o.destination ? `${name(o.destination)} … ${name(o.returnCity)}` : name(o.destination);
        f = { label: `${name(origin)} ⇄ ${back}`, dates: o.inbound ? `${day(o.depart)} – ${day(o.ret)}` : day(o.depart), price: o.price, seats, nums: nums([o.outbound, o.inbound]), links: (() => { const u = o.inbound ? GF([o.outbound, o.inbound], 1) : GF([o.outbound], 2); return u ? [{ t: `${name(origin)} ⇄ ${back}`, u }] : legLinks([o.outbound]); })() };
      }
    } else return;
    if (!f || !(f.price > 0)) return;
    // Una ciudad con vuelo: se abre «Una ciudad» con sus fechas; cada hotel tiene «Elegir» y arriba el presupuesto con el vuelo (hoteles-varias.js)
    if (u.searchParams.get("city") && u.searchParams.get("in") && u.searchParams.get("out")) {
      const ci = u.searchParams.get("in"), co = u.searchParams.get("out");
      const n = Math.round((Date.parse(co) - Date.parse(ci)) / 864e5);
      if (false && n > 0 && n <= 30) { u.searchParams.set("modo", "varias"); u.searchParams.set("start", ci); u.searchParams.set("ruta", `${u.searchParams.get("city")}:${n}`); ["city", "in", "out"].forEach((k) => u.searchParams.delete(k)); }
    }
    u.searchParams.set("vuelo", btoa(unescape(encodeURIComponent(JSON.stringify(f)))));
    try { const sx = sessionStorage.getItem("ff.tripStars"); if (sx && !u.searchParams.has("estrellas")) u.searchParams.set("estrellas", sx); } catch {}
    const kids = Math.max(0, st.pax?.children || 0);
    if (kids && !u.searchParams.has("ninos")) u.searchParams.set("ninos", Array(kids).fill(8).join(","));
    // Los niños van aparte (con su edad): en «adultos» solo los adultos, para no buscar habitaciones de más
    if (kids && u.searchParams.has("adults")) u.searchParams.set("adults", String(Math.max(1, st.pax?.adults || 1)));
    a.setAttribute("href", "hoteles.html" + u.search);
  } catch { /* el enlace sigue sin vuelo */ }
}, true);
// En «Tu cuenta»: enlace a la página de perfil con el historial y los seguimientos
function perfilLink() {
  const dlg = document.querySelector("#acctDlg .dlg"); if (!dlg || dlg.querySelector("#toPerfil")) return;
  const a = document.createElement("a"); a.id = "toPerfil"; a.href = "perfil.html"; a.className = "pill"; a.style.textDecoration = "none"; a.style.justifyContent = "center";
  a.textContent = ({ en: "My profile and history", fr: "Mon profil et historique", de: "Mein Profil und Verlauf", pt: "O meu perfil e histórico" })[window.FFI18N?.lang] || "Mi perfil e historial";
  dlg.querySelector("h2")?.after(a);
}
// Desde el historial del perfil: buscar.html#ver=<id> enseña los resultados guardados de esa búsqueda
async function showSaved() {
  const m = /^#ver=([0-9a-f-]{36})$/i.exec(location.hash); if (!m) return;
  try {
    const s = JSON.parse(localStorage.getItem("ff.session") || "null"); if (!s?.access) return;
    const r = await fetch(`https://egeltlddxzzoldhhckho.supabase.co/rest/v1/searches?id=eq.${m[1]}&select=params,search_results(result)`, { headers: { apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU", Authorization: `Bearer ${s.access}` } });
    const row = r.ok ? (await r.json())[0] : null, res = row?.search_results?.[0]?.result;
    if (!res) return;
    st.req = row.params; st.last = res; st.city = null;
    if (row.params?.adults) st.pax = { adults: row.params.adults, children: row.params.children || 0, infants: row.params.infants || 0 };
    renderResults();
    if (window.FFShowResults) window.FFShowResults(); else document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  } catch { /* se queda el buscador normal */ }
}
function init() { perfilLink(); showSaved(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(init, 0)); else setTimeout(init, 0);
})();
