# Lemonade archive provenance

Audit date: 2026-11-30. This document records the supplied Lemonade archive included with IRIS at the owner's explicit request. Its role is to preserve the design and implementation reference material used during development, together with its original sources and notices.

The archive lives at [`lemonade-skills-main/lemonade-skills-main/`](../lemonade-skills-main/lemonade-skills-main/). The repeated directory name is the supplied extraction structure and is retained. The active entry document is [`SKILL.md`](../lemonade-skills-main/lemonade-skills-main/SKILL.md); the archive's [README](../lemonade-skills-main/lemonade-skills-main/README.md), [LICENSE](../lemonade-skills-main/lemonade-skills-main/LICENSE) and [NOTICE](../lemonade-skills-main/lemonade-skills-main/NOTICE.md) remain intact.

## Maintenance note — 1 December 2026

The Third Portfolio completion task adds a narrow interactive-portfolio guide and six evaluation specifications to the maintained Lemonade material. The router links that guide; typography guidance now distinguishes Hangul glyph selection from page language, and the learning loop records when later reproduced failures revoke provisional acceptance. Original `sources/`, `imports/`, archives, manifests and notices remain unchanged. This is a maintenance addition to the active guidance, not a replacement of the original collection.

The skill validator passed. `verify_sources.py` freshly verified 2,078 preserved source files and all 54 original guides against the archive bytes. The changed Markdown's 50 local links and three evaluation references resolved, and the evaluation JSON contained six unique scenarios. Those scenarios were written and validated as data; no six-scenario agent or browser evaluation run is claimed. The inventory below remains the historical 30 November snapshot and is not silently recalculated to erase that distinction.

### Follow-up maintenance — observations from the production review

The [canonical journal](portfolio-development-log.md) records the concrete observations behind a further narrow update to [interactive portfolios](../lemonade-skills-main/lemonade-skills-main/references/portfolio-experiences.md). The English review began on version `7e9485d3-0823-4898-9e87-acfcdabde14f`; a concurrent release replaced production with `b422b85d-d8f5-4a5d-912f-ce85e00b34e8` at 07:59:03 UTC on 1 December 2026 (16:59:03 Asia/Seoul). The subsequent Korean destination belonged to that other release. The guide now requires source and deployment identities beside observations and keeps different versions out of a single candidate's cross-route acceptance claim.

The mobile review read back a 390 × 844 CSS-pixel viewport and a 386-pixel document width after the reserved scrollbar. This supports that measured surface, rather than treating a successful viewport-setting call as evidence of its requested dimensions. Real Sejong navigation worked inside the cross-origin preview, but Escape did not dismiss the parent dialog while focus remained in remote content. It worked after a parent control received focus. The guide therefore requires an accessible, persistent parent close control, navigation and reopen checks, and separate observations for remote-focus and parent-focus dismissal.

The same update distinguishes preserved contributor reports from fresh primary-source verification. Their recorded facts and source identities remain usable as attributed inherited evidence; importing them does not imply a new private-record read or authorize retrying a denied request. These are additions to the maintained guidance only. The original source archive, manifests, notices and existing evaluation specifications are unchanged; no new browser run or scenario evaluation is claimed by this documentation update.

For this follow-up, the preservation verifier passed again for 2,078 source files, 54 original guides and both archives. All 25 local Markdown links in the two changed documents resolved, including their fragments, and the scoped whitespace check passed.

## Inventory and preservation

The complete supplied directory contains **2,152 files, 72,469,814 bytes (69.11 MiB), and 502 directories**. This count includes hidden files, duplicate distribution copies, the readable source tree, both original-path ZIPs, manifests, tools, examples, notices and current Lemonade guidance. There are 304 files beneath a hidden directory or with a hidden filename. No symbolic links or nested Git repository directories were found.

| Top-level area | Files | Bytes |
| --- | ---: | ---: |
| `sources/` | 2,071 | 69,572,821 |
| `library/` | 11 | 2,195,031 |
| `references/` | 24 | 260,731 |
| `scripts/` | 10 | 237,396 |
| `assets/` | 13 | 68,824 |
| `evals/` | 5 | 59,834 |
| `imports/` | 11 | 40,760 |
| `anti-patterns/` | 2 | 9,577 |
| `agents/` | 1 | 218 |
| Root README, SKILL, LICENSE and NOTICE | 4 | 24,622 |
| **Total** | **2,152** | **72,469,814** |

The immutable source inventory is a smaller, different count from the complete package:

| Preserved source set | Files | Bytes | Skill guides |
| --- | ---: | ---: | ---: |
| Initial external and legacy snapshot | 2,069 | 45,950,154 | 53 |
| Later supplied limsflex import | 9 | 26,732 | 1 |
| **Combined preserved source records** | **2,078** | **45,976,886** | **54** |

The initial [source manifest](../lemonade-skills-main/lemonade-skills-main/library/source-manifest.json) records capture time `2026-10-14T05:08:09.386047+00:00`, original paths, stored paths, byte sizes and SHA-256 digests. It distinguishes 1,999 external files from 70 former Lemonade files. The separate [limsflex manifest](../lemonade-skills-main/lemonade-skills-main/library/limsflex-manifest.json) records the 2026-10-15 import.

The supplied preservation verifier was inspected and run successfully on 2026-11-30:

```sh
python -B lemonade-skills-main/lemonade-skills-main/scripts/verify_sources.py --json
```

It verified all 2,078 recorded source files, both archive hashes, every ZIP entry's path and bytes, the guide inventory, and the absence of extra or missing preserved files. Both bundles returned `archive: verified`. This establishes byte preservation; it does not mean every inherited guide was applied, every example executed, or every historical assertion independently verified.

| Archive | Bytes | SHA-256 |
| --- | ---: | --- |
| [`sources/originals.zip`](../lemonade-skills-main/lemonade-skills-main/sources/originals.zip) | 23,622,658 | `3e828a3d310d0f3a8651a04f48cf91356f1abac681192a5740b1097ae34c0bf7` |
| [`imports/limsflex-originals.zip`](../lemonade-skills-main/lemonade-skills-main/imports/limsflex-originals.zip) | 14,019 | `05e5485257fa34aefd04197fb2bfb55b6f27acd6957f4a55e638d466508e393c` |

The first ZIP is the largest file in the package. No archive file exceeds 50 MiB. GitHub currently warns above 50 MiB and blocks regular Git files above 100 MiB, so this archive does not require Git LFS to meet the per-file limit. [GitHub file-size documentation](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github).

## Upstream and licensing

Lemonade's own notice identifies it as a locally maintained derivative of [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill). The retained core MIT license credits **Copyright (c) 2026 Leonxlnx**. The supplied archive is the provenance authority for this copy; no upstream commit identity or current upstream equivalence is asserted. Including it here does not create an automatic update connection.

| Material | Retained terms and attribution |
| --- | --- |
| Lemonade core and inherited taste-skill material | [MIT, Leonxlnx](../lemonade-skills-main/lemonade-skills-main/LICENSE) |
| Animation skills | [MIT, 2026 Emil Kowalski](../lemonade-skills-main/lemonade-skills-main/sources/exskills/animateskills-main/skills-main/LICENSE) |
| Motion design skill | [MIT, 2025 LottieFiles](../lemonade-skills-main/lemonade-skills-main/sources/exskills/motion-design-skill-main/motion-design-skill-main/LICENSE) |
| Shaders package | [MIT, 2026 Shader Effects Inc.](../lemonade-skills-main/lemonade-skills-main/sources/exskills/shaders-main/shaders-main/LICENSE) |
| UI UX Pro Max bundle | [MIT, 2024 Next Level Builder](../lemonade-skills-main/lemonade-skills-main/sources/exskills/ui-ux-pro-max-skill-main/ui-ux-pro-max-skill-main/LICENSE) |
| Nested UI styling material | [Apache License 2.0](../lemonade-skills-main/lemonade-skills-main/sources/exskills/ui-ux-pro-max-skill-main/ui-ux-pro-max-skill-main/cli/assets/skills/ui-styling/LICENSE.txt) |
| Web animation skills | [MIT, 2026 iart.ai](../lemonade-skills-main/lemonade-skills-main/sources/exskills/web-animation-skills-main/web-animation-skills-main/LICENSE) |
| Outfit lettering in the Lemonade wordmark | [SIL OFL 1.1, 2021 The Outfit Project Authors](../lemonade-skills-main/lemonade-skills-main/assets/brand/Outfit-OFL.txt) |
| Supplied limsflex material | [No separate license file supplied; original provenance retained](../lemonade-skills-main/lemonade-skills-main/NOTICE.md#supplied-limsflex-material) |

The core MIT notice does not relicense nested Apache material, fonts, icons, photographs, reference captures, or other third-party artwork. Their existing notices and source records remain beside them. The archive's Shaders README also separates its open package from the editor, presets, services and Pro features, which have their own terms. Bundling source code does not grant access to those services.

The limsflex README describes its origin as a private submodule of the public firstclass repository. Its nine supplied files are included under the owner's explicit instruction to publish this archive, with that historical statement unchanged. No new MIT or other public license is assigned to limsflex by this repository. The adaptable baseline in `assets/code/` also acknowledges its limsflex origin.

## Git behavior and publication checks

Original `SKILL.md` files in the readable source tree are stored as `SKILL.source.md`. Original `.gitignore`, `.gitattributes` and `.gitmodules` files use a `.source` suffix. Their contents are retained; the ZIP preserves original names. There is no active nested `.gitignore` in the supplied package.

The two active nested attributes files, `sources/.gitattributes` and `imports/.gitattributes`, contain `** -text`. They preserve original bytes and agree with an outer archive-wide `-text` rule. Line-ending normalization must remain disabled for the archive; reformatting originals would break the supplied manifests.

The supplied limsflex `.git` pointer is inert as `imports/limsflex/.git.source`. Its ZIP also retains the original relative pointer. There are no Git objects, credentials, remote configuration or live nested repository behind this pointer in the archive. It was not followed or activated. Both ZIP inventories were checked for absolute paths and traversal components; none were found.

A publication-oriented scan checked all 1,885 decodable UTF-8 text files for private-key blocks, common provider/GitHub/AWS/Slack tokens, JWT-shaped strings and long quoted credential assignments. It found no matches. No `.env`, private-key, credential-store, database or log filenames were found. Local home-path matches were generic JavaFX/Avalonia examples and an archived Claude permission pattern. This is a bounded pattern scan, not a guarantee that every possible secret format is detectable.

Archived agent settings and installer examples are retained as source material. They were not installed, executed, connected to accounts or copied into IRIS's active agent configuration. Preserve all 2,152 files when staging; compare staged blob hashes against the supplied filesystem bytes before publication, including hidden and empty files.

The staged comparison completed successfully on 2026-11-30: all 2,152 paths matched the audited SHA-256 inventory, and every index blob identity matched the exact filesystem bytes. The compared total was 72,469,814 bytes, with no missing or extra archive files. The archive-wide rule is recorded in the repository's root `.gitattributes`.

## Use in IRIS

Lemonade informed the implementation and review workflow: content hierarchy, evidence-backed claims, original-size image inspection, responsive composition, motion with reduced-motion behavior, native interaction semantics and explicit verification limits. IRIS keeps its own English editorial identity, monochrome treatment and project evidence. The archive's reference styles and examples are not claims of work authored for IRIS.

The Next.js application does not import this directory at runtime. The archive sits outside `public/` and is not a website asset bundle. Website images, Figma evidence and their provenance are documented separately in the project's image-source and portfolio research records.

The archive retains its original languages and examples. The English-only requirement applies to IRIS's authored presentation; preserved upstream documents are not translated or rewritten. The raw working evidence in `.lemonade/`, including repository extracts, local reports and browser captures, remains a separate ignored research area and is not included by publishing this supplied archive.
