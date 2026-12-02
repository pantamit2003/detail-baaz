const $ = id => document.getElementById(id);
const C = window.CONFIG;
const waReady = /^\d{8,15}$/.test(C.WHATSAPP);
const wa = t => "https://wa.me/" + C.WHATSAPP + (t ? "?text=" + encodeURIComponent(t) : "");
const fab = $("fab");
const FAB_MSG = "Hello Detail Baaz, I'm interested in doorstep car detailing.\n\nCar (make and model): \nPackage (Golf Interior / Exterior / Both): \nLocation: \nPreferred date: ";
if (fab && waReady) { fab.href = wa(FAB_MSG); fab.target = "_blank"; fab.rel = "noopener noreferrer"; }
document.querySelectorAll("[data-phone]").forEach(el => {
  var a = document.createElement("a"); a.href = "tel:+" + C.WHATSAPP; a.textContent = C.PHONE_DISPLAY;
  el.textContent = ""; el.appendChild(a);
});
document.querySelectorAll("[data-email]").forEach(el => {
  var a = document.createElement("a"); a.href = "mailto:" + C.EMAIL; a.textContent = C.EMAIL;
  el.textContent = ""; el.appendChild(a);
});
document.querySelectorAll("[data-address]").forEach(el => {
  if (!C.ADDRESS) { (el.closest(".contact-item") || el).classList.add("hidden"); }
  else { el.textContent = C.ADDRESS; }
});
document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
const mb = $("menu"), mn = $("mnav");
if (mb) mb.addEventListener("click", () => {
  const o = mn.classList.toggle("open");
  mb.setAttribute("aria-expanded", o);
  mb.setAttribute("aria-label", o ? "Close menu" : "Open menu");
});
const bf = $("bf");
if (bf) {
  const pre = new URLSearchParams(location.search).get("pkg");
  if (pre) [...$("pk").options].forEach(o => { if (o.value === pre) $("pk").value = pre; });
  $("pd").min = new Date().toISOString().slice(0, 10);
  bf.addEventListener("submit", e => {
    e.preventDefault();
    const st = $("fs");
    if (!bf.reportValidity()) return;
    if (!waReady) { st.textContent = "WhatsApp booking abhi available nahi hai. Owner ko number add karna hai."; return; }
    const d = new FormData(bf);
    const msg = ["Hello Detail Baaz, I'd like to request a car detailing booking.",
      "Name: " + d.get("name"), "Phone: " + d.get("phone"), "Car: " + d.get("car"),
      "Package: " + d.get("package"), "Location: " + d.get("location"),
      "Preferred date: " + d.get("date"), "Message: " + (d.get("message") || "-")].join("\n");
    const w = window.open(wa(msg), "_blank", "noopener,noreferrer");
    st.textContent = w ? "WhatsApp khul gaya. Wahan message send kar do." : "Pop-up allow karo taaki WhatsApp khul sake.";
  });
}
(async () => {
  const grids = document.querySelectorAll("[data-videos]");
  if (!grids.length || !window.supabase || C.SUPABASE_URL.startsWith("PASTE")) return;
  try {
    const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
    const { data, error } = await sb.from("videos").select("title,path").order("created_at", { ascending: false }).limit(24);
    if (error || !data || !data.length) return;
    grids.forEach(g => {
      g.textContent = "";
      data.slice(0, +g.dataset.videos || 24).forEach(v => {
        const c = document.createElement("article"); c.className = "video-card";
        const vd = document.createElement("video");
        vd.src = sb.storage.from("videos").getPublicUrl(v.path).data.publicUrl;
        vd.controls = true; vd.preload = "none"; vd.playsInline = true;
        const t = document.createElement("p"); t.textContent = v.title || "Detail Baaz";
        c.append(vd, t); g.appendChild(c);
      });
    });
  } catch (e) { /* empty state rehne do */ }
})();

/* 3D hero: load only on wide screens with WebGL, no reduced motion and no data-saver */
(function () {
  var h = document.getElementById("hero"); if (!h) return;
  var ok = window.matchMedia("(min-width:800px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !(navigator.connection && navigator.connection.saveData);
  if (!ok) return;
  try { var c = document.createElement("canvas"); if (!(c.getContext("webgl") || c.getContext("experimental-webgl"))) return; } catch (e) { return; }
  function load(src, cb) { var s = document.createElement("script"); s.src = src; s.onload = cb; document.head.appendChild(s); }
  function go() { load("js/vendor/three.min.js", function () { load("js/hero3d.js"); }); }
  if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 800);
})();
