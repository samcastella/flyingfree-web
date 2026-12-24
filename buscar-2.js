// ---------- cuenta ----------
function renderAccount() {
const a = st.account, s = st.session;
let html = "";
if (s) {
const paid = a?.plan === "premium" || a?.plan === "plus" || a?.plan === "agency";
const left = paid ? `<span class="badge">${a.plan === "agency" ? T("Agencias") : a.plan === "plus" ? "Plus" : "Premium"}${a.monthlyLeft != null ? " · " + T("{n} este mes", { n: a.monthlyLeft }) : ""}</span>` : (a?.freeLeft != null ? `<span class="badge free">${TN(a.freeLeft, "{n} búsqueda gratis", "{n} búsquedas gratis")}</span>` : "");
const prem = paid ? "" : `<button class="goprem" id="goPrem">★ ${esc(TP("Hazte Premium"))}</button>`;
html = `${left}${prem}<button class="ghost" id="myAcct" title="${esc(s.email)}" style="display:inline-flex;align-items:center;gap:8px;padding-left:${s.avatar ? 5 : 16}px">${avatarHTML(s, 32)}${esc(s.name ? s.name.split(" ")[0] : s.email)}</button>`;
} else html = `<button class="ghost" id="login">${T("Entrar")}</button><button class="pill" id="signup">${T("CREAR CUENTA")} <i>→</i></button>`;
$("#acct").innerHTML = html;
$("#login")?.addEventListener("click", () => openAuth(false));
$("#signup")?.addEventListener("click", () => openAuth(true));
$("#myAcct")?.addEventListener("click", openAcct);
$("#goPrem")?.addEventListener("click", () => { location.href = "planes.html"; });
const fm = $("#formMsg"); fm.className = "muted premnote";
if (!s) fm.textContent = T("Necesitas una cuenta gratis para buscar (3 búsquedas de regalo).");
else if (a?.plan === "free" && a.freeLeft != null) {
fm.innerHTML = `${esc(TN(a.freeLeft, "Te queda {n} búsqueda gratis.", "Te quedan {n} búsquedas gratis."))} <a id="premLink">${esc(TP("Hazte Premium"))}</a>`;
$("#premLink").onclick = () => { location.href = "planes.html"; };
} else fm.textContent = "";
}
/** Ventana de planes: al quedarse sin búsquedas o al pulsar «Hazte Premium» */
function openPlans(out) {
if (!st.session) { pendingPlan = "premium"; openAuth(true); return; }
location.href = out ? "planes.html?sin=1" : "planes.html";
}
let signupMode = true;
// Desde la página de Hoteles: buscar.html#entrar-hoteles / #cuenta-hoteles abre la cuenta y vuelve allí
const backTo = /-hoteles$/.test(location.hash) ? "hoteles.html" : /-planes$/.test(location.hash) ? "planes.html" : null;
if (backTo) setTimeout(() => openAuth(location.hash.startsWith("#cuenta")), 0);
function openAuth(signup) {
signupMode = signup;
$("#authTitle").textContent = T(signup ? "Crea tu cuenta" : "Entra en tu cuenta");
$("#authBtn").firstChild.textContent = T(signup ? "CREAR CUENTA" : "ENTRAR") + " ";
$("#authSwitch").textContent = T(signup ? "Ya tengo cuenta" : "Crear una cuenta nueva");
$("#aPass").autocomplete = signup ? "new-password" : "current-password";
$("#aNameRow").hidden = !signup; $("#aName").required = signup;
$("#authMsg").textContent = "";
{ const fb = document.getElementById("authForgot"); if (fb) fb.hidden = signup; }
$("#authDlg").showModal();
}
$("#authSwitch").addEventListener("click", () => openAuth(!signupMode));
// ---------- ¿Has olvidado tu contraseña? → correo de Supabase con enlace a restablecer.html ----------
{ const fp = document.createElement("button"); fp.type = "button"; fp.id = "authForgot";
  fp.style.cssText = "background:none;border:0;padding:0;margin:8px auto 0;display:block;color:#6b4fd8;font:inherit;font-weight:600;font-size:14px;cursor:pointer";
  fp.textContent = T("¿Has olvidado tu contraseña?");
  $("#authSwitch").insertAdjacentElement("afterend", fp);
  fp.addEventListener("click", async () => {
    const email = $("#aEmail").value.trim(), m = $("#authMsg"); m.className = "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { m.textContent = T("Escribe tu correo arriba y vuelve a pulsar aquí."); $("#aEmail").focus(); return; }
    m.textContent = T("Un momento…");
    try {
      if (!DEMO) {
        const r = await fetch(`${SB}/auth/v1/recover?redirect_to=${encodeURIComponent(location.origin + "/restablecer")}`, { method: "POST", headers: { apikey: ANON, "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
        if (r.status === 429) { m.textContent = T("Espera un minuto y vuelve a intentarlo."); return; }
      }
      m.textContent = T("Si hay una cuenta con ese correo, te hemos enviado un enlace para cambiar la contraseña.");
    } catch { m.textContent = T("No se pudo completar."); m.className = "err"; }
  });
}
// ---------- Tu cuenta: cerrar sesión y borrar la cuenta ----------
/** Textos del perfil (traducciones aquí para no tocar la tabla general de textos) */
const PT_TXT = { "Cambiar foto": ["Change photo", "Changer la photo", "Foto ändern", "Alterar foto"], "Tu nombre": ["Your name", "Votre nom", "Dein Name", "O seu nome"], "Guardar perfil": ["Save profile", "Enregistrer le profil", "Profil speichern", "Guardar perfil"], "Perfil guardado.": ["Profile saved.", "Profil enregistré.", "Profil gespeichert.", "Perfil guardado."], "Escribe tu nombre.": ["Type your name.", "Indiquez votre nom.", "Gib deinen Namen ein.", "Escreva o seu nome."], "No se pudo subir la foto. Prueba otra vez.": ["The photo couldn't be uploaded. Try again.", "Impossible d’envoyer la photo. Réessayez.", "Das Foto konnte nicht hochgeladen werden. Versuch es noch einmal.", "Não foi possível carregar a foto. Tente novamente."], "Hazte Premium": ["Go Premium", "Passer à Premium", "Premium holen", "Torne-se Premium"], "Pásate a Premium": ["Upgrade to Premium", "Passez à Premium", "Wechsle zu Premium", "Mude para Premium"] };
const TP = (s) => { const i = ["en", "fr", "de", "pt"].indexOf(I.lang); return i >= 0 && PT_TXT[s] ? PT_TXT[s][i] : T(s); };
/** Foto de perfil (la misma que en la app) o nada */
function avatarHTML(s, size) {
return s?.avatar ? `<img src="${esc(s.avatar)}" alt="" width="${size}" height="${size}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;flex:none">` : "";
}
function bigAvatar(s) {
return s?.avatar ? avatarHTML(s, 76) : `<span style="display:grid;place-items:center;width:76px;height:76px;border-radius:50%;background:var(--grad);color:#fff;font-size:30px;font-weight:800">${esc(((s?.name || s?.email || "?")[0] || "?").toUpperCase())}</span>`;
}
/** Nombre y foto actualizados desde la cuenta (por si se cambiaron en la app) */
async function syncUser() {
if (DEMO || !st.session) return;
try {
const t = await token(); if (!t) return;
const r = await fetch(`${SB}/auth/v1/user`, { headers: { apikey: ANON, Authorization: `Bearer ${t}` } });
if (!r.ok) return;
const u = await r.json();
st.session = { ...st.session, name: u.user_metadata?.full_name || null, avatar: u.user_metadata?.avatar_url || null };
store.set("ff.session", st.session);
// Plan y búsquedas que quedan, al día (por si pagó o buscó desde la app)
const pr = await fetch(`${SB}/rest/v1/profiles?select=plan,free_searches_used&user_id=eq.${u.id}`, { headers: { apikey: ANON, Authorization: `Bearer ${t}` } });
const row = pr.ok ? (await pr.json())[0] : null;
if (row) {
const plan = row.plan || "free", same = st.account?.plan === plan;
st.account = { plan, freeLeft: plan === "free" ? Math.max(0, 3 - (row.free_searches_used || 0)) : null, monthlyLeft: same ? st.account?.monthlyLeft ?? null : null };
store.set("ff.account", st.account);
}
renderAccount();
} catch {}
}
let newPhoto = null;   // foto elegida (JPEG 512 px) pendiente de guardar
function photoToJpeg(file) {
return new Promise((ok, ko) => {
const img = new Image(); const url = URL.createObjectURL(file);
img.onload = () => {
const c = document.createElement("canvas"); c.width = c.height = 512;
const k = Math.max(512 / img.width, 512 / img.height), w = img.width * k, h = img.height * k;
c.getContext("2d").drawImage(img, (512 - w) / 2, (512 - h) / 2, w, h);
URL.revokeObjectURL(url); c.toBlob((b) => (b ? ok(b) : ko(new Error("foto"))), "image/jpeg", 0.82);
};
img.onerror = () => ko(new Error(TP("No se pudo subir la foto. Prueba otra vez.")));
img.src = url;
});
}
$("#acctFile").addEventListener("change", async (e) => {
const f = e.target.files?.[0]; if (!f) return;
try { newPhoto = await photoToJpeg(f); $("#acctAv").innerHTML = `<img src="${URL.createObjectURL(newPhoto)}" alt="" style="width:76px;height:76px;border-radius:50%;object-fit:cover">`; }
catch (err) { $("#acctMsg").textContent = err.message; }
});
$("#acctSave").addEventListener("click", async () => {
const name = $("#acctName").value.trim();
if (name.length < 2) { $("#acctMsg").textContent = TP("Escribe tu nombre."); return; }
$("#acctMsg").textContent = T("Un momento…");
try {
let avatar = st.session.avatar || null;
if (DEMO) { if (newPhoto) avatar = URL.createObjectURL(newPhoto); }
else {
const t = await token(); if (!t) throw new Error(T("Inicia sesión para continuar."));
const uid = JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub;
if (newPhoto) {
const path = `${uid}/avatar.jpg`;
const up = await fetch(`${SB}/storage/v1/object/avatars/${path}`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "image/jpeg", "x-upsert": "true" }, body: newPhoto });
if (!up.ok) throw new Error(TP("No se pudo subir la foto. Prueba otra vez."));
avatar = `${SB}/storage/v1/object/public/avatars/${path}?v=${Math.floor(Date.now() / 1000)}`;
}
const r = await fetch(`${SB}/auth/v1/user`, { method: "PUT", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ data: { full_name: name, avatar_url: avatar || "" } }) });
if (!r.ok) throw new Error(T("No se pudo completar."));
}
st.session = { ...st.session, name, avatar }; store.set("ff.session", st.session);
newPhoto = null; renderAccount(); $("#acctMsg").textContent = TP("Perfil guardado.");
} catch (err) { $("#acctMsg").textContent = err.message; }
});
function logout() { st.session = null; st.account = null; store.set("ff.session", null); store.set("ff.account", null); renderAccount(); }
function openAcct() {
const s = st.session; if (!s) return;
const paid = st.account?.plan === "premium" || st.account?.plan === "plus" || st.account?.plan === "agency";
$("#acctPlan").innerHTML = paid ? T("Gestionar suscripción") : `${T("HAZTE PREMIUM")} <i>→</i>`;
$("#acctPlan").className = paid ? "ghost" : "pill";
$("#acctPlan").onclick = () => (paid ? openPortal() : (location.href = "planes.html"));
document.getElementById("acctWd")?.remove();
$("#acctInfo").textContent = s.email || "";
$("#acctPhotoLbl").firstChild.textContent = TP("Cambiar foto"); $("#acctNameLbl").firstChild.textContent = TP("Tu nombre"); $("#acctSave").textContent = TP("Guardar perfil");
$("#acctAv").innerHTML = bigAvatar(s); $("#acctName").value = s.name || ""; $("#acctMsg").textContent = ""; newPhoto = null; $("#acctFile").value = "";
$("#delConfirm").value = ""; $("#delMsg").textContent = "";
$("#acctDlg").showModal();
}
$("#acctLogout").addEventListener("click", () => { logout(); $("#acctDlg").close(); });
$("#delBtn").addEventListener("click", async () => {
if (![T("BORRAR").toUpperCase(), "BORRAR"].includes($("#delConfirm").value.trim().toUpperCase())) { $("#delMsg").textContent = T("Escribe BORRAR para confirmar."); return; }
$("#delMsg").textContent = T("Un momento…");
try {
if (!DEMO) {
const t = await token(); if (!t) throw new Error(T("Inicia sesión para borrar tu cuenta."));
const r = await fetch(`${SB}/functions/v1/delete-account`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ confirm: "BORRAR" }) });
const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || T("No se pudo completar."));
}
logout(); $("#acctDlg").close(); flash(T("Tu cuenta se ha borrado."));
} catch (e) { $("#delMsg").textContent = e.message; }
});
// ---------- Pagos (Stripe) ----------
let pendingPlan = (location.hash.match(/^#plan-(premium|plus|agency)$/) || [])[1] || null;
async function startCheckout(plan) {
if (!st.session) { pendingPlan = plan; openAuth(true); return; }
if (DEMO) { flash(T("En la web publicada se abre el pago seguro de Stripe.")); return; }
flash(T("Abriendo el pago seguro…"));
try {
const t = await token(); if (!t) { pendingPlan = plan; openAuth(false); return; }
const r = await fetch(`${SB}/functions/v1/billing`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ action: "checkout", plan, lang: I.lang }) });
const j = await r.json().catch(() => ({})); if (!r.ok || !j.url) throw new Error(j.error || T("No se pudo completar."));
location.href = j.url;
} catch (e) { flash(e.message); }
}
async function openPortal() {
if (DEMO) { flash(T("En la web publicada se abre el portal de Stripe para cambiar o cancelar tu plan.")); return; }
try {
const t = await token(); if (!t) return;
const r = await fetch(`${SB}/functions/v1/billing`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ action: "portal", lang: I.lang }) });
const j = await r.json().catch(() => ({})); if (!r.ok || !j.url) throw new Error(j.error || T("No se pudo completar."));
location.href = j.url;
} catch (e) { flash(e.message); }
}
document.querySelectorAll("[data-plan]").forEach((b) => b.addEventListener("click", () => { b.closest("dialog")?.close(); startCheckout(b.dataset.plan); }));
{
const q = new URLSearchParams(location.search), pago = q.get("pago");
if (pago) {
history.replaceState(null, "", location.pathname);
setTimeout(() => flash(pago === "ok" ? T("¡Pago recibido! Tu plan se activa en unos segundos.") : T("Pago cancelado. No se te ha cobrado nada.")), 300);
if (pago === "ok" && st.account) { st.account = null; store.set("ff.account", null); }
}
if (pendingPlan) { history.replaceState(null, "", location.pathname); if (st.session) setTimeout(() => startCheckout(pendingPlan), 400); else setTimeout(() => openAuth(true), 0); }
}
function flash(msg) { const n = document.createElement("div"); n.setAttribute("role", "status"); n.textContent = msg; n.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0B1440;color:#fff;padding:14px 20px;border-radius:16px;font-weight:600;z-index:60"; document.body.appendChild(n); setTimeout(() => n.remove(), 4000); }
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
async function auth(path, body) {
const r = await fetch(`${SB}/auth/v1/${path}`, { method: "POST", headers: { apikey: ANON, "Content-Type": "application/json" }, body: JSON.stringify(body) });
const j = await r.json().catch(() => ({}));
if (!r.ok) throw new Error(j.msg || j.error_description || j.message || T("No se pudo completar."));
return j;
}
const saveSession = (j) => { st.session = { access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, email: j.user?.email ?? st.session?.email, name: j.user?.user_metadata?.full_name || st.session?.name || null, avatar: j.user?.user_metadata?.avatar_url || st.session?.avatar || null }; store.set("ff.session", st.session); };
$("#authForm").addEventListener("submit", async (e) => {
e.preventDefault();
const email = $("#aEmail").value.trim(), password = $("#aPass").value, name = $("#aName").value.trim();
$("#authMsg").textContent = T("Un momento…");
if (DEMO) { st.session = { access: "demo", email, name: signupMode ? name : null }; st.account = { plan: "free", freeLeft: 3 }; store.set("ff.session", st.session); store.set("ff.account", st.account); renderAccount(); $("#authDlg").close(); if (pendingPlan) startCheckout(pendingPlan); return; }
try {
if (signupMode) {
const j = await auth("signup", { email, password, data: { full_name: name } });
if (!j.access_token) { $("#authMsg").textContent = T("Te hemos enviado un correo para confirmar la cuenta. Ábrelo y vuelve aquí para entrar."); return; }
saveSession(j);
} else saveSession(await auth("token?grant_type=password", { email, password }));
st.account = st.account ?? { plan: "free", freeLeft: null };
renderAccount(); $("#authDlg").close();
if (backTo) location.href = backTo;
else if (pendingPlan) startCheckout(pendingPlan);
} catch (err) { $("#authMsg").textContent = /invalid/i.test(err.message) ? T("Correo o contraseña incorrectos.") : err.message; $("#authMsg").className = "err"; }
});
async function token() {
const s = st.session; if (!s) return null;
if (DEMO || Date.now() < s.exp - 60000) return s.access;
try { saveSession(await auth("token?grant_type=refresh_token", { refresh_token: s.refresh })); return st.session.access; }
catch { st.session = null; store.set("ff.session", null); renderAccount(); return null; }
}
renderAccount();
syncUser();

