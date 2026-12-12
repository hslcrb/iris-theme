# Interactive portfolios and project demonstrations

Use this route for hiring portfolios, explorable work cards, live project surfaces and reference-led motion. Keep the user's repository, selected work, language, visual identity and existing destinations. A portfolio may be expressive while still making the author's work understandable without completing an animation.

## 1. Establish the visitor's decision and the project's evidence

Identify who is assessing the work and what they need to decide. For a hiring portfolio, make the person's role, relevant projects, contribution and contact route easy to find. Keep the requested primary project group ahead of unrelated experiments; do not substitute a decorative opening for the work itself.

Record each project as `name / visitor problem / author's role and contribution / decision / evidence / current delivery state / next action`. Use actual source, working behavior, original design material or attributed captures. Distinguish an individual contribution from a team result and a proposed improvement from an observed outcome. Do not manufacture clients, usage figures or performance gains.

Preserve imported research reports with their recorded source identities, extracted facts and review limits. Attribute a supported claim to that inherited evidence unless the current reviewer actually inspected the primary source. A filename or blob hash improves traceability; it does not turn another contributor's read into a fresh verification. Do not retry a denied private-source read through another access path.

Use labels that name the destination or action: for example, Work, About, Process, View project, Open live site and Contact. Keep expressive chapter names when useful, but pair them with understandable context. Preserve project identity and the primary action when optional details are closed.

## 2. Translate each reference into a useful relationship

Inspect supplied images before selecting a pattern. Record what is visible, what it helps a visitor understand, and what motion or interaction remains unverified. A screenshot establishes composition at one instant; it does not establish timing, hover behavior or a working embedded app. Framer marketplace screenshots and the Motion library are different references.

| Reference pattern | Use it to support | Define before implementation |
| --- | --- | --- |
| Project cards | Compare recognizable projects and choose one to inspect | Always-visible identity, crop, role, primary action and optional detail state |
| Moving work row | Browse a collection while conveying range | Stable reading and focus targets, pause behavior, touch scrolling and access to every unique item |
| Orbiting images | Relate supporting artifacts to a central project or idea | What each image represents, how to inspect it, collision limits and a stationary alternative |
| Content workspace | Show how a real project organizes or edits information | Actual selections, data and outcomes; distinguish a functional demo from an illustrative frame |
| Sequential cards or scroll scenes | Explain a decision and then its evidence in order | Reading order, section length, interruption, direct access and the ordinary-flow equivalent |

Choose only patterns that serve the current content. When a user requests Toss-inspired sequencing or a Framer-like work display, transfer the relevant hierarchy and pacing into an original composition; keep the customer's palette and assets. Read [named styles](named-styles.md) for an established profile. Do not add every reference motif or copy an unrelated reference's copy and reveal order.

## 3. Make the project's actual delivery state clear

Choose the preview from the evidence available. Declare whether it is the real deployed application, a scoped interactive demonstration, a recorded capture, or a still image. A hover transform on a screenshot does not make the depicted application operable.

For a requested live project, provide a real destination. Embed it only if the actual site permits framing and the embedded experience is usable. Name the frame, reserve its space, load it deliberately and provide an ordinary Open live site link. Keep an understandable path when loading or framing fails; a cross-origin iframe's `load` event alone does not prove that its application rendered successfully. Do not bypass framing policies or imply that a decorative browser frame establishes a working integration.

Navigate within the cross-origin application, then close and reopen the preview. Keep a named close control in the parent page visible and reachable throughout navigation, including narrow and short viewports. Test Escape with focus inside the remote content and on a parent control separately; do not promise that keys from the remote document reach the parent dialog. Check focus restoration and the intended iframe lifecycle after closing.

Keep simulated actions local and label their scope where it matters. A demo may show selection, filtering or navigation, but must not imply that a real reservation, payment, message or publication occurred. Use a still as an honest fallback, with the live destination retained where available.

## 4. Specify hover, focus and touch as one disclosure contract

Keep the project name and main action visible before interaction. Use hover for supplementary information or preview emphasis, then give the same information a usable focus and touch path. Reuse [interaction contracts](interaction-edge-cases.md) instead of inventing a separate control system.

| Input or state | Required design decision |
| --- | --- |
| Pointer hover | Keep the revealed content reachable while the pointer moves into it; do not let the moving card escape the pointer |
| Keyboard | Reveal equivalent details on focus or an explicit disclosure; keep focus visible and stable; support the native activation and dismissal behavior |
| Touch or coarse pointer | Show details inline or expose a named Details control; a first tap intended to reveal must not unexpectedly navigate |
| Open disclosure | Use an appropriate button and expanded state for a persistent disclosure; keep links and buttons separate instead of nesting controls |
| Reduced motion or paused row | Retain the same projects, readable details and actions in a stationary arrangement |

Where hover/focus content obscures other meaningful content, provide dismissal without requiring the pointer or focus to leave. Keep it available while being inspected. See [W3C's hover/focus guidance](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html). Pause a moving reading target while it is hovered, focused or explicitly opened. Treat decorative loop copies as duplicates: keep them out of the keyboard/accessibility sequence and preserve one canonical accessible set of work items.

## 5. Give motion a clear owner and preserve readable content

Use the requested motion library when the task specifies one; otherwise start with the existing project tools. Verify the installed package and current official API before adding code. Keep one owner for each animated property and gesture. If GSAP, Motion and CSS coexist, separate their elements or responsibilities so they do not compete for the same transform, scroll position or lifecycle.

Keep essential titles, project descriptions and navigation in readable HTML. Treat canvas effects as artwork unless drawn text is explicitly part of the task, and retain an appropriate readable fallback. Do not hide the only visible title merely to make an unverified renderer workaround appear complete. Inspect the final painted result as well as the DOM and computed styles.

For continuous rows, orbits and backgrounds, define pause, offscreen and hidden-tab behavior. Stop or simplify decorative motion under reduced motion while keeping project access and meaning intact. Motion's `reducedMotion="user"` setting disables transform and layout animation but does not automatically stop every opacity/color loop, video or custom canvas clock; apply explicit still behavior where needed. Check the [official accessibility guide](https://motion.dev/docs/react-accessibility).

Keep the primary work and navigation reachable from the initial document. A scene may introduce the subject, but visitors must be able to skip or move directly to the work without losing their position or usable controls. Recompose orbiting imagery, moving rows and layered scenes for narrow screens instead of shrinking the desktop stage until labels become unreadable.

## 6. Verify the visitor's path and the running states

Record the source commit or build identity, deployed version, URL, locale and observation time for each reviewed surface. Recheck the deployed version when moving between routes or reloading a mutable live URL. If a concurrent release replaces the site, separate the observations by version; they cannot establish one candidate's cross-route or language behavior. Continue on an authorized version-specific review surface or repeat the affected checks against a confirmed candidate.

Define the intended project IDs, labels, order and destinations from the content source before testing. Then inspect a real path: find relevant work, open details, operate the available preview, reach the real project and return. Check pointer, keyboard and touch equivalents separately, including movement from trigger to detail and dismissal. A list of working URLs does not establish that a preview's controls operate.

Inspect wide, intermediate and narrow layouts with measured CSS dimensions, both language editions where present, loaded fonts, long project titles and enlarged text. After setting a viewport, read `window.innerWidth` and `window.innerHeight` from the inspected document; a successful viewport-control call does not prove that the requested size took effect. Record the document's client width when checking overflow, and distinguish a measured frame from its browser wrapper. Use [type guidance](type.md#mixed-script-and-localized-editions) for script-specific font ownership. If English is the explicit default, do not reintroduce automatic browser-language switching through an older locale helper.

For moving content, inspect initial, running, paused, interrupted, resumed and reduced-motion states. Repeat the input sequence that previously failed and inspect complete titles through the affected transitions; a paused capture is not evidence that those titles remain painted during playback. Compare the same candidate and conditions, and distinguish model tests, rendered observations and target-device performance measurements.

Retain the failed evidence and mark any later contradictory result using [the learning loop](learning-loop.md). Keep public review helpers and deployment work within the user's authorized scope. Use the [portfolio scenarios](../evals/portfolio-experience-evals.json) to evaluate future changes; their presence does not constitute a passing browser or skill evaluation.
