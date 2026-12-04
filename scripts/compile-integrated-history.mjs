import { mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function compileHistory(source) {
  const fail = message => { throw new Error("Integrated history: " + message); };
  if (/[<>`\u0000]/u.test(source)) fail("raw HTML, code delimiters or NUL are not allowed");
  const lines = source.replace(/\r\n/g,"\n").trim().split("\n");
  const title = lines.shift();
  if (!title?.startsWith("# ") || !title.slice(2).trim()) fail("missing title");
  const locales = ["ko","en","ja"];
  const editions = Object.fromEntries(locales.map(l=>[l,[]]));
  const evidence = {};
  let locale = "", section = null, evidenceMode = false;
  const seen = new Set();
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (line === "## Evidence") {
      if (seen.size !== locales.length || evidenceMode) fail("unexpected evidence section");
      evidenceMode = true; continue;
    }
    if (evidenceMode) {
      const m = /^- \[(E\d{2})\]\((https:\/\/github\.com\/hslcrb\/iris-theme\/(?:blob\/[a-f0-9]{40}\/[A-Za-z0-9_.\/-]+|compare\/[a-f0-9]{40}\.\.\.[a-f0-9]{40}))\)$/.exec(line);
      if (!m || Object.hasOwn(evidence,m[1]) || m[2].split("/").includes("..")) fail("invalid or duplicate evidence URL: "+line);
      evidence[m[1]] = m[2]; continue;
    }
    const lang = /^## (ko|en|ja)$/.exec(line);
    if (lang) {
      locale = lang[1];
      if (seen.has(locale) || locales[seen.size] !== locale) fail("duplicate or out-of-order locale");
      seen.add(locale); section = null; continue;
    }
    const heading = /^### (S\d{2}) — (.+)$/.exec(line);
    if (heading) {
      if (!locale || editions[locale].some(s=>s.id===heading[1])) fail("missing locale or duplicate section");
      section = {id:heading[1],title:heading[2],paragraphs:[]};
      editions[locale].push(section); continue;
    }
    if (!section || /^#/.test(line)) fail("unexpected Markdown line");
    const match = /^(.*?) \[(E\d{2})\]$/.exec(line);
    if (!match || !match[1].trim() || /[\[\]]/.test(match[1])) fail("paragraph needs one evidence reference");
    section.paragraphs.push({text:match[1],evidence:match[2]});
  }
  if (!evidenceMode || !Object.keys(evidence).length) fail("missing evidence");
  const signature = sections => JSON.stringify(sections.map(s=>[s.id,s.paragraphs.map(p=>p.evidence)]));
  if (!editions.ko.length || editions.ko.some(s=>!s.paragraphs.length)) fail("empty sections");
  for (const l of locales) {
    if (signature(editions[l]) !== signature(editions.ko)) fail("section/evidence parity: "+l);
    for (const s of editions[l]) for (const p of s.paragraphs) if (!Object.hasOwn(evidence,p.evidence)) fail("unknown evidence: "+p.evidence);
  }
  return {title:title.slice(2),editions,evidence};
}

export function renderModule(history) {
  const payload = JSON.stringify(history,null,2).replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
  return "// Generated from docs/integrated-development-history.md. Do not edit.\nconst history = "+payload+" as const;\nexport default function IntegratedHistory() {\n return <main className=\"journal-page\"><div className=\"journal-article-column\" style={{maxWidth:\"72rem\", margin:\"0 auto\", padding:\"clamp(1rem, 5vw, 4rem)\"}}><h1>{history.title}</h1><nav aria-label=\"Languages\"><a href=\"#history-ko\" lang=\"ko\">한국어</a>{\" · \"}<a href=\"#history-en\" lang=\"en\">English</a>{\" · \"}<a href=\"#history-ja\" lang=\"ja\">日本語</a></nav>{Object.entries(history.editions).map(([locale, sections]) => <article key={locale} id={\"history-\"+locale} className=\"journal-prose\" lang={locale}><h2>{locale === \"ko\" ? \"한국어\" : locale === \"ja\" ? \"日本語\" : \"English\"}</h2>{sections.map(section => <section key={section.id}><h3>{section.title}</h3>{section.paragraphs.map((paragraph,index) => <p key={index}>{paragraph.text}{\" \"}<a href={history.evidence[paragraph.evidence]}>{paragraph.evidence}</a></p>)}</section>)}</article>)}<p><a href=\"/development/\">IRIS · Development Journal</a></p></div></main>;\n}\n";
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const source = await readFile(new URL("../docs/integrated-development-history.md", import.meta.url),"utf8");
  const output = renderModule(compileHistory(source));
  await mkdir(new URL("../artifacts/", import.meta.url), { recursive: true });
  await writeFile(new URL("../artifacts/integrated-history.tsx", import.meta.url),output);
  console.log("Generated integrated history TSX (ko/en/ja).");
}
