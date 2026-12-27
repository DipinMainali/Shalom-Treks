// Render every artboard in /design to PNG using headless Chrome via the DevTools Protocol.
// Usage: node design/render.mjs [filter-substring]
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 10000 + ((process.pid * 37 + Math.floor(Math.random() * 997)) % 40000);
const filter = process.argv[2] || "";

const dirs = [
  ["system", 1440],
  ["pages/desktop", 1440],
  ["pages/mobile", 390],
  ["pages/rtl", 1440],
  ["pages/rtl-mobile", 390],
];

const jobs = [];
for (const [dir, width] of dirs) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs).filter((n) => n.endsWith(".html") && !n.startsWith("_"))) {
    const rel = `${dir}/${f}`;
    if (filter && !rel.includes(filter)) continue;
    jobs.push({ rel, file: path.join(abs, f), width, out: path.join(ROOT, "exports", `${dir.replace(/\//g, "-")}--${f.replace(/\.html$/, "")}.png`) });
  }
}
fs.mkdirSync(path.join(ROOT, "exports"), { recursive: true });

const userDir = path.join(ROOT, ".chrome-profile", String(PORT));
const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${userDir}`,
  "--hide-scrollbars", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getWsUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error("Chrome did not start");
}

const ws = new WebSocket(await getWsUrl());
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let seq = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending.set(id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id, method, params }));
});

await send("Page.enable");
await send("Runtime.enable");
const consoleErrors = [];
listeners.push((m) => {
  if (m.method === "Runtime.exceptionThrown") consoleErrors.push(m.params.exceptionDetails.text);
});

const report = [];
for (const job of jobs) {
  consoleErrors.length = 0;
  await send("Emulation.setDeviceMetricsOverride", { width: job.width, height: 900, deviceScaleFactor: 1, mobile: job.width < 500 });
  const loaded = new Promise((r) => { const l = (m) => { if (m.method === "Page.loadEventFired") { listeners.splice(listeners.indexOf(l), 1); r(); } }; listeners.push(l); });
  await send("Page.navigate", { url: pathToFileURL(job.file).href });
  await Promise.race([loaded, sleep(20000)]);
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(()=>true)", awaitPromise: true });
  // wait for images
  await send("Runtime.evaluate", { expression: "Promise.all([...document.images].map(i=>i.complete&&i.naturalWidth?1:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,25000)})))", awaitPromise: true });
  await sleep(400);
  const { result } = await send("Runtime.evaluate", {
    expression: "JSON.stringify({h: Math.ceil(Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)), broken: [...document.images].filter(i=>!i.naturalWidth).map(i=>i.getAttribute('src')).slice(0,10)})",
    returnByValue: true,
  });
  const info = JSON.parse(result.value);
  const height = Math.min(info.h, 16000);
  await send("Emulation.setDeviceMetricsOverride", { width: job.width, height, deviceScaleFactor: 1, mobile: job.width < 500 });
  await sleep(250);
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(job.out, Buffer.from(shot.data, "base64"));
  const row = { frame: job.rel, width: job.width, height, broken: info.broken, errors: [...consoleErrors] };
  report.push(row);
  console.log(`${row.broken.length || row.errors.length ? "WARN" : "OK  "} ${job.rel} ${job.width}x${height}${row.broken.length ? " broken=" + row.broken.join(",") : ""}${row.errors.length ? " errors=" + row.errors.join("|") : ""}`);
}
if (!filter) {
  fs.writeFileSync(path.join(ROOT, "exports", "_render-report.json"), JSON.stringify(report, null, 2));
}
ws.close();
chrome.kill();
try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
console.log(`Rendered ${report.length} frame(s).`);
