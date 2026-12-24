// FlyingFree · Mi perfil (web): cuenta, plan, avisos por email, vuelos que sigues, historial de vuelos y hoteles y presupuestos
(function () {
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
const H = window.FFHotels;
const I = window.FFI18N || H?.I || { lang: "es", loc: "es-ES" };
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = (n) => new Intl.NumberFormat(I.loc || "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.round(n));
const store = { get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const L = {
"Mi perfil": ["My profile", "Mon profil", "Mein Profil", "O meu perfil"],
"Hola, {n}": ["Hi, {n}", "Bonjour, {n}", "Hallo, {n}", "Olá, {n}"],
"Entra para ver tu perfil": ["Sign in to see your profile", "Connectez-vous pour voir votre profil", "Melde dich an, um dein Profil zu sehen", "Entre para ver o seu perfil"],
"Aquí tienes tus vuelos seguidos, tu historial de búsquedas y tus presupuestos. La misma cuenta sirve en la app de iPhone.": ["Here are your tracked flights, your search history and your budgets. The same account works in the iPhone app.", "Retrouvez ici vos vols suivis, votre historique et vos budgets. Le même compte fonctionne dans l’app iPhone.", "Hier findest du deine verfolgten Flüge, deinen Suchverlauf und deine Budgets. Dasselbe Konto funktioniert in der iPhone-App.", "Aqui tem os voos que segue, o histórico de pesquisas e os orçamentos. A mesma conta serve na app de iPhone."],
"Entrar o crear cuenta": ["Sign in or create an account", "Se connecter ou créer un compte", "Anmelden oder Konto erstellen", "Entrar ou criar conta"],
"Plan gratis": ["Free plan", "Forfait gratuit", "Gratis-Tarif", "Plano grátis"],
"Te quedan {n} búsquedas gratis": ["{n} free searches left", "Il vous reste {n} recherches gratuites", "Noch {n} kostenlose Suchen", "Restam {n} pesquisas grátis"],
"Hazte Premium": ["Go Premium", "Passer à Premium", "Premium holen", "Torne-se Premium"],
"Gestionar suscripción": ["Manage subscription", "Gérer l’abonnement", "Abo verwalten", "Gerir subscrição"],
"Cambia de plan, cancela la renovación o descarga tus facturas.": ["Change plan, cancel the renewal or download your invoices.", "Changez de formule, annulez le renouvellement ou téléchargez vos factures.", "Tarif wechseln, Verlängerung kündigen oder Rechnungen herunterladen.", "Mude de plano, cancele a renovação ou descarregue as suas faturas."],
"Tu suscripción es del iPhone: cámbiala o cancélala en Ajustes → tu nombre → Suscripciones.": ["Your subscription is from your iPhone: change or cancel it in Settings → your name → Subscriptions.", "Votre abonnement vient de l’iPhone : modifiez-le ou annulez-le dans Réglages → votre nom → Abonnements.", "Dein Abo läuft über das iPhone: Ändere oder kündige es unter Einstellungen → dein Name → Abonnements.", "A sua subscrição é do iPhone: altere-a ou cancele-a em Definições → o seu nome → Subscrições."],
"Desistir del contrato": ["Withdraw from contract", "Se rétracter du contrat", "Vom Vertrag zurücktreten", "Desistir do contrato"],
"Cambia de plan o descarga tus facturas.": ["Change plan or download your invoices.", "Changez de formule ou téléchargez vos factures.", "Tarif wechseln oder Rechnungen herunterladen.", "Mude de plano ou descarregue as suas faturas."],
"Cancelar suscripción": ["Cancel subscription", "Annuler l’abonnement", "Abo kündigen", "Cancelar subscrição"],
"Reactivar suscripción": ["Reactivate subscription", "Réactiver l’abonnement", "Abo reaktivieren", "Reativar subscrição"],
"¿Cancelar tu suscripción?": ["Cancel your subscription?", "Annuler votre abonnement ?", "Abo kündigen?", "Cancelar a sua subscrição?"],
"Seguirás con {p} hasta el {d} y no se te volverá a cobrar. Puedes reactivarla antes de esa fecha.": ["You'll keep {p} until {d} and won't be charged again. You can reactivate it before then.", "Vous gardez {p} jusqu’au {d} et ne serez plus débité. Vous pouvez le réactiver avant cette date.", "Du behältst {p} bis {d} und wirst nicht mehr belastet. Du kannst es vorher reaktivieren.", "Mantém {p} até {d} e não voltará a ser cobrado. Pode reativá-la antes dessa data."],
"Seguirás con {p} hasta el final del periodo pagado y no se te volverá a cobrar.": ["You'll keep {p} until the end of the period you've paid for and won't be charged again.", "Vous gardez {p} jusqu’à la fin de la période payée et ne serez plus débité.", "Du behältst {p} bis zum Ende des bezahlten Zeitraums und wirst nicht mehr belastet.", "Mantém {p} até ao fim do período pago e não voltará a ser cobrado."],
"Sí, cancelar": ["Yes, cancel", "Oui, annuler", "Ja, kündigen", "Sim, cancelar"],
"No, mantenerla": ["No, keep it", "Non, le garder", "Nein, behalten", "Não, manter"],
"Tu suscripción termina el {d}. No se te volverá a cobrar.": ["Your subscription ends on {d}. You won't be charged again.", "Votre abonnement se termine le {d}. Vous ne serez plus débité.", "Dein Abo endet am {d}. Du wirst nicht mehr belastet.", "A sua subscrição termina a {d}. Não voltará a ser cobrado."],
"Hecho: tu suscripción está cancelada.": ["Done: your subscription is cancelled.", "C’est fait : votre abonnement est annulé.", "Erledigt: Dein Abo ist gekündigt.", "Feito: a sua subscrição está cancelada."],
"Hecho: tu suscripción sigue activa.": ["Done: your subscription is active again.", "C’est fait : votre abonnement reste actif.", "Erledigt: Dein Abo läuft weiter.", "Feito: a sua subscrição continua ativa."],
"Tu plan está activado sin cobro: no hay ninguna suscripción que gestionar.": ["Your plan is active at no charge: there's no subscription to manage.", "Votre formule est active sans paiement : aucun abonnement à gérer.", "Dein Tarif ist ohne Zahlung aktiv: Es gibt kein Abo zu verwalten.", "O seu plano está ativo sem cobrança: não há subscrição para gerir."],
"Abriendo…": ["Opening…", "Ouverture…", "Wird geöffnet…", "A abrir…"],
"En la web publicada se abre el portal de Stripe para cambiar o cancelar tu plan.": ["On the live site this opens the Stripe portal to change or cancel your plan.", "Sur le site publié, cela ouvre le portail Stripe pour modifier ou annuler votre formule.", "Auf der Live-Seite öffnet sich das Stripe-Portal zum Ändern oder Kündigen.", "No site publicado abre-se o portal da Stripe para alterar ou cancelar o plano."],
"No se pudo abrir. Prueba otra vez.": ["Couldn’t open it. Please try again.", "Impossible d’ouvrir. Réessayez.", "Konnte nicht geöffnet werden. Bitte erneut versuchen.", "Não foi possível abrir. Tente outra vez."],
"Ver planes": ["See plans", "Voir les forfaits", "Tarife ansehen", "Ver planos"],
"Editar perfil": ["Edit profile", "Modifier le profil", "Profil bearbeiten", "Editar perfil"],
"Tu nombre": ["Your name", "Votre nom", "Dein Name", "O seu nome"],
"Cambiar foto": ["Change photo", "Changer la photo", "Foto ändern", "Alterar foto"],
"Guardar": ["Save", "Enregistrer", "Speichern", "Guardar"],
"Guardado": ["Saved", "Enregistré", "Gespeichert", "Guardado"],
"Email diario de precios": ["Daily price email", "Email quotidien des prix", "Tägliche Preis-E-Mail", "Email diário de preços"],
"Cada mañana, el precio de los vuelos que sigues.": ["Every morning, the price of the flights you track.", "Chaque matin, le prix des vols que vous suivez.", "Jeden Morgen der Preis deiner verfolgten Flüge.", "Todas as manhãs, o preço dos voos que segue."],
"Cerrar sesión": ["Sign out", "Se déconnecter", "Abmelden", "Terminar sessão"],
"Borrar mi cuenta": ["Delete my account", "Supprimer mon compte", "Mein Konto löschen", "Apagar a minha conta"],
"Se borran para siempre tu cuenta, tu historial y tus seguimientos. Si tienes una suscripción, cancélala antes. No se puede deshacer.": ["Your account, history and tracked flights are deleted forever. Cancel any subscription first. This can’t be undone.", "Votre compte, votre historique et vos suivis sont supprimés définitivement. Annulez d’abord tout abonnement. Action irréversible.", "Konto, Verlauf und Verfolgungen werden für immer gelöscht. Kündige vorher ein Abo. Nicht rückgängig zu machen.", "A conta, o histórico e os seguimentos são apagados para sempre. Cancele antes qualquer subscrição. Não se pode desfazer."],
"Borrar mi cuenta para siempre": ["Delete my account forever", "Supprimer mon compte définitivement", "Konto endgültig löschen", "Apagar a conta para sempre"],
"Seguimientos": ["Tracked", "Suivis", "Verfolgt", "Seguimentos"],
"Vuelos buscados": ["Flight searches", "Recherches de vols", "Flugsuchen", "Voos pesquisados"],
"Hoteles buscados": ["Hotel searches", "Recherches d’hôtels", "Hotelsuchen", "Hotéis pesquisados"],
"Presupuestos": ["Budgets", "Budgets", "Budgets", "Orçamentos"],
"Todavía no sigues ningún vuelo. Desde la app de iPhone, en unos resultados, toca «Seguir el precio».": ["You’re not tracking any flights yet. In the iPhone app, tap “Track price” on some results.", "Vous ne suivez encore aucun vol. Dans l’app iPhone, touchez « Suivre le prix » dans des résultats.", "Du verfolgst noch keine Flüge. Tippe in der iPhone-App bei Ergebnissen auf „Preis verfolgen“.", "Ainda não segue nenhum voo. Na app de iPhone, toque em «Seguir o preço» nuns resultados."],
"Todavía no has buscado vuelos.": ["You haven’t searched for flights yet.", "Vous n’avez pas encore cherché de vols.", "Du hast noch keine Flüge gesucht.", "Ainda não pesquisou voos."],
"Todavía no has buscado hoteles.": ["You haven’t searched for hotels yet.", "Vous n’avez pas encore cherché d’hôtels.", "Du hast noch keine Hotels gesucht.", "Ainda não pesquisou hotéis."],
"No tienes presupuestos guardados. En Hoteles › Varias ciudades, pulsa «Guardar presupuesto».": ["No saved budgets. In Hotels › Several cities, tap “Save budget”.", "Aucun budget enregistré. Dans Hôtels › Plusieurs villes, touchez « Enregistrer le budget ».", "Keine gespeicherten Budgets. Tippe unter Hotels › Mehrere Städte auf „Budget speichern“.", "Não tem orçamentos guardados. Em Hotéis › Várias cidades, toque em «Guardar orçamento»."],
"Buscar vuelos": ["Search flights", "Chercher des vols", "Flüge suchen", "Pesquisar voos"],
"Buscar hoteles": ["Search hotels", "Chercher des hôtels", "Hotels suchen", "Pesquisar hotéis"],
"{p} por persona": ["{p} per person", "{p} par personne", "{p} pro Person", "{p} por pessoa"],
"▼ {d} desde que lo sigues": ["▼ {d} since you started tracking", "▼ {d} depuis le début du suivi", "▼ {d} seit Beginn", "▼ {d} desde que segue"],
"▲ {d} desde que lo sigues": ["▲ {d} since you started tracking", "▲ {d} depuis le début du suivi", "▲ {d} seit Beginn", "▲ {d} desde que segue"],
"Igual que cuando empezaste": ["Same as when you started", "Comme au début", "Wie zu Beginn", "Igual a quando começou"],
"Mínimo: {p}": ["Lowest: {p}", "Minimum : {p}", "Tiefstpreis: {p}", "Mínimo: {p}"],
"Comprobado {d}": ["Checked {d}", "Vérifié {d}", "Geprüft {d}", "Verificado {d}"],
"Dejar de seguir": ["Stop tracking", "Ne plus suivre", "Nicht mehr verfolgen", "Deixar de seguir"],
"Ver resultados": ["See results", "Voir les résultats", "Ergebnisse ansehen", "Ver resultados"],
"Repetir": ["Search again", "Relancer", "Erneut suchen", "Repetir"],
"Borrar": ["Delete", "Supprimer", "Löschen", "Apagar"],
"desde {p}": ["from {p}", "à partir de {p}", "ab {p}", "desde {p}"],
"Sin resultados": ["No results", "Aucun résultat", "Keine Ergebnisse", "Sem resultados"],
"{n} noches": ["{n} nights", "{n} nuits", "{n} Nächte", "{n} noites"],
"{a}–{b} noches": ["{a}–{b} nights", "{a}–{b} nuits", "{a}–{b} Nächte", "{a}–{b} noites"],
"{n} adultos": ["{n} adults", "{n} adultes", "{n} Erwachsene", "{n} adultos"],
"1 adulto": ["1 adult", "1 adulte", "1 Erwachsener", "1 adulto"],
"{n} habitaciones": ["{n} rooms", "{n} chambres", "{n} Zimmer", "{n} quartos"],
"Total": ["Total", "Total", "Gesamt", "Total"],
"Vuelos incluidos": ["Flights included", "Vols inclus", "Flüge inklusive", "Voos incluídos"],
"Reservar": ["Book", "Réserver", "Buchen", "Reservar"],
"Multidestino": ["Multi-city", "Multi-destinations", "Mehrere Ziele", "Multidestino"],
"Solo ida": ["One way", "Aller simple", "Nur Hinflug", "Só ida"],
"Los resultados se guardan con los precios de ese día.": ["Results are saved with that day’s prices.", "Les résultats sont enregistrés avec les prix du jour.", "Ergebnisse werden mit den Preisen jenes Tages gespeichert.", "Os resultados guardam-se com os preços desse dia."],
"No se pudo cargar tu cuenta. Vuelve a entrar.": ["Couldn’t load your account. Please sign in again.", "Impossible de charger votre compte. Reconnectez-vous.", "Konto konnte nicht geladen werden. Bitte erneut anmelden.", "Não foi possível carregar a conta. Entre de novo."],
};
const col = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : (H && !L[s] ? H.T(s) : s)).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
const day = (s) => s ? new Intl.DateTimeFormat(I.loc || "es-ES", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(String(s).slice(0, 10) + "T12:00:00Z")) : "";
const stamp = (s) => s ? new Intl.DateTimeFormat(I.loc || "es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(s)) : "";
const month = (m) => new Intl.DateTimeFormat(I.loc || "es-ES", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(m + "-15T12:00:00Z"));
const place = (c) => H?.cityByCode(c)?.n ?? c;

// ---------- Sesión ----------
let s = store.get("ff.session");
async function token() {
  if (!s) return null;
  if (Date.now() < s.exp - 60000) return s.access;
  try {
    const r = await fetch(`${SB}/auth/v1/token?grant_type=refresh_token`, { method: "POST", headers: { apikey: ANON, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: s.refresh }) });
    const j = await r.json();
    if (!r.ok || !j.access_token) throw new Error();
    s = { ...s, access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
    store.set("ff.session", s);
    return s.access;
  } catch { return null; }
}
const uidOf = (t) => JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub;
async function api(path, opt = {}) {
  const t = await token(); if (!t) throw new Error(T("No se pudo cargar tu cuenta. Vuelve a entrar."));
  const r = await fetch(`${SB}/${path}`, { ...opt, headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json", ...(opt.headers || {}) } });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.message || j.msg || j.error || `Error ${r.status}`); }
  return r.status === 204 || opt.method === "DELETE" ? null : r.json().catch(() => null);
}

// ---------- Datos ----------
let D = null, tab = ({ "#seguimientos": "w", "#vuelos": "f", "#hoteles": "h", "#presupuestos": "b", "#guardado": "g" })[location.hash] || "w", gkind = "flight", editing = false, msg = "";
function demoData() {
  const now = new Date().toISOString();
  return {
    profile: { plan: "free", free_searches_used: 1, email_alerts: true },
    watches: [{ id: "w1", label: "Bangkok · Enero 2027", params: { adults: 1, months: ["2027-01"] }, baseline_price: 676, last_price: 616, min_price: 598, last_checked_at: now, last_best: { depart: "2027-01-14", ret: "2027-01-29" } },
      { id: "w2", label: "Florencia, Roma · Enero 2027", params: { adults: 2, months: ["2027-01"] }, baseline_price: 244, last_price: 212, min_price: 212, last_checked_at: now, last_best: { depart: "2027-01-08", ret: "2027-01-12" } }],
    searches: [{ id: "00000000-0000-0000-0000-000000000001", created_at: now, params: { origin: "MAD", destinations: ["BKK"], months: ["2027-09"], nightsMin: 14, nightsMax: 18 }, search_results: [{ best_price: 616 }] },
      { id: "00000000-0000-0000-0000-000000000002", created_at: now, params: { origin: "MAD", destinations: ["FLR", "ROM"], dateFrom: "2027-01-08", dateTo: "2027-01-15", nightsMin: 3, nightsMax: 4, mode: "multi" }, search_results: [{ best_price: 214 }] }],
    hotels: [{ id: "h1", created_at: now, city: "Rome", city_code: "ROM", checkin: "2027-01-08", checkout: "2027-01-11", adults: 2, matching: 120, cheapest: 189, cheapest_name: "Hotel Nazionale" }],
    budgets: [{ id: "b1", created_at: now, title: "Roma · Florencia · 8 ene", adults: 2, rooms: 1, total: 822, flight: { label: "Madrid → Roma → Florencia → Madrid", dates: "8 ene – 13 ene", price: 214, seats: 2 },
      stops: [{ cityID: "ROM", city: "Roma", nights: 3, checkin: "2027-01-08", checkout: "2027-01-11", hotelId: "lp1", hotelName: "Hotel Nazionale", total: 389, photo: null }, { cityID: "FLR", city: "Florencia", nights: 2, checkin: "2027-01-11", checkout: "2027-01-13", hotelId: "lp2", hotelName: "Hotel Davanzati", total: 219, photo: null }] }],
  };
}
async function load() {
  if (DEMO) { s = s || { email: "tu@email.com", name: "Sam", avatar: null }; D = demoData();
    const L = (d) => ({ airline: "Thai Airways", dep: d + " 10:50", arr: d + " 21:10", key: "k" + d, googleUrl: "" });
    D.saved = [{ kind: "flight", key: "f1", data: { option: { origin: "MAD", destination: "BKK", depart: "2027-01-19", ret: "2027-01-29", price: 600, outbound: L("2027-01-19"), inbound: L("2027-01-29") } } },
      { kind: "hotel", key: "h1", data: { hotel: { name: "Riva Surya Bangkok", total: 820, address: "Phra Athit Rd" }, checkin: "2027-01-19", checkout: "2027-01-29", adults: 2 } }];
    D.acts = [{ code: "a1", data: { title: "Templos de Bangkok en barco", rating: 4.8, reviews: 1200, price: 45 } }];
    render(); return; }
  if (!s) { render(); return; }
  try {
    const t = await token(); if (!t) { s = null; render(); return; }
    const uid = uidOf(t);
    const [p, w, f, h, b, sv, sa] = await Promise.all([
      api(`rest/v1/profiles?select=plan,free_searches_used,email_alerts,billing_source&user_id=eq.${uid}`),
      api("rest/v1/price_watches?select=*&active=eq.true&order=created_at.desc"),
      api("rest/v1/searches?select=id,created_at,params,search_results(best_price)&order=created_at.desc&limit=40"),
      api("rest/v1/hotel_searches?select=id,created_at,city,city_code,checkin,checkout,adults,matching,cheapest,cheapest_name,filters&order=created_at.desc&limit=40"),
      api("rest/v1/hotel_budgets?select=*&order=created_at.desc&limit=30"),
      api("rest/v1/saved_items?select=kind,key,data&order=created_at.desc&limit=200").catch(() => []),
      api("rest/v1/saved_activities?select=code,data&order=created_at.desc&limit=200").catch(() => []),
    ]);
    D = { profile: p?.[0] || { plan: "free", free_searches_used: 0, email_alerts: true }, watches: w || [], searches: f || [], hotels: h || [], budgets: b || [], saved: sv || [], acts: sa || [] };
    // Nombre y foto al día (por si se cambiaron en la app)
    const u = await api("auth/v1/user").catch(() => null);
    if (u) { s = { ...s, email: u.email || s.email, name: u.user_metadata?.full_name || s.name || null, avatar: u.user_metadata?.avatar_url || s.avatar || null }; store.set("ff.session", s); }
  } catch (e) { msg = e.message; D = D || { profile: {}, watches: [], searches: [], hotels: [], budgets: [] }; }
  render();
}

// ---------- Pintar ----------
function avatar(size) {
  return s?.avatar ? `<img class="av" src="${esc(s.avatar)}" alt="" style="width:${size}px;height:${size}px">` : `<span class="av" style="width:${size}px;height:${size}px">${esc(((s?.name || s?.email || "?")[0] || "?").toUpperCase())}</span>`;
}
function head() {
  const a = $("#acct"); if (!a) return;
  a.innerHTML = s ? `<a class="ghost" href="perfil.html" style="display:inline-flex;align-items:center;gap:8px">${s.avatar ? `<img src="${esc(s.avatar)}" alt="" width="30" height="30" style="width:30px;height:30px;border-radius:50%;object-fit:cover">` : ""}${esc(s.name ? s.name.split(" ")[0] : s.email)}</a>` : `<a class="cta" style="min-height:44px;padding:10px 18px;font-size:14px" href="buscar.html">${esc(T("Entrar o crear cuenta"))}</a>`;
}
let SUB = null, subLoading = false;
const fday = (iso) => iso ? new Date(iso).toLocaleDateString(I.loc || "es-ES", { day: "numeric", month: "long", year: "numeric" }) : "";
const planName = () => { const pl = D?.profile?.plan; return pl === "agency" ? T("Agencias") : pl === "plus" ? "Plus" : "Premium"; };
async function billing(action) {
  if (DEMO) { await new Promise((r) => setTimeout(r, 300)); SUB = SUB || { source: "stripe", cancelAtEnd: false, periodEnd: new Date(Date.now() + 20 * 864e5).toISOString() }; if (action === "cancel") SUB = { ...SUB, cancelAtEnd: true }; if (action === "resume") SUB = { ...SUB, cancelAtEnd: false }; return SUB; }
  const t = await token();
  const r = await fetch(`${SB}/functions/v1/billing`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ action, lang: I.lang }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || T("No se pudo completar."));
  return j;
}
function loadSub() {
  const pl = D?.profile?.plan;
  if (SUB || subLoading || !["premium", "plus", "agency"].includes(pl) || D.profile.billing_source === "apple") return;
  subLoading = true;
  billing("status").then((j) => { SUB = j; render(); }).catch(() => { SUB = { source: "stripe" }; render(); }).finally(() => { subLoading = false; });
}
function confirmCancel() {
  return new Promise((done) => {
    const d = document.createElement("dialog");
    d.style.cssText = "border:0;border-radius:26px;padding:24px;max-width:min(440px,calc(100vw - 32px));color:#0B1440;font-family:inherit;box-shadow:0 30px 80px rgb(11 20 64 / .3)";
    const txt = SUB?.periodEnd ? T("Seguirás con {p} hasta el {d} y no se te volverá a cobrar. Puedes reactivarla antes de esa fecha.", { p: planName(), d: fday(SUB.periodEnd) }) : T("Seguirás con {p} hasta el final del periodo pagado y no se te volverá a cobrar.", { p: planName() });
    d.innerHTML = `<h2 style="margin:0 0 10px;font-size:22px">${esc(T("¿Cancelar tu suscripción?"))}</h2><p style="margin:0 0 18px;line-height:1.55;color:#4e5878">${esc(txt)}</p>
<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end"><button type="button" class="ghost" data-no style="min-height:46px">${esc(T("No, mantenerla"))}</button><button type="button" class="ghost" data-yes style="min-height:46px;border-color:#b42318;color:#b42318;font-weight:700">${esc(T("Sí, cancelar"))}</button></div>`;
    document.body.appendChild(d);
    let ok = false;
    d.querySelector("[data-yes]").onclick = () => { ok = true; d.close(); };
    d.querySelector("[data-no]").onclick = () => d.close();
    d.onclose = () => { d.remove(); done(ok); };
    d.showModal();
  });
}
function render() {
  head();
  if (DEMO) $("#demo").classList.add("on");
  const app = $("#app");
  if (!s) {
    $("#pTitle").textContent = T("Mi perfil");
    app.innerHTML = `<div class="empty"><h2 style="font-size:26px;color:var(--ink)">${esc(T("Entra para ver tu perfil"))}</h2><p style="margin:0;max-width:52ch">${esc(T("Aquí tienes tus vuelos seguidos, tu historial de búsquedas y tus presupuestos. La misma cuenta sirve en la app de iPhone."))}</p><a class="cta" href="buscar.html">${esc(T("Entrar o crear cuenta"))} →</a></div>`;
    return;
  }
  $("#pTitle").textContent = s.name ? T("Hola, {n}", { n: s.name.split(" ")[0] }) : T("Mi perfil");
  const p = D.profile || {}, paid = p.plan === "premium" || p.plan === "plus" || p.plan === "agency";
  const left = Math.max(0, 3 - (p.free_searches_used || 0));
  const counts = { w: D.watches.length, f: D.searches.length, h: D.hotels.length, b: D.budgets.length, g: (D.saved || []).length + (D.acts || []).length };
  const tabBtn = (k, l) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab === k}">${esc(k === "g" ? GT(l) : T(l))}<i>${counts[k]}</i></button>`;
  app.innerHTML = `<div class="pgrid"><aside class="side">
<div class="card me">${avatar(96)}<div><h2 style="font-size:24px">${esc(s.name || s.email)}</h2>${s.name ? `<span class="muted" style="font-size:14px">${esc(s.email)}</span>` : ""}</div>
<span class="badge ${paid ? "prem" : ""}">${paid ? `★ ${p.plan === "agency" ? esc(T("Agencias")) : p.plan === "plus" ? "Plus" : "Premium"}` : esc(T("Plan gratis"))}</span>
${paid ? (p.billing_source === "apple" ? `<span class="muted" style="font-size:14px;text-align:center">${esc(T("Tu suscripción es del iPhone: cámbiala o cancélala en Ajustes → tu nombre → Suscripciones."))}</span>`
  : SUB?.source === "manual" || SUB?.source === "none" ? `<span class="muted" style="font-size:13px;text-align:center">${esc(T("Tu plan está activado sin cobro: no hay ninguna suscripción que gestionar."))}</span>`
  : `<button type="button" class="ghost" id="pPortal" style="width:100%">${esc(T("Gestionar suscripción"))}</button><span class="muted" style="font-size:13px;text-align:center">${esc(T("Cambia de plan o descarga tus facturas."))}</span>${SUB?.cancelAtEnd ? `<span style="font-size:13px;text-align:center;color:#9a3412;font-weight:600">${esc(T("Tu suscripción termina el {d}. No se te volverá a cobrar.", { d: fday(SUB.periodEnd) }))}</span>` : ""}`)
  : `<span class="muted" style="font-size:14px">${esc(T("Te quedan {n} búsquedas gratis", { n: left }))}</span><a class="cta" href="planes.html" style="justify-content:center;width:100%">★ ${esc(T("Hazte Premium"))}</a>`}
${editing ? `<div class="col" style="width:100%"><label class="field">${esc(T("Tu nombre"))}<input id="pName" maxlength="60" value="${esc(s.name || "")}" autocomplete="name"></label>
<label class="ghost" style="cursor:pointer;text-align:center">${esc(T("Cambiar foto"))}<input type="file" id="pPhoto" accept="image/*" hidden></label>
<button type="button" class="cta" id="pSave" style="justify-content:center">${esc(T("Guardar"))}</button></div>` : `<button type="button" class="ghost" id="pEdit" style="width:100%">${esc(T("Editar perfil"))}</button>`}
${msg ? `<p class="msg" style="margin:0">${esc(msg)}</p>` : ""}</div>
<div class="card col"><label class="toggle"><span><b>${esc(T("Email diario de precios"))}</b><br><span class="muted" style="font-size:13px">${esc(T("Cada mañana, el precio de los vuelos que sigues."))}</span></span><input type="checkbox" id="pMail" ${p.email_alerts === false ? "" : "checked"}></label></div>
<div class="card col">${paid && p.billing_source !== "apple" && SUB?.source === "stripe" ? (SUB.cancelAtEnd ? `<button type="button" class="ghost" id="pResume">${esc(T("Reactivar suscripción"))}</button>` : `<button type="button" class="ghost" id="pCancel">${esc(T("Cancelar suscripción"))}</button>`) : ""}<button type="button" class="ghost" id="pOut">${esc(T("Cerrar sesión"))}</button>
<details class="dz"><summary>${esc(T("Borrar mi cuenta"))}</summary><p class="muted" style="font-size:14px">${esc(T("Se borran para siempre tu cuenta, tu historial y tus seguimientos. Si tienes una suscripción, cancélala antes. No se puede deshacer."))}</p>
<button type="button" class="ghost" id="pDel" style="border-color:#b42318;color:#b42318">${esc(T("Borrar mi cuenta para siempre"))}</button></details></div>
</aside>
<div class="col" style="gap:16px">${savedStrip()}<div class="tabs" role="tablist">${tabBtn("w", "Seguimientos")}${tabBtn("f", "Vuelos buscados")}${tabBtn("h", "Hoteles buscados")}${tabBtn("b", "Presupuestos")}${tabBtn("g", "Guardado")}</div>
<div class="list" id="pList">${tab === "w" ? watchesHTML() : tab === "f" ? searchesHTML() : tab === "h" ? hotelsHTML() : tab === "g" ? savedHTML() : budgetsHTML()}</div></div></div>`;
  bind();
}
const seatsOf = (pr) => Math.max(1, Number(pr?.adults ?? 1) + Number(pr?.children ?? 0));
function watchesHTML() {
  if (!D.watches.length) return `<div class="empty"><span>${esc(T("Todavía no sigues ningún vuelo. Desde la app de iPhone, en unos resultados, toca «Seguir el precio»."))}</span><a class="cta" href="buscar.html">${esc(T("Buscar vuelos"))} →</a></div>`;
  return D.watches.map((w) => {
    const n = seatsOf(w.params), price = w.last_price != null ? +w.last_price / n : null, base = w.baseline_price != null ? +w.baseline_price / n : null;
    const d = price != null && base != null ? price - base : null;
    const ch = d == null ? "" : Math.abs(d) < 1 ? `<span class="muted">${esc(T("Igual que cuando empezaste"))}</span>` : d < 0 ? `<span class="down">${esc(T("▼ {d} desde que lo sigues", { d: eur(-d) }))}</span>` : `<span class="up">${esc(T("▲ {d} desde que lo sigues", { d: eur(d) }))}</span>`;
    const dates = w.last_best?.depart ? `${day(w.last_best.depart)}${w.last_best.ret && w.last_best.ret.slice(0, 10) !== w.last_best.depart.slice(0, 10) ? " – " + day(w.last_best.ret) : ""}` : "";
    return `<div class="item"><div class="t"><b>${esc(w.label)}</b><span>${esc([dates, w.min_price != null ? T("Mínimo: {p}", { p: eur(+w.min_price / n) }) : "", w.last_checked_at ? T("Comprobado {d}", { d: stamp(w.last_checked_at) }) : ""].filter(Boolean).join(" · "))}</span></div>
<div class="p"><b>${price != null ? eur(price) : "—"}</b>${n > 1 ? `<span class="muted" style="font-weight:600">${esc(T("{p} por persona", { p: "" }).trim())}</span>` : ""}${ch}</div>
<div class="acts"><button type="button" class="ghost" data-unwatch="${esc(w.id)}">${esc(T("Dejar de seguir"))}</button></div></div>`;
  }).join("");
}
function searchTitle(pr) {
  const names = (pr?.destinations || []).map(place);
  return (pr?.mode === "multi" ? T("Multidestino") + " · " + names.join(" + ") : `${place(pr?.origin || "")} → ${names.join(", ")}`) + (pr?.mode === "oneway" ? ` · ${T("Solo ida")}` : "");
}
function searchWhen(pr) {
  const when = pr?.dateFrom ? `${day(pr.dateFrom)} – ${day(pr.dateTo)}${pr.returnDateFrom ? ` → ${day(pr.returnDateFrom)} – ${day(pr.returnDateTo)}` : ""}` : (pr?.months || []).map(month).join(", ");
  const n = pr?.mode === "oneway" ? "" : pr?.nightsMin === pr?.nightsMax ? T("{n} noches", { n: pr?.nightsMin }) : T("{a}–{b} noches", { a: pr?.nightsMin, b: pr?.nightsMax });
  return [when, n].filter(Boolean).join(" · ");
}
function searchesHTML() {
  if (!D.searches.length) return `<div class="empty"><span>${esc(T("Todavía no has buscado vuelos."))}</span><a class="cta" href="buscar.html">${esc(T("Buscar vuelos"))} →</a></div>`;
  return `<p class="muted" style="margin:0;font-size:14px">${esc(T("Los resultados se guardan con los precios de ese día."))}</p>` + D.searches.map((x) => {
    const best = x.search_results?.[0]?.best_price;
    return `<div class="item"><div class="t"><b>${esc(searchTitle(x.params))}</b><span>${esc(searchWhen(x.params))}</span><span style="font-size:12px">${esc(stamp(x.created_at))}</span></div>
<div class="p"><b>${best != null ? esc(T("desde {p}", { p: eur(best) })) : `<span class="muted" style="font-size:15px">${esc(T("Sin resultados"))}</span>`}</b></div>
<div class="acts">${best != null ? `<a class="ghost" href="buscar.html#ver=${esc(x.id)}">${esc(T("Ver resultados"))}</a>` : ""}<button type="button" class="ghost" data-delsearch="${esc(x.id)}">${esc(T("Borrar"))}</button></div></div>`;
  }).join("");
}
function hotelsHTML() {
  if (!D.hotels.length) return `<div class="empty"><span>${esc(T("Todavía no has buscado hoteles."))}</span><a class="cta" href="hoteles.html">${esc(T("Buscar hoteles"))} →</a></div>`;
  return D.hotels.map((x) => {
    const f = x.filters || {}, rooms = f.rooms > 1 ? f.rooms : 0, kids = (f.children || []).length;
    const code = x.city_code && H?.cityByCode(x.city_code) ? x.city_code : null;
    const again = code ? `hoteles.html?city=${encodeURIComponent(code)}&in=${x.checkin}&out=${x.checkout}&adults=${x.adults}${rooms ? `&rooms=${rooms}` : ""}${kids ? `&ninos=${f.children.join(",")}` : ""}` : null;
    return `<div class="item"><div class="t"><b>${esc(code ? place(code) : x.city)}</b><span>${esc([`${day(x.checkin)} – ${day(x.checkout)}`, x.adults === 1 ? T("1 adulto") : T("{n} adultos", { n: x.adults }), rooms ? T("{n} habitaciones", { n: rooms }) : ""].filter(Boolean).join(" · "))}</span><span style="font-size:12px">${esc([x.cheapest_name, stamp(x.created_at)].filter(Boolean).join(" · "))}</span></div>
<div class="p"><b>${x.cheapest != null ? esc(T("desde {p}", { p: eur(x.cheapest) })) : `<span class="muted" style="font-size:15px">${esc(T("Sin resultados"))}</span>`}</b></div>
<div class="acts">${again ? `<a class="ghost" href="${esc(again)}">${esc(T("Repetir"))}</a>` : ""}<button type="button" class="ghost" data-delhotel="${esc(x.id)}">${esc(T("Borrar"))}</button></div></div>`;
  }).join("");
}
function budgetsHTML() {
  if (!D.budgets.length) return `<div class="empty"><span>${esc(T("No tienes presupuestos guardados. En Hoteles › Varias ciudades, pulsa «Guardar presupuesto»."))}</span><a class="cta" href="hoteles.html?modo=varias">${esc(T("Buscar hoteles"))} →</a></div>`;
  return D.budgets.map((b) => {
    const people = Math.max(1, +b.adults || 1);
    return `<div class="item"><div class="t"><b>${esc(b.title)}</b><span>${esc([b.adults === 1 ? T("1 adulto") : T("{n} adultos", { n: b.adults }), b.rooms > 1 ? T("{n} habitaciones", { n: b.rooms }) : "", stamp(b.created_at)].filter(Boolean).join(" · "))}</span>
${b.flight ? `<span>✈ ${esc(T("Vuelos incluidos"))}: ${esc(b.flight.label || "")} · ${esc(eur(b.flight.price))}</span>` : ""}</div>
<div class="p"><b>${esc(eur(b.total))}</b><span class="muted" style="font-weight:600">${esc(T("{p} por persona", { p: eur(b.total / people) }))}</span></div>
<div class="stops">${(b.stops || []).map((x, i) => `<div>${x.photo ? `<img src="${esc(x.photo)}" alt="" loading="lazy">` : `<img alt="">`}<span><b>${esc(x.city)}</b> · ${esc(x.hotelName)}<br><span class="muted">${esc(day(x.checkin))} – ${esc(day(x.checkout))}</span></span><b>${esc(eur(x.total))}</b>${x.hotelId ? `<button type="button" class="ghost" data-book="${esc(b.id)}" data-i="${i}">${esc(T("Reservar"))} ↗</button>` : ""}</div>`).join("")}</div>
<div class="acts"><button type="button" class="ghost" data-delbudget="${esc(b.id)}">${esc(T("Borrar"))}</button></div></div>`;
  }).join("");
}



// Bloque fijo arriba: lo último que has guardado, con «Ver todo»
const SVI = { flight: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>', hotel: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01"/>', act: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>' };
const svi = (k) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVI[k]}</svg>`;
function savedStrip() {
  const sv = D.saved || [], ac = D.acts || [];
  const items = [
    ...sv.filter((x) => x.kind === "flight").slice(0, 3).map((x) => { const o = x.data?.option || {}; return { k: "flight", t: `${place(o.destination || "")}${o.returnCity && o.returnCity !== o.destination ? " … " + place(o.returnCity) : ""}`, s: o.inbound ? `${day(o.depart)} – ${day(o.ret)}` : day(o.depart), p: o.price }; }),
    ...sv.filter((x) => x.kind === "hotel").slice(0, 3).map((x) => ({ k: "hotel", t: x.data?.hotel?.name || "", s: `${day(x.data?.checkin)} – ${day(x.data?.checkout)}`, p: x.data?.hotel?.total })),
    ...ac.slice(0, 3).map((x) => ({ k: "act", t: x.data?.title || "", s: x.data?.rating ? `★ ${String(Math.round(x.data.rating * 10) / 10).replace(".", ",")}` : "", p: x.data?.price })),
  ].slice(0, 4);
  const n = sv.length + ac.length;
  return `<section class="card ffsaved" style="display:flex;flex-direction:column;gap:14px">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h2 style="font-size:24px;margin:0;display:flex;align-items:center;gap:10px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/></svg>${esc(GT("Guardado"))}${n ? ` <span class="muted" style="font-size:16px;font-weight:600">· ${n}</span>` : ""}</h2>
${n ? `<button type="button" class="ghost" data-savedall>${esc(GT("Ver todo"))} →</button>` : ""}</div>
${items.length ? `<div class="ffsv-row">${items.map((x) => `<button type="button" class="ffsv" data-savedk="${x.k}"><span class="ic">${svi(x.k)}</span><span class="tx"><b>${esc(x.t)}</b><span class="muted">${esc(x.s)}</span></span>${x.p != null ? `<b class="pr">${esc(eur(x.p))}</b>` : ""}</button>`).join("")}</div>`
  : `<p class="muted" style="margin:0">${esc(GT("Guarda vuelos, hoteles y actividades con el marcador y los tendrás aquí."))}</p>`}
</section>`;
}
// ---------- Guardado: vuelos, hoteles y actividades guardados (los mismos que en la app) ----------
const G = { "Guardado": ["Saved", "Enregistré", "Gespeichert", "Guardado"], "Vuelos": ["Flights", "Vols", "Flüge", "Voos"], "Hoteles": ["Hotels", "Hôtels", "Hotels", "Hotéis"], "Actividades": ["Activities", "Activités", "Aktivitäten", "Atividades"],
  "Ver todo": ["See all", "Tout voir", "Alle ansehen", "Ver tudo"], "Guarda vuelos, hoteles y actividades con el marcador y los tendrás aquí.": ["Save flights, hotels and activities with the bookmark and you’ll find them here.", "Enregistrez vols, hôtels et activités avec le signet pour les retrouver ici.", "Speichere Flüge, Hotels und Aktivitäten mit dem Lesezeichen, dann findest du sie hier.", "Guarde voos, hotéis e atividades com o marcador e encontra-os aqui."], "Quitar": ["Remove", "Retirer", "Entfernen", "Remover"], "Ver en Google Flights": ["See on Google Flights", "Voir sur Google Flights", "Bei Google Flights ansehen", "Ver no Google Flights"], "Ver y reservar": ["See and book", "Voir et réserver", "Ansehen und buchen", "Ver e reservar"],
  "Aún no has guardado vuelos. En unos resultados, toca el marcador.": ["You haven’t saved any flights yet. In the results, tap the bookmark.", "Aucun vol enregistré. Dans les résultats, touchez le signet.", "Noch keine Flüge gespeichert. Tippe in den Ergebnissen auf das Lesezeichen.", "Ainda não guardou voos. Nos resultados, toque no marcador."],
  "Aún no has guardado hoteles. En la ficha de un hotel, toca el marcador.": ["You haven’t saved any hotels yet. In a hotel’s page, tap the bookmark.", "Aucun hôtel enregistré. Sur la fiche d’un hôtel, touchez le signet.", "Noch keine Hotels gespeichert. Tippe auf der Hotelseite auf das Lesezeichen.", "Ainda não guardou hotéis. Na ficha de um hotel, toque no marcador."],
  "Aún no has guardado actividades. Toca el marcador en cualquier actividad.": ["You haven’t saved any activities yet. Tap the bookmark on any activity.", "Aucune activité enregistrée. Touchez le signet sur une activité.", "Noch keine Aktivitäten gespeichert. Tippe bei einer Aktivität auf das Lesezeichen.", "Ainda não guardou atividades. Toque no marcador numa atividade."] };
const GT = (k, v) => { const c = ["en", "fr", "de", "pt"].indexOf((window.FFI18N || {}).lang); return c >= 0 && G[k] ? String(G[k][c]).replace(/\{(\w+)\}/g, (_, x) => v?.[x] ?? "") : (G[k] ? k : T(k, v)); };
const hm = (s) => String(s || "").slice(11, 16);
function savedHTML() {
  const sv = D.saved || [], fl = sv.filter((x) => x.kind === "flight"), ho = sv.filter((x) => x.kind === "hotel"), ac = D.acts || [];
  const seg = (k, l, n) => `<button type="button" class="ghost${gkind === k ? " on" : ""}" data-gk="${k}" style="${gkind === k ? "background:var(--ink);color:#fff;border-color:var(--ink)" : ""}">${esc(GT(l))} · ${n}</button>`;
  const top = `<div class="row" style="gap:8px;flex-wrap:wrap">${seg("flight", "Vuelos", fl.length)}${seg("hotel", "Hoteles", ho.length)}${seg("act", "Actividades", ac.length)}</div>`;
  let body = "";
  if (gkind === "flight") body = fl.length ? fl.map((x) => {
    const o = x.data?.option || {}, ob = o.outbound || {}, ib = o.inbound;
    const dates = ib ? `${day(o.depart)} – ${day(o.ret)}` : day(o.depart);
    const legs = [ob, ib].filter(Boolean).map((l) => `${esc(l.airline || "")} · ${esc(hm(l.dep))} → ${esc(hm(l.arr))}`).join("<br>");
    return `<div class="item"><div class="t"><b>${esc(place(o.origin || "") ? `${place(o.origin)} → ` : "")}${esc(place(o.destination || ""))}${o.returnCity && o.returnCity !== o.destination ? " … " + esc(place(o.returnCity)) : ""}</b><span>${esc(dates)}</span><span style="font-size:13px">${legs}</span></div>
<div class="p"><b>${esc(eur(o.price))}</b></div>
<div class="acts">${ob.googleUrl ? `<a class="ghost" href="${esc(ob.googleUrl)}" target="_blank" rel="noopener">${esc(GT("Ver en Google Flights"))}</a>` : ""}<button type="button" class="ghost" data-unsave="flight" data-k="${esc(x.key)}">${esc(GT("Quitar"))}</button></div></div>`;
  }).join("") : `<div class="empty"><span>${esc(GT("Aún no has guardado vuelos. En unos resultados, toca el marcador."))}</span><a class="cta" href="buscar.html">${esc(T("Buscar vuelos"))} →</a></div>`;
  else if (gkind === "hotel") body = ho.length ? ho.map((x) => {
    const h = x.data?.hotel || {};
    return `<div class="item"><div class="t"><b>${esc(h.name || "")}</b><span>${esc(`${day(x.data?.checkin)} – ${day(x.data?.checkout)}`)} · ${esc(x.data?.adults === 1 ? T("1 adulto") : T("{n} adultos", { n: x.data?.adults || 2 }))}</span>${h.address ? `<span style="font-size:13px">${esc(h.address)}</span>` : ""}</div>
<div class="p"><b>${esc(eur(h.total))}</b></div>
<div class="acts">${h.link ? `<a class="ghost" href="${esc(h.link)}" target="_blank" rel="noopener">${esc(GT("Ver y reservar"))}</a>` : ""}<button type="button" class="ghost" data-unsave="hotel" data-k="${esc(x.key)}">${esc(GT("Quitar"))}</button></div></div>`;
  }).join("") : `<div class="empty"><span>${esc(GT("Aún no has guardado hoteles. En la ficha de un hotel, toca el marcador."))}</span><a class="cta" href="hoteles.html">${esc(T("Buscar hoteles"))} →</a></div>`;
  else body = ac.length ? ac.map((x) => {
    const a = x.data || {};
    return `<div class="item"><div class="t" style="flex-direction:row;gap:12px;align-items:center">${a.img ? `<img src="${esc(a.img)}" alt="" loading="lazy" style="width:72px;height:56px;object-fit:cover;border-radius:12px">` : ""}<span style="display:flex;flex-direction:column;gap:2px"><b>${esc(a.title || "")}</b>${a.rating ? `<span>★ ${esc(String(Math.round(a.rating * 10) / 10).replace(".", ","))}${a.reviews ? ` (${esc(a.reviews)})` : ""}</span>` : ""}</span></div>
<div class="p">${a.price != null ? `<b>${esc(eur(a.price))}</b>` : ""}</div>
<div class="acts">${a.url ? `<a class="ghost" href="${esc(a.url)}" target="_blank" rel="sponsored noopener">${esc(GT("Ver y reservar"))}</a>` : ""}<button type="button" class="ghost" data-unsave="act" data-k="${esc(x.code)}">${esc(GT("Quitar"))}</button></div></div>`;
  }).join("") : `<div class="empty"><span>${esc(GT("Aún no has guardado actividades. Toca el marcador en cualquier actividad."))}</span><a class="cta" href="actividades.html">${esc(GT("Actividades"))} →</a></div>`;
  return top + body;
}
async function unsave(kind, k) {
  if (kind === "act") D.acts = (D.acts || []).filter((x) => x.code !== k); else D.saved = (D.saved || []).filter((x) => !(x.kind === kind && x.key === k));
  render();
  if (DEMO) return;
  const q = kind === "act" ? `rest/v1/saved_activities?code=eq.${encodeURIComponent(k)}` : `rest/v1/saved_items?kind=eq.${kind}&key=eq.${encodeURIComponent(k)}`;
  await api(q, { method: "DELETE" }).catch((e) => { msg = e.message; load(); });
}

// ---------- Acciones ----------
async function remove(table, id, key) {
  D[key] = D[key].filter((x) => x.id !== id); render();
  if (!DEMO) await api(`rest/v1/${table}?id=eq.${id}`, { method: "DELETE" }).catch((e) => { msg = e.message; load(); });
}
function bind() {
  document.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => { tab = b.dataset.tab; history.replaceState(null, "", { w: "#seguimientos", f: "#vuelos", h: "#hoteles", b: "#presupuestos", g: "#guardado" }[tab]); render(); });
  document.querySelectorAll("[data-gk]").forEach((b) => b.onclick = () => { gkind = b.dataset.gk; render(); });
  document.querySelectorAll("[data-savedall],[data-savedk]").forEach((b) => b.onclick = () => { tab = "g"; if (b.dataset.savedk) gkind = b.dataset.savedk; history.replaceState(null, "", "#guardado"); render(); document.querySelector(".tabs")?.scrollIntoView({ behavior: "smooth", block: "start" }); });
  document.querySelectorAll("[data-unsave]").forEach((b) => b.onclick = () => unsave(b.dataset.unsave, b.dataset.k));
  $("#pPortal")?.addEventListener("click", async (e) => {
    const b = e.currentTarget;
    if (DEMO) { msg = T("En la web publicada se abre el portal de Stripe para cambiar o cancelar tu plan."); render(); return; }
    const old = b.textContent; b.disabled = true; b.textContent = T("Abriendo…");
    try {
      const t = await token();
      const r = await fetch(`${SB}/functions/v1/billing`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ action: "portal", back: "perfil.html", lang: I.lang }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) throw new Error(j.error || "");
      location.href = j.url;
    } catch (err) { b.disabled = false; b.textContent = old; msg = err.message || T("No se pudo abrir. Prueba otra vez."); render(); }
  });
  $("#pCancel")?.addEventListener("click", async (e) => {
    if (!(await confirmCancel())) return;
    const b = $("#pCancel"); if (b) { b.disabled = true; b.textContent = T("Abriendo…"); }
    try { SUB = await billing("cancel"); msg = T("Hecho: tu suscripción está cancelada."); } catch (err) { msg = err.message; }
    render();
  });
  $("#pResume")?.addEventListener("click", async () => {
    const b = $("#pResume"); if (b) b.disabled = true;
    try { SUB = await billing("resume"); msg = T("Hecho: tu suscripción sigue activa."); } catch (err) { msg = err.message; }
    render();
  });
  loadSub();
  $("#pEdit")?.addEventListener("click", () => { editing = true; msg = ""; render(); $("#pName")?.focus(); });
  $("#pSave")?.addEventListener("click", saveProfile);
  $("#pPhoto")?.addEventListener("change", (e) => uploadPhoto(e.target.files?.[0]));
  $("#pMail")?.addEventListener("change", async (e) => {
    const on = e.target.checked; D.profile.email_alerts = on;
    if (!DEMO) await api("rest/v1/rpc/set_email_alerts", { method: "POST", body: JSON.stringify({ enabled: on }) }).catch((er) => { msg = er.message; render(); });
  });
  $("#pOut")?.addEventListener("click", () => { store.set("ff.session", null); store.set("ff.account", null); s = null; D = null; render(); });
  $("#pDel")?.addEventListener("click", async () => {
    if (DEMO) return;
    try {
      await api("functions/v1/delete-account", { method: "POST", body: JSON.stringify({ confirm: "BORRAR" }) });
      store.set("ff.session", null); store.set("ff.account", null); location.href = "index.html";
    } catch (e) { msg = e.message; render(); }
  });
  document.querySelectorAll("[data-unwatch]").forEach((b) => b.onclick = () => remove("price_watches", b.dataset.unwatch, "watches"));
  document.querySelectorAll("[data-delsearch]").forEach((b) => b.onclick = () => remove("searches", b.dataset.delsearch, "searches"));
  document.querySelectorAll("[data-delhotel]").forEach((b) => b.onclick = () => remove("hotel_searches", b.dataset.delhotel, "hotels"));
  document.querySelectorAll("[data-delbudget]").forEach((b) => b.onclick = () => remove("hotel_budgets", b.dataset.delbudget, "budgets"));
  document.querySelectorAll("[data-book]").forEach((b) => b.onclick = () => {
    const bud = D.budgets.find((x) => x.id === b.dataset.book), x = bud?.stops?.[+b.dataset.i];
    if (x && H) H.book({ id: x.hotelId, name: x.hotelName, total: x.total }, x.checkin, x.checkout, bud.adults, bud.rooms || 1);
  });
}
async function saveProfile() {
  const name = ($("#pName")?.value || "").trim();
  try {
    if (!DEMO) await api("auth/v1/user", { method: "PUT", body: JSON.stringify({ data: { full_name: name, avatar_url: s.avatar || "" } }) });
    s = { ...s, name: name || null }; store.set("ff.session", s); editing = false; msg = T("Guardado");
  } catch (e) { msg = e.message; }
  render();
}
/** Foto de perfil: se reduce a 512 px (JPEG) y va a la carpeta del usuario, la misma que usa la app */
async function uploadPhoto(file) {
  if (!file) return;
  try {
    const img = await createImageBitmap(file);
    const k = 512 / Math.max(img.width, img.height), c = document.createElement("canvas");
    c.width = Math.round(img.width * Math.min(1, k)); c.height = Math.round(img.height * Math.min(1, k));
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85));
    if (DEMO) { s = { ...s, avatar: URL.createObjectURL(blob) }; render(); return; }
    const t = await token(), uid = uidOf(t), path = `${uid.toLowerCase()}/avatar.jpg`;
    const r = await fetch(`${SB}/storage/v1/object/avatars/${path}`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "image/jpeg", "x-upsert": "true" }, body: blob });
    if (!r.ok) throw new Error(`Error ${r.status}`);
    const url = `${SB}/storage/v1/object/public/avatars/${path}?v=${Date.now()}`;
    await api("auth/v1/user", { method: "PUT", body: JSON.stringify({ data: { full_name: s.name || "", avatar_url: url } }) });
    s = { ...s, avatar: url }; store.set("ff.session", s); msg = T("Guardado");
  } catch (e) { msg = e.message; }
  render();
}

load();
})();
{ const c = document.createElement("style"); c.textContent = `.ffsv-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}
.ffsv{display:flex;align-items:center;gap:12px;text-align:left;border:1px solid #e6e1f7;background:#fff;border-radius:18px;padding:12px 14px;cursor:pointer;font:inherit;color:inherit;min-width:0}
.ffsv:hover{border-color:#D45BF0}.ffsv .ic{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#F1EFFF;color:#6b4fd8}
.ffsv .tx{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.ffsv .tx b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ffsv .tx .muted{font-size:13px}.ffsv .pr{flex:none}`; document.head.appendChild(c); }
