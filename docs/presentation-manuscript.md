# Presentation manuscript and step contract

## Authoritative source — 2 December 2026

The owner identified [26.12.02.발표/Note.md](https://github.com/hslcrb/himedia_hifive_writes_museum_archives/blob/main/26.12.02.%EB%B0%9C%ED%91%9C/Note.md) as the current source during this revision. It supersedes the earlier Hetras repository's root `script.md`. That earlier file had been checked first and still had its previously recorded blob; it was not incorrectly described as a newly changed manuscript.

The new file was read through the authorized GitHub connector from `hslcrb/himedia_hifive_writes_museum_archives`, without changing that repository. Its observed main commit was `cc8ea67501f989be60f1d6a5d31945de938fac61`. The exact UTF-8 content contains 4,989 bytes and 2,117 characters. Its Git blob, independently recomputed from those bytes, is `3f1699c21c1fe996a0f4248bdd77f6e9e4d90f16`; SHA-256 is `de13fa6c6495124d4a8f29c8eeda12c5a291c4fb220a3d889240d0c75c2b5ee2`.

Both presentation data objects link to that new source. Their speaking notes follow its actual passages in order. Vertical-tab formatting becomes ordinary whitespace, stage directions remain a source distinction, and the surrounding quotation marks in the Hetras block are not part of the spoken copy. The source's simpler Hetras introduction is reflected in the visible presentation: who buys the product, the inability to smell it online, the small-gift context, the author's judgment about brand recognition, and the separation between confirmed facts and proposed design. No numerical awareness measure or new research finding was invented.

## Passage-to-slide map

| Hetras manuscript sequence | Slide |
| --- | --- |
| Introduction and purchase context | `purchase-questions` |
| Original order and proposed order | `information-order` |
| Five reference brands | `reference-criteria` |
| Representative fig scent in the first screen | `representative-scent` |
| First, middle and base scent notes | `fig-notes` |
| Three application steps | `application-steps` |
| Fragrance families | `scent-families` |
| Product size | `product-size` |
| Four gift cards | `gift-cards` |
| Ingredients by fragrance | `product-information` |
| Thanks and continuation | `hetras-complete` |

| Sejong manuscript sequence | Slide |
| --- | --- |
| Four equally prominent performances | `opening` |
| Audience, rental visitors and information order | `audience-question` |
| Three reference institutions | `reference-decisions` |
| Five menus and separate journeys | `information-architecture` |
| Main performance and ticket-opening information | `wireframe-to-screen` |
| Three purpose-based entrances | `purpose-pathways` |
| Date, program, session and party size | `calendar-and-programs` |
| Performance, exhibition and education | `program-categories` |
| Visit planning | `visit-planning` |
| Reviewing the design with AI | `review-process` |
| Closing | `closing` |

The actual Figma, FigJam, product and site assets retain their existing source records. The wide architecture, user-journey diagrams, wireframes and booking states remain available. The program-type slide describes the types on an authentic program-screen capture; it does not fabricate three live booking states. Gift reversal uses only the previously verified reverse artwork. Other cards do not gain invented reverse images.

## One presentation position

The renderer now uses one `{ slide, beat }` position. Direction keys, wheel gestures, touch gestures and assistive next/previous controls ask the same state transition to advance one meaningful unit. An option click selects the corresponding beat. A gift's verified reverse is another beat, so the first card's front and reverse are traversed before the second card. Moving backward traverses the same steps in reverse and enters the previous slide at its final step. Home and End select the presentation endpoints. Each deck currently has eleven slides and thirty-two meaningful steps.

The existing `/portfolio-shows/` source was inspected for its cue-first progression and coordinated GSAP reveal. The third-portfolio implementation retains its own pure presentation routes and omits that reference's visible playback footer, counters, wordmark and timing UI. A large question scene, controlled comparison, sequential selections, gift flip, diagram exploration and fact emphasis give different content different motion. GSAP controls the heading reveal and left-origin yellow marker; Framer Motion owns the slide, choice and flip transitions. The [21st.dev Text Highlight reference](https://21st.dev/@animbits/components/text-highlight) informed the separate marker-background and foreground relationship. Reduced motion keeps all states reachable and removes decorative travel.

Choice and artwork descriptions move into the main copy column so the actual visual can use the remaining full stage height. Small source rows and image captions no longer sit below every visual. Provenance remains in the data and source documents. Zoom and native dialog controls remain functional, and the actual-site demo is still available at the end. The Hetras continuation is an ordinary current-tab link to `/third-portfolio/pres-2/`.

Native range controls, diagrams, editable elements and open dialogs retain their own keyboard and wheel behavior. Genuine overflowing explanations can scroll without consuming a presentation step. The wheel accumulator and gesture lock permit one presentation step per deliberate vertical gesture. An exiting slide cannot issue an option change against the newly active slide. Invalid slide or beat positions are rejected. Before a control can disappear, become inert or become disabled, focus returns to the main presentation; a same-slide option selection instead keeps focus on the corresponding option button.

## Verification scope

Run the meaningful state-contract checks with `node --test app/third-portfolio/presentation/steps.test.mjs`. They verify the introduction before comparison, the real gift reverse before the next card, direct-choice synchronization, manuscript order, the nested continuation, all forward/backward steps and bounded endpoints. These are state-model checks, not a substitute for actual browser keyboard, wheel, drag or screen-reader testing. Fresh integrated build and rendered checks belong to the task's development journal and release verification.

The five state-contract tests passed after the final content synchronization. Scoped presentation ESLint, the full TypeScript no-emit check and `git diff --check` also passed. An independent check joined each deck's speaking notes, normalized whitespace and compared them with the complete spoken portion of its corresponding source block; both matched exactly after removing the source's parenthesized stage directions and Hetras wrapper quotes. The same check independently verified the source Git blob above. Browser interaction and full application build were not performed by this presentation workstream.
