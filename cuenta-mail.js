// FlyingFree · emails de la cuenta: pide el email de bienvenida (el servidor solo lo manda una vez, a cuentas nuevas)
// y, en el perfil del administrador, botones para mandarse los emails de prueba.
(function () {
if (window.FFCuentaMail) return; window.FFCuentaMail = true;
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
const ADMIN = ["samcastellamunoz@gmail.com", "hola@flyingfree.app"];
const sess = () => { try { return JSON.parse(localStorage.getItem("ff.session") || "null"); } catch { return null; } };
const uidOf = (t) => { try { return JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub; } catch { return null; } };
async function tok() { try { if (typeof token === "function") { const t = await token(); if (t) return t; } } catch {} return sess()?.access || null; }
const call = async (fn, body) => {
  const t = await tok(); if (!t) throw new Error("Sin sesión");
  const r = await fetch(`${SB}/functions/v1/${fn}`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({})); if (!r.ok || j.error) throw new Error(j.error || `Error ${r.status}`); return j;
};

// Bienvenida: una vez por cuenta y navegador
async function welcome() {
  const s = sess(); if (!s?.access) return;
  const k = `ff.welcomed.${uidOf(s.access) || s.email}`;
  try { if (localStorage.getItem(k)) return; } catch { return; }
  try { await call("mail", { welcome: true }); localStorage.setItem(k, "1"); } catch {}
}
setTimeout(welcome, 1500);
// Al entrar o registrarse sin recargar la página
let had = !!sess()?.access;
setInterval(() => { const now = !!sess()?.access; if (now && !had) setTimeout(welcome, 800); had = now; }, 1500);

// Perfil del administrador: emails de prueba
function testBox() {
  if (!/perfil/.test(location.pathname) || document.getElementById("ffMailTest")) return;
  const s = sess(); if (!s?.email || !ADMIN.includes(String(s.email).toLowerCase())) return;
  const app = document.getElementById("app"); if (!app || !app.querySelector(".card")) return;
  const box = document.createElement("div"); box.id = "ffMailTest"; box.className = "card";
  box.style.cssText = "display:flex;flex-direction:column;gap:10px;margin-top:16px";
  const b = (k, l) => `<button type="button" class="ghost" data-mt="${k}" style="min-height:40px;padding:8px 14px;font-size:14px;font-weight:700">${l}</button>`;
  box.innerHTML = `<b style="font-size:17px">Emails de prueba</b><span class="muted" style="font-size:13px">Te llegan a ${s.email.replace(/[<>&"]/g, "")}. Solo lo ves tú.</span>
<div style="display:flex;flex-wrap:wrap;gap:8px">${b("daily", "Email de hoy (seguimientos)")}${b("welcome", "Bienvenida")}${b("premium", "Premium activado")}${b("extra", "Búsquedas extra")}</div><span class="muted" id="ffMailMsg" style="font-size:13px"></span>`;
  app.appendChild(box);
  box.querySelectorAll("[data-mt]").forEach((btn) => btn.onclick = async () => {
    const m = box.querySelector("#ffMailMsg"); btn.disabled = true; m.textContent = "Enviando…";
    try {
      const j = await call("mail", { test: btn.dataset.mt });
      const ok = j.sent === true || j.sent > 0;
      m.textContent = ok ? "✓ Enviado. Mira tu correo (y la carpeta de spam)." : `No se envió: ${(j.errors && j.errors[0]) || j.error || j.note || "sin datos"}`;
    } catch (e) { m.textContent = `No se envió: ${e.message}`; }
    btn.disabled = false;
  });
}
new MutationObserver(testBox).observe(document.documentElement, { childList: true, subtree: true });
setTimeout(testBox, 800);
})();
