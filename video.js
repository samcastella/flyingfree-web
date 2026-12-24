// FlyingFree · botón «Ver vídeo» y reproductor en ventana. En la home se abre solo la primera vez (sin sonido).
(function () {
const I = window.FFI18N || { lang: "es" };
const k = Math.max(0, ["es", "en", "fr", "de", "pt"].indexOf(I.lang));
const T = {
  btn: ["Ver vídeo", "Watch video", "Voir la vidéo", "Video ansehen", "Ver vídeo"][k],
  snd: ["Activar sonido", "Turn sound on", "Activer le son", "Ton an", "Ativar som"][k],
  close: ["Cerrar", "Close", "Fermer", "Schließen", "Fechar"][k],
};
const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="url(#ffvg)"/><path d="M10 8.2v7.6l6-3.8z" fill="#fff"/><defs><linearGradient id="ffvg" x1="0" x2="1"><stop offset="0" stop-color="#FF7B6B"/><stop offset=".5" stop-color="#D45BF0"/><stop offset="1" stop-color="#4FA8FF"/></linearGradient></defs></svg>';
const css = document.createElement("style");
css.textContent = `.ffv-btn{display:inline-flex;align-items:center;gap:10px;text-decoration:none;cursor:pointer;font:inherit;font-weight:700;font-size:18px;color:#0B1440;background:#fff;border:1.5px solid #dedaf5;padding:17px 30px;border-radius:999px;box-shadow:0 8px 22px rgba(60,40,140,.08)}
.ffv-btn:hover{border-color:#D45BF0}
.ffv-dlg{position:fixed;inset:0;z-index:200;background:rgba(11,20,64,.82);display:grid;place-items:center;padding:20px}
.ffv-wrap{position:relative;width:min(1100px,100%)}.ffv-box{position:relative;width:100%;aspect-ratio:16/9;border-radius:22px;overflow:hidden;background:#000;box-shadow:0 30px 80px rgba(0,0,0,.4)}
.ffv-box video{width:100%;height:100%;display:block}
.ffv-x{position:absolute;top:-52px;right:0;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#0B1440;font-size:22px;cursor:pointer}
.ffv-snd{display:inline-flex;align-items:center;gap:10px;position:absolute;left:50%;top:18px;font-family:"Plus Jakarta Sans",system-ui,sans-serif!important;transform:translateX(-50%);border:0;cursor:pointer;font:inherit;font-weight:800;font-size:16px;color:#fff;padding:12px 22px;border-radius:999px;background:linear-gradient(90deg,#FF7B6B,#D45BF0,#4FA8FF);box-shadow:0 10px 26px rgba(0,0,0,.3)}
@media(max-width:640px){.ffv-btn{padding:14px 22px;font-size:16px}.ffv-x{top:-50px}}`;
document.head.appendChild(css);
function open(muted) {
  if (document.querySelector(".ffv-dlg")) return;
  const d = document.createElement("div");
  d.className = "ffv-dlg"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
  d.innerHTML = `<div class="ffv-wrap"><button class="ffv-x" aria-label="${T.close}">✕</button><div class="ffv-box"><video src="flyingfree-video.mp4" poster="flyingfree-video.jpg" controls playsinline preload="auto"></video>${muted ? `<button class="ffv-snd"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg><span>${T.snd}</span></button>` : ""}</div></div>`;
  document.body.appendChild(d);
  const v = d.querySelector("video"), s = d.querySelector(".ffv-snd");
  v.muted = !!muted;
  const p = v.play(); if (p && p.catch) p.catch(() => {});
  const shut = () => { v.pause(); d.remove(); document.removeEventListener("keydown", esc); };
  const esc = (e) => { if (e.key === "Escape") shut(); };
  document.addEventListener("keydown", esc);
  d.querySelector(".ffv-x").onclick = shut;
  d.onclick = (e) => { if (e.target === d) shut(); };
  if (s) s.onclick = () => { v.muted = false; v.currentTime = 0; v.play(); s.remove(); };
  v.addEventListener("volumechange", () => { if (!v.muted && s && s.isConnected) s.remove(); });
  v.addEventListener("ended", shut);
}
function btn() {
  const b = document.createElement("button");
  b.type = "button"; b.className = "ffv-btn"; b.innerHTML = PLAY + T.btn; b.onclick = () => open(false);
  return b;
}
const hero = document.getElementById("ffHeroCta");
if (hero) {
  hero.insertAdjacentElement("afterend", btn());
  let seen = false; try { seen = localStorage.getItem("ff.vid") === "1"; localStorage.setItem("ff.vid", "1"); } catch (e) {}
  if (!seen) setTimeout(() => open(true), 900);
}
const ph = document.querySelector(".hero p.muted");
if (!hero && ph) { const w = document.createElement("div"); w.style.marginTop = "4px"; w.appendChild(btn()); ph.insertAdjacentElement("afterend", w); }
window.FFVideo = open;
})();
