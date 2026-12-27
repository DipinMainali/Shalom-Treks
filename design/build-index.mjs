// Builds design/index.html: a Figma-like pan/zoom canvas of every exported frame.
// Usage: node design/build-index.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIRMAP = { "system": "system", "pages-desktop": "pages/desktop", "pages-mobile": "pages/mobile", "pages-rtl": "pages/rtl", "pages-rtl-mobile": "pages/rtl-mobile" };
const report = [];
for (const f of fs.readdirSync(path.join(ROOT, "exports")).filter((n) => n.endsWith(".png") && !n.startsWith("_"))) {
  const [dirKey, base] = f.replace(/\.png$/, "").split("--");
  if (!DIRMAP[dirKey] || !base) continue;
  if (!fs.existsSync(path.join(ROOT, DIRMAP[dirKey], base + ".html"))) continue;
  const meta = await sharp(path.join(ROOT, "exports", f)).metadata();
  report.push({ frame: `${DIRMAP[dirKey]}/${base}.html`, width: meta.width, height: meta.height, png: "exports/" + f.replace(/\.png$/, "") });
}

const SECTIONS = [
  { key: "system", title: "00 · Design System", match: (f) => f.startsWith("system/") },
  { key: "discover", title: "01 · Discover & Decide", match: (f) => /desktop\/D\d/.test(f) },
  { key: "trust", title: "02 · Trust & Safety", match: (f) => /desktop\/T\d/.test(f) },
  { key: "community", title: "03 · Community & Identity", match: (f) => /desktop\/C\d/.test(f) || /rtl\/R-C/.test(f) },
  { key: "book", title: "04 · Book & Prepare", match: (f) => /desktop\/B\d/.test(f) },
  { key: "ontrek", title: "05 · On-Trek & After", match: (f) => /desktop\/O\d/.test(f) },
  { key: "admin", title: "06 · Admin & Operations", match: (f) => /desktop\/A\d/.test(f) },
  { key: "mobile", title: "07 · Mobile (390)", match: (f) => f.includes("/mobile/") || f.includes("rtl-mobile/") },
  { key: "rtl", title: "08 · Hebrew RTL", match: (f) => /rtl\/R-(?!C)/.test(f) },
];

const SCALE = 0.25;
const GAP = 80;
let y = 200;
const frames = [];
const labels = [];
for (const s of SECTIONS) {
  const items = report.filter((r) => s.match(r.frame)).sort((a, b) => a.frame.localeCompare(b.frame, "en", { numeric: true }));
  if (!items.length) continue;
  labels.push({ title: s.title, x: 0, y: y - 110, count: items.length });
  let x = 0;
  let rowH = 0;
  for (const it of items) {
    const w = it.width * SCALE * (it.width < 500 ? 2 : 1);
    const h = Math.min(it.height, 16000) * SCALE * (it.width < 500 ? 2 : 1);
    if (x + w > 6400) { x = 0; y += rowH + GAP + 40; rowH = 0; }
    const png = it.png;
    frames.push({ ...it, x, y, w, h, png });
    x += w + GAP;
    rowH = Math.max(rowH, h);
  }
  y += rowH + GAP + 220;
}

const name = (f) => path.basename(f, ".html");
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Shalom Treks · Design v2 Canvas</title>
<style>
html,body{margin:0;height:100%;overflow:hidden;background:#1e1f22;font-family:"Plus Jakarta Sans",system-ui,sans-serif;color:#e8eaee}
#top{position:fixed;inset:0 0 auto 0;height:48px;background:#2c2d31;display:flex;align-items:center;gap:16px;padding:0 16px;z-index:10;border-bottom:1px solid #3a3b40;font-size:13px}
#top b{font-size:14px}#top .sp{flex:1}#top button{background:#3a3b40;color:#fff;border:0;border-radius:6px;padding:6px 10px;cursor:pointer}
#side{position:fixed;top:48px;bottom:0;left:0;width:240px;background:#2c2d31;overflow:auto;z-index:9;border-right:1px solid #3a3b40;font-size:12.5px}
#side h4{margin:14px 14px 6px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#9aa0aa}
#side a{display:block;padding:5px 14px;color:#d6d9df;text-decoration:none;cursor:pointer}#side a:hover{background:#3a3b40}
#vp{position:fixed;top:48px;left:240px;right:0;bottom:0;cursor:grab}
#world{position:absolute;transform-origin:0 0}
.frame{position:absolute;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.45)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.flabel{position:absolute;transform:translateY(-22px);font-size:13px;color:#b9bec7;white-space:nowrap}
.slabel{position:absolute;font:700 64px/1 Georgia,serif;color:#fff}
.slabel small{display:block;font:500 22px/1.6 system-ui;color:#8e95a0}
</style></head><body>
<div id="top"><b>Shalom Treks · Design System v2 "Summit Dawn"</b><span>${frames.length} frames · scroll to zoom · drag to pan · double-click a frame to open full size</span><span class="sp"></span><button id="fit">Fit all</button><button id="z100">Zoom 100%</button></div>
<div id="side">${SECTIONS.map((s) => {
  const fs_ = frames.filter((f) => s.match(f.frame));
  return fs_.length ? `<h4>${s.title}</h4>` + fs_.map((f) => `<a data-i="${frames.indexOf(f)}">${name(f.frame)}</a>`).join("") : "";
}).join("")}</div>
<div id="vp"><div id="world">
${labels.map((l) => `<div class="slabel" style="left:${l.x}px;top:${l.y}px">${l.title}<small>${l.count} frame(s)</small></div>`).join("\n")}
${frames.map((f) => `<div class="frame" data-src="${f.png}.png" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px"><div class="flabel">${name(f.frame)} · ${f.width}×${f.height}</div><img loading="lazy" src="${f.png}.png" alt="${name(f.frame)}"></div>`).join("\n")}
</div></div>
<script>
const vp=document.getElementById('vp'),w=document.getElementById('world');let s=.35,tx=60,ty=40;
const frames=${JSON.stringify(frames.map((f) => ({ x: f.x, y: f.y, w: f.w, h: f.h })))};
function apply(){w.style.transform='translate('+tx+'px,'+ty+'px) scale('+s+')'}
function fit(){const W=Math.max(...frames.map(f=>f.x+f.w)),H=Math.max(...frames.map(f=>f.y+f.h));s=Math.min(vp.clientWidth/(W+200),vp.clientHeight/(H+400));tx=40;ty=40;apply()}
vp.addEventListener('wheel',e=>{e.preventDefault();const r=vp.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,k=Math.exp(-e.deltaY*0.0015),ns=Math.min(4,Math.max(.03,s*k));tx=mx-(mx-tx)*ns/s;ty=my-(my-ty)*ns/s;s=ns;apply()},{passive:false});
let drag=null;vp.addEventListener('mousedown',e=>{drag=[e.clientX-tx,e.clientY-ty];vp.style.cursor='grabbing'});
addEventListener('mouseup',()=>{drag=null;vp.style.cursor='grab'});addEventListener('mousemove',e=>{if(drag){tx=e.clientX-drag[0];ty=e.clientY-drag[1];apply()}});
document.querySelectorAll('.frame').forEach(el=>el.addEventListener('dblclick',()=>open(el.dataset.src,'_blank')));
document.querySelectorAll('#side a').forEach(a=>a.addEventListener('click',()=>{const f=frames[+a.dataset.i];s=Math.min(1,vp.clientWidth/(f.w+120));tx=60-f.x*s;ty=60-f.y*s;apply()}));
document.getElementById('fit').onclick=fit;document.getElementById('z100').onclick=()=>{s=1;apply()};fit();
</script></body></html>`;
fs.writeFileSync(path.join(ROOT, "index.html"), html);
console.log(`index.html built with ${frames.length} frames`);
