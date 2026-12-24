// FlyingFree · el mismo menú en todas las páginas (el de la portada): logo, Vuelos · Hoteles · Actividades · Viajes · Planes · Preguntas,
// idioma y la cuenta (Entrar / Empezar gratis, o Hazte Premium y tu nombre). Si no cabe en una línea, los enlaces pasan al botón ☰.
(function () {
if (window.FFMenu) return; window.FFMenu = true;
{ const x = document.createElement("script"); x.src = "social-login.js"; document.head.appendChild(x); }
{ const x = document.createElement("script"); x.src = "ui-fix.js"; document.head.appendChild(x); }
{ const x = document.createElement("script"); x.src = "faq-acc.js"; document.head.appendChild(x); }
if (/hoteles/.test(location.pathname)) for (const f of ["hoteles-fix.js", "hoteles-filtros.js", "hoteles-varias.js"]) { const x = document.createElement("script"); x.src = f; document.head.appendChild(x); }
if (/hoteles|buscar/.test(location.pathname)) { const x = document.createElement("script"); x.src = "ff-mas.js"; document.head.appendChild(x); }
{ const x = document.createElement("script"); x.src = "cuenta-mail.js"; document.head.appendChild(x); }
for (const f of ["packs.js", ...(/perfil/.test(location.pathname) ? ["watch-chart.js"] : []), ...(/\/viaje(\.html)?$/.test(location.pathname) ? ["trip-map.js"] : [])]) { const x = document.createElement("script"); x.src = f; document.head.appendChild(x); }

const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (es, ...o) => (col >= 0 ? o[col] : es);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const get = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const page = (location.pathname.split("/").pop() || "index").replace(/(\.html)?$/, ".html");
const home = page === "index.html";
const LINKS = [
  ["buscar.html", T("Vuelos", "Flights", "Vols", "Flüge", "Voos")],
  ["hoteles.html", T("Hoteles", "Hotels", "Hôtels", "Hotels", "Hotéis")],
  ["actividades.html", T("Actividades", "Activities", "Activités", "Aktivitäten", "Atividades")],
  ["viajes.html", T("Viajes", "Trips", "Voyages", "Reisen", "Viagens")],
  ["planes.html", T("Planes", "Plans", "Forfaits", "Tarife", "Planos")],
];
const current = (href) => href.split("#")[0] === page && !href.includes("#") || (page.startsWith("viaje") && href === "viajes.html");

const st = document.createElement("style");
st.textContent = `.site-nav .wrap.ffh{max-width:1304px!important;box-sizing:border-box!important;padding-left:32px!important;padding-right:32px!important;margin:0 auto}
@media(max-width:640px){.site-nav .wrap.ffh,nav.ff-nav.ffh{padding-left:16px!important;padding-right:16px!important}}
.ffh{display:flex!important;align-items:center!important;flex-wrap:nowrap!important;gap:18px!important}
.ffh>a:first-child{flex:none;margin-right:auto!important;font-size:28px!important;gap:12px!important;white-space:nowrap}
.ffh>a:first-child>span{width:42px!important;height:42px!important;border-radius:14px!important;flex:none}
.ffh .ffh-links{display:flex!important;flex-wrap:nowrap!important;gap:26px!important;align-items:center;padding:12px 24px!important;border-radius:999px!important;background:rgba(255,255,255,.7)!important;white-space:nowrap;margin:0!important;flex:none}
.ffh .ffh-links a{font-size:16.5px!important;font-weight:500!important;color:#0B1440!important;text-decoration:none!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;position:relative}
.ffh .ffh-links a[aria-current]{font-weight:700!important}
.ffh .ffh-links a[aria-current]::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:2px;border-radius:2px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF)}
.ffh [data-lang-slot]{flex:none}
.ffh>#acct,.ffh>#ffHeadCta,.ffh>#ffEntrar,.ffh>.acct{display:none!important}
#ffAcct{display:flex;align-items:center;gap:10px;flex:none}
#ffAcct a{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;text-decoration:none;font-weight:600;font-size:16px;border-radius:999px;min-height:48px;padding:0 22px;color:#0B1440}
#ffAcct .in{background:#fff;border:1px solid #dedaf5}
#ffAcct .go{color:#fff;font-weight:700;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF)}
#ffAcct .prem{color:#fff;font-weight:700;background:linear-gradient(90deg,#FFB547,#FF7B6B);box-shadow:0 8px 20px rgb(255 123 107 / .3)}
#ffAcct .me{background:#fff;border:1px solid #dedaf5;padding:0 18px;flex-direction:row!important;text-align:left;gap:8px!important}
#ffAcct .me img{width:34px;height:34px;border-radius:50%;object-fit:cover;margin-left:-10px}
#ffmBtn{display:none;flex:none;width:48px;height:48px;border-radius:14px;border:1px solid #dedaf5;background:#fff;color:#0B1440;cursor:pointer;place-items:center;padding:0}
.ffh.col .ffh-links{display:none!important}.ffh.col #ffmBtn{display:grid}
.ffh.col2 #ffAcct .go,.ffh.col2 #ffAcct .prem b{display:none}.ffh.col2 #ffAcct .prem{padding:0 16px}
.ffh.col3>a:first-child{font-size:0!important;gap:0!important}.ffh.col3 #ffAcct a{padding:0 14px;font-size:14px;min-height:42px}.ffh.col3 #ffAcct .me img{margin-left:-6px}.ffh.col3{gap:8px!important}
.ffh.col3 .ff-lang-btn{padding:9px 10px!important;gap:4px!important}.ffh.col3 .ff-lang-btn>span,.ffh.col3 .ff-lang-btn>svg:last-child{display:none!important}
#ffm{position:fixed;inset:0;z-index:100;background:rgb(11 20 64 / .45);display:flex;flex-direction:column;justify-content:flex-start}
#ffm[hidden]{display:none}
#ffm .sheet{background:#fff;border-radius:0 0 28px 28px;padding:18px 20px 24px;display:flex;flex-direction:column;gap:6px;box-shadow:0 20px 60px rgb(11 20 64 / .3);font-family:"Plus Jakarta Sans",system-ui,sans-serif}
#ffm .top{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}#ffm .top b{font-size:22px;color:#0B1440}
#ffm .x{width:44px;height:44px;border-radius:50%;border:1px solid #dedaf5;background:#fff;font-size:22px;color:#4e5878;cursor:pointer}
#ffm a{display:flex;align-items:center;justify-content:space-between;padding:16px 14px;border-radius:16px;text-decoration:none;color:#0B1440;font-size:19px;font-weight:700}
#ffm a:active,#ffm a:hover{background:#F1EFFF}#ffm a[aria-current]{background:#F1EFFF}
#ffm a span{color:#D45BF0}`;
document.head.appendChild(st);

function acctHTML() {
  const s = get("ff.session"), a = get("ff.account");
  if (!s) {
    const entrar = `buscar.html#entrar-${({ "index.html": "inicio", "buscar.html": "buscar" })[page] || page.replace(/\.html$/, "")}`;
    return `<a class="in" id="ffIn" href="${entrar}">${esc(T("Entrar", "Sign in", "Se connecter", "Anmelden", "Entrar"))}</a><a class="go" href="buscar.html">${esc(T("Empezar gratis", "Start free", "Commencer gratuitement", "Kostenlos starten", "Começar grátis"))}</a>`;
  }
  const paid = a?.plan === "premium" || a?.plan === "plus" || a?.plan === "agency";
  const first = s.name ? s.name.split(" ")[0] : (s.email || "").split("@")[0];
  return `${paid ? "" : `<a class="prem" href="planes.html">★<b>${esc(T("Hazte Premium", "Go Premium", "Passer à Premium", "Premium holen", "Torne-se Premium"))}</b></a>`}<a class="me" href="perfil.html" title="${esc(s.email || "")}">${s.avatar ? `<img src="${esc(s.avatar)}" alt="">` : ""}${esc(first)}</a>`;
}

function init() {
  const links = document.querySelector("nav.links, .ff-navlinks");
  if (!links || document.getElementById("ffAcct")) return;
  const bar = home ? document.querySelector("nav.ff-nav") : links.closest(".wrap") || links.parentElement;
  if (!bar) return;
  bar.classList.add("ffh");
  links.classList.add("ffh-links");
  links.innerHTML = LINKS.map(([h, n]) => `<a href="${h}"${current(h) ? ' aria-current="page"' : ""}>${esc(n)}</a>`).join("");
  // Cuenta
  const box = document.createElement("div"); box.id = "ffAcct";
  const slot = bar.querySelector("[data-lang-slot]");
  (slot || links).after(box);
  let last = "";
  const paint = () => { const h = acctHTML(); if (h !== last) { box.innerHTML = h; last = h; fit(); } };
  paint(); setInterval(paint, 1000); addEventListener("storage", paint);
  // En Vuelos, «Entrar» abre la cuenta ahí mismo (sin perder lo que llevas)
  box.addEventListener("click", (e) => {
    if (e.target.closest("#ffIn") && page === "buscar.html" && typeof window.openAuth === "function") { e.preventDefault(); let had = false; try { had = !!localStorage.getItem("ff.hadSession"); } catch {} window.openAuth(!had); }
  });
  // Botón ☰ (cuando los enlaces no caben)
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "ffmBtn"; btn.setAttribute("aria-label", T("Menú", "Menu", "Menu", "Menü", "Menu")); btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;
  bar.appendChild(btn);
  const sheet = document.createElement("div"); sheet.id = "ffm"; sheet.hidden = true;
  const draw = () => {
    const s = get("ff.session");
    const extra = s ? `<a href="perfil.html">${esc(T("Mi perfil", "My profile", "Mon profil", "Mein Profil", "O meu perfil"))}<span>→</span></a>` : "";
    sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${btn.getAttribute("aria-label")}"><div class="top"><b>FlyingFree</b><button type="button" class="x" aria-label="${T("Cerrar", "Close", "Fermer", "Schließen", "Fechar")}">×</button></div>${LINKS.map(([h, n]) => `<a href="${h}"${current(h) ? ' aria-current="page"' : ""}>${esc(n)}<span>→</span></a>`).join("")}${extra}</div>`;
    sheet.querySelector(".x").onclick = () => open(false);
  };
  document.body.appendChild(sheet);
  const open = (v) => { if (v) draw(); sheet.hidden = !v; btn.setAttribute("aria-expanded", String(v)); document.documentElement.style.overflow = v ? "hidden" : ""; };
  btn.onclick = () => open(true);
  sheet.addEventListener("click", (e) => { if (e.target === sheet || e.target.closest("a")) open(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  // Todo en una línea: si no cabe, se van recogiendo cosas
  function fit() {
    bar.classList.remove("col", "col2", "col3");
    const over = () => { const r = bar.getBoundingClientRect(), cs = getComputedStyle(bar), right = r.right - parseFloat(cs.paddingRight) + 1; return [...bar.children].some((el) => el.offsetParent !== null && el.getBoundingClientRect().right > right) || bar.scrollWidth > bar.clientWidth + 1; };
    for (const c of ["col", "col2", "col3"]) { if (!over()) break; bar.classList.add(c); }
  }
  new ResizeObserver(fit).observe(bar);
  addEventListener("load", fit); setTimeout(fit, 600); setTimeout(fit, 2000);
}
// «Preguntas» del pie y de otras páginas: ahora van a la página de preguntas frecuentes (en la portada siguen abajo)
function faqLinks() {
  const lbl = T("Preguntas frecuentes", "FAQ", "Questions fréquentes", "Häufige Fragen", "Perguntas frequentes");
  document.querySelectorAll('a[href$="#faq"]').forEach((a) => { if (a.closest(".ffh, #ffm")) return; if (!home || a.closest("footer")) { a.href = "faq.html"; a.textContent = lbl; } });
  // Pies sin enlace a las preguntas: se añade junto al contacto (o al final)
  document.querySelectorAll("footer").forEach((ft) => {
    if (ft.querySelector('a[href="faq.html"]')) return;
    const ref = ft.querySelector('a[href^="mailto:"]') || ft.querySelector("a:last-of-type");
    const a = document.createElement("a"); a.href = "faq.html"; a.textContent = lbl;
    if (ref) { a.style.cssText = ref.getAttribute("style") || ""; ref.before(a); } else ft.appendChild(a);
  });
  // «Sobre nosotros» y el formulario de contacto (en vez del correo suelto)
  const lAbout = T("Sobre nosotros", "About us", "À propos", "Über uns", "Sobre nós"), lCont = T("Contacto", "Contact", "Contact", "Kontakt", "Contacto");
  document.querySelectorAll("footer").forEach((ft) => {
    const faq = ft.querySelector('a[href="faq.html"]');
    if (!ft.querySelector('a[href="nosotros.html"]')) {
      const a = document.createElement("a"); a.href = "nosotros.html"; a.textContent = lAbout; a.style.cssText = faq?.getAttribute("style") || "";
      faq ? faq.before(a) : ft.appendChild(a);
    }
    if (!ft.querySelector('a[href="contacto.html"]')) {
      const m = [...ft.querySelectorAll('a[href^="mailto:"]')].find((x) => !/@/.test(x.textContent));
      if (m) { m.href = "contacto.html"; m.textContent = lCont; }
      else { const a = document.createElement("a"); a.href = "contacto.html"; a.textContent = lCont; a.style.cssText = faq?.getAttribute("style") || ""; (faq || ft.lastElementChild)?.after ? (faq ? faq.after(a) : ft.appendChild(a)) : ft.appendChild(a); }
    }
  });
}
setTimeout(faqLinks, 300); setTimeout(faqLinks, 1500);
// Espera a que i18n.js ponga el selector de idioma
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(init, 50)); else setTimeout(init, 50);
})();
;(function(){ if (window.FFIcons || document.querySelector('script[src="ff-icons.js"]')) return; var s = document.createElement("script"); s.src = "ff-icons.js"; document.head.appendChild(s); })();
