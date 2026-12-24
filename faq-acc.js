// FlyingFree · portada: desplegables con flecha en las preguntas frecuentes y en «¿Por qué pagar…?» (todos recogidos menos el primero)
(function () {
function run() {
  var st = document.createElement("style");
  st.textContent = "#faq summary{display:flex;justify-content:space-between;align-items:center;gap:16px}#faq summary::-webkit-details-marker{display:none}" +
    "#faq summary::after,.ffacc h3::after{content:\"\";flex:none;width:10px;height:10px;margin:0 4px 4px 0;border-right:2.5px solid #0B1440;border-bottom:2.5px solid #0B1440;transform:rotate(45deg);transition:transform .2s}" +
    "#faq details[open] summary::after,.ffacc.open h3::after{transform:rotate(-135deg);margin:4px 4px 0 0}" +
    ".ffacc{cursor:pointer}.ffacc h3{display:flex;justify-content:space-between;align-items:center;gap:16px}.ffacc:not(.open) p{display:none}.ffacc:focus-visible{outline:2px solid #D45BF0;outline-offset:3px}";
  document.head.appendChild(st);
  var h2 = Array.prototype.find.call(document.querySelectorAll("h2"), function (e) { return /4[,.]99/.test(e.textContent) && /\?/.test(e.textContent); });
  var sec = document.getElementById("porque") || (h2 && h2.closest("section")); if (!sec) return;
  sec.querySelectorAll("h3").forEach(function (h, i) {
    var card = h.parentElement; if (!card || !card.querySelector("p")) return;
    card.classList.add("ffacc"); if (i === 0) card.classList.add("open");
    card.setAttribute("role", "button"); card.tabIndex = 0; card.setAttribute("aria-expanded", i === 0 ? "true" : "false");
    var toggle = function () { var o = card.classList.toggle("open"); card.setAttribute("aria-expanded", o ? "true" : "false"); };
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
