const $ = id => document.getElementById(id);
const C = window.CONFIG;
const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
async function show() {
  const { data: { session } } = await sb.auth.getSession();
  $("lf").classList.toggle("hidden", !!session);
  $("panel").classList.toggle("hidden", !session);
  if (session) load();
}
$("lf").addEventListener("submit", async e => {
  e.preventDefault();
  const { error } = await sb.auth.signInWithPassword({ email: $("em").value, password: $("pw").value });
  $("lm").textContent = error ? "Email ya password galat hai." : "";
  if (!error) { $("pw").value = ""; show(); }
});
$("lo").onclick = async () => { await sb.auth.signOut(); show(); };
async function load() {
  const { data } = await sb.from("videos").select("id,title,path").order("created_at", { ascending: false });
  const box = $("list"); box.textContent = "";
  (data || []).forEach(v => {
    const r = document.createElement("div"); r.className = "arow";
    const s = document.createElement("span"); s.textContent = v.title || v.path;
    const b = document.createElement("button"); b.className = "sm"; b.textContent = "Delete";
    b.onclick = async () => {
      if (!confirm("Ye video delete karein?")) return;
      await sb.storage.from("videos").remove([v.path]);
      await sb.from("videos").delete().eq("id", v.id);
      load();
    };
    r.append(s, b); box.appendChild(r);
  });
}
$("up").onclick = async () => {
  const f = $("vf").files[0], m = $("um");
  if (!f) { m.textContent = "Pehle video chuno."; return; }
  if (f.size > 50 * 1024 * 1024) { m.textContent = "Video 50 MB se chhota rakho."; return; }
  m.textContent = "Uploading...";
  const path = Date.now() + "-" + f.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const up = await sb.storage.from("videos").upload(path, f, { contentType: f.type });
  if (up.error) { m.textContent = "Upload fail ho gaya."; return; }
  const ins = await sb.from("videos").insert({ title: $("vt").value.slice(0, 80), path });
  m.textContent = ins.error ? "Save fail ho gaya." : "Ho gaya!";
  $("vf").value = ""; $("vt").value = ""; load();
};
show();
