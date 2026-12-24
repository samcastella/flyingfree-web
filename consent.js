// FlyingFree — aceptación de los Términos y condiciones antes de pagar (planes y paquetes de búsquedas).
// Intercepta las llamadas a functions/v1/billing con action "checkout" o "credits", muestra la casilla y,
// si se acepta, añade consent (versión de los términos) a la petición. Sin aceptar no se abre el pago.
(() => {
  if (window.FFConsent) return;
  const VERSION = "2026-12-24";
  const lang = () => (window.FFI18N && window.FFI18N.lang) || document.documentElement.lang || "es";
  const t = (es, ...o) => { const i = ["en", "fr", "de", "pt"].indexOf(lang()); return (i >= 0 && o[i]) || es; };
  const txt = () => ({
    h: t("Antes de pagar", "Before you pay", "Avant de payer", "Vor der Zahlung", "Antes de pagar"),
    l: t(
      'He leído y acepto los <a href="terminos.html" target="_blank" rel="noopener">Términos y condiciones generales</a>, incluidas las <a href="terminos.html#desistimiento" target="_blank" rel="noopener">condiciones de desistimiento</a>.',
      'I have read and accept the <a href="terminos.html" target="_blank" rel="noopener">General Terms and Conditions</a>, including the <a href="terminos.html#desistimiento" target="_blank" rel="noopener">withdrawal conditions</a>.',
      'J’ai lu et j’accepte les <a href="terminos.html" target="_blank" rel="noopener">Conditions générales</a>, y compris les <a href="terminos.html#desistimiento" target="_blank" rel="noopener">conditions de rétractation</a>.',
      'Ich habe die <a href="terminos.html" target="_blank" rel="noopener">Allgemeinen Geschäftsbedingungen</a> einschließlich der <a href="terminos.html#desistimiento" target="_blank" rel="noopener">Widerrufsbedingungen</a> gelesen und akzeptiere sie.',
      'Li e aceito os <a href="terminos.html" target="_blank" rel="noopener">Termos e condições gerais</a>, incluindo as <a href="terminos.html#desistimiento" target="_blank" rel="noopener">condições de desistência</a>.'),
    go: t("CONTINUAR AL PAGO →", "CONTINUE TO PAYMENT →", "CONTINUER VERS LE PAIEMENT →", "WEITER ZUR ZAHLUNG →", "CONTINUAR PARA O PAGAMENTO →"),
    x: t("Cerrar", "Close", "Fermer", "Schließen", "Fechar"),
    no: t("Pago cancelado.", "Payment cancelled.", "Paiement annulé.", "Zahlung abgebrochen.", "Pagamento cancelado."),
  });
  const css = document.createElement("style");
  css.textContent = `#ffConsent{border:0;padding:0;border-radius:28px;max-width:min(520px,calc(100vw - 24px));width:100%;background:#fff;color:#0B1440;box-shadow:0 30px 80px rgb(11 20 64 / .3);font-family:inherit}
#ffConsent::backdrop{background:rgb(11 20 64 / .45);backdrop-filter:blur(2px)}
#ffConsent .in{padding:clamp(20px,4vw,30px);display:flex;flex-direction:column;gap:18px}
#ffConsent .hd{display:flex;align-items:center;gap:12px}#ffConsent h2{font-size:clamp(22px,4vw,26px);margin:0;letter-spacing:-.02em}
#ffConsent .x{margin-left:auto;width:40px;height:40px;border-radius:50%;border:1px solid #dedaf5;background:#fff;font-size:22px;cursor:pointer;color:#0B1440;flex:none}
#ffConsent label{display:flex;gap:12px;align-items:flex-start;font-size:16px;line-height:1.5;cursor:pointer;padding:16px;border:1.5px solid #dedaf5;border-radius:18px}
#ffConsent label:has(input:checked){border-color:#D45BF0;background:#FBF8FF}
#ffConsent input{width:22px;height:22px;margin:1px 0 0;accent-color:#D45BF0;flex:none}
#ffConsent a{color:#6b4fd8;font-weight:700}
#ffConsent .go{min-height:56px;border:0;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);color:#fff;font:inherit;font-weight:800;font-size:16px;letter-spacing:.02em;cursor:pointer}
#ffConsent .go[disabled]{opacity:.45;cursor:default}`;
  document.head.appendChild(css);

  let dlg = null;
  function ask() {
    return new Promise((done) => {
      const TXT = txt();
      if (dlg && dlg.dataset.lang !== lang()) { dlg.remove(); dlg = null; }
      if (!dlg) {
        dlg = document.createElement("dialog");
        dlg.id = "ffConsent";
        dlg.dataset.lang = lang();
        dlg.setAttribute("aria-labelledby", "ffConsentT");
        dlg.innerHTML = `<div class="in"><div class="hd"><h2 id="ffConsentT">${TXT.h}</h2><button type="button" class="x" aria-label="${TXT.x}">×</button></div>
<label><input type="checkbox" id="ffConsentC"><span>${TXT.l}</span></label>
<button type="button" class="go" disabled>${TXT.go}</button></div>`;
        document.body.appendChild(dlg);
        const c = dlg.querySelector("#ffConsentC"), go = dlg.querySelector(".go");
        c.onchange = () => { go.disabled = !c.checked; };
      }
      const c = dlg.querySelector("#ffConsentC"), go = dlg.querySelector(".go");
      c.checked = false; go.disabled = true;
      let ok = false;
      go.onclick = () => { ok = true; dlg.close(); };
      dlg.querySelector(".x").onclick = () => dlg.close();
      dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
      dlg.onclose = () => done(ok);
      dlg.showModal();
    });
  }

  const orig = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    try {
      const url = typeof input === "string" ? input : input && input.url;
      if (url && /\/functions\/v1\/billing(\?|$)/.test(url) && init && typeof init.body === "string") {
        const body = JSON.parse(init.body);
        if ((body.action === "checkout" || body.action === "credits") && !body.consent) {
          if (!(await ask())) return new Response(JSON.stringify({ error: txt().no, code: "consent" }), { status: 400, headers: { "Content-Type": "application/json" } });
          init = { ...init, body: JSON.stringify({ ...body, consent: VERSION }) };
        }
      }
    } catch { /* cuerpo no JSON: se deja igual */ }
    return orig(input, init);
  };
  window.FFConsent = { ask, VERSION };
})();
