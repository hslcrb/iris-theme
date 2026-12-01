# Project evidence and previews

Use this guide for portfolios, case studies and interactive galleries. These rules extend the
[shared priorities](principles.md); they do not prescribe a theme, project count or animation library.
Read [motion and native interfaces](motion-and-native.md) for motion implementation and
[interaction contracts](interaction-edge-cases.md) for state and input ownership.

## Contents

- [Project order](#put-the-requested-work-in-the-foreground)
- [Mixed source boards](#select-from-mixed-source-boards)
- [Preview models](#choose-an-honest-preview-model)
- [Localization and fonts](#localize-content-and-font-coverage-together)
- [Qualifications](#show-qualifications-without-invented-precision)
- [Verification](#verify-the-claim-and-the-interaction)

## Put the requested work in the foreground

Choose the first projects from the user's actual priority, such as a hiring submission or a selected
body of work. A large repository collection is supporting evidence, not an automatic ranking by stars
or recency. Lead with recognizable work, its purpose, the author's contribution and a usable route to
inspect it. Distinguish a school assignment, a team contribution and a shipped product accurately.

For each project, record its source, context, contribution, selected artifact, intended interaction
and destination. Explain a design decision through the problem it addresses and the visible evidence.
Do not convert an intended booking flow, prototype or attractive screenshot into a claim of completed
transactions, adoption or usability improvement. State measured outcomes only when their method and
evidence exist. Make biographies and qualifications support the work rather than displace it.

## Select from mixed source boards

A board can contain the author's diagrams, copied references, template leftovers and abandoned
experiments together. Read the requested nodes and nearby context, then classify each candidate before
exporting it. A project name on a frame does not establish authorship of everything inside that frame.
A teacher's example may supply a useful case-study sequence without supplying the student's product,
images or claims. Adapt the sequence separately and link to the student's actual design as the work.

Keep a compact evidence record: exact file/node or document page, observed content, role in the case
study, original/reference/template status, date or version when known, and any unresolved limitation.
Cross-check a teacher's written sequence separately from layout inferred from a screenshot. If an
API requires edit access for a read operation, report that operation's failure accurately; use an
available authorized read-only path. Do not claim that an inaccessible node has been read or infer its
text from another file. Reading a viewer does not require changing the source design.

Choose diagrams that explain a real decision. Preserve their branch conditions, alternative routes
and shared destinations when rebuilding them for the site's language and theme. Label a redrawn
diagram as an adaptation of the source, and keep a direct source link. A historical wireframe may
illustrate an earlier idea; it is not automatically the delivered system. Exclude unrelated brands,
sample dates, placeholder headings and incidental personal contact data. Preserve usable captions
and reading order when a source group's export clips its outer annotations.

## Choose an honest preview model

| Model | Appropriate use | Required distinction |
| --- | --- | --- |
| Actual project UI | Existing code or a component can be integrated safely | Preserve real behavior, dependencies, attribution and scope |
| Interactive excerpt | A limited reconstruction makes one design decision inspectable | Identify the excerpt's scope; local controls must not claim server-side success |
| Embedded site | The remote site permits embedding and its live state matters | Provide a titled frame, an explicit load/activate control and a direct source link |
| Static capture | Motion or embedding is unavailable, costly or unnecessary | Label it as an image; do not decorate it with a fake working control |

An iframe load event is not proof that the intended page rendered or accepts interaction. Check the
visible embedded result. Retain the direct link when authentication or embedding policy prevents a
preview; do not weaken the site's policy or promise to restyle a cross-origin document. Match preview
chrome to the host theme without falsifying the source's actual appearance. If a dark-only brief
conflicts with a bright external page, choose an appropriate excerpt or a clearly framed source link.

For a gallery, set an explicit active-preview policy. Pause or unmount expensive offscreen previews;
avoid starting every video, animation loop and frame together. Preview selection must remain useful
while media loads or fails. Keep project identity and the main action visible before a hover reveal.
Offer the same useful information through keyboard focus and deliberate touch activation. Do not make
one tap both reveal a card and unexpectedly navigate away. Use separate semantic controls when a card
contains distinct actions; avoid nested buttons or links.

Motion may reveal relationships, depth or the transition into a project. It should not postpone all
content behind a long sequence. Preserve an immediate way to reach the work, and meaningful resting
states under reduced motion. A draggable or rotating gallery needs a non-drag route to every project.
Keep wheel and pointer behavior scoped to the interactive area; ordinary page reading must remain
possible. Check active preview changes, pointer exit, keyboard focus and touch as distinct states.

## Localize content and font coverage together

Use stable project and section identities across locales. Keep an explicit language choice while
navigating, refreshing and opening a direct link. Translate navigation, controls, dialog labels,
accessible names, meaningful alt text and empty/error states as well as visible paragraphs. Preserve
proper names, certification grades and source links accurately. Do not replace an explicit user choice
with a browser-language guess. When practical, changing language should keep the current project and
reading position instead of restarting the narrative.

When the brief requests a Korean font for Hangul only, isolate its glyph coverage and fallback order.
A broad rule applying a Korean family to every Korean-language element can also change Latin letters,
numbers and punctuation. Use appropriate font subsets or `unicode-range` declarations for the intended
Hangul coverage, verify the font files actually contain those glyphs, and preserve the established
Latin face. Include modern syllables and relevant Jamo in the checks; do not claim coverage from the
family name alone. Confirm the actual font source, license and distribution conditions before shipping.
Inspect mixed Korean/English titles, dates and UI labels after fonts load, at narrow and enlarged sizes.
Browser font availability alone does not prove which face rendered each script.

## Show qualifications without invented precision

Keep certification name, issuer, grade and date tied to the provided evidence. Distinguish earned,
scheduled and in-progress credentials when the evidence does. Do not invent an official English name
when only a Korean name is known; retain the original alongside a clear descriptive translation.
Describe tool and AI capability through concrete uses or artifacts. Avoid invented proficiency
percentages, experience durations and generic claims of mastery. A résumé source may contain more
personal information than a public portfolio needs; use only the authorized, relevant fields.

Use readable labels for actual decisions and actions. Extra tiny metadata, repetitive index tags and
automatic periods after every heading do not establish craft. Preserve punctuation required by the
language, an actual title or the author's demonstrated voice.

## Verify the claim and the interaction

Check source-to-page accuracy separately from UI behavior. Exercise the relevant hover, focus, touch,
drag alternative, modal close/focus return, locale persistence, failed preview and reduced-motion paths
in the actual project. Inspect mobile and intermediate widths. Record what was observed and what was
not available. Compilation and JSON validation do not prove animation quality, font rendering or
accessible interaction. Use [the evaluation scenarios](../evals/project-evidence-evals.json) for an
independent review; they are specifications until an evaluator actually runs them.

Persistent identity needs a separate visual check during animation. DOM text, nonzero geometry,
computed styles and mocked draw-order checks establish structure or issued operations, not the
painted result. Exercise relevant native pointer or keyboard input on the actual page, then inspect
a later frame in a separate capture while the animation continues or changes state. Check that the
required identity remains visibly present; one correct initial screenshot does not establish this.
Retain failed captures with the build, viewport, observed state and actual input sequence, even if a
later capture passes. Describe the observed failure separately from hypotheses about its cause.
Do not infer a browser-engine cause from intact DOM state, or treat a changed rendering technique as
proven until the corresponding visual check passes.
