// FlyingFree · buscador: al pulsar «Buscar» se pasa a una pantalla propia (el mono buscando) y después a la de resultados.
// El formulario se queda guardado: «Cambiar búsqueda» (o el botón Atrás del navegador) vuelve a él tal como estaba.
(function () {
  if (window.FFPantallas) return; window.FFPantallas = true;
  const I = window.FFI18N || { lang: "es" }, col = ["en", "fr", "de", "pt"].indexOf(I.lang);
  const T = (es, ...o) => (col >= 0 ? o[col] : es);
  const css = document.createElement("style");
  css.textContent = `body.ff-run main > section:not(#loading):not(#results){display:none!important}
body.ff-run #loading{padding-top:12px!important}
.ff-runbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:18px 0 6px}
.ff-runbar button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 18px;border-radius:999px;border:1px solid #dedaf5;background:#fff;color:#0B1440;font:inherit;font-weight:700;font-size:15px;cursor:pointer}
.ff-runbar button:hover{border-color:#D45BF0}
.ff-runbar span{color:#4e5878;font-size:14px}`;
  document.head.appendChild(css);

  function init() {
    const load = document.getElementById("loading"), res = document.getElementById("results");
    if (!load || !res) return;
    let on = false;
    const bar = (where) => {
      if (where.querySelector(":scope > .wrap > .ff-runbar")) return;
      const wrap = where.querySelector(":scope > .wrap");
      if (!wrap) return;
      const d = document.createElement("div"); d.className = "ff-runbar";
      d.innerHTML = `<button type="button">← ${T("Cambiar búsqueda", "Change search", "Modifier la recherche", "Suche ändern", "Alterar pesquisa")}</button>`;
      d.querySelector("button").onclick = () => (history.state?.ffRun ? history.back() : leave());
      wrap.prepend(d);
    };
    function enter() {
      if (on) return; on = true;
      document.body.classList.add("ff-run");
      try { history.pushState({ ffRun: true }, ""); } catch {}
      window.scrollTo({ top: 0 });
    }
    function leave() {
      if (!on) return; on = false;
      document.body.classList.remove("ff-run");
      res.hidden = true;
      const f = document.getElementById("form");
      if (f) f.scrollIntoView({ block: "start" });
    }
    window.addEventListener("popstate", () => { if (on) leave(); });
    // Resultados abiertos desde el perfil: directamente en su pantalla, sin el formulario encima
    window.FFShowResults = () => { res.hidden = false; enter(); bar(res); document.getElementById("ffIntro")?.remove(); };
    new MutationObserver(() => {
      if (!load.hidden) { enter(); return; }
      // Terminó la carga: con resultados, se quedan en su pantalla; si falló, vuelta al formulario con el aviso
      setTimeout(() => {
        if (!load.hidden) return;
        if (!res.hidden) { bar(res); if (on) window.scrollTo({ top: 0 }); }
        else if (on) { on = false; document.body.classList.remove("ff-run"); try { if (history.state?.ffRun) history.back(); } catch {} document.getElementById("formMsg")?.scrollIntoView({ block: "center" }); }
      }, 0);
    }).observe(load, { attributes: true, attributeFilter: ["hidden"] });
    new MutationObserver(() => { if (!res.hidden && on) bar(res); }).observe(res, { attributes: true, attributeFilter: ["hidden"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
