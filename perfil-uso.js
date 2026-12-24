// FlyingFree · Mi perfil: barra de uso del plan (búsquedas que quedan, gratis o de este mes), como la de Claude.
// Es lo único donde se ven: en el resto de la web no hay contadores.
(function () {
if (window.FFPerfilUso) return; window.FFPerfilUso = true;
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
const I = window.FFI18N || { lang: "es", loc: "es-ES" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const L = {
  "Búsquedas de este mes": ["Searches this month", "Recherches ce mois-ci", "Suchen diesen Monat", "Pesquisas este mês"],
  "Búsquedas gratis": ["Free searches", "Recherches gratuites", "Kostenlose Suchen", "Pesquisas grátis"],
  "Te queda 1 búsqueda gratis": ["1 free search left", "Il vous reste 1 recherche gratuite", "Noch 1 kostenlose Suche", "Resta 1 pesquisa grátis"],
  "Te quedan {n} búsquedas gratis": ["{n} free searches left", "Il vous reste {n} recherches gratuites", "Noch {n} kostenlose Suchen", "Restam {n} pesquisas grátis"],
  "Te queda 1 · se renueva el día 1": ["1 left · renews on the 1st", "Il en reste 1 · renouvelé le 1er", "Noch 1 · erneuert sich am 1.", "Resta 1 · renova no dia 1"],
  "Te quedan {n} · se renueva el día 1": ["{n} left · renews on the 1st", "Il en reste {n} · renouvelé le 1er", "Noch {n} · erneuert sich am 1.", "Restam {n} · renova no dia 1"],
  "Búsquedas extra compradas: {n}": ["Extra searches bought: {n}", "Recherches supplémentaires achetées : {n}", "Gekaufte Extra-Suchen: {n}", "Pesquisas extra compradas: {n}"],
  "No caducan y se usan cuando se acaban las de tu plan.": ["They don’t expire and are used once your plan’s run out.", "Elles n’expirent pas et servent quand celles de votre formule sont épuisées.", "Sie verfallen nicht und werden genutzt, wenn die deines Tarifs aufgebraucht sind.", "Não caducam e usam-se quando acabam as do seu plano."],
  "Comprar búsquedas · desde 3,99 €": ["Buy searches · from €3.99", "Acheter des recherches · dès 3,99 €", "Suchen kaufen · ab 3,99 €", "Comprar pesquisas · desde 3,99 €"],
  "Abriendo el pago…": ["Opening checkout…", "Ouverture du paiement…", "Zahlung wird geöffnet…", "A abrir o pagamento…"],
  "No se pudo abrir el pago. Prueba otra vez.": ["Couldn’t open checkout. Please try again.", "Impossible d’ouvrir le paiement. Réessayez.", "Zahlung konnte nicht geöffnet werden. Bitte erneut versuchen.", "Não foi possível abrir o pagamento. Tente outra vez."],
  "✓ Pago recibido: ya tienes tus búsquedas extra.": ["✓ Payment received: your extra searches are ready.", "✓ Paiement reçu : vos recherches supplémentaires sont prêtes.", "✓ Zahlung erhalten: Deine Extra-Suchen sind bereit.", "✓ Pagamento recebido: já tem as suas pesquisas extra."],
};
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => Number(n).toLocaleString(I.loc || "es-ES");
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";

const css = document.createElement("style");
css.textContent = `.use{width:100%;display:grid;gap:8px;text-align:left}.use-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:14px}.use-h span{color:#4e5878;font-variant-numeric:tabular-nums;white-space:nowrap}.use-bar{height:8px;border-radius:999px;background:#E6E1FF;overflow:hidden}.use-bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);min-width:4px}.use-bar i.hi{background:linear-gradient(90deg,#FF9A6B,#E5484D)}
#app .card.me>div{max-width:100%;min-width:0}#app .card.me h2{overflow-wrap:anywhere;line-height:1.25}#app .card.me h2.mail{font-size:19px!important}#app .card.me .muted{overflow-wrap:anywhere}`;
document.head.appendChild(css);

let data = null;
async function load() {
  if (DEMO) return { plan: "free", freeUsed: 3, month: 0, extra: 0 };
  let s = null; try { s = JSON.parse(localStorage.getItem("ff.session")); } catch {}
  if (!s?.access) return null;
  const h = { apikey: ANON, Authorization: `Bearer ${s.access}` };
  const uid = JSON.parse(atob(s.access.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub;
  const [p, u] = await Promise.all([
    fetch(`${SB}/rest/v1/profiles?select=plan,free_searches_used,extra_searches,free_pending&user_id=eq.${uid}`, { headers: h }).then((r) => (r.ok ? r.json() : [])),
    fetch(`${SB}/rest/v1/usage_monthly?select=searches,last_pending&user_id=eq.${uid}&month=eq.${new Date().toISOString().slice(0, 7)}`, { headers: h }).then((r) => (r.ok ? r.json() : [])).catch(() => []),
  ]);
  return { plan: p?.[0]?.plan || "free", freeUsed: (p?.[0]?.free_searches_used || 0) + (p?.[0]?.free_pending ? 1 : 0), month: (u?.[0]?.searches || 0) + (u?.[0]?.last_pending ? 1 : 0), extra: p?.[0]?.extra_searches || 0, token: s.access };
}
function html(d) {
  const paid = d.plan === "premium" || d.plan === "plus" || d.plan === "agency";
  const limit = d.plan === "agency" ? 1000 : d.plan === "plus" ? 100 : paid ? 50 : 3;
  const used = Math.min(limit, paid ? d.month : d.freeUsed), rest = Math.max(0, limit - used);
  const pct = Math.min(100, Math.round((used / limit) * 100));
  const title = paid ? T("Búsquedas de este mes") : T("Búsquedas gratis");
  const note = paid ? (rest === 1 ? T("Te queda 1 · se renueva el día 1") : T("Te quedan {n} · se renueva el día 1", { n: num(rest) }))
    : rest === 1 ? T("Te queda 1 búsqueda gratis") : T("Te quedan {n} búsquedas gratis", { n: rest });
  return `<div class="use" role="group" aria-label="${esc(title)}"><div class="use-h"><b>${esc(title)}</b><span>${num(used)} / ${num(limit)}</span></div>
<div class="use-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${limit}" aria-valuenow="${used}"><i style="width:${pct}%" class="${pct >= 90 ? "hi" : ""}"></i></div>
<span class="muted" style="font-size:13px">${esc(note)}</span>
${d.extra > 0 ? `<span style="font-size:13px;font-weight:700">${esc(T("Búsquedas extra compradas: {n}", { n: num(d.extra) }))}</span>` : ""}
${rest <= Math.ceil(limit * 0.2) || d.extra > 0 ? `<button type="button" class="ghost use-buy" style="justify-self:start;min-height:40px;padding:8px 14px;font-size:14px;font-weight:700">${esc(T("Comprar búsquedas · desde 3,99 €"))}</button><span class="muted use-msg" style="font-size:12.5px">${esc(T("No caducan y se usan cuando se acaban las de tu plan."))}</span>` : ""}</div>`;
}
// Pestañas: «Presupuestos» justo después de «Seguimientos»
function tabsOrder() {
  const t = document.querySelector("#app .tabs"), w = t?.querySelector('[data-tab="w"]'), b = t?.querySelector('[data-tab="b"]');
  if (w && b && w.nextElementSibling !== b) w.after(b);
}
function put() {
  tabsOrder();
  // Sin nombre se enseña el correo: más pequeño y, si no cabe, partido por la @
  const h = document.querySelector("#app .card.me h2");
  if (h && !h.dataset.mail && h.textContent.includes("@")) { h.dataset.mail = 1; h.classList.add("mail"); const [u, d] = h.textContent.split("@"); h.textContent = ""; h.append(u, document.createElement("wbr"), "@" + d); }
  const me = document.querySelector("#app .card.me");
  if (!me || !data || me.querySelector(".use")) return;
  const badge = me.querySelector(".badge"); if (!badge) return;
  // El texto suelto de «Te quedan N búsquedas gratis» lo sustituye la barra
  const next = badge.nextElementSibling;
  if (next && next.tagName === "SPAN" && next.classList.contains("muted")) next.remove();
  badge.insertAdjacentHTML("afterend", html(data));
  me.querySelector(".use-buy")?.addEventListener("click", buy);
  if (location.hash === "#comprar") { const b = me.querySelector(".use-buy"); b?.scrollIntoView({ block: "center" }); b?.focus(); }
}
async function buy(e) {
  const b = e.currentTarget, msg = b.nextElementSibling;
  b.disabled = true; if (msg) msg.textContent = T("Abriendo el pago…");
  try {
    if (DEMO) throw new Error("demo");
    const r = await fetch(`${SB}/functions/v1/billing`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${data?.token}`, "Content-Type": "application/json" }, body: JSON.stringify({ action: "credits", back: "perfil.html", lang: I.lang }) });
    const j = await r.json(); if (!j.url) throw new Error(j.error || "");
    location.href = j.url;
  } catch { b.disabled = false; if (msg) msg.textContent = T("No se pudo abrir el pago. Prueba otra vez."); }
}
async function start() {
  if (/[?&]creditos=ok/.test(location.search)) setTimeout(() => { const n = document.createElement("div"); n.setAttribute("role", "status"); n.textContent = T("✓ Pago recibido: ya tienes tus búsquedas extra."); n.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:200;background:#0B1440;color:#fff;padding:14px 20px;border-radius:16px;font-weight:600;box-shadow:0 12px 30px rgb(11 20 64 / .3)"; document.body.appendChild(n); setTimeout(() => n.remove(), 5000); }, 300);
  try { data = await load(); } catch { data = null; }
  const app = document.getElementById("app");
  if (app) new MutationObserver(put).observe(app, { childList: true, subtree: true });
  put();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
