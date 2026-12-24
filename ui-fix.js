// FlyingFree · arreglos comunes a todas las páginas (se carga desde menu.js):
// la × de cerrar centrada en su círculo y tu foto o nombre arriba a la derecha lleva siempre a tu perfil.
(function () {
if (window.FFUiFix) return; window.FFUiFix = true;
const X = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const st = document.createElement("style");
st.textContent = `button.x,button.close,button[data-close],button[data-x]{display:inline-grid!important;place-items:center!important;padding:0!important;line-height:1!important}
button.x svg,button.close svg,button[data-close] svg,button[data-x] svg{display:block}`;
document.head.appendChild(st);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let session = null; try { session = JSON.parse(localStorage.getItem("ff.session") || "null"); } catch {}

function fix() {
  // La × de texto queda baja por la tipografía: se cambia por un icono centrado
  document.querySelectorAll("button.x, button.close, button[data-close], button[data-x]").forEach((b) => {
    if (b.dataset.fx || b.children.length || b.textContent.trim() !== "×") return;
    b.dataset.fx = 1; b.innerHTML = X;
  });
  const acct = document.getElementById("acct"); if (!acct) return;
  // En Vuelos tu nombre abría una ventana; en Precios llevaba a Vuelos: ahora va directo al perfil
  const me = acct.querySelector("#myAcct");
  if (me && !me.dataset.fx) { me.dataset.fx = 1; me.addEventListener("click", (e) => { e.preventDefault(); e.stopImmediatePropagation(); location.href = "perfil.html"; }, true); }
  acct.querySelectorAll('a[href="buscar.html"]').forEach((a) => { a.href = "perfil.html"; });
  // Páginas sin cabecera de cuenta (Viajes, Actividades): tu foto o nombre con enlace al perfil
  if (session && /(viajes|actividades)(\.html)?$/.test(location.pathname) && !acct.children.length && !acct.dataset.fx) {
    acct.dataset.fx = 1;
    const name = session.name ? session.name.split(" ")[0] : (session.email || "").split("@")[0];
    acct.innerHTML = `<a class="ghost" href="perfil.html" title="${esc(session.email || "")}" style="display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:inherit${session.avatar ? ";padding-left:5px" : ""}">${session.avatar ? `<img src="${esc(session.avatar)}" alt="" style="width:32px;height:32px;border-radius:50%;object-fit:cover">` : ""}${esc(name)}</a>`;
  }
}
new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(fix, 600)); else setTimeout(fix, 600);

// ---------- Entrar / crear cuenta ----------
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (es, ...o) => (col >= 0 ? o[col] : es);
const page = (location.pathname.split("/").pop() || "index").replace(/(\.html)?$/, ".html");
// «Entrar» desde cualquier página: buscar.html#entrar-<página> es una página de registro (solo la ventana de la cuenta);
// al entrar vuelves a donde estabas y, si la cierras, también
const BACK = { perfil: "perfil.html", inicio: "index.html", hoteles: "hoteles.html", planes: "planes.html", viajes: "viajes.html", actividades: "actividades.html", buscar: "buscar.html" };
const hm = /^#(entrar|crear|cuenta)-([a-z]+)$/.exec(location.hash);
try { if (session) localStorage.setItem("ff.hadSession", "1"); } catch {}
if (page === "buscar.html" && hm && BACK[hm[2]]) {
  const back = BACK[hm[2]];
  if (session) location.replace(back);
  else {
    const cs = document.createElement("style");
    cs.textContent = `html.ffauthpage main>section{display:none!important}html.ffauthpage body{min-height:100vh}html.ffauthpage #authDlg::backdrop{background:#F1EFFF}`;
    document.head.appendChild(cs); document.documentElement.classList.add("ffauthpage");
    let had = false; try { had = !!localStorage.getItem("ff.hadSession"); } catch {}
    const signup = hm[1] === "crear" || hm[1] === "cuenta" || !had;
    const go = () => {
      const dlg = document.getElementById("authDlg");
      if (typeof window.openAuth !== "function" || !dlg) return setTimeout(go, 100);
      if (!dlg.open) window.openAuth(signup);
      dlg.addEventListener("close", () => setTimeout(() => { let s = null; try { s = JSON.parse(localStorage.getItem("ff.session") || "null"); } catch {} if (!s && document.documentElement.classList.contains("ffauthpage")) location.href = back; }, 300));
    };
    setTimeout(go, 50);
    const t = setInterval(() => { try { if (JSON.parse(localStorage.getItem("ff.session") || "null")) { clearInterval(t); location.href = back; } } catch {} }, 400);
  }
}
// Búsqueda guardada al pedirte la cuenta: si entras (p. ej. desde el correo de confirmación) en otra página, vuelves a Vuelos y se lanza
try { const ps = JSON.parse(localStorage.getItem("ff.pendingSearch") || "null"); if (session && ps && page !== "buscar.html" && Date.now() - ps.at < 2 * 864e5) location.href = "buscar.html"; } catch {}
// Ventana de registro: el correo y la contraseña recogidos hasta que pulsas «Entrar con tu correo»
function authCollapse() {
  const form = document.getElementById("authForm"); if (!form || form.dataset.fx) return;
  form.dataset.fx = 1;
  const cs = document.createElement("style");
  cs.textContent = `#authForm.mailx .field,#authForm.mailx #authBtn{display:none!important}#authForm .mailbtn{display:none;width:100%;justify-content:center;min-height:52px;border:1.5px solid #dedaf5;background:#fff;border-radius:999px;font-weight:700;font-size:16px;color:#0B1440;cursor:pointer;align-items:center;gap:10px}#authForm.mailx .mailbtn{display:flex}#authForm.mailx .or{display:none}`;
  document.head.appendChild(cs);
  const b = document.createElement("button"); b.type = "button"; b.className = "mailbtn";
  b.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>${T("Entrar con tu correo", "Continue with email", "Continuer avec l’e-mail", "Mit E-Mail fortfahren", "Continuar com o email")}`;
  (form.querySelector(".or") || form.querySelector("#aNameRow"))?.before(b);
  b.onclick = () => { form.classList.remove("mailx"); (form.querySelector("#aNameRow:not([hidden]) input") || form.querySelector("#aEmail"))?.focus(); };
  const o = window.openAuth;
  if (typeof o === "function") window.openAuth = function () { if (document.getElementById("authDlg")?.open) return; form.classList.add("mailx"); return o.apply(this, arguments); };
  form.classList.add("mailx");
}
function loginLinks() {
  // «Entra para ver tu perfil»: el botón abre directamente el registro y vuelve al perfil
  if (page === "perfil.html") document.querySelectorAll('#app a.cta[href="buscar.html"]').forEach((a) => { a.href = "buscar.html#crear-perfil"; });
  // Portada sin sesión: «Entrar» lo pone ahora el menú común (menu.js)
  const cta = document.getElementById("ffHeadCta");
  if (false && !session && cta && cta.tagName === "A" && !document.getElementById("ffEntrar")) {
    const a = document.createElement("a"); a.id = "ffEntrar"; a.href = "buscar.html#entrar-inicio"; a.textContent = T("Entrar", "Sign in", "Se connecter", "Anmelden", "Entrar");
    a.style.cssText = "text-decoration:none;color:#0B1440;font-weight:600;font-size:17px;padding:14px 24px;border-radius:999px;background:#fff;border:1px solid #dedaf5;white-space:nowrap;margin-right:10px";
    cta.before(a);
    const m = document.createElement("style"); m.textContent = "@media(max-width:640px){#ffEntrar{font-size:14px!important;padding:10px 14px!important;margin-right:6px!important}}"; document.head.appendChild(m);
  }
}
new MutationObserver(() => { authCollapse(); loginLinks(); }).observe(document.documentElement, { childList: true, subtree: true });
setTimeout(() => { authCollapse(); loginLinks(); }, 300);

// ---------- Búsquedas extra: se ofrecen al llegar al límite ----------
function buyOffer() {
  const txt = T("¿Te faltan solo unas pocas? Compra 50 búsquedas más por 4,99 €, sin suscripción. No caducan.", "Only need a few more? Buy 50 extra searches for €4.99, no subscription. They don’t expire.", "Il vous en manque quelques-unes ? Achetez 50 recherches de plus pour 4,99 €, sans abonnement. Elles n’expirent pas.", "Brauchst du nur ein paar mehr? Kauf 50 weitere Suchen für 4,99 €, ohne Abo. Sie verfallen nicht.", "Faltam-lhe só algumas? Compre mais 50 pesquisas por 4,99 €, sem subscrição. Não caducam.");
  const btn = T("Comprar 50 búsquedas", "Buy 50 searches", "Acheter 50 recherches", "50 Suchen kaufen", "Comprar 50 pesquisas");
  const box = (cls) => `<div class="ffbuy ${cls}" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:12px;padding:14px 16px;border-radius:18px;background:#F1EFFF;color:#0B1440;font-size:15px;line-height:1.5"><span style="flex:1 1 240px">${esc(txt)}</span><a href="perfil.html#comprar" style="text-decoration:none;color:#fff;font-weight:700;padding:10px 18px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);white-space:nowrap">${esc(btn)}</a></div>`;
  const fm = document.getElementById("formMsg");
  if (page === "buscar.html" && fm && fm.classList.contains("err") && /límite|limit|Limit|3 b|3 r|3 S|3 p/.test(fm.textContent) && !fm.nextElementSibling?.classList.contains("ffbuy")) fm.insertAdjacentHTML("afterend", box(""));
  if (page === "buscar.html" && fm && !fm.classList.contains("err")) fm.nextElementSibling?.classList.contains("ffbuy") && fm.nextElementSibling.remove();
  const stt = document.getElementById("status");
  if (page === "planes.html" && /[?&]sin=1/.test(location.search) && session && stt && !document.querySelector(".ffbuy")) stt.insertAdjacentHTML("afterend", box(""));
}
new MutationObserver(buyOffer).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
// ---------- Experiencias en otra pestaña: así no se pierde la búsqueda en la que estás ----------
(function () {
  const ext = (a) => /viator\.com/i.test(a.href) || (/actividades\.html\?/.test(a.getAttribute("href") || "") && !/actividades(\.html)?$/.test(location.pathname));
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target === "_blank") return;
    if (a.closest(".ffh, #ffm, footer, .site-foot")) return;
    if (ext(a)) { a.target = "_blank"; a.rel = (a.rel ? a.rel + " " : "") + "noopener"; }
  }, true);
})();
