# Writing a post

Create `content/posts/your-title.md`. The filename becomes `https://blog.rhee.life/your-title/`; use lowercase words and hyphens. The current blog development journal stays in `docs/portfolio-development-log.md`, with its bilingual authoring and announcement rules. The owner requested a fresh account on 12 December 2026. Do not copy that journal into this folder.

```markdown
---
title: "A title in your own words"
date: 2026-12-12
description: "One sentence explaining what the reader will find."
lang: en
---

The opening paragraph.

## A section heading

The rest of the article.
```

`lang` accepts `ko` and `en`; Korean is the default. Dates use Asia/Seoul. Use `##` for the first section because the page supplies the article title. Paragraphs, links, lists, task lists, quotations, code fences, images and tables are supported. Raw HTML and JSX are rejected: code belongs in a fenced block or inline backticks.

Put post images in `public/images/posts/` and reference them as `![Description](/images/posts/example.webp)`. The compiler checks the file and records its real width and height. Captions can be ordinary paragraphs below the image.

`npm run dev` watches Markdown changes and regenerates the corresponding TSX. The production build runs the same compiler. `npm run prepare:blog` runs it independently. Generated pages live under `app/(generated-posts)/` and the list is in `artifacts/blog-posts.json`; both are ignored by Git. Edit the Markdown, never those generated files. Removing or renaming a Markdown file removes its old generated route on the next compilation.

The current publication command, `npm run build:publish`, runs the generators and static build without tests, lint, TypeScript checking or post-export verification, as requested by the owner. The ordinary development commands remain available separately.

There are no placeholder articles. Until you add a post, the home page presents the complete development journal and its latest entries. New posts appear automatically above the journal, newest first, and enter the sitemap.
