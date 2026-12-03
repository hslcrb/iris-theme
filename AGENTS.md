<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Required development record and delivery

The owner requires the following workflow for every task that changes this repository, including implementation, design, content, bug fixes, configuration, documentation, and agent instructions. Apply it to the current task as well as future work. A later explicit user instruction can change the scope or defer publication; do not infer such a deferral yourself.

### Write the complete development account

- Treat `docs/portfolio-development-log.md` as the single authored journal source. The website compiles this complete Markdown into the `/development/` static pages on every build. Edit this Markdown only for narrative updates; do not hand-edit TSX, generated `artifacts/development-journal.json`, or the historical Korean translation catalog to publish a new entry. Existing translations are reused by exact fragment hash, and untranslated new fragments appear in their source language with an explicit reader notice. Translation refreshes are optional, separate localization work, not a publishing prerequisite.
- Add a dated entry for each task, using Asia/Seoul dates and English prose. Extend the chronological account before the commit ledger, preserve existing public fragments, and use dated level-three headings for the automatic sidebar. The historical in-article contents links may be extended in the same Markdown. Put actual screenshots and explanatory diagrams under `docs/images/development/` and reference them using standard relative Markdown image syntax; never fabricate screenshots. Image dimensions, assets, task navigation, the compiled article and the static export are generated or checked automatically.
- Record the work as it happens so details are not lost between turns or handoffs. Before delivery, turn those observations into a complete, readable account. Do not replace the account with a summary, changelog bullets, a commit message, or a list of edited filenames. Do not shorten, discard, or rewrite earlier entries into summaries. Make factual corrections explicitly and retain the historical distinction between old and current behavior.
- Cover all four areas in enough detail for a reader to follow what actually happened:
    1. **Reason for the change:** the user's requirement, the previous behavior or limitation, why it mattered, and the intended result.
    2. **Implementation process:** the relevant files and components, how the implementation works, decisions and their reasons, and meaningful intermediate changes. Describe alternatives or experiments only if they were actually considered or performed.
    3. **Problems and solutions:** observed failures, their symptoms and causes when established, attempts that did not work, the correction, and why it addressed the problem. If no implementation failure occurred, say so without inventing one. Distinguish an anticipated risk from an observed defect.
    4. **Verification results:** the checks actually run, commands or browser actions, tested conditions, observed results, failures and subsequent checks, and any remaining limits. Include relevant evidence links and screenshots for visual changes. Keep historical results separate from fresh verification.
- Preserve concrete reasoning and chronology without filler. Do not fabricate measurements, debugging steps, research coverage, screenshots, successful checks, or release outcomes to make an entry look complete. Keep credentials and private raw research out of the public journal; link only to appropriate public evidence.

### Mandatory automatic deployment from main

- Production must track `hslcrb/iris-theme` branch `main` using Cloudflare Workers Builds native Git integration on the existing `iris-theme` Worker. GitHub Actions are prohibited. Do not replace this with per-task manual asset uploads, polling, or another project.
- Build the locked Next.js project and deploy its `out/` static export. The canonical development journal is a build input: Markdown changes must trigger production builds too.
- Use a dedicated authorized build token, not another Worker's token. Never commit credentials. Keep the existing custom domain and assets behavior. Verify the configured branch, trigger, build result and deployed source commit through APIs; pushing a commit alone is not proof of deployment.
- If the native trigger is absent or permission is blocked, explicitly report that automatic deployment is not operational and identify the missing permission or configuration. Do not silently revert to manual delivery. No browser operation is permitted unless the owner changes that instruction.

### Finish the journal, release, and source publication together

- A repository-changing task is not complete after editing code or updating `AGENTS.md`. The delivery includes the full journal entry, the corresponding live site update, and GitHub publication unless the user explicitly directs otherwise.
- Run checks appropriate to the change. For a journal change, `npm run build` now runs `npm run test:journal` automatically in prebuild, compiles the complete Markdown and validates all three exported journal pages in postbuild. The native Cloudflare build must pass these gates; `npm run prepare:journal` also supports independent compilation. Check the live deployment separately. For application changes, also run the applicable lint, type, behavior, responsive, theme, and regression checks. Reuse evidence only when clearly identified as historical; do not claim old runs tested new changes.
- Preserve the shared automatic appearance and persistent Deep-mode behavior, the existing main-page links, native reader scrolling, and full source rendering. Verify affected behavior when modifying it.
- Commit and push the intended changes to the existing public `hslcrb/iris-theme` repository. Use the configured Git/`gh` authentication and verify the remote branch matches the intended published commit. Keep unrelated work, private research, credentials, installed dependency directories, and generated build output out of the commit. Do not force-push or overwrite another contributor's work to finish delivery.
- Publish the intended source and full journal to main and let the native Cloudflare build deploy the verified `out/` export to the existing `iris-theme` Worker and `https://iristheme.rhee.life`. Follow `docs/deployment.md`; verify the build and active source commit without browser automation. Record actual production results.
- Update `docs/deployment.md` and `docs/verification.md` with the source commit, release identifiers, and observed verification results, and push these records too. Keep the detailed task narrative in the journal and link to these release receipts. Receipt-only updates outside the rendered journal do not require another site build. If the journal or any deployed content changes after the export was frozen, rebuild and redeploy it; never leave the live reader behind the canonical source. This separates release receipts from the narrative without an endless cycle of embedding a release's own commit or deployment ID in itself.
- Authentication or deployment failures do not permit a false completion claim. Continue independent authorized work, preserve the prepared changes, state the specific blocker and any necessary user action, and clearly distinguish what is local, pushed, and live. Do not ask again for routine deployment or push permission already provided by this rule and the user's instructions.
