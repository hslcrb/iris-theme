import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const reference = path.join(root, "reference/21st");
const write = process.argv.includes("--write");
const digest = (value) => createHash("sha256").update(value).digest("hex");
const captures = readdirSync(path.join(reference, "originals"))
  .filter((name) => /^capture-batch-\d+\.json$/.test(name)).sort();
const packages = [];
const ids = new Set();
const supportingPath = path.join(reference, "supporting-sources.json");
const supporting = existsSync(supportingPath)
  ? JSON.parse(readFileSync(supportingPath, "utf8")).packages
  : {};

function safePath(value) {
  return /^[a-zA-Z0-9_./-]+$/.test(value) && !value.includes("..") && !value.startsWith("/");
}

function preserveFile(relative, content) {
  const absolute = path.join(root, relative);
  if (existsSync(absolute)) {
    if (readFileSync(absolute, "utf8") !== content) {
      throw new Error(`Original source differs from its captured bytes: ${relative}`);
    }
  } else if (write) {
    mkdirSync(path.dirname(absolute), { recursive: true });
    writeFileSync(absolute, content);
  } else {
    throw new Error(`Missing original source: ${relative}`);
  }
  return { path: relative, bytes: Buffer.byteLength(content), sha256: digest(content) };
}

for (const filename of captures) {
  const capturePath = `reference/21st/originals/${filename}`;
  const entries = JSON.parse(readFileSync(path.join(root, capturePath), "utf8"));
  for (const entry of entries) {
    if (!/^[a-z0-9-]+$/.test(entry.id) || ids.has(entry.id)) {
      throw new Error(`Unsafe or repeated component identifier: ${entry.id}`);
    }
    ids.add(entry.id);
    const opening = "// --- Component ---\n";
    const boundary = "\n\n// --- Demo ---\n";
    if (!entry.raw.startsWith(opening) || entry.raw.split(boundary).length !== 2) {
      throw new Error(`Unrecognized complete-copy format: ${entry.id}`);
    }
    const [component, demo] = entry.raw.slice(opening.length).split(boundary);
    if (entry.files && (entry.files["Component.tsx"] !== component || entry.files["Usage.tsx"] !== demo)) {
      throw new Error(`Separately copied files do not match the assembled payload: ${entry.id}`);
    }
    const imports = [...demo.matchAll(/from\s+["'](@\/components\/ui\/[^"']+)["']/g)]
      .map((match) => match[1]);
    const uniqueImports = [...new Set(imports)];
    const componentImport = entry.componentImport ?? (uniqueImports.length === 1 ? uniqueImports[0] : null);
    if (!componentImport || !/^@\/components\/ui\/[a-z0-9_./-]+$/i.test(componentImport)) {
      throw new Error(`The component's original module path needs an explicit mapping: ${entry.id}`);
    }
    const target = `${componentImport.slice(2)}.tsx`;
    const base = `reference/21st/packages/${entry.id}`;
    const support = supporting[entry.id] ?? {};
    const registries = (support.registries ?? []).map((registry) => {
      if (!safePath(registry.path)) throw new Error(`Unsafe registry path in ${entry.id}`);
      const bytes = readFileSync(path.join(root, registry.path));
      return { ...registry, bytes: bytes.length, sha256: digest(bytes), data: JSON.parse(bytes.toString("utf8")) };
    });
    const files = [
      { role: "component", target, ...preserveFile(`${base}/${target}`, component) },
      { role: "demo", target: "demo.tsx", ...preserveFile(`${base}/demo.tsx`, demo) },
    ];
    for (const file of entry.additionalFiles ?? []) {
      if (!safePath(file.path)) {
        throw new Error(`Unsafe supporting-file path in ${entry.id}`);
      }
      files.push({ role: "support", target: file.path, source: file.source, ...preserveFile(`${base}/${file.path}`, file.content) });
    }
    for (const file of support.files ?? []) {
      if (!safePath(file.path)) throw new Error(`Unsafe registry-file path in ${entry.id}`);
      const registry = registries.find((candidate) => candidate.path === file.registry);
      const original = registry?.data.files?.find((candidate) => candidate.path === file.path);
      if (!original || typeof original.content !== "string") {
        throw new Error(`The registry does not supply the requested file: ${entry.id}/${file.path}`);
      }
      files.push({
        role: "support",
        target: file.path,
        source: registry.source,
        registry: registry.path,
        registryPath: original.path,
        ...preserveFile(`${base}/${file.path}`, original.content),
      });
    }
    packages.push({
      id: entry.id,
      title: entry.title,
      source: entry.source,
      observedLicense: entry.license ?? support.licenseEvidence?.value ?? null,
      licenseEvidence: entry.license ? { value: entry.license, source: entry.source, method: "Observed 21st component page License section" } : support.licenseEvidence ?? null,
      saved: entry.saved === true,
      capture: capturePath,
      captureMethod: entry.captureMethod ?? "Copy all files",
      raw: { bytes: Buffer.byteLength(entry.raw), sha256: digest(entry.raw) },
      componentImport,
      observedDependencies: entry.dependencies ?? null,
      registry: entry.registry ?? null,
      acquisitionNote: support.acquisitionNote ?? null,
      supportingRegistries: registries.map(({ data, ...registry }) => ({ ...registry, declaredDependencies: data.dependencies ?? [] })),
      integration: { aliases: support.aliases ?? {}, npmAliases: support.npmAliases ?? {}, dependencyCompatibility: support.dependencyCompatibility ?? [], cssRegistries: support.cssRegistries ?? [], demoExport: support.demoExport ?? ["default"] },
      files,
    });
  }
}

const manifest = { version: 1, extraction: "Exact source blocks between the captured Component and Demo markers; the two separator newlines are packaging, not module source.", packages };
const serialized = `${JSON.stringify(manifest, null, 2)}\n`;
const manifestPath = path.join(reference, "manifest.json");
if (write) writeFileSync(manifestPath, serialized);
else if (!existsSync(manifestPath) || readFileSync(manifestPath, "utf8") !== serialized) {
  throw new Error("The imported-source inventory does not match the captured source files.");
}
console.log(`Verified ${packages.length} complete copied payloads and ${packages.reduce((sum, item) => sum + item.files.length, 0)} exact source files.`);
