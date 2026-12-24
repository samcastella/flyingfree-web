// FlyingFree · zonas de los viajes preparados: en algunos destinos el aeropuerto es solo la puerta de entrada
// y el viaje se hace por carretera (Sri Lanka, safari en Kenia, Valle Sagrado…). Aquí se dice en qué zonas se duerme
// y cuántas noches en cada una, para buscar el hotel de cada zona en vez de todos en la ciudad del aeropuerto.
// Las zonas se añaden a la lista de ciudades de hoteles (FFHotels.HC), así también se pueden elegir en Hoteles.
(function () {
if (window.FFZones) return;
// w: peso para repartir las noches · min: noches mínimas para incluir la zona (si hay pocas noches se quitan las de menos peso)
// km: radio de búsqueda de hoteles · board: régimen de serie (AI todo incluido) · skip: [latMín, latMáx, lonMín, lonMáx] zona que no cuenta (p. ej. una isla)
const Z = {
  CMB: [
    { c: "LK-SIG", n: "Sigiriya y Dambulla", q: "Sigiriya", la: 7.957, lo: 80.7603, w: 2 },
    { c: "LK-KDY", n: "Kandy", q: "Kandy", la: 7.2906, lo: 80.6337, w: 2 },
    { c: "LK-ELL", n: "Ella (plantaciones de té)", q: "Ella", la: 6.8667, lo: 81.0466, w: 2 },
    { c: "LK-GAL", n: "Galle", q: "Galle", la: 6.0329, lo: 80.2168, w: 2 },
  ],
  NBO: [
    { c: "KE-NBO", n: "Nairobi", q: "Nairobi", la: -1.2921, lo: 36.8219, w: 1, max: 1 },
    { c: "KE-MARA", n: "Masái Mara (safari)", q: "Maasai Mara", la: -1.49, lo: 35.1439, w: 3 },
    { c: "KE-NAK", n: "Lago Nakuru", q: "Nakuru", la: -0.3031, lo: 36.08, w: 1, max: 1 },
  ],
  CUZ: [
    { c: "PE-CUZ", n: "Cusco", q: "Cusco", la: -13.532, lo: -71.9675, w: 3 },
    { c: "PE-VSA", n: "Valle Sagrado", q: "Urubamba", la: -13.3047, lo: -72.1161, w: 2 },
    { c: "PE-AGC", n: "Aguas Calientes (Machu Picchu)", q: "Aguas Calientes", la: -13.1547, lo: -72.5254, w: 1, max: 1 },
  ],
  DAD: [{ c: "VN-HOI", n: "Hoi An", q: "Hoi An", la: 15.8801, lo: 108.338, w: 1 }],
  KIX: [
    { c: "JP-KYO", n: "Kioto", q: "Kyoto", la: 35.0116, lo: 135.7681, w: 3 },
    { c: "JP-OSA", n: "Osaka", q: "Osaka", la: 34.6937, lo: 135.5023, w: 2 },
  ],
  DPS: [
    { c: "ID-UBD", n: "Ubud", q: "Ubud", la: -8.5069, lo: 115.2625, w: 1 },
    { c: "ID-SEM", n: "Seminyak (playa)", q: "Seminyak", la: -8.6913, lo: 115.1682, w: 1 },
  ],
  LOP: [
    { c: "ID-GIL", n: "Gili Trawangan", q: "Gili Trawangan", la: -8.35, lo: 116.038, w: 1 },
    { c: "ID-KUT", n: "Kuta (Lombok)", q: "Kuta Lombok", la: -8.895, lo: 116.277, w: 1 },
  ],
  XIY: [{ c: "CN-XIA", n: "Xi’an", q: "Xi'an", la: 34.3416, lo: 108.9398, w: 1 }],
  KWL: [
    { c: "CN-GUI", n: "Guilin", q: "Guilin", la: 25.2736, lo: 110.29, w: 1, max: 1 },
    { c: "CN-YAN", n: "Yangshuo", q: "Yangshuo", la: 24.7781, lo: 110.4966, w: 2 },
  ],
  YIA: [{ c: "ID-YOG", n: "Yogyakarta", q: "Yogyakarta", la: -7.7956, lo: 110.3695, w: 1 }],
  KBV: [{ c: "TH-AON", n: "Ao Nang (Krabi)", q: "Ao Nang", la: 8.0326, lo: 98.8231, w: 1 }],
  CUN: [
    { c: "MX-PDC", n: "Playa del Carmen y alrededores", q: "Playa del Carmen", la: 20.6296, lo: -87.0739, w: 1,
      // 35 km a la redonda (Puerto Morelos, Akumal, Puerto Aventuras), todo incluido de serie, sin Cozumel (isla, en ferri)
      km: 35, board: "AI", skip: [20.25, 20.62, -87.04, -86.7] },
    { c: "MX-TUL", n: "Tulum", q: "Tulum", la: 20.2114, lo: -87.4654, w: 1 },
  ],
};

/** Reparte n noches entre las zonas de un aeropuerto. Devuelve null si no tiene zonas. */
function split(code, n) {
  const zs = Z[code]; if (!zs || n < 1) return null;
  let use = zs.slice();
  // Con pocas noches se quitan zonas (primero las de menos peso), siempre al menos 1 noche por zona
  while (use.length > n) { const k = use.reduce((a, z, i) => (z.w < use[a].w ? i : a), use.length - 1); use.splice(k, 1); }
  const out = use.map((z) => ({ z, nights: 1 }));
  let left = n - out.length;
  while (left > 0) {
    // la que más se queda por debajo de su parte, sin pasar de su máximo
    const tot = out.reduce((a, x) => a + x.z.w, 0);
    let best = -1, gap = -Infinity;
    out.forEach((x, i) => { if (x.z.max && x.nights >= x.z.max) return; const g = (x.z.w / tot) * n - x.nights; if (g > gap) { gap = g; best = i; } });
    if (best < 0) best = out.findIndex((x) => !x.z.max) ?? 0;
    if (best < 0) best = 0;
    out[best].nights++; left--;
  }
  return out.map((x) => ({ code: x.z.c, name: x.z.n, nights: x.nights }));
}

function register() {
  const H = window.FFHotels; if (!H?.HC) return false;
  for (const zs of Object.values(Z)) for (const z of zs) if (!H.HC.some((c) => c.c === z.c)) H.HC.push({ n: z.n, es: z.n, c: z.c, q: z.q, la: z.la, lo: z.lo, ...(z.km ? { km: z.km } : {}), ...(z.board ? { board: z.board } : {}), ...(z.skip ? { skip: z.skip } : {}) });
  return true;
}
window.FFZones = { Z, split, register, has: (c) => !!Z[c] };
// Búsqueda de hoteles de una zona: su radio (km), su régimen de serie (board) y la zona que no cuenta (skip).
// Va aquí porque zonas.js se carga antes que la página de Hoteles hace su primera búsqueda (ff51.js llega tarde)
function patchH() {
  const H = window.FFHotels; if (!H || H.__ff51) return !!H; H.__ff51 = true;
  const P = H.params, S = H.search;
  document.addEventListener("change", (e) => { if (e.target?.id === "fBoard") e.target.dataset.touched = "1"; });
  H.params = function (code, ci, co, ad, f = {}, ...rest) {
    const p = P.call(this, code, ci, co, ad, f, ...rest); if (!p) return p;
    const c = H.cityByCode(code) || {};
    if (!f.maxKm && c.km) p.maxKm = c.km;
    const one = document.getElementById("oneForm"), touched = document.getElementById("fBoard")?.dataset.touched === "1" && one && !one.hidden;
    const b = f.board && f.board !== "ANY" ? f.board : (f.board === "ANY" && touched ? null : c.board);
    if (b) p.board = b; else delete p.board;
    if (c.skip) p.skip = c.skip;
    return p;
  };
  H.search = async function (p, ...rest) {
    const j = await S.call(this, p, ...rest);
    if (p?.skip && Array.isArray(j?.hotels)) { const [a, b, c, d] = p.skip; j.hotels = j.hotels.filter((h) => !(h.lat >= a && h.lat <= b && h.lon >= c && h.lon <= d)); }
    return j;
  };
  return true;
};
if (!patchH()) { let t2 = 0; const iv2 = setInterval(() => { if (patchH() || ++t2 > 100) clearInterval(iv2); }, 100); }
if (!register()) { let t = 0; const iv = setInterval(() => { if (register() || ++t > 100) clearInterval(iv); }, 100); }
})();
