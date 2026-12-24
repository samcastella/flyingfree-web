// FlyingFree · entrar con Apple o Google (Supabase Auth). Activa los botones del diálogo de cuenta y,
// al volver de Apple/Google (#access_token=… en la URL), guarda la sesión como la del correo y recarga.
(function () {
if (window.FFSocial) return; window.FFSocial = true;
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (es, ...o) => (col >= 0 ? o[col] : es);
const clean = () => location.pathname + location.search;

// 1) Vuelta de Apple/Google
const h = new URLSearchParams(location.hash.slice(1));
if (h.get("access_token")) {
  history.replaceState(null, "", clean());
  (async () => {
    const access = h.get("access_token"), refresh = h.get("refresh_token"), exp = Date.now() + (+h.get("expires_in") || 3600) * 1000;
    let u = null;
    try { const r = await fetch(`${SB}/auth/v1/user`, { headers: { apikey: ANON, Authorization: `Bearer ${access}` } }); if (r.ok) u = await r.json(); } catch {}
    const m = u?.user_metadata || {};
    localStorage.setItem("ff.session", JSON.stringify({ access, refresh, exp, email: u?.email || null, name: m.full_name || m.name || null, avatar: m.avatar_url || m.picture || null }));
    localStorage.removeItem("ff.account");
    let back = null; try { back = sessionStorage.getItem("ff.ssoBack"); sessionStorage.removeItem("ff.ssoBack"); } catch {}
    location.replace(back || clean());
  })();
  return;
}
if (h.get("error_description") || h.get("error")) {
  history.replaceState(null, "", clean());
  const msg = T("No se pudo entrar. Prueba otra vez o entra con tu correo.", "Couldn’t sign you in. Try again or use your email.", "Connexion impossible. Réessayez ou utilisez votre e-mail.", "Anmeldung fehlgeschlagen. Versuch es nochmal oder nutze deine E-Mail.", "Não foi possível entrar. Tente outra vez ou use o seu email.");
  addEventListener("load", () => { const d = document.createElement("div"); d.textContent = msg; d.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:200;background:#0B1440;color:#fff;padding:14px 20px;border-radius:16px;font:600 15px/1.4 'Plus Jakarta Sans',system-ui,sans-serif;max-width:90vw;box-shadow:0 12px 30px rgb(11 20 64 / .3)"; document.body.appendChild(d); setTimeout(() => d.remove(), 7000); });
}

// 2) Botones «Continuar con Apple / Google»
function go(provider) {
  if (DEMO) { alert(T("En la vista previa no se puede entrar con Apple o Google. En flyingfree.app sí.", "Apple or Google sign-in doesn’t work in the preview. It does on flyingfree.app.", "La connexion Apple ou Google ne marche pas dans l’aperçu. Elle marche sur flyingfree.app.", "In der Vorschau geht die Anmeldung mit Apple oder Google nicht, auf flyingfree.app schon.", "Na pré-visualização não dá para entrar com Apple ou Google. Em flyingfree.app sim.")); return; }
  try { const p = new URLSearchParams(location.search).get("volver"); if (p) sessionStorage.setItem("ff.ssoBack", p); } catch {}
  const to = location.origin + clean();
  location.href = `${SB}/auth/v1/authorize?provider=${provider}&redirect_to=${encodeURIComponent(to)}`;
}
function arm() {
  for (const b of document.querySelectorAll(".sso-btn")) {
    if (b.dataset.armed) continue;
    b.dataset.armed = 1;
    b.disabled = false; b.removeAttribute("aria-disabled");
    b.querySelector("em")?.remove();
    b.addEventListener("click", () => go(b.classList.contains("apple") ? "apple" : "google"));
  }
}
const css = document.createElement("style");
css.textContent = ".sso-btn:not([disabled]){cursor:pointer;opacity:1!important}.sso-btn:not([disabled]):hover{border-color:#D45BF0!important}";
document.head.appendChild(css);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arm); else arm();
new MutationObserver(arm).observe(document.documentElement, { childList: true, subtree: true });
})();
