// Mapas de hoteles dentro de la web, al estilo Booking (Leaflet + mapa de OpenStreetMap):
// - «Mapa» en los resultados: un precio por hotel; al tocarlo, su tarjeta abajo (con «Ver detalles»)
// - «Ver en el mapa» de la ficha: el hotel en un mapa dentro de la página, con «Cómo llegar»
const ffMapInit = () => {
  const H = window.FFHotels;
  if (!H || window.FFMap || !document.getElementById("out1")) return;
  window.FFMap = true;
  const $ = (s, r = document) => r.querySelector(s), esc = H.esc, eur = H.eur;
  const L0 = ["en", "fr", "de", "pt"].indexOf(H.I.lang);
  const X = {
    "Mapa": ["Map", "Carte", "Karte", "Mapa"],
    "{n} alojamientos": ["{n} places", "{n} logements", "{n} Unterkünfte", "{n} alojamentos"],
    "Ver detalles": ["See details", "Voir les détails", "Details ansehen", "Ver detalhes"],
    "Cómo llegar": ["Directions", "Itinéraire", "Route", "Como chegar"],
    "Cerrar": ["Close", "Fermer", "Schließen", "Fechar"],
    "Punto buscado": ["Searched point", "Point recherché", "Gesuchter Ort", "Ponto pesquisado"],
    "Cargando el mapa…": ["Loading the map…", "Chargement de la carte…", "Karte wird geladen…", "A carregar o mapa…"],
  };
  const T = (s, v) => String(L0 >= 0 && X[s] ? X[s][L0] : (X[s] ? s : H.T(s, v))).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");

  // Leaflet se carga solo la primera vez que se abre un mapa
  let leaflet = null;
  const loadLeaflet = () => leaflet || (leaflet = new Promise((ok, ko) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
    document.head.appendChild(css);
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    s.onload = () => ok(window.L);
    s.onerror = () => { leaflet = null; ko(new Error("map")); };
    document.head.appendChild(s);
  }));

  const st = document.createElement("style");
  st.textContent = `#ffMapDlg{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;background:#E6E1FF}
#ffMapDlg::backdrop{background:rgb(11 20 64 / .45)}
#ffMapDlg .fm-map{position:absolute;inset:0}
#ffMapDlg .fm-top{position:absolute;top:14px;left:14px;right:14px;display:flex;align-items:center;gap:10px;z-index:1000;pointer-events:none}
#ffMapDlg .fm-top>*{pointer-events:auto}
#ffMapDlg .fm-x{width:46px;height:46px;border-radius:50%;border:0;background:#fff;box-shadow:0 4px 14px rgb(11 20 64 / .18);display:grid;place-items:center;cursor:pointer;color:#0B1440}
#ffMapDlg .fm-n{margin:0 auto;background:#fff;border-radius:999px;padding:10px 16px;font-weight:700;font-size:14px;box-shadow:0 4px 14px rgb(11 20 64 / .15);color:#0B1440}
#ffMapDlg .fm-card{position:absolute;left:14px;right:14px;bottom:16px;z-index:1000;max-width:520px;margin:0 auto;background:#fff;border-radius:22px;box-shadow:0 10px 30px rgb(11 20 64 / .25);display:flex;gap:12px;padding:12px;color:#0B1440;cursor:pointer;border:0;text-align:left;font:inherit;width:calc(100% - 28px)}
#ffMapDlg .fm-card img,#ffMapDlg .fm-card .ph{width:96px;height:96px;border-radius:14px;object-fit:cover;flex:none;background:#E6E1FF}
#ffMapDlg .fm-card .b{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}
#ffMapDlg .fm-card h4{margin:0;font-size:16px;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#ffMapDlg .fm-card .m{font-size:13px;color:#4E5878}
#ffMapDlg .fm-card .p{margin-top:auto;display:flex;align-items:baseline;justify-content:space-between;gap:8px}
#ffMapDlg .fm-card .p b{font-size:20px}#ffMapDlg .fm-card .p span{color:#6b4fd8;font-weight:700;font-size:14px}
#ffMapDlg .fm-card a{color:#6b4fd8;font-weight:700;text-decoration:none}
.fm-pin{background:none;border:0}
.fm-pin span{display:inline-block;transform:translate(-50%,-100%);white-space:nowrap;background:#0B1440;color:#fff;border:2px solid #fff;border-radius:999px;padding:4px 9px;font:800 13px/1.1 "Plus Jakarta Sans",system-ui,sans-serif;box-shadow:0 2px 8px rgb(11 20 64 / .25);cursor:pointer}
.fm-pin.on span{background:#D45BF0;transform:translate(-50%,-100%) scale(1.12)}
.fm-pin.ctr span{background:#fff;color:#0B1440;border-color:#0B1440}
.hmapbtn{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #DEDAF5;background:#fff;border-radius:999px;padding:9px 16px;font:700 14px inherit;font-family:inherit;color:#0B1440;cursor:pointer}`;
  document.head.appendChild(st);

  const X_IC = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
  const MAP_IC = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>`;

  /** Abre el mapa: hotels = [{…hotel}], center = [lat, lon] (opcional), single = ficha de un hotel */
  async function openMap({ hotels, center, single = false, address = "" }) {
    let dlg = $("#ffMapDlg");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "ffMapDlg"; document.body.appendChild(dlg); }
    const pts = hotels.filter((h) => h.lat != null && h.lon != null);
    dlg.innerHTML = `<div class="fm-map"></div><div class="fm-top"><button type="button" class="fm-x" aria-label="${T("Cerrar")}">${X_IC}</button>${single ? "" : `<span class="fm-n">${T("{n} alojamientos", { n: pts.length })}</span><span style="width:46px"></span>`}</div><div class="fm-cardbox"></div>`;
    $(".fm-x", dlg).onclick = () => dlg.close();
    dlg.addEventListener("close", () => { dlg.__map?.remove(); dlg.__map = null; document.documentElement.style.overflow = ""; }, { once: true });
    document.documentElement.style.overflow = "hidden";
    dlg.showModal();
    $(".fm-map", dlg).innerHTML = `<div style="display:grid;place-items:center;height:100%;font-weight:700;color:#4E5878">${T("Cargando el mapa…")}</div>`;
    let L;
    try { L = await loadLeaflet(); } catch { dlg.close(); return; }
    $(".fm-map", dlg).innerHTML = "";
    const map = L.map($(".fm-map", dlg), { zoomControl: false, attributionControl: true, tap: true });
    dlg.__map = map;
    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    }).addTo(map);
    const box = $(".fm-cardbox", dlg);
    let selected = null;
    const markers = new Map();
    const card = (h) => {
      const meta = [h.stars ? "★".repeat(h.stars) : "", h.score ? `${String(h.score).replace(".", ",")}` : "", h.km != null ? `${String(h.km).replace(".", ",")} km` : ""].filter(Boolean).join(" · ");
      if (single) {
        return `<div class="fm-card" style="cursor:default;flex-direction:column;gap:6px"><h4>${esc(h.name)}</h4>${address ? `<span class="m">📍 ${esc(address)}</span>` : ""}<a href="https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lon}" target="_blank" rel="noopener">↗ ${T("Cómo llegar")}</a></div>`;
      }
      return `<button type="button" class="fm-card">${h.photo ? `<img src="${esc(h.photo)}" alt="">` : `<span class="ph"></span>`}<span class="b"><h4>${esc(h.name)}</h4><span class="m">${esc(meta)}</span><span class="p"><b>${eur(h.total)}</b><span>${T("Ver detalles")} ›</span></span></span></button>`;
    };
    const select = (h) => {
      if (selected) markers.get(selected.id)?.getElement()?.classList.remove("on");
      selected = h;
      const el = markers.get(h.id)?.getElement();
      el?.classList.add("on");
      markers.get(h.id)?.setZIndexOffset(1000);
      box.innerHTML = card(h);
      const b = $(".fm-card", box);
      if (!single && b) b.onclick = () => { dlg.close(); openDetail(h); };
      try { declutter(); } catch {}
    };
    for (const h of pts) {
      const label = single ? esc(h.name) : eur(Math.round(h.total));
      const m = L.marker([h.lat, h.lon], { icon: L.divIcon({ className: "fm-pin", html: `<span>${label}</span>`, iconSize: [0, 0] }), riseOnHover: true, keyboard: true, title: h.name }).addTo(map);
      m.on("click", () => select(h));
      markers.set(h.id, m);
    }
    // Sin amontonar: al moverse o acercarse se enseñan primero los más baratos y se esconden los que se pisan
    const declutter = () => {
      if (single) return;
      const kept = [];
      const order = [...pts].sort((a, b) => (a === selected ? -1 : b === selected ? 1 : a.total - b.total));
      for (const h of order) {
        const m = markers.get(h.id), el = m?.getElement();
        if (!el) continue;
        const p = map.latLngToContainerPoint(m.getLatLng());
        const w = 16 + 8.5 * String(Math.round(h.total)).length + 14, r = { x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - 28, y1: p.y };
        const hit = kept.some((k) => r.x0 < k.x1 + 2 && r.x1 > k.x0 - 2 && r.y0 < k.y1 + 2 && r.y1 > k.y0 - 2);
        el.style.display = hit && h !== selected ? "none" : "";
        if (!hit || h === selected) kept.push(r);
      }
    };
    map.on("zoomend moveend", declutter);
    if (center && !single) L.marker(center, { icon: L.divIcon({ className: "fm-pin ctr", html: `<span>📍 ${T("Punto buscado")}</span>`, iconSize: [0, 0] }), interactive: false, zIndexOffset: -100 }).addTo(map);
    const all = pts.map((h) => [h.lat, h.lon]).concat(center && !single ? [center] : []);
    if (single && pts[0]) map.setView([pts[0].lat, pts[0].lon], 16);
    else if (all.length) map.fitBounds(all, { padding: [60, 60], paddingBottomRight: [60, 160], maxZoom: 16 });
    else map.setView(center || [40.4168, -3.7038], 12);
    setTimeout(() => { map.invalidateSize(); declutter(); }, 60);
    if (single && pts[0]) select(pts[0]);
  }

  // Ficha del hotel: se abre igual que al tocar «Ver detalles» en la lista (botón de la tarjeta)
  function openDetail(h) {
    const list = typeof one !== "undefined" && one ? one.list : [];
    const card = [...document.querySelectorAll("#out1 .hcard")].find((c) => c.querySelector("h3")?.textContent === h.name);
    const btn = card?.querySelector(".hmore");
    if (btn) { btn.click(); return; }
    // Si la tarjeta no está a la vista, se pone primero en la lista y se abre
    if (list.includes(h)) {
      const i = list.indexOf(h);
      list.splice(i, 1); list.unshift(h);
      one.shown = Math.max(one.shown || 12, 12);
      one.repaint ? one.repaint() : renderOne();
      setTimeout(() => {
        const c = [...document.querySelectorAll("#out1 .hcard")].find((x) => x.querySelector("h3")?.textContent === h.name);
        c?.querySelector(".hmore")?.click();
        c?.scrollIntoView({ block: "center" });
      }, 80);
    }
  }

  /** Hoteles a la vista (con los filtros de la izquierda): se miran al pintar la lista */
  function visibleHotels() {
    if (typeof one === "undefined" || !one?.list) return [];
    const list = one.list, seen = [];
    const n = +((($("#hCount")?.textContent || "").match(/\d[\d.]*/) || ["0"])[0].replace(/\./g, ""));
    list.filter = function (fn, ...a) { const r = Array.prototype.filter.call(this, fn, ...a); seen.push(r); return r; };
    try { one.repaint ? one.repaint() : 0; } finally { delete list.filter; }
    return seen.find((r) => r.length === n) || list;
  }

  // Punto buscado de la última búsqueda (el servidor lo devuelve como «center»)
  let lastCenter = null;
  const s0 = H.search;
  H.search = (p) => s0(p).then((r) => { if (r?.center && p?.phase !== "more") lastCenter = r.center; return r; });

  // Botón «Mapa» en la cabecera de resultados
  function addButton() {
    const sort = $("#hSort")?.closest("label");
    if (!sort || $(".hmapbtn", sort.parentElement)) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "hmapbtn"; b.innerHTML = `${MAP_IC}${T("Mapa")}`;
    b.onclick = () => {
      const hs = visibleHotels().slice(0, 600);
      const c = Array.isArray(lastCenter) && lastCenter.length === 2 ? lastCenter : null;
      openMap({ hotels: hs, center: c });
    };
    sort.before(b);
  }
  new MutationObserver(addButton).observe($("#out1"), { childList: true, subtree: true });

  // «Ver en el mapa» de la ficha: mapa dentro de la página
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href*="google.com/maps/search"]');
    if (!a) return;
    const q = new URL(a.href).searchParams.get("query") || "";
    const m = q.match(/^(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)$/);
    if (!m) return;
    e.preventDefault();
    const dlg = a.closest("dialog");
    const name = dlg?.querySelector("h2,h3")?.textContent?.trim() || "";
    const addr = (a.parentElement?.textContent || "").split(" · ")[0].replace(/^\s*📍\s*/, "").trim();
    openMap({ hotels: [{ id: "one", name, lat: +m[1], lon: +m[2], total: 0 }], single: true, address: addr });
  }, true);
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ffMapInit); else ffMapInit();
