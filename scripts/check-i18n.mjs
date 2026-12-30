/**
 * Fail if FR, EN or AR is missing a translation key used in the app,
 * if EN or AR diverges from the French dictionary, or if a value looks
 * like a raw translation key.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const locales = ["fr", "en", "ar"];

function flatten(value, prefix = "") {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key));
  }
  return [[prefix, value]];
}

function load(locale) {
  return Object.fromEntries(flatten(JSON.parse(readFileSync(path.join(root, "messages", `${locale}.json`), "utf8"))));
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (/\.(ts|tsx)$/.test(entry)) files.push(full);
  }
  return files;
}

function add(used, namespace, key, file) {
  if (!namespace || !key) return;
  used.push({ id: `${namespace}.${key}`, file: path.relative(root, file) });
}

function collectUsedKeys() {
  const used = [];
  const files = walk(path.join(root, "src"));

  for (const file of files) {
    const source = readFileSync(file, "utf8");
    const translators = new Map();

    for (const match of source.matchAll(/\b(?:const|let)\s+(\w+)\s*=\s*(?:await\s+)?useTranslations\(\s*["']([^"']+)["']\s*\)/g)) {
      translators.set(match[1], match[2]);
    }
    for (const match of source.matchAll(/\b(?:const|let)\s+(\w+)\s*=\s*await\s+getTranslations\(\s*["']([^"']+)["']\s*\)/g)) {
      translators.set(match[1], match[2]);
    }
    for (const match of source.matchAll(/\b(?:const|let)\s+(\w+)\s*=\s*await\s+getTranslations\(\s*\{[^}]*namespace:\s*["']([^"']+)["'][^}]*\}\s*\)/g)) {
      translators.set(match[1], match[2]);
    }
    for (const match of source.matchAll(/\b(?:const|let)\s+(\w+)\s*=\s*await\s+getTranslations\(\s*\{[^}]*namespace:\s*(\w+)[^}]*\}\s*\)/g)) {
      const nsLiteral = source.match(new RegExp(`namespace=["']([^"']+)["']`));
      if (nsLiteral) translators.set(match[1], nsLiteral[1]);
    }

    for (const [name, namespace] of translators) {
      const call = new RegExp(`\\b${name}\\(\\s*["'\`]([A-Za-z][A-Za-z0-9_.]*)["'\`]\\s*\\)`, "g");
      for (const match of source.matchAll(call)) add(used, namespace, match[1], file);
    }

    const fileNamespace =
      [...translators.values()][0] ||
      source.match(/namespace=["']([^"']+)["']/)?.[1] ||
      source.match(/namespace:\s*["']([^"']+)["']/)?.[1];

    for (const match of source.matchAll(/\b(?:titleKey|bodyKey):\s*["']([A-Za-z][A-Za-z0-9_]*)["']/g)) {
      add(used, fileNamespace, match[1], file);
    }

    for (const match of source.matchAll(/const\s+\w*KEY\w*\s*(?::[^=]+)?=\s*\{([\s\S]*?)\n\};/g)) {
      const namespace = translators.get("tQuote") || translators.get("t") || fileNamespace;
      for (const value of match[1].matchAll(/:\s*["']([A-Za-z][A-Za-z0-9_]*)["']/g)) {
        add(used, namespace, value[1], file);
      }
    }

    if (source.includes("`${key}Title`") || source.includes("`${key}Body`") || source.includes("`${key}Anchor`")) {
      const block = source.match(/const solutions = \[([\s\S]*?)\] as const/);
      for (const match of block?.[1].matchAll(/key:\s*"([^"]+)"/g) ?? []) {
        add(used, "home", `${match[1]}Title`, file);
        add(used, "home", `${match[1]}Body`, file);
        add(used, "home", `${match[1]}Anchor`, file);
      }
    }

    if (source.includes("`step${step}Title`")) {
      for (const step of ["1", "2", "3", "4", "5", "6"]) {
        add(used, "home", `step${step}Title`, file);
        add(used, "home", `step${step}Body`, file);
      }
    }

    if (source.includes("`${key}Desc`")) {
      const block = source.match(/const CITY_KEYS = \[([^\]]+)\]/);
      for (const match of block?.[1].matchAll(/"([^"]+)"/g) ?? []) {
        add(used, "ContactPage", match[1], file);
        add(used, "ContactPage", `${match[1]}Desc`, file);
      }
    }

    if (source.includes("`${shot.key}.alt`")) {
      const block = source.match(/const realisationShots = \[([\s\S]*?)\] as const/);
      for (const match of block?.[1].matchAll(/key:\s*"([^"]+)"/g) ?? []) {
        add(used, "portfolio", `${match[1]}.alt`, file);
        add(used, "portfolio", `${match[1]}.title`, file);
        add(used, "portfolio", `${match[1]}.description`, file);
      }
    }

    if (source.includes("ti(shot.key)")) {
      const block = source.match(/const diffuserShots = \[([\s\S]*?)\] as const/);
      for (const match of block?.[1].matchAll(/key:\s*"([^"]+)"/g) ?? []) {
        add(used, "images", match[1], file);
      }
    }

    for (const match of source.matchAll(/\(\[([^\]]+)\] as const\)\.map\(\(key\)/g)) {
      const namespace = translators.get("t") || fileNamespace;
      for (const key of match[1].matchAll(/"([^"]+)"/g)) add(used, namespace, key[1], file);
    }
  }

  return used;
}

const dictionaries = Object.fromEntries(locales.map((locale) => [locale, load(locale)]));
const failures = [];
const rawKey = /^[A-Za-z][A-Za-z0-9]*(\.[A-Za-z][A-Za-z0-9]*)+$/;
const fr = dictionaries.fr;

for (const locale of ["en", "ar"]) {
  const messages = dictionaries[locale];
  for (const key of Object.keys(fr)) {
    if (!(key in messages)) failures.push(`${locale} is missing ${key}`);
    else if (typeof messages[key] !== "string" || messages[key].trim() === "") {
      failures.push(`${locale}.${key} is empty`);
    } else if (rawKey.test(messages[key]) || messages[key] === key) {
      failures.push(`${locale}.${key} looks like a raw key: ${messages[key]}`);
    }
  }
  for (const key of Object.keys(messages)) {
    if (!(key in fr)) failures.push(`${locale} has extra key ${key}`);
  }
}

const used = collectUsedKeys();
const seen = new Set();
for (const item of used) {
  if (seen.has(item.id)) continue;
  seen.add(item.id);
  for (const locale of locales) {
    const value = dictionaries[locale][item.id];
    if (typeof value !== "string" || value.trim() === "") {
      failures.push(`${locale} is missing key used in ${item.file}: ${item.id}`);
    }
  }
}

if ([...seen].some((key) => key.endsWith(".vrf") || key === "footer.vrf")) {
  for (const locale of locales) {
    const value = dictionaries[locale]["footer.vrf"] ?? "";
    if (/\bVRV\b/i.test(value)) failures.push(`${locale}.footer.vrf must use VRF wording, found: ${value}`);
  }
}

if (failures.length) {
  console.error(`i18n check failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`i18n check passed: ${Object.keys(fr).length} keys in fr, en and ar; ${seen.size} keys referenced in code`);
