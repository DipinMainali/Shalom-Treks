import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// Pure JavaScript Tailwind CSS v4 compiler without native binary dependencies
const twNode = require(
  path.resolve("node_modules/@tailwindcss/node/dist/index.js"),
);

function getAllFiles(dir, exts = [".ts", ".tsx", ".json", ".html"]) {
  let files = [];
  if (!fs.existsSync(dir)) return files;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name !== "node_modules" &&
        entry.name !== ".next" &&
        entry.name !== ".git"
      ) {
        files = files.concat(getAllFiles(fullPath, exts));
      }
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  return files;
}

function extractCandidates(files) {
  const candidateSet = new Set();
  const tokenRegex = /([a-zA-Z0-9_\-\/\[\]\:\%#\.\(\)]+)/g;
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    const matches = content.match(tokenRegex) || [];
    for (const match of matches) {
      if (match.length > 1 && match.length < 90) {
        candidateSet.add(match);
      }
    }
  }
  // Common essential animation and layout utilities
  const baseClasses = [
    "flex",
    "grid",
    "hidden",
    "block",
    "inline-flex",
    "inline-block",
    "relative",
    "absolute",
    "fixed",
    "sticky",
    "w-full",
    "h-full",
    "min-h-screen",
    "max-w-7xl",
    "mx-auto",
    "px-4",
    "px-6",
    "py-3",
    "py-6",
    "py-12",
    "py-20",
    "py-28",
    "gap-2",
    "gap-4",
    "gap-6",
    "gap-8",
    "gap-12",
    "rounded-xl",
    "rounded-2xl",
    "rounded-3xl",
    "rounded-full",
    "border",
    "border-border",
    "border-white/10",
    "bg-background",
    "bg-white",
    "bg-black",
    "text-foreground",
    "text-white",
    "text-muted-foreground",
    "shadow-sm",
    "shadow-md",
    "shadow-xl",
    "shadow-2xl",
    "backdrop-blur-xs",
    "backdrop-blur-md",
    "backdrop-blur-xl",
    "transition-all",
    "duration-200",
    "duration-300",
    "duration-500",
    "hover:scale-[1.02]",
    "hover:shadow-xl",
    "tabular-nums",
    "border-dashed",
    "line-clamp-2",
    "line-clamp-3",
    "scroll-mt-28",
    "rtl:space-x-reverse",
    "rtl:rotate-180",
    "rtl:-scale-x-100",
  ];
  baseClasses.forEach((c) => candidateSet.add(c));
  return Array.from(candidateSet);
}

async function build() {
  const srcFiles = getAllFiles(path.resolve("src"));
  const msgFiles = getAllFiles(path.resolve("messages"));
  const allFiles = srcFiles.concat(msgFiles);

  const candidates = extractCandidates(allFiles);

  const cssTemplate = `@import "tailwindcss";

:root {
    --navy: #0b1628;
    --deep-ocean: #142640;
    --mountain-blue: #24476b;
    --glacier: #4fc3e0;
    --cloud-white: #f5f7fa;
    --ice-blue: #dce5ef;
    --white-surface: #ffffff;
    --primary-text: #172437;
    --secondary-text: #64748b;
    --border-color: #dce3ec;
    --background: var(--cloud-white);
    --foreground: var(--primary-text);
    --primary: var(--navy);
  --primary-foreground: #ffffff;
    --muted: var(--ice-blue);
    --border: var(--border-color);
}

@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-muted: var(--muted);
    --color-border: var(--border);
    --color-navy: var(--navy);
    --color-deep-ocean: var(--deep-ocean);
    --color-mountain-blue: var(--mountain-blue);
    --color-glacier: var(--glacier);
    --color-cloud-white: var(--cloud-white);
    --color-ice-blue: var(--ice-blue);
    --color-surface: var(--white-surface);
    --color-secondary-text: var(--secondary-text);
}

body {
  min-height: 100vh;
  background: var(--background);
  color: var(--foreground);
    font-family: "Avenir Next", Avenir, "Segoe UI", "Noto Sans Hebrew", sans-serif;
}
`;

  const compiler = await twNode.compile(cssTemplate, {
    base: path.resolve("."),
    onDependency: () => {},
  });

  const compiled = compiler.build(candidates);
  const outPath = path.resolve("src/app/compiled-tailwind.css");
  fs.writeFileSync(outPath, compiled);
  console.log(
    `[build-css] Compiled Tailwind CSS: ${(compiled.length / 1024).toFixed(1)} KB from ${allFiles.length} files.`,
  );
}

build().catch((err) => {
  console.error("[build-css] Error:", err);
  process.exit(1);
});
