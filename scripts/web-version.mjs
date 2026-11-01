// Generated from @codelabs/web-version (codelabs-core). Do not edit: vendor it again.

// src/cli.ts
import { realpathSync, writeFileSync as writeFileSync2 } from "node:fs";
import { fileURLToPath } from "node:url";

// src/build.ts
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

// src/index.ts
function formatWebVersion(date, commit) {
  return `${date} (${commit})`;
}
function versionWord(locale = "es") {
  const words = {
    es: "Versi\xF3n",
    en: "Version",
    fr: "Version",
    de: "Version",
    it: "Versione",
    pt: "Vers\xE3o",
    ca: "Versi\xF3"
  };
  return words[locale.slice(0, 2).toLowerCase()] ?? "Version";
}
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function webVersionMetaTag(version) {
  return `<meta name="version" content="${escapeHtml(version)}">`;
}
var WEB_VERSION_STYLE = "font-size:11px;line-height:1.4;opacity:.6;text-align:center;";
function webVersionHtml(version, locale = "es") {
  return `<p data-web-version style="${WEB_VERSION_STYLE}">${escapeHtml(versionWord(locale))} ${escapeHtml(version)}</p>`;
}
function webVersionHealth(version) {
  const match = /\(([^)]+)\)\s*$/.exec(version);
  return { version, commit: match?.[1] ?? "dev" };
}

// src/build.ts
var PLACEHOLDER_COMMITS = /* @__PURE__ */ new Set(["", "unknown", "dev", "undefined", "null"]);
var COMMIT_VARIABLES = ["GIT_SHA", "SOURCE_COMMIT", "COMMIT_SHA"];
function askGit() {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
  } catch {
    return void 0;
  }
}
function madridDate(now) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}.${get("month")}.${get("day")}`;
}
function resolveWebVersion(options = {}) {
  const env = options.env ?? process.env;
  const fromEnv = COMMIT_VARIABLES.map((name) => env[name]?.trim() ?? "").find(
    (value) => !PLACEHOLDER_COMMITS.has(value.toLowerCase())
  );
  const full = fromEnv ?? (options.gitCommit ?? askGit)() ?? "dev";
  const commit = full === "dev" ? full : full.slice(0, 7);
  const date = madridDate(options.now ?? /* @__PURE__ */ new Date());
  return { date, commit, version: formatWebVersion(date, commit) };
}
function stampHtml(html, version) {
  const tag = webVersionMetaTag(version);
  const existing = /<meta\s+name=["']version["'][^>]*>/i;
  if (existing.test(html)) return html.replace(existing, tag);
  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${tag}
</head>`);
  throw new Error("web-version: document without </head>");
}
function stampFiles(files, version) {
  for (const file of files) writeFileSync(file, stampHtml(readFileSync(file, "utf8"), version));
}
function versionJson(webVersion) {
  return `${JSON.stringify({ version: webVersion.version, commit: webVersion.commit })}
`;
}
function viteWebVersion(options = {}) {
  const webVersion = resolveWebVersion(options);
  return {
    name: "codelabs-web-version",
    config: () => ({
      define: { "import.meta.env.VITE_WEB_VERSION": JSON.stringify(webVersion.version) }
    }),
    transformIndexHtml: (html) => stampHtml(html, webVersion.version),
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "version.json", source: versionJson(webVersion) });
    }
  };
}
function withWebVersion(nextConfig, options = {}) {
  const { version } = resolveWebVersion(options);
  return { ...nextConfig, env: { ...nextConfig.env, NEXT_PUBLIC_WEB_VERSION: version } };
}

// src/cli.ts
function main(args) {
  const webVersion = resolveWebVersion();
  const [command, ...rest] = args;
  if (!command) {
    console.log(webVersion.version);
  } else if (command === "stamp" && rest.length > 0) {
    stampFiles(rest, webVersion.version);
  } else if (command === "json" && rest.length === 1) {
    writeFileSync2(rest[0], versionJson(webVersion));
  } else {
    console.error("usage: web-version [stamp <file.html>... | json <out.json>]");
    process.exitCode = 2;
  }
}
function isDirectRun(invoked, moduleUrl) {
  if (!invoked) return false;
  try {
    return realpathSync(invoked) === realpathSync(fileURLToPath(moduleUrl));
  } catch {
    return false;
  }
}
if (isDirectRun(process.argv[1], import.meta.url)) main(process.argv.slice(2));
export {
  WEB_VERSION_STYLE,
  escapeHtml,
  formatWebVersion,
  isDirectRun,
  madridDate,
  main,
  resolveWebVersion,
  stampFiles,
  stampHtml,
  versionJson,
  versionWord,
  viteWebVersion,
  webVersionHealth,
  webVersionHtml,
  webVersionMetaTag,
  withWebVersion
};
