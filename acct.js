// Portada: si hay sesión, cambia los botones (búsquedas que quedan, «Hazte Premium», tu cuenta)
{ const m = document.createElement("script"); m.src = "menu.js"; document.head.appendChild(m); }
(function () {
  const SB = "https://egeltlddxzzoldhhckho.supabase.co";
  const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
  const I = window.FFI18N || { lang: "es" };
  const L = {
    "Hazte Premium": ["Go Premium", "Passer à Premium", "Premium holen", "Torne-se Premium"],
    "Buscar vuelos": ["Search flights", "Chercher des vols", "Flüge suchen", "Pesquisar voos"],
    "Te queda 1 búsqueda gratis": ["You have 1 free search left", "Il vous reste 1 recherche gratuite", "Du hast noch 1 kostenlose Suche", "Resta-lhe 1 pesquisa grátis"],
    "Te quedan {n} búsquedas gratis": ["You have {n} free searches left", "Il vous reste {n} recherches gratuites", "Du hast noch {n} kostenlose Suchen", "Restam-lhe {n} pesquisas grátis"],
    "Ya no te quedan búsquedas gratis": ["You have no free searches left", "Vous n’avez plus de recherches gratuites", "Du hast keine kostenlosen Suchen mehr", "Já não tem pesquisas grátis"],
    "{n} gratis": ["{n} free", "{n} gratuites", "{n} gratis", "{n} grátis"],
    "Plan Premium activo": ["Premium plan active", "Forfait Premium actif", "Premium-Tarif aktiv", "Plano Premium ativo"],
    "Plan Plus activo": ["Plus plan active", "Forfait Plus actif", "Plus-Tarif aktiv", "Plano Plus ativo"],
    "Plan Agencias activo": ["Agency plan active", "Forfait Agences actif", "Agentur-Tarif aktiv", "Plano Agências ativo"],
    "Tu plan actual": ["Your current plan", "Votre forfait actuel", "Dein aktueller Tarif", "O seu plano atual"],
    "Agencias": ["Agencies", "Agences", "Agenturen", "Agências"],
  };
  const col = ["en", "fr", "de", "pt"].indexOf(I.lang);
  const T = (s, v) => String(col >= 0 && L[s] ? L[s][col] : s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "");
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";

  document.querySelectorAll('a[href="buscar.html#plan-premium"],a[href="buscar.html#plan-agency"]').forEach((x) => { x.href = "planes.html"; });
  // Texto de la portada (versión nueva) y nada al lado de «Empezar a buscar»
  {
    const NEW = ["¿Te pasas horas probando fechas en Skyscanner o Google Flights y al final la vuelta sale cara o a horas malísimas? Dinos meses, noches y horarios: probamos todas las combinaciones por ti y te enseñamos los mejores resultados.",
      "Do you spend hours trying dates on Skyscanner or Google Flights, only to end up with an expensive return or awful times? Tell us months, nights and times: we try every combination for you and show you the best results.",
      "Vous passez des heures à tester des dates sur Skyscanner ou Google Flights et au final le retour est cher ou à des heures impossibles ? Indiquez-nous mois, nuits et horaires : nous testons toutes les combinaisons pour vous et vous montrons les meilleurs résultats.",
      "Verbringst du Stunden damit, auf Skyscanner oder Google Flights Daten auszuprobieren, und am Ende ist der Rückflug teuer oder zu furchtbaren Zeiten? Nenn uns Monate, Nächte und Uhrzeiten: Wir probieren alle Kombinationen für dich und zeigen dir die besten Ergebnisse.",
      "Passa horas a testar datas no Skyscanner ou no Google Flights e no fim a volta sai cara ou a horas péssimas? Diga-nos meses, noites e horários: testamos todas as combinações por si e mostramos-lhe os melhores resultados."];
    const p = document.querySelector(".ff-herotext p");
    if (p) p.textContent = NEW[col + 1] || NEW[0];
    const hint = document.getElementById("ffHeroHint"); if (hint) hint.style.display = "none";
  }
  const s = get("ff.session");
  if (!s) return;
  let a = get("ff.account");

  const css = document.createElement("style");
  css.textContent = `.ffa{display:flex;align-items:center;gap:10px}
.ffa-badge{font-size:14px;font-weight:600;padding:8px 14px;border-radius:999px;background:#E6E1FF;color:#0B1440;white-space:nowrap}
.ffa-prem{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:#fff;font-weight:700;font-size:16px;padding:13px 22px;border-radius:999px;background:linear-gradient(90deg,#FFB547,#FF7B6B);box-shadow:0 8px 20px rgb(255 123 107 / .35);white-space:nowrap}
.ffa-me{display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:#0B1440;font-weight:600;font-size:16px;padding:8px 18px;border-radius:999px;background:#fff;border:1px solid #dedaf5;min-height:48px;white-space:nowrap}
.ffa-me img{width:34px;height:34px;border-radius:50%;object-fit:cover;margin-left:-10px}
.ffa-hero2{text-decoration:none;color:#0B1440;font-weight:700;font-size:18px;padding:17px 30px;border-radius:999px;background:#fff;border:2px solid #FF9A6B}
@media(max-width:640px){.ffa-badge{display:none}.ffa-prem{font-size:14px;padding:10px 14px}.ffa-me{font-size:14px;padding:6px 12px;min-height:40px}.ffa-me img{width:28px;height:28px}}`;
  document.head.appendChild(css);

  function render() {
    const paid = a?.plan === "premium" || a?.plan === "plus" || a?.plan === "agency";
    const first = s.name ? s.name.split(" ")[0] : (s.email || "").split("@")[0];
    const left = a?.plan === "free" && a.freeLeft != null ? a.freeLeft : null;

    // Cabecera: búsquedas que quedan + Hazte Premium + tu cuenta
    const head = document.getElementById("ffHeadCta");
    if (head) {
      const box = document.createElement("div");
      box.className = "ffa"; box.id = "ffHeadCta";
      const badge = ""; // lo que queda de búsquedas solo se ve en el perfil
      box.innerHTML = `${badge}${paid ? "" : `<a class="ffa-prem" href="planes.html">★ ${esc(T("Hazte Premium"))}</a>`}<a class="ffa-me" href="perfil.html" title="${esc(s.email || "")}">${s.avatar ? `<img src="${esc(s.avatar)}" alt="">` : ""}${esc(first)}</a>`;
      head.replaceWith(box);
    }

    // Portada: «Buscar vuelos» + «Hazte Premium» y lo que te queda
    const hero = document.getElementById("ffHeroCta");
    if (hero) {
      hero.textContent = T("Buscar vuelos");
      document.getElementById("ffHero2")?.remove();
      // (sin «Hazte Premium» al lado: ya está en el menú)
    }
    const hint = document.getElementById("ffHeroHint");
    if (hint) hint.textContent = paid ? T(a.plan === "agency" ? "Plan Agencias activo" : a.plan === "plus" ? "Plan Plus activo" : "Plan Premium activo") : "";

    // Precios: si ya es Premium, el botón lo dice
    const price = document.getElementById("ffPriceCta");
    if (price && a?.plan === "premium") { price.textContent = T("Tu plan actual"); price.href = "buscar.html"; }
  }

  // Plan al día desde la cuenta (por si pagó o buscó desde la app)
  async function refresh() {
    if (DEMO || !s.access || !(Date.now() < s.exp - 30000)) return;
    try {
      const uid = JSON.parse(atob(s.access.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub;
      const r = await fetch(`${SB}/rest/v1/profiles?select=plan,free_searches_used&user_id=eq.${uid}`, { headers: { apikey: ANON, Authorization: `Bearer ${s.access}` } });
      const row = r.ok ? (await r.json())[0] : null;
      if (!row) return;
      const plan = row.plan || "free";
      a = { plan, freeLeft: plan === "free" ? Math.max(0, 3 - (row.free_searches_used || 0)) : null, monthlyLeft: a?.plan === plan ? a?.monthlyLeft ?? null : null };
      try { localStorage.setItem("ff.account", JSON.stringify(a)); } catch {}
      render();
    } catch {}
  }

  render();
  refresh();
})();
