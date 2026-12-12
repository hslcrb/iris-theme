# Figma source reading for the third portfolio

## Purpose and scope

The December 1, 2026 portfolio brief asks for the actual 2026 hiring-linked work to lead the page,
with selected school evidence, explanatory case studies, dark interactive previews and English/Korean
content. It also specifically asks to read the teacher's text in two Design nodes and to select the
useful parts of a mixed Sejong wireframe board. This record separates retrieved evidence from a
proposed adaptation and from material that could not be read through the connector.

Before reading sources, the research pass read `AGENTS.md` and the full canonical
`docs/portfolio-development-log.md`. The older Figma notes in `docs/portfolio-figma-research.md` refer
to a different file. They are useful historical context but cannot stand in for the newly requested
teacher nodes.

The research operations were read-only. They did not edit Figma designs, publish the board, change
sharing settings or request editor permissions. Account identifiers and incidental personal contact
values are intentionally absent from this public research record.

## Requested teacher guidance

| Source | Requested node | Connector result |
| --- | --- | --- |
| [Detail-page portfolio, teacher guidance](https://www.figma.com/design/i1fKtaHkoXQwtaNsCxhgBm/?node-id=2697-724) | `2697:724` | Connector denied access; the main agent subsequently read the node in the authorized browser viewer |
| [Detail-page portfolio, sequence reference](https://www.figma.com/design/i1fKtaHkoXQwtaNsCxhgBm/?node-id=2330-66) | `2330:66` | Connector denied access; the main agent subsequently read the example in the authorized browser viewer |

The service's returned message was: "Looks like you don't have edit access to this file." A connected
identity check succeeded and exposed view-level access to a Sejong team; this does not establish the
permissions of either exact Design node. Read-oriented metadata and screenshot calls were attempted
after the first failure, so the observation is more specific than a failed write-session request.

The connector result is an access limitation of these operations. It is not evidence that the file is
unreadable in the owner's browser. The main implementation agent was given the exact nodes and asked
to continue through the authorized browser viewer, which it owns for this task. At the time of this
research record, no teacher sentence or ordering rule has been recovered through the connector.
Do not attribute the user's message, an older file or an inferred layout to the teacher. Any later
browser evidence should be recorded with its actual node and observed wording before claiming that
the requested teacher guidance has been incorporated. The following update supersedes that pending
status while retaining the connector failure as part of the research history.

### Browser follow-up: teacher guidance recovered

The main implementation agent successfully opened both exact nodes in the authorized browser viewer
and reported their contents to this source worker. The viewer remained read-only; no source designs
were edited. The observations below are a paraphrase of that direct reading, not quotations recovered
by the failed connector.

Node `2697:724` identifies the existing Sejong opening's four equally weighted performance choices as
a source of uncertainty about where to begin. It asks the redesign to distinguish general audiences
from venue organizers and to reorganize content around purpose and sequence rather than simply
deleting information. Its reference analysis draws on Modu Arts Theater for purpose-based grouping,
Seoul Arts Market for a single first focus and Gangjin Cultural Tourism Foundation for a clear action
within each section.

The resulting plan calls for five global navigation groups; one hero performance accompanied by its
ticket information; three quick routes for booking, group visits and venue hire; a calendar sequence
of day, program, then session/party; performance, exhibition and education tabs; and unified visit
planning for parking, seating and accessibility. The AI process described in the guidance checks the
menu plan against the intent of the references. It should not be reduced to a claim that AI merely
produced screens.

Node `2330:66` contains a teacher's magnesium-product example. Its useful evidence is the presentation
sequence: cover, overview, research/planning, reference analysis, section plan and wireframe,
before/after, final design. The magnesium product, images and claims are not the owner's Hetras
project. The case-study pages adapt the sequence while using only the owner's actual Sejong and
Hetras material. The authentic Hetras design link remains file `01BomXur70DtiulVWCT0mE`, final frame
`3203:594`; it must not point to the teacher's magnesium example as if it were authored Hetras work.

## Accessible Sejong board

The [wireframe practice board](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=0-1)
was accessible through the read-only FigJam endpoint. A session was created successfully for this
board after its contents were retrieved. The returned structure includes original explanatory
diagrams, references, several wireframe stages and unrelated template content. The root frame alone
does not identify the appropriate portfolio evidence.

The two strongest original explanatory groups were read as structured node content and exported for
visual inspection. The exported PNGs were opened individually and compared with their node labels.
They are research captures in the ignored `.lemonade/portfolio-completion/` directory; they are not
automatically approved as finished website graphics.

| Selected group | Exact source | Research export | Observation |
| --- | --- | --- | --- |
| Two user journeys | [Node 13:3633](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=13-3633) | `sejong-journeys.png`, 2400 × 1322 | Clear visitor and venue-hire paths with shared global access |
| Overall information architecture | [Node 73:1092](https://www.figma.com/board/zfSYLSrl68L2yzff3rveZG/?node-id=73-1092) | `sejong-information-architecture.png`, 4800 × 1441 | Five menu groups and explicit consolidation decisions |

The original groups are approximately 4954 × 2728 and 11945 × 3586 respectively. Export bounds clip
some outer annotations, and the second image is too wide to remain legible as a small card. Rebuilding
the selected relationships as responsive dark diagrams is therefore justified by reading and layout,
not merely by a preference for new artwork. Keep the exact source link and identify the output as an
adaptation. The source's light background need not become the portfolio's visual theme.

## Selected evidence: two audiences

Node `13:3633` is headed `두 가지 이용자 여정`. Its HOME node splits into two paths:

| Audience | Observed sequence | Supporting information |
| --- | --- | --- |
| General visitor | Find performances/exhibitions → View details → Book/apply | The first step offers performance, exhibition and education listings, including a calendar view |
| Venue-hire user | Read venue-hire overview → Check facilities → Check dates → Check procedure → Apply | Overview, space size/equipment, availability calendar and documents/review criteria support successive decisions |

The upper annotation explicitly keeps visitor information, news/participation and institutional
information accessible through global navigation from either path. These shared destinations are
not mandatory intermediate steps and must not be drawn as though they are part of the booking funnel.

This is useful evidence of the author's design reasoning: a ticket buyer and a venue organizer need
different routes through the same institution. A portfolio adaptation can let visitors switch the
highlighted route while keeping shared information visible. That is a proposed explanatory interaction,
not a recorded behavior of this static source diagram.

The node supports a claim about proposed information architecture and task separation. It does not
prove that payment, application processing or backend booking is implemented, nor that the design
has improved measured conversion. The case-study copy should maintain that distinction.

## Selected evidence: five information groups

The main heading of node `73:1092` is `전체 정보구조(IA)`. The source identifies the structure as global
navigation as well as information architecture. It distinguishes the visitor entry, venue-hire entry
and common areas.

| Menu group in the diagram | Observed contents | Design decision supported by the source |
| --- | --- | --- |
| Programs | Performances, exhibitions, education, curated/seasonal programs | List and calendar are alternative views of program listings; a separate calendar menu is absorbed |
| Venue hire | Overview, facilities, availability, procedure, application, inquiry | Application is an informed sequence; inquiry remains available throughout the five steps |
| Visitor information | Spaces, directions/parking, amenities, accessibility, attendance guidance, customer support | Practical information remains shared; support consolidates FAQ, inquiries and lost property |
| News and benefits | Notices, events, newsletter/Sejong Culture N, membership | Ticket-opening notices and event lifecycle information have explicit homes |
| Sejong Center | Institutional introduction, Seoul arts companies, ESG, disclosure, cooperation/sponsorship, support | Institutional content is available without displacing the visitor and organizer routes |

The source's legend says `소식과 참여`, while the fourth column is titled `소식과 혜택`. This is an observed
naming variation inside the design source. It should not be silently reported as a perfectly finalized
single vocabulary. An English adaptation can use an appropriate consistent label while documenting
the source relationship.

Two further decisions are especially worth explaining in the case study. First, venue information
depends on the audience: an organizer needs dimensions, equipment and diagrams; a visitor needs
seating and movement information. Second, the availability page absorbs venue-hire announcements
instead of introducing another parallel menu. These are stronger explanations than a generic claim
that the navigation was made "cleaner."

## What was excluded and why

Node `299:1656` is a tall wireframe containing purposeful ideas alongside unfinished or unrelated
content. It includes a restaurant/app navigation fragment, an impossible day value, explicit filler
copy, provisional event material and a contact placeholder unsuitable for institutional publication.
Those elements should not be copied into the portfolio or treated as actual project facts.

Useful concepts in that frame include a prominent first section, quick schedule/booking access,
program categories, first-visit assistance, accessibility/help and a news area. If a historical
wireframe excerpt is needed, select a clean region, identify its stage and explain the relevant
decision. The entire frame is not an appropriate final evidence card.

Other exclusions from the board include generic Website Wireframe templates with stock logo/button
labels (`93:1082`, `93:1130`, `93:1373`, `93:1421`), a Sejong-labelled frame containing recipe/grocery
template navigation (`1:1138`) and unrelated shop/reference material. A frame's project title alone
does not make its contents original Sejong work.

Node `244:1552` organizes reference screenshots by functional role: navigation, first hero, quick
access, several list/grid variants, a combined panel and footer. It supports discussion of section
purpose and comparative reference selection. It does not establish that all eight roles must appear
in every project, or that the copied reference images are the author's delivered UI. The portfolio
can cite the selection method while showing the author's actual work.

## Lemonade improvement made from this evidence

The bundled Lemonade entrypoint already puts explicit user requirements, existing identity and
function ahead of presets. Its original source archive remains unchanged. This pass adds one
conditional route and reference, `references/project-evidence.md`, rather than changing unrelated
rules or installing a separate skill.

The reusable additions address concrete risks exposed by this task:

- A large repository archive can obscure the requested hiring work; the new guide ties project
  ordering to the actual audience and brief.
- A mixed board can launder placeholders and copied references into portfolio claims; the guide
  requires node-level source selection and separates original work, historical ideas and references.
- Read-only source access can fail at one connector endpoint; the guide records the operation's
  limitation and an authorized read-only fallback without inventing missing text.
- A moving card or iframe can look interactive without providing the promised action; the guide
  distinguishes real UI, an honest excerpt, an embedded site and a static capture, including keyboard,
  touch, loading, failure and offscreen work.
- A Korean locale can unintentionally replace the established Latin typography; the guide connects
  localization to script-specific glyph coverage and checks mixed-script rendering.
- Tool lists and credentials can acquire invented precision; the guide replaces ungrounded skill
  percentages with concrete practices and preserves the provided credential facts.

Five companion scenarios in `evals/project-evidence-evals.json` cover these boundaries. They are
marked as specifications without recorded pass results. File validation does not execute their
browser or evaluator workflows. No permission rule, approval requirement, archive checksum or
installed personal skill was changed.

## Verification boundaries

Source reading, node selection and the two exported diagram images were verified during this pass.
The teacher Design nodes remain an explicit connector limitation, resolved for source reading through
the main agent's authorized browser viewer as recorded above. No teacher quotation is fabricated
here. The site implementation, locale behavior,
interactive previews, accessibility and rendered font coverage need their own project verification;
reading a source diagram cannot establish those results.

The new evaluation JSON parsed successfully with five scenarios, and every referenced local resource
resolved. The entrypoint and new guide's local file links resolved. `git diff --check` returned no
whitespace errors. The existing archive verifier confirmed all 2,078 preserved files and 54 source
skill documents, including both archive bundles, with their recorded bytes intact. These checks
validate the documentation package and preservation boundary; the scenarios themselves remain
unexecuted and no browser performance claim follows from them.
