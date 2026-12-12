import "./extract-21st-originals.mjs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";
import selectorParser from "postcss-selector-parser";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const generated = path.join(root, "components/twentyfirst/generated");
const requireFromProject = createRequire(path.join(root, "package.json"));
const inventory = JSON.parse(readFileSync(path.join(root, "reference/21st/manifest.json"), "utf8"));
const scope = ".twentyfirst-original.twentyfirst-original";
const ready = [];
const blocked = [];
const minimumHeights = {};
const outputFiles = new Map();
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const outputTarget = (target) => target.replace(/\.(tsx?|jsx?)$/, ".js");

function isNestedRule(rule) {
  for (let parent = rule.parent; parent; parent = parent.parent) {
    if (parent.type === "rule") return true;
    if (parent.type === "atrule" && /keyframes$/i.test(parent.name)) return true;
  }
  return false;
}

export function scopeStyles(css, prefix = scope) {
  const sheet = postcss.parse(css);
  // Host styles are unlayered. Removing layers only in this generated, scoped
  // sheet lets the original utilities win without overriding inline Motion styles.
  sheet.walkAtRules("layer", (rule) => {
    if (rule.nodes) rule.replaceWith(...rule.nodes);
    else rule.remove();
  });
  sheet.walkRules((rule) => {
    if (isNestedRule(rule)) return;
    rule.selector = selectorParser((selectors) => {
      selectors.each((selector) => {
        let replacedRoot = false;
        selector.each((node) => {
          if ((node.type === "tag" && ["html", "body"].includes(node.value)) ||
              (node.type === "pseudo" && [":root", ":host"].includes(node.value))) {
            const replacement = selectorParser().astSync(prefix).first.nodes.map((part) => part.clone());
            node.replaceWith(...replacement);
            replacedRoot = true;
          }
        });
        if (!replacedRoot) {
          const prefixNodes = selectorParser().astSync(`${prefix} `).first.nodes;
          for (const node of [...prefixNodes].reverse()) selector.prepend(node.clone());
        }
      });
    }).processSync(rule.selector);
  });
  return sheet.toString();
}

function cssObject(entries, selector) {
  const container = selector.startsWith("@")
    ? postcss.atRule({ name: selector.slice(1).split(/\s+/)[0], params: selector.slice(1).replace(/^\S+\s*/, "") })
    : postcss.rule({ selector });
  for (const [key, value] of Object.entries(entries)) {
    if (typeof value === "object" && value !== null) container.append(cssObject(value, key));
    else container.append(postcss.decl({ prop: key, value: String(value) }));
  }
  return container;
}

function registryStyles(item) {
  let result = "";
  const packageScope = `${scope}[data-original-id="${item.id}"]`;
  for (const registryPath of item.integration.cssRegistries) {
    const registry = JSON.parse(readFileSync(path.join(root, registryPath), "utf8"));
    const sheet = postcss.root();
    for (const [mode, variables] of Object.entries(registry.cssVars ?? {})) {
      const selector = mode === "dark" ? ":host.dark" : ":host";
      sheet.append(cssObject(Object.fromEntries(Object.entries(variables).map(([key, value]) => [`--${key}`, value])), selector));
    }
    for (const [selector, rules] of Object.entries(registry.css ?? {})) sheet.append(cssObject(rules, selector));
    result += `\n/* Author registry support: ${registryPath} */\n${scopeStyles(sheet.toString(), packageScope)}\n`;
  }
  return result;
}

for (const item of inventory.packages) {
  const files = new Map(item.files.map((file) => [file.target, file]));
  const missing = new Set();
  const emitted = new Map();
  if (!item.integration.demoExport.length || item.integration.demoExport.some((name) => !/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name))) {
    throw new Error(`Unsafe or empty demo export mapping: ${item.id}`);
  }

  function resolveOriginal(target) {
    return [target, `${target}.tsx`, `${target}.ts`, `${target}.jsx`, `${target}.js`, `${target}.css`, `${target}/index.tsx`, `${target}/index.ts`, `${target}/index.js`]
      .find((candidate) => files.has(candidate));
  }

  function mapSpecifier(specifier, file) {
    let target;
    if (specifier.startsWith("@/")) {
      target = resolveOriginal(item.integration.aliases[specifier] ?? specifier.slice(2));
      if (!target && specifier === "@/lib/utils") return specifier;
    } else if (specifier.startsWith(".")) {
      target = resolveOriginal(path.posix.normalize(path.posix.join(path.posix.dirname(file.target), specifier)));
    } else {
      const bound = item.integration.npmAliases[specifier] ?? specifier;
      try { requireFromProject.resolve(bound); }
      catch { missing.add(bound); }
      return bound;
    }
    if (!target) {
      missing.add(specifier);
      return specifier;
    }
    const relative = path.posix.relative(path.posix.dirname(outputTarget(file.target)), outputTarget(target));
    return relative.startsWith(".") ? relative : `./${relative}`;
  }

  for (const file of item.files) {
    const source = readFileSync(path.join(root, file.path), "utf8");
    if (file.role === "demo" && item.integration.demoExport.length === 1 && item.integration.demoExport[0] === "default") {
      const parsed = ts.createSourceFile(file.path, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const defaultDeclaration = parsed.statements.find((statement) =>
        ts.isExportAssignment(statement) || statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword));
      if (!defaultDeclaration || (ts.isExportAssignment(defaultDeclaration) && ts.isObjectLiteralExpression(defaultDeclaration.expression))) {
        throw new Error(`The unchanged demo needs an explicit exported-component adapter: ${item.id}`);
      }
    }
    if (/\.css$/.test(file.target)) {
      emitted.set(file.target, scopeStyles(source, `${scope}[data-original-id="${item.id}"]`));
      continue;
    }
    if (!/\.(tsx?|jsx?)$/.test(file.target)) {
      emitted.set(file.target, readFileSync(path.join(root, file.path)));
      continue;
    }
    const compiled = ts.transpileModule(source, {
      fileName: file.path,
      compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX, isolatedModules: true },
      reportDiagnostics: true,
      transformers: {
        after: [(context) => {
          const visit = (node) => {
            if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
              const specifier = ts.factory.createStringLiteral(mapSpecifier(node.moduleSpecifier.text, file));
              return ts.isImportDeclaration(node)
                ? ts.factory.updateImportDeclaration(node, node.modifiers, node.importClause, specifier, node.attributes)
                : ts.factory.updateExportDeclaration(node, node.modifiers, node.isTypeOnly, node.exportClause, specifier, node.attributes);
            }
            if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments.length === 1 && ts.isStringLiteral(node.arguments[0])) {
              return ts.factory.updateCallExpression(node, node.expression, node.typeArguments, [ts.factory.createStringLiteral(mapSpecifier(node.arguments[0].text, file))]);
            }
            return ts.visitEachChild(node, visit, context);
          };
          return (node) => ts.visitNode(node, visit);
        }],
      },
    });
    const errors = compiled.diagnostics?.filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error) ?? [];
    if (errors.length) throw new Error(ts.formatDiagnosticsWithColorAndContext(errors, { getCanonicalFileName: (name) => name, getCurrentDirectory: () => root, getNewLine: () => "\n" }));
    emitted.set(outputTarget(file.target), compiled.outputText);
  }
  if (missing.size) {
    blocked.push({ id: item.id, unresolvedImports: [...missing].sort() });
    continue;
  }
  ready.push(item);
  minimumHeights[item.id] = item.files.some((file) => /(?:^|[\s"'`])(?:min-)?h-screen(?:[\s"'`]|$)/.test(readFileSync(path.join(root, file.path), "utf8"))) ? "100vh" : 480;
  for (const [target, content] of emitted) outputFiles.set(`packages/${item.id}/${target}`, content);
}

const inputPath = path.join(root, "components/twentyfirst/originals.css");
const tailwind = await postcss([tailwindcss({ base: root, optimize: false })])
  .process(readFileSync(inputPath, "utf8"), { from: inputPath, map: false });
let styles = `/* Generated from immutable 21st sources. Run npm run prepare:21st. */\n${scopeStyles(tailwind.css)}\n`;
for (const item of ready) styles += registryStyles(item);
outputFiles.set("styles.css", styles);

const loaders = ready.map((item) => {
  const modulePath = JSON.stringify(`./packages/${item.id}/demo.js`);
  const exportPath = item.integration.demoExport.map((name) => `[${JSON.stringify(name)}]`).join("");
  return `  ${JSON.stringify(item.id)}: () => import(${modulePath}).then((module) => ({ default: module${exportPath} })),`;
}).join("\n");
outputFiles.set("registry.js", `// Generated module paths; original source content is archived separately.\nexport const demoLoaders = {\n${loaders}\n};\nexport const demoMinimumHeights = ${JSON.stringify(minimumHeights, null, 2)};\n`);
outputFiles.set("registry.d.ts", `import type { ComponentType, CSSProperties } from "react";\nexport type OriginalDemoId = ${ready.map((item) => JSON.stringify(item.id)).join(" | ") || "never"};\nexport declare const demoLoaders: Record<OriginalDemoId, () => Promise<{ default: ComponentType }>>;\nexport declare const demoMinimumHeights: Record<OriginalDemoId, CSSProperties["minHeight"]>;\n`);

// The production bundler caught removed brand exports that checkJs:false cannot
// see. Validate the actual named Lucide exports used by the compiled modules.
const requestedIconExports = new Map();
for (const [filename, content] of outputFiles) {
  if (!filename.endsWith(".js")) continue;
  const parsed = ts.createSourceFile(filename, String(content), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  for (const statement of parsed.statements) {
    if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
    const module = statement.moduleSpecifier.text;
    if (module !== "lucide-react" && module !== "lucide-react-originals") continue;
    const bindings = statement.importClause?.namedBindings;
    if (!bindings || !ts.isNamedImports(bindings)) continue;
    const names = requestedIconExports.get(module) ?? new Set();
    for (const binding of bindings.elements) names.add((binding.propertyName ?? binding.name).text);
    requestedIconExports.set(module, names);
  }
}
const verifiedIconExports = [];
for (const [module, names] of requestedIconExports) {
  const installed = await import(module);
  for (const name of names) {
    if (!(name in installed) || installed[name] === undefined) {
      throw new Error(`Original demo imports missing installed icon export ${module}.${name}. Bind a compatible package without editing the captured source.`);
    }
  }
  verifiedIconExports.push({ module, names: [...names].sort() });
}
const report = {
  version: 1,
  transformation: "TypeScript type erasure and module path binding only; source modules remain byte-exact in reference/21st/packages.",
  ready: ready.map((item) => item.id),
  blocked,
  verifiedIconExports,
  files: [...outputFiles].map(([filename, content]) => ({ path: `components/twentyfirst/generated/${filename}`, bytes: Buffer.byteLength(content), sha256: sha256(content) })),
};
outputFiles.set("build-report.json", `${JSON.stringify(report, null, 2)}\n`);

rmSync(generated, { recursive: true, force: true });
for (const [filename, content] of outputFiles) {
  const destination = path.join(generated, filename);
  mkdirSync(path.dirname(destination), { recursive: true });
  writeFileSync(destination, content);
}
console.log(`Prepared ${ready.length} original demos with scoped Tailwind CSS (${Buffer.byteLength(styles)} bytes).`);
console.log(`Verified ${verifiedIconExports.reduce((sum, entry) => sum + entry.names.length, 0)} named icon exports against the installed Lucide packages.`);
for (const item of blocked) console.log(`Awaiting original support for ${item.id}: ${item.unresolvedImports.join(", ")}`);
