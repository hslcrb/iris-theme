# IRIS development journal

This is the development record of IRIS from the original portal request on 29 November 2026 through the theme and gesture revisions, the three-minute portfolio presentation, the source investigation, deployment, publication of the supplied Lemonade package, and the on-site journal reader on 30 November. Dates and commit times use Asia/Seoul.

The journal was expanded retrospectively on 30 November at the owner's request. It is grounded in the conversation requirements, committed implementations, dated release notes, source documents, and retained browser reports. Where an older report was overwritten by a later test, that distinction is stated. A commit timestamp identifies when a change was recorded; it does not establish the minute at which every preceding experiment happened. Missing experiments, measurements, and failure captures have not been reconstructed as though they were observed.

The original short Portfolio Shows log has been replaced by this continuous account. The filename remains stable so existing repository links still work. The narrative explains the requirements, implementation choices, temporary behavior, corrections, and checks, while the linked research and verification documents retain their more specialized detail.

The 1 December additions continue the record through the Third Portfolio replacement and its full implementation, visual evidence, testing, publication, and release history. Part VIII expands that work into a detailed account while preserving the preceding dated chapters.

- [Part I — the original portal](#original-portal)
- [Part II — automatic appearance, Deep mode, and mobile gestures](#themes-and-gestures)
- [Part III — Portfolio Shows, evidence, and deployment](#portfolio-shows)
- [Part IV — publishing Lemonade and expanding this journal](#lemonade-publication)
- [Part V — bringing the journal onto the site](#journal-reader)
- [Part VI — date index and the third portfolio](#date-index-and-third-portfolio)
- [Part VII — rebuilding the Third Portfolio as an AI-native hero](#ai-native-third-portfolio)
- [Part VIII — the complete AI-native hero implementation and release account](#ai-native-hero-complete-account)
- [Part IX — Suwon, from restoration to a living field](#suwon-narrative-hero)
- [Part X — a complete, bilingual portfolio around the work](#complete-bilingual-portfolio)
- [Recorded commit sequence](#recorded-commit-sequence)

<a id="original-portal"></a>

## Part I — the original portal

### 29 November 2026 — defining the portal before drawing the page

IRIS began with a specific request: make a long, expressive entrance to Rhee's work, using Next.js, English copy, a black-and-white interface, strong scroll transitions, occasional color photography, and an iris as the central image. The owner described a practice that includes thought, art, philosophy, and making. The page had to introduce that connection and lead to existing projects and writing. It was one entrance into an existing personal web presence, rather than a replacement for every project site.

The visual constraints were unusually concrete. The brief rejected visible borders, decorative shadows, character emoji, text-hover effects, and invented technical language such as an announcement that a neural connection had activated. That removed many familiar ways of making a page look busy. Scale, spacing, image placement, black-and-white reversal, and movement had to carry the composition. The requested flashes of color were retained as photographic interruptions and a brief RGB accent. They did not become a general palette for the interface.

The initial design record considered a conventional portfolio grid and a complete WebGL environment. The grid did not provide the requested sense of an unfolding introduction. A WebGL world would add loading and interaction costs to a page whose main material was language, photography, and links. The chosen structure was an editorial sequence: a large opening, a perspective section, a color interruption, a horizontal visual essay, selected work, an introduction to the practice, writing, and onward destinations. That sequence is recorded in [the original design document](superpowers/specs/2026-11-29-iris-design.md).

The first implementation used a long document with GSAP ScrollTrigger. A later request would make actual fullPage.js mandatory for the portfolio presentation. These are two different stages of the project. The original home page was not retrospectively described as a fullPage.js implementation just because it contained full-height and pinned scenes.

The original title, “The world of Rhee,” and the short role line, “Thinker. Artist. Maker.” came from the owner's stated direction. They were editorial positioning. They were not presented as an academic appointment, an award, a client list, or a quotation from a published essay. This distinction affected the content throughout the build: a personal introduction could be expressive, while descriptions of projects still needed identifiable evidence.

### 29 November 2026 — checking the person, the work, and the destinations

The first content pass used the public personal website and repository READMEs. The personal site connected the names Rheehose, Rhee Creative, and the owner's Korean name. Its About page described earlier Scratch, line-following RC-car, and 3D-printing experiences, followed by a return to coding and a period of learning and recording projects. IRIS did not copy the site's self-reported project counts or maintainability percentage into a set of promotional metrics. Those numbers were unnecessary to explain the portal and had not been independently audited.

Four projects supplied concrete destinations for the main page. LabelStudio was described as a local creative workspace for design, media, and code, based on its repository. pka2xml was described as a Packet Tracer conversion and inspection toolkit with a shared C++ engine and several interfaces. HANBOM DATA was described as an independent service for school information, with website, API, and MCP access. The Samsung Lions concept was identified as an independent fan project. Calling that last project an official club website would have changed the meaning of the work, so the distinction stayed in the copy.

The project information was placed in [lib/content.ts](../lib/content.ts). The page could therefore give each project its own large word and visual rhythm while keeping names, descriptions, and destinations in one data source. The four words—MAKE, OPEN, SHARE, and FEEL—were part of the editorial composition. They were not technical categories claimed by the source repositories.

The writing section required a different decision. The public journal and reader did not return articles during the review. A separate blog hostname also did not resolve. There was no basis for inventing essay titles, publication dates, excerpts, or a philosophical bibliography. The implemented page linked to the actual journal destination and used original connective copy. [The content-source record](content-sources.md) explains which statements came from public records and which were written for the page.

The result was a portal whose links were real even where the introduction was poetic. About, projects, writing, archive, contact, and GitHub led to existing destinations. The chapter index led to actual page fragments. This mattered because an expressive site can easily accumulate controls that only resemble links. Every outward invitation here needed somewhere to go.

### 29 November 2026 — applying Lemonade to this brief

The supplied Lemonade package was already present locally in a nested archive directory. Its active entry point was `lemonade-skills-main/lemonade-skills-main/SKILL.md`. The package combines an active guide, reference material, command-line inspection tools, preserved source bundles, and their notices. Those parts have different purposes. A historical source document inside the archive is not a second instruction to install another skill or reconnect a private repository.

Two parts of the guide were particularly relevant. First, the actual content and the user's existing identity take precedence over a style preset. Second, a section should have a purpose that can be described through its content, evidence, action, and state. For IRIS, that meant preserving the owner's monochrome direction and actual project destinations rather than selecting a random palette or filling a standard sequence of cards.

The guide's code and markup contract also suited the implementation: readable authored code, native semantics, stable fragment targets, and explicit browser verification. Its motion guidance did not make animation a substitute for readable content. The page still needed to work when movement was paused, when reduced motion was requested, and when JavaScript was unavailable. These conditions were designed into the underlying document and then checked in the browser.

Lemonade's source library contains inherited research and example measurements. Those records were not treated as fresh research performed for IRIS. The project did not claim to have re-evaluated every site in the package or to have run every bundled tool. The relevant guidance informed the composition and review. The implementation and verification records identify what was actually built and checked in this workspace.

At this stage, the package was kept out of the public repository. It informed the build but was not part of the website runtime. That was a publication choice, not a technical requirement. The owner later explicitly requested that Lemonade be included in the public source; the final entry in this journal records that change and the checks needed to preserve the supplied files.

### 29 November 2026 — making the iris and the photographic sequence

The main flower was generated through Magnific for this project. The source record identifies the connected Free-plan generation, model selection, creation link, and original size of 864 × 1152. The requested image was a single sculptural white iris, with folding petals and a slender stem, isolated against black. It had no vase, surrounding scenery, lettering, or frame. That composition gave the page a flower that could sit between very large letters without becoming a separate illustration panel.

The generated file was converted to WebP. Its black background was handled in CSS through inversion and blending on the white opening. The page did not need a second generated image for every background state. The later dark edition would require a careful review of those filters and blend modes, because a flower prepared for a white surface does not automatically remain legible when every surface is reversed.

Four Unsplash photographs supplied different kinds of visual material: a purple iris, architecture, sea foam, and an orange poppy. The source pages, creators, image endpoints, and licensing observations were recorded in [public/images/SOURCES.md](../public/images/SOURCES.md). The images were illustrative. Nothing in the page claimed that Rhee had photographed them, visited the architectural location, or made the objects shown.

The purple iris became the color interruption. At the start of its scroll interval it was enlarged and grayscale; as the visitor moved down, its crop opened and the original color returned. The nature, architecture, and water images formed the three-panel visual essay. They were selected to support different observations, rather than to imply three additional portfolio projects.

Actual screenshots of HANBOM DATA, the Lions concept, and pka2xml were also investigated. They contained Korean interface text. Under the initial all-English landing-page direction, those captures remained outside the published main-page assets, and the project entries used English typography. This decision later changed for Portfolio Shows, where the owner specifically required genuine screenshots as evidence. Original Korean interface text could then remain visible within the evidence, while newly written captions and narration stayed English. The two decisions belong to different briefs and are recorded separately.

### 29 November 2026 — building the document and the scroll behavior

The application was built with the Next.js App Router, React, TypeScript, GSAP, and CSS. It used a static export served by Cloudflare Workers Static Assets. The page's interactions ran in the browser. There was no public editorial requirement for a database, so the initial portal did not add one simply because a database connector was available.

[components/iris-experience.tsx](../components/iris-experience.tsx) held the main composition and its interactive behavior. The page used semantic sections with stable IDs. An IntersectionObserver updated the current chapter indicator. A native dialog provided the chapter index, including Escape behavior, backdrop dismissal, and focus restoration. The initial verification checked that the menu opened, closed, and returned focus to its trigger.

The cover animation brought the four letters into view, introduced the flower with rotation and scale, and gave the inner flower a slow repeating drift. A separate scroll timeline moved the title and flower as the opening left the viewport. The distinction between entrance motion and scroll motion avoided making one animation responsible for every phase of the scene.

The perspective section used the `--ink` custom property to control background wipes behind the short statements. ScrollTrigger moved that value from zero to full coverage as each line crossed its reading interval. Large background words moved more slowly across the section. Project words and the About photograph received related scroll transforms. The point was to make the document change as it was read, while preserving the words as actual text.

The horizontal essay needed two interaction models. On a sufficiently wide screen with motion enabled, ScrollTrigger pinned the section and translated its track according to the measured difference between the track's scroll width and visible width. On mobile, with reduced motion, or after Pause Motion, the track used native horizontal scrolling. The previous/next controls operated on the active model: they moved the document through the pinned interval on desktop, or moved the native track by its visible width otherwise.

This distinction exposed a navigation detail. A chapter link to the visual essay could not simply rely on the element's ordinary document position after pinning. The code used the named `iris-gallery` trigger to align the fragment with the beginning of the pinned interval. It also refreshed measurements when fonts were ready and on window load. Hash changes were handled explicitly. Cleanup removed listeners and reverted the GSAP media context so a later render or motion change would not leave an old pin behind.

The layout review included the fixed navigation and short viewports. A gallery can be horizontally correct while its heading and controls are obscured by a fixed header. The retained verification record reports the correction and checks at 1280 × 600, as well as desktop, tablet, and mobile widths. It does not retain every pre-fix screenshot, so this journal does not invent a more precise visual failure history than the record supports.

### 29 November 2026 — verification and the first publication

The first production verification ran the build, TypeScript, and ESLint checks. TypeScript 6 was used because the installed ESLint integration did not support the attempted TypeScript 7 setup. That compatibility decision was recorded with the build rather than hidden behind a generic statement that dependencies were current.

The in-app browser connection timed out. Local headless Microsoft Edge through Playwright provided the successful browser checks. The record therefore names Edge and does not claim that the unavailable browser surface completed a review. Screenshots and machine-readable results were retained locally in `.lemonade/`.

The checks covered desktop 1440 × 1000, tablet 768 × 1024, mobile 390 × 844, and a short desktop viewport. They checked horizontal overflow, missing images, JavaScript errors, unique IDs, and link destinations. The About fragment settled below the fixed navigation. Entering the gallery from the chapter index started at 01 / 03; Next advanced to 02 / 03. A dispatched mobile touch swipe advanced the native gallery by 390 pixels. Pause Motion restored native scrolling. Reduced-motion headings remained visible, and the JavaScript-disabled page remained readable at 320 pixels.

These checks established specific behavior in the tested browsers and viewports. They were not a full assistive-technology certification or a physical-device Safari test. That boundary matters when recording a development process: a passed screenshot and a passed touch script answer useful questions, but they do not answer every possible accessibility or device question.

The initial Cloudflare release used deployment `eed22a47b1ce4ed297dfa560b7958f11`. It contained 47 files totaling 2,728,638 bytes. Both the custom domain and Workers preview returned successful HTTPS responses. Sixteen checked JavaScript, CSS, and image assets matched the local build hashes, and an unknown route returned 404. The build output was the deployed artifact; local reference material and source research were not served by the Worker.

GitHub publication encountered HTTP 401 from the existing `gh` authentication. The owner explicitly deferred the repository upload while work continued. The site deployment and GitHub publication were therefore separate events. The initial commit, [05ec40a](https://github.com/hslcrb/iris-theme/commit/05ec40a), records the portal and its deployment work; it does not establish that the public repository was already available at the first deployment. When the owner later said GitHub authentication was ready, publication resumed without replacing the existing local work.

![Initial IRIS portal captured during the original browser review](images/development/initial-portal.png)

The retained opening capture shows the original white edition: the oversized name, central flower, English introduction, chapter index, and motion control. It is a historical capture, not a new screenshot of the later presentation route.

<a id="themes-and-gestures"></a>

## Part II — automatic appearance, Deep mode, and mobile gestures

### 30 November 2026, 00:13–00:15 — Giving the original page an automatic inverse edition

The first theme change kept the original white edition as the default and added a black counterpart through CSS. [360c844](https://github.com/hslcrb/iris-theme/commit/360c84433d0812dac209464210ef83461438dd49), committed at 00:13:55 Asia/Seoul, introduced `prefers-color-scheme: dark`; [fd59c7a](https://github.com/hslcrb/iris-theme/commit/fd59c7a73f5c92e7ed3c53d66f16f69159d873e9) recorded its deployment. There was no theme button, saved setting, or JavaScript decision required for the automatic appearance. The implementation responded to the effective preference exposed by the browser. It did not independently inspect the operating system and browser settings as two separate conditions.

An inverse edition meant preserving the page's alternation. The white body became black, while previously black manifesto, project, and dialog surfaces became white. Foreground colors exchanged roles with their backgrounds. This was a deliberate visual counterpart of the existing composition, rather than a uniform dark surface. The default values remained white paper and black ink, preserving the starting light palette.

Artwork needed more than exchanging two colors. The hero and closing flowers used an inverted grayscale image with multiply blending on white. In the dark edition they used grayscale without inversion and screen blending. The About flower had its own filter because its surrounding surface inverted differently. Color photographs retained their original filters and colors. The fixed header continued to use literal white text with difference blending; replacing every white value mechanically would have broken its contrast over changing scenes.

The scroll-driven typography also exposed a naming collision. `--ink` already represented a percentage inside each animated line, while the new theme used that name for a color. CSS and GSAP were changed together to call the progress value `--wipe`. The line's gradient received two opaque theme colors, with the white lettering still using difference blending. This kept both sides readable during the transition, including its halfway state.

The retained `theme-verification.json` records opposite foreground/background pairs, unchanged photo filters, no theme controls, empty browser storage, and no page errors. The accompanying script checked desktop 1440 × 1000 and mobile 390 × 844, wipes at 0%, 50%, and 100%, dialog focus, gallery movement, live preference changes without a scroll jump, and initial dark rendering with JavaScript disabled. These were browser checks against an exported build, not a certification of every operating system's appearance settings.

### 30 November 2026, 00:21–00:22 — A temporary edition with dark backgrounds everywhere

The next request changed what “dark” should mean: all backgrounds should remain black or charcoal. [698100a](https://github.com/hslcrb/iris-theme/commit/698100a1fa396dac1f9c564b45b3ecd10478dc88), at 00:21:00, replaced the inverted white panels with dark ones. [97e3693](https://github.com/hslcrb/iris-theme/commit/97e36934a79ba794291c8c89c76622f0180b195f) recorded the release. This was an intermediate behavior; it is not the final automatic theme.

The change introduced separate panel, focus, and wipe tokens instead of forcing every purpose through paper and ink. The body stayed `#000`; section, project, About, and dialog panels became `#080808`. Focus, selection, and text-wipe fills used `#242424` with light text. The About photograph stopped inverting, keeping its dark backdrop. Header and reading-tool focus received explicit values because their fixed difference-blended layers had separate contrast requirements.

The wipe treatment changed materially during this interval. A charcoal fill moved over a dark base, and the text used normal blending. That produced a fully dark page even while the highlighted text animation advanced. It was therefore different from both the original white edition and the preceding inverse edition, despite sharing their layout and scroll behavior.

The saved surface report enumerates the body, chapter dialog, main sections, four project-art panels, and About image. Every resolved background was black or `rgb(8, 8, 8)`. The verification record also covers dark focus and wipe fills at three progress points, readable light text, mobile gallery movement, no horizontal overflow, live appearance changes without losing position, and CSS-only dark rendering. Build, lint, and type checks passed. The later work retained the useful token separation while revising which appearance should activate automatically.

### 30 November 2026, 00:36–00:39 — Restoring automatic inversion and hiding a second black mode

[05245e6](https://github.com/hslcrb/iris-theme/commit/05245e6bdda4df924acbb684167b0b31c9a64ed0), at 00:36:29, restored the automatic inverse edition and moved the uniform dark treatment into a separate, hidden Deep mode. [51859ed](https://github.com/hslcrb/iris-theme/commit/51859ed16ef63482a48fa46aa99f13290e194936) recorded deployment. Holding Alt while typing D, E, E, P toggled a root attribute. Repeating the sequence removed that attribute and returned to whichever automatic preference was current. This first release kept the override only in memory; reloading cleared it.

The listener recognized physical key codes, allowing the same positions to work when the character produced by the keyboard layout differed. Matching keys prevented their default action because Alt+D could otherwise focus the address bar. The implementation checked the event's composed path for editable elements, including inputs, text areas, selects, contenteditable content, and textbox roles. It rejected composition and Ctrl, Meta, or AltGraph combinations. Repeated keydown events did not advance the sequence. A wrong key, an interval over three seconds, releasing Alt, window blur, or a visibility event reset progress. The component returned no visible markup.

Selection needed its own tokens. Sharing focus and selection colors had been adequate for the temporary charcoal edition, but the requested Deep selection was white with black letters. Focus could remain charcoal while selection inverted strongly. Wipes returned to a white fill over `#080808` with difference-blended lettering. On an ordinary dark paragraph, selected text appeared black on white. On a fully white wiped line, the compositing produced the converse appearance: white letters against a black selection. Computed selection colors alone did not establish that final appearance, so the verification included selected-text screenshots and a real mouse drag across paragraph text.

The explicit Deep body selector also ensured the built-in 404 inherited the override instead of retaining its own background. Theme-color metadata changed to black on entry and returned to its original light/dark pair on exit. Automatic preference changes did not displace the reader, and they did not cancel an active Deep override.

The keyboard suite exercised activation inside the chapter dialog as well as on the page, false activations, focus contrast, wipe progress, mobile overflow, and gallery navigation. Korean-layout characters were tested with synthetic keyboard events carrying the expected physical codes; that is narrower than native IME certification. Blur and visibility guards likewise included dispatched events. The contemporaneous verification describes the nonpersistent release; the retained Deep script was later updated to assert persistence, so its current contents should not be mistaken for an untouched copy of this first test run.

### 30 November 2026, 01:20–01:22 — Remembering Deep mode before the first page paint

[756247d](https://github.com/hslcrb/iris-theme/commit/756247df5a9c11e921b501620a0621c62f7e1091), at 01:20:19, made the override persistent. [e4cc565](https://github.com/hslcrb/iris-theme/commit/e4cc5656cc5af0c78f15fc509ff4cb21981dcd87) recorded deployment. The shared color-mode module defined the `iris-color-mode` storage key, stable automatic metadata colors, and one function for applying or clearing Deep. Enabling stored `deep`; disabling removed the entry instead of saving a forced light preference. Returning to automatic therefore followed subsequent browser preference changes correctly.

A client effect alone would restore the saved state too late to guarantee the first body frame. A small synchronous head script read storage and set the root attribute before the body could paint. The HTML element acknowledged that intentional pre-hydration attribute change. Storage access was guarded in the bootstrap, initial client read, toggle, and storage-event handler. If access threw, the current page still accepted the shortcut; it simply could not promise a remembered choice.

The work record identifies a hydration problem caught during implementation: changing theme-color metadata in the early script could leave an extra meta element after hydration. The committed solution kept the bootstrap limited to the root attribute and updated browser metadata after hydration through stable defaults. The distinction mattered. The page palette could be correct immediately, while browser chrome settled after the client mounted. The final test asserted exactly two theme-color elements rather than treating a correct-looking page as sufficient evidence.

Cross-tab behavior used the browser storage event. Changes to the relevant key, or clearing storage, updated the other open page and reset pending input. Cleanup removed listeners without removing the persisted root state. The test opened another page in the same browser context, checked restoration on arrival, and verified enable and disable propagation. Separate tests replaced access to localStorage with a throwing getter and confirmed that page-level toggles still worked without errors.

For the early-paint check, the script blocked every Next.js JavaScript chunk, observed the body as it appeared, and inspected its first animation frame. The stored Deep attribute was already present and the background was black. This is specifically evidence for the inline bootstrap without the application bundles. It is not evidence that a stored override can run when all JavaScript, including that inline script, is disabled. Automatic CSS themes continued to work in the separate JavaScript-disabled test.

### 30 November 2026, 01:20–01:22 — Making native scrollbars part of the monochrome layout

The same persistence release restyled the actual scrollbars throughout the page, chapter dialog, and native gallery. The standards fallback requested thin scrollbars with transparent tracks. In engines supporting the WebKit scrollbar selectors, it used a 4px width and height, a 112px minimum vertical thumb, a 64px minimum horizontal thumb, and a foreground tint at 28% opacity. Buttons and corners did not introduce visible blocks. Forced-colors mode substituted a system text color for the translucent thumb.

Using `currentColor` made the thumb follow its own surface. A white automatic-dark dialog needed a dark thumb even though the page behind it was black. The root received its ink color explicitly, and the gallery's previous scrollbar-hiding rules were removed. Native scrolling remained available when the animated gallery was paused or reduced motion was active.

The root also reserved a stable scrollbar gutter. When the chapter dialog opened, a selector on the root hid background scrolling, avoiding two simultaneous vertical scrollbars. The persistence script measured body width before opening a short-screen dialog, verified that the width stayed unchanged, scrolled the dialog independently, and checked that Escape returned to the same page position.

The retained report contains computed styles for the page, dialog, and gallery under light, Deep, and automatic dark palettes. Screenshots were taken with Chromium's default scrollbar-hiding launch flag disabled. The mobile gallery still advanced by one full panel, and the page had no horizontal overflow. These checks support the requested styling in the tested engine. Native overlay visibility and minimum-thumb interpretation remain browser-dependent; the implementation did not replace scrolling with a simulated scrollbar.

### 30 November 2026, 01:39–01:41 — Adding five touch taps to the existing wordmark

[52808f1](https://github.com/hslcrb/iris-theme/commit/52808f1f18002a8d0ad1cd9042ca71eb5701c353), at 01:39:23, gave mobile visitors a way to reach the same stored mode. [7b636ee](https://github.com/hslcrb/iris-theme/commit/7b636ee366a9f0a38a51cfbdf2fbc8dd9f847a50) recorded the release. The existing iris anchor became the trigger; no new button or explanatory copy appeared. Touch and keyboard inputs called the same toggle function, so either could reverse the other's change.

The recognizer counted completed primary touch contacts, not generic clicks. Each contact had to finish on the same logo, within 500ms, without moving more than 12px. A gap over 700ms restarted the count. Moving away and returning still invalidated a contact because movement was checked while it happened. Other pointers, cancellation, outside touches, keyboard input, blur, visibility changes, and synchronized storage changes reset the sequence. The anchor used `touch-action: manipulation` to avoid double-tap zoom without disabling ordinary panning and pinch zoom.

This implementation deliberately retained the anchor's native back-to-beginning action on every tap. That decision is visible in the source comment. Five taps activated Deep, but someone discovering the gesture midway down the page also navigated upward. The initial tests verified both the five-tap toggle and ordinary single-tap navigation; they did not establish an in-place gesture because that behavior did not exist yet.

Playwright touchscreen input and CDP touch streams checked four versus five taps, reload persistence, the child dot as a valid target, slow gaps, long presses, drag-away-and-back, cancellation, and multitouch. Mouse and keyboard link activation did not count as touch taps. Blocked storage still allowed toggling in the current page. These were emulated mobile tests in headless Edge, not physical-device Safari tests. The next change addressed the navigation behavior explicitly rather than rewriting this release as though it had always stayed in place.

### 30 November 2026, 01:52–01:53 — Separating ordinary navigation from a touch burst

[e18731b](https://github.com/hslcrb/iris-theme/commit/e18731bbb72083c8a1bd48cfe6333c15a4c67460), at 01:52:28, changed the contract: one isolated touch should navigate, while a rapid five-tap gesture should preserve the current scroll position and URL. [e261fc7](https://github.com/hslcrb/iris-theme/commit/e261fc752ffc3bceb39b2f4aa4170e8bf9dd692b) recorded deployment. Distinguishing those outcomes required waiting briefly before honoring the first touch click.

The new timer initially waited 700ms after release. If no other gesture arrived, it replayed the original anchor's click with a bypass flag. A second touch canceled pending navigation immediately on pointerdown, even if the finger remained held across the original deadline. Two, three, or four taps followed by silence did nothing. The fifth toggled Deep and reset the tap count, but deliberately retained the fact that this was a burst. An accidental sixth tap could not become a new isolated navigation. Ten continuous taps could toggle twice.

A capturing click handler suppressed touch-generated anchor clicks. This was separate from the passive pointer listeners: canceling pointerup alone was insufficient to stop a later anchor click. Keyboard activation, modifier-assisted clicks, real mouse input, and the intentional replay retained their native behavior. Outside input, dragging, cancellation, wheel movement, blur, visibility events, storage synchronization, and unmounting cleared pending work.

The navigation suite placed the page at a scrolled position with an existing fragment, then compared horizontal position, vertical position, and the entire URL after every tap and after a quiet interval longer than the timer. It exercised enable and disable under both automatic palettes, repeated the checks with animations active, and tested incomplete bursts, an extra sixth tap, continuous ten taps, and a held contact crossing the timer boundary. It also verified ordinary mouse and keyboard navigation. That made “in place” a measured invariant throughout the sequence, rather than only a check of the final theme attribute.

### 30 November 2026, 01:56–02:04 — Fixing delayed clicks and reducing the single-tap wait

One navigation path remained after the first correction. A synthetic batch of delayed legacy mouse compatibility clicks reproduced a leak: suppressing the first click cleared the recent-touch marker, allowing a later queued click to navigate. [e6a7be7](https://github.com/hslcrb/iris-theme/commit/e6a7be71189fb25795bcecf47d3c17b1d0c0df10), at 01:56:57, retained that marker until expiry. [952aba1](https://github.com/hslcrb/iris-theme/commit/952aba1b722c8eb7676486e734af53fabbce2ec6) recorded deployment. The reproduction was synthetic; it demonstrated a vulnerable event sequence without claiming every physical browser produced it.

[eae7222](https://github.com/hslcrb/iris-theme/commit/eae7222ee17e2552251ca441b25d58f3a77c7244), at 02:02:57, shortened the isolated-tap wait to 300ms. At this stage the entire rapid-tap window also became 300ms. Keeping a 700ms first-to-second window while navigating after 300ms would have allowed navigation before the recognizer could decide whether the second tap belonged to the same burst. The initial correction therefore kept those two deadlines consistent.

Compatibility clicks received their own 1000ms grace period, independent of the new gesture window. The guard began on contact and refreshed on release. It did not add another delay to normal navigation. The legacy regression dispatched two mouse clicks 400ms and 550ms after the touch sequence and verified that both were canceled, the fragment and position stayed unchanged, and a subsequent real mouse click still navigated. The release record measured approximately 301.5ms from touch release to the replayed single-click action. [fb01213](https://github.com/hslcrb/iris-theme/commit/fb012135ffd12ca3659b03187b770f5736d0d305) recorded publication. Later tests overwrite the shared navigation JSON, so that historical measurement belongs to its dated verification entry.

### 30 November 2026, 02:21–02:23 — Allowing a slower continuation after the initial double tap

[ca165d9](https://github.com/hslcrb/iris-theme/commit/ca165d9728375a31bfa90164312964522d1026a9), at 02:21:38, made the gesture more forgiving without restoring the slow single-tap response. The first two taps had to begin a quick burst within the initial 300ms window. Once the second completed, subsequent contacts could continue within 700ms. [a3f41df](https://github.com/hslcrb/iris-theme/commit/a3f41df5381b450a070d1ecd3fed4bf22d117cf1) recorded deployment.

The state already tracked whether single-tap navigation remained eligible. That flag became the source of the current deadline for both pointerdown validation and the quiet-period timer. Reusing the same phase rule avoided a mismatch where a touch could pass one deadline but be rejected by the other. The 500ms contact-duration and 12px movement limits remained independent. Expiry or interruption restored the initial phase. A completed toggle retained the continuation phase until quiet, so a sixth tap did not cause a delayed jump and ten continuous taps remained valid.

The expanded run recorded later gaps around 632–650ms while enabling and disabling Deep in place under light and dark preferences. An 850ms interruption expired an incomplete burst; later contacts did not inherit stale counts. Tests also held a new finger contact across the initial and continuation deadlines. The latest retained navigation report records a 301.9ms isolated-tap delay and no page errors. Its script was subsequently adjusted to request a shorter artificial wait while still asserting measured continuation gaps above 300ms and below 700ms. The recorded samples and the current script are related evidence, not interchangeable snapshots of one run.

### 30 November 2026, 02:33–02:34 — Acknowledging the second tap without moving the target

[4551946](https://github.com/hslcrb/iris-theme/commit/455194619add70dbdf8c15749708f633f63ca1c2), at 02:33:10, added a small acknowledgment when the initial double tap armed the longer sequence. The iris lettering scaled from 1 to 0.9 and back over 240ms. A new inner glyph wrapper carried the animation; the anchor itself retained its size and position. There was no hover effect, outline, shadow, new button, or added instruction. The fifth tap still controlled the theme change.

Feedback had a separate timer and cleanup function. Resetting an interrupted gesture removed its attribute, and unmounting cleared both timers. The acknowledgment condition ran only while navigation was still eligible and the count reached two. Consequently, continuous ten taps produced two theme toggles but only one acknowledgment; tap seven did not pretend to begin a fresh gesture. Reduced Motion and the page's Pause Motion setting replaced scaling with a brief static opacity change to 0.65, then restored the lettering.

The feedback script captured state inside pointerup rather than relying on a later remote inspection that could miss a 240ms animation. It inspected the actual animation duration and transform keyframes, compared the anchor rectangle and scroll/URL coordinates at every tap, and checked that the first four taps changed neither theme nor saved preference. It counted controls and compared visible text before and after. It also tested interrupted feedback, reduced motion, paused motion, and continuous ten taps. The retained report records a successful live-origin run with no page errors.

[0ca5f1c](https://github.com/hslcrb/iris-theme/commit/0ca5f1cb947584a870528035ef11c9b961694289), at 02:34:59, recorded the release of application commit 4551946: both HTTPS origins returned 200, seventeen checked assets matched the build hashes, and an unknown route returned 404. Build, lint, type, and whitespace checks were recorded as passing. That closes this theme sequence; later portfolio work belongs to subsequent chapters. The account is retrospective, grounded in implementation diffs, dated verification entries, and retained scripts/reports. It preserves temporary behavior and test limits instead of presenting every iteration as the final design.

<a id="portfolio-shows"></a>

## Part III — Portfolio Shows, evidence, and deployment

### 30 November 2026 — Turning the portal into a presentation

The next substantial extension of IRIS was `/portfolio-shows/`: a presentation inside the existing Next.js site, with a three-minute core and a detailed reading edition. The brief required the current Sejong Center renovation, three WHY arguments, three HOW arguments and three WHAT arguments for every selected project, and an English script. IRIS was also introduced as Rhee's additional stage name. The task was therefore both editorial and technical. A striking screen alone would not establish what the projects actually solved, and a collection of repository descriptions would not produce a usable presentation.

The existing portal already supplied the visual and behavioral baseline: large typography, black and white surfaces, photographic color, GSAP motion, automatic appearance, and a persistent hidden deep mode. Those decisions carried into the presentation. It received its own route, controls and lifecycle, while the original landing page remained an entrance to the wider work. The design record in `docs/superpowers/specs/2026-11-30-portfolio-shows-design.md` rejected an embedded slide deck and ordinary scroll article for this particular brief. The selected structure used fullPage.js for viewport-sized section movement and a separate controller for revealing arguments within each section.

The user had delegated project selection and implementation decisions. Work proceeded directly, with a written specification and implementation plan serving as reviewable records rather than another permission gate. Before final copy was written, research was divided into repository evidence, personal and PDF sources, and Figma and live-screen evidence. Those streams had different access limits and could not be treated as interchangeable proof.

### Clarifying the exact research scope

An early ambiguity changed the research plan. “채용연계 2026” referred to a specific GitHub Star List, not a general hiring theme. The authenticated account inventory contained 776 repositories, but counting accessible repositories did not mean understanding all of them. The exact list was enumerated, including pagination, and contained five entries: `firstclass`, `frontend-lecture_hslcrb`, `himedia-73days-academy-web`, `hifive-himedia-sangse`, and `resejongnewpac-himedia`. Their HEAD hashes were recorded so the eventual claims referred to a reproducible source snapshot.

The GitHub connector was used first; `gh` and repository clones supplied complete trees and histories where the connector's discovery surface was insufficient. A separate private archive list and an older seven-repository count were identified as different scopes. Neither was silently substituted for the current five-entry list. The request also mentioned “eclass.” Searches in these repositories and the inspected main-portfolio tree did not resolve that label to a specific file or project. Unrelated code identifiers were not promoted into an invented match.

Every tracked path in the five repositories was inventoried. Source extraction then separated authored text, repeated files, generated output, vectors, binaries and vendor material. Exact Git-blob duplicates were mapped before semantic review. This mattered particularly in `firstclass`, where many classroom variations share the same HTML. Treating every pathname as an independent original product would have inflated the body of work. Raw clones and working ledgers stayed in ignored research storage; the public record was the sanitized `docs/portfolio-repository-research.md`.

### Recovering rationale without inventing a biography

The personal-source investigation found the strongest Sejong rationale in the original 62-page analysis PDF. Its complete extracted text was read, and the journey, IA and wireframe diagrams on pages 43, 44, 49 and 50 were visually checked. A separate ten-page Studio Kyle analysis supplied earlier evidence of the same working habit: following a site's identity and work examples toward a concrete enquiry. Studio Kyle was a reference analyzed by the author, not a client or an authored website.

The Sejong analysis separated a visitor choosing a performance from an organizer hiring a venue. It also distinguished someone ready to book from someone still exploring. That supplied the presentation's central question: what does someone need to see before taking the next step? The analysis's criticisms remained design judgments. They were not converted into measured search-time reductions, conversion improvements or findings from a user-study sample that the sources did not establish.

Other access produced narrower evidence. Relevant ChatGPT and Codex work records helped locate presentation scripts and prior editing preferences, but those histories were selectively reviewed. Prior assistant summaries were leads to primary artifacts. Gmail confirmed the IA artifact and an older résumé attachment; the unsupported attachment was not read. Google Drive search found no matching Sejong document. The private blog editor required reauthentication, and the public reader returned no published posts at that time. Notion also contained an unrelated designer template, whose credentials were excluded. These limits are recorded in `docs/portfolio-personal-research.md`; none became an excuse to manufacture a philosophical biography or completed career achievement.

### Selecting two projects and correcting the claims

The existing presentation flow in `hifive-himedia-sangse/docs/presentation-flow.md` already paired Sejong and Hetras. That pairing gave the three-minute show two different but related decisions: finding a performance and choosing a scent without a physical sample. The final structure used two major projects rather than crowding the core with every course exercise. Supporting repositories informed the research record, while the main presentation gave each selected case room for nine arguments.

Sejong's WHY section came from the original analysis; its HOW section was checked against `components/HeroSlide.tsx`, `app/programs/page.tsx` and `components/HomePathways.tsx` in the current repository. The WHAT section initially risked becoming a generic list of shared components and connected pages. Review made its third argument more concrete: the sample booking flow separates temporary seat holds from unpaid reservations. `src/booking/experience-gateway.ts` implements an instance-local demonstration. The script explicitly says it does not issue a real ticket. Authenticated server booking, payment approval and ticket issuance were not collapsed into that demonstration.

Hetras required similarly careful corrections. Mango Seed Butter is the product name or ingredient context; No.17 Fig is the representative scent. The old Fig card already had three stages of notes, so the redesign could not claim to have invented that information. Its contribution was hierarchy and space: an isolated sequence in place of a cramped paired card. Coconut, lily of the valley and wood are representative cues, not the entire note or ingredient list. The eleven-section plan was kept as a planning artifact; the live final page has seven main sections. Finally, the assertion that the implementation contained readable web text was checked against its actual HTML, including headings, paragraphs and structured lists, rather than inferred from screenshots.

Several tempting technical claims were left out. The Hetras implementation uses native HTML, CSS and JavaScript; presenting it inside a Next.js portfolio does not make that original project a Next.js application. Sejong's preserved AI component and optional service configuration did not prove that an external model was active in the current site. Its CMS architecture included actual editing and publishing contracts, but integration status text and a constructed comparison URL did not prove an end-to-end GitHub publishing service. The show therefore stayed with visible, sourced behavior. This restraint made the eighteen claims more defensible than a longer technology list would have been.

### Separating current screens from historical design evidence

The verified Figma URL unlocked read-only inspection after general connector browsing and native Figma access proved insufficient. The existing presentation contained thirteen slides, but its Sejong closing link still pointed to `/v5/`. Those embedded screenshots were useful historical evidence and were retained only in the working research area. They were not labeled as the current application. The current Sejong repository had consolidated the renovation into a root application on 26 November, so new screen evidence came from `https://renewsejongpac.rhee.life/` and its current program and visit pages.

Hetras Figma exports documented the product-first hero, the expanded Fig notes, application steps and the older paired cards. Exact nodes were recorded in `docs/portfolio-figma-research.md`, including `3203:595`, `3203:610`, `3203:668` and `2503:201`. The final composition was frame `3203:594`; its internal version label was not confused with the separate numbered final-design grouping. WebP files were format conversions of those exports, not regenerated illustrations.

The native Computer Use and Chrome connection attempts timed out, so local headless Chrome captured the actual public sites. The Sejong hero was selected through its real carousel to show Ilmu. Hetras was captured at desktop and mobile sizes. Original Korean interface text remained in the evidence images while captions, narration and controls stayed English. Repeated auditorium imagery in the program capture was documented as the live result, not described as individually designed posters. Generated artwork was not substituted for project evidence, and no paid image-generation job was started for this presentation.

### Building a schedule that actually totals three minutes

The presentation became eight scenes: a 12-second introduction; three 30-second Sejong scenes; three 22-second Hetras scenes; and a 12-second closing. The arithmetic is 12 + 90 + 66 + 12 = 180 seconds. The final narration contains 384 words, approximately 128 words per minute. That is a rehearsal allocation, not a claim that a recorded human delivery has already been timed to the millisecond.

`lib/portfolio-show-data.ts` stores the narration, captions, source references, screenshots, diagram labels and cue times together. A project scene's `claims` property is a three-element tuple, and its phase is restricted to WHY, HOW or WHAT. This makes the editorial requirement visible in the data model rather than leaving it as a convention in JSX. `scripts/export-presentation-notes.mjs` produces the Markdown script, while `/portfolio-shows/transcript/` presents the complete reading edition from the same scene data.

The timing model lives separately in `lib/presentation-timeline.ts`. It validates unique scene IDs, positive finite durations, a first cue at zero and strictly increasing cue times within each scene. `at()` derives the active scene and cue from elapsed time; `timeFor()` maps a manual position back to its scheduled time; `step()` moves one cue in either direction and crosses a section boundary only when necessary. This separation allowed boundary tests without depending on animation rendering. It also prevented a chain of delayed timers from accumulating drift through the three-minute run.

The controller's clock uses a saved playback origin rather than adding a nominal frame duration. Pausing captures the elapsed time; resuming reconstructs the origin from that value. The countdown rounds remaining time upward so it does not display 0:00 before the model reaches the end. Scene state can update on the animation frame while the React-facing time display is published less frequently. A fresh timed run after completion returns to the first scene. These small details connect the same source schedule to three different activities: automatic playback, manual rehearsal and the static transcript. They avoid maintaining three subtly different versions of the presentation.

### Integrating fullPage.js without losing the application lifecycle

The project installed fullPage.js 4.0.41 and used the actual library rather than describing CSS snapping as fullPage behavior. Its pinned, unmodified browser distribution is copied into `public/vendor/fullpage/` by `scripts/vendor-fullpage.mjs`. `lib/load-fullpage.ts` loads that script only on the client, reuses an existing global constructor, shares an in-flight promise and clears a failed load so a later attempt can retry. The browser bundle is not evaluated during server rendering.

The distribution choice also preserved upstream license comments. The repository records GPL-3.0-only for the application code, includes `LICENSE` and `public/licenses/fullpage-js.txt`, and documents the dependency in `THIRD-PARTY-NOTICES.md`. The library's visible attribution remains enabled. Photography, venue imagery, product art and brand marks retain separate rights; publishing the code under a license does not relicense those materials.

`components/use-portfolio-show.ts` owns the live instance. fullPage receives the section anchors and movement settings, but its automatic wheel and keyboard handling are disabled so the presentation controller can decide whether an input reveals a claim or changes a section. Controls remain outside the moving wrapper. Cleanup cancels the animation frame, removes keyboard, wheel, touch, visibility and motion-preference listeners, reverts the scoped GSAP context and calls `destroy("all")`. This was essential in an App Router site: leaving the show must restore normal document scrolling, and returning must create one working instance rather than retain stale listeners or wrappers.

### Making each input advance one argument

The controller treats section position and cue position as explicit state. A forward input reveals the next argument before moving to the next fullPage section. Reverse input removes one reveal and eventually returns to the previous section's final cue. GSAP animates opacity, a small vertical offset and a clipping reveal; screenshot scaling is restrained. Reduced motion keeps the same sequence but applies immediate states and zero-duration section travel.

Keyboard handling respects composition and modifier keys and leaves editable fields and dialogs alone. Arrow and page keys advance or reverse, repeated keydown events do not rush through the story, and Space controls playback only when it is not activating a native control. Home restarts; End moves to the final scene. Buttons expose equivalent actions. Inactive sections use `inert` and `aria-hidden`, and a polite announcement reports the current project, phase and revealed argument count.

Wheel handling needed a gesture model rather than a simple event counter. Trackpads emit many events after one movement. The controller normalizes delta units, accumulates a threshold of 35 pixels and consumes a burst only once until a 200-millisecond quiet gap. Direction changes reset the accumulation. Touch uses one completed gesture with a 45-pixel threshold and rejects touches starting on native controls. These choices were tested as interaction rules, not merely inspected as code. Manual navigation also pauses timed playback, so a presenter can intervene without the clock continuing to move the argument underneath them.

### Fixing restart races and short-screen reading

A section transition exposed a race between logical state and the physical fullPage position. Restarting immediately during the 760-millisecond End transition could allow the older movement to finish after the logical state had returned to the beginning. The controller now records `restartPending` while movement is active. `afterLoad` clears the movement flag and performs the pending restart. The regression requested restart roughly 100 milliseconds into the transition, then checked that both the scene state and fullPage's active section returned to index zero.

Small screens revealed a different problem: locking the outer viewport does not guarantee that three arguments fit inside it. The `.show-copy` pane is allowed to scroll when its content exceeds the available height. Wheel and touch input remain native while that pane can still move in the intended direction. On a cue change, `paint()` checks the revealed item's bounds and scrolls only the inner reading pane enough to expose it. This preserves the presentation's outer position while keeping the new claim readable at 320 × 640.

The existing hidden theme gesture also had to coexist with the show. Its header wordmark reuses the established `data-deep-mode-trigger="logo"` hook. Native touch verification confirmed that five taps still toggle persistent deep mode in place, without accidental presentation navigation. This was an integration check of existing behavior, not a new theme implementation. Route exit, transcript navigation and remount were exercised together because any one of these could reveal a cleanup defect that a fresh page load would miss.

### Discovering the Windows static-export request failure

The first broad UI checks could render the show, but network inspection found failed RSC segment requests during client navigation. The browser requested `/portfolio-shows/transcript/__next.portfolio-shows.transcript.__PAGE__.txt`; the Windows export had placed the payload under `out/portfolio-shows/transcript/__next.portfolio-shows/transcript/__PAGE__.txt`. The initial HTML working did not make that discrepancy harmless: client routing was requesting a different filename.

The upstream report [Next.js issue 92339](https://github.com/vercel/next.js/issues/92339) describes the same Windows separator problem: an operating-system path reaches a conversion that expects slash-separated route segments, producing nested directories instead of the dotted protocol name. The local evidence was the actual failed request and exported path, not merely the existence of an issue online.

`scripts/normalize-static-segments.mjs` became a postbuild correction. It recursively locates text payload paths containing a `__next.` segment, joins the remainder with dots and adds the expected flat filename. It preserves the original payload rather than editing its content or patching `node_modules`. If the target already exists with different bytes, the build step fails instead of overwriting it. `scripts/test-static-segments.mjs` covers the nested fixture, an already-correct tree file, repeat execution and a conflicting destination. After rebuilding, an actual client route round-trip returned without failed requests. The remedy addressed the exported artifact, so it worked with static hosting without a custom request rewrite.

### Testing the timing model and the real browser clock

Five timeline tests and the static-segment regression made six `test:presentation` cases. They cover exact boundaries, symmetrical reverse navigation, invalid definitions, countdown formatting, eight scenes, 180,000 milliseconds and nine sourced claims per project. These are targeted checks of invariants whose failure would change the presentation's meaning or navigation. Lint, TypeScript checking and the production build also passed.

The pure model was then supplemented with a real uninterrupted browser run. `.lemonade/portfolio-timer-verification.cjs` used native `performance.now()` and `requestAnimationFrame`, without clock mocks or acceleration. The recorded duration was 180,006.3 milliseconds, 6.3 milliseconds beyond the model duration in that native browser run. The measurement did not isolate the cause of that difference. All thirty scene/cue states were observed. The final state showed 0:00, playback stopped, the closing scene's final cue and physical fullPage index seven.

Preflight checks also verified pause/resume and manual-input pause. The hidden-tab experiment had a narrower result. A real second tab and `bringToFront` did not make headless Chrome report `document.visibilityState` as hidden. The implementation listens for visibility changes and pauses when `document.hidden` is true, but that native test remained inconclusive. The record deliberately did not replace it with a synthetic property override and call the behavior verified. The exact evidence and limitation remain in `.lemonade/portfolio-timer-verification.json`.

### Verifying the complete experience before publication

The local Chrome suite covered the eight scenes and eighteen arguments at desktop and mobile sizes. It traversed forward and backward, used focused controls, tested wheel momentum, sent native touch input, restarted during movement, exited to the transcript, returned to the show and checked reduced motion. A no-JavaScript pass confirmed that the source content remained readable rather than disappearing behind an initialization requirement. The final run had no page errors, failed requests or missing images.

A separate return-to-portal regression checked that leaving the presentation restored ordinary document scrolling and that the new entrance links did not introduce horizontal overflow at 1440, 1024, 768 and 390 pixels. The presentation's own short-screen check used 320 × 640. Screenshots were inspected alongside machine assertions; a numeric no-overflow result alone would not establish that the evidence crop or claim hierarchy was readable.

These checks belong to the Iris application. The research team read source tests in Sejong and the other projects but did not execute those applications' full suites. This distinction mattered because Sejong retained tests from different historical stages, including conflicting drawer behavior and older local booking assumptions. Reading those files explained the evolution of the project; it did not establish that all historical tests would pass simultaneously against the current deployment.

### Publishing the frozen application and checking both origins

The completed application was committed as `e4b5b8ffa1ce52927e292ab0786bcc409f31d2c7` and pushed to the public `hslcrb/iris-theme` repository. The verified `out/` directory was frozen before deployment; the upload did not rebuild a potentially different tree. The established authenticated Cloudflare connector and direct assets API published the `iris-theme` Worker as deployment `3df2b26dcc8c407788388b2d1c331bcb`.

The release contained 84 files totaling 4,698,212 bytes. Both `https://iristheme.rhee.life` and `https://iris-theme.dlghtp581.workers.dev` returned 200 for the landing page, presentation, transcript and both corrected nested route payloads. Thirty-nine JavaScript, CSS and image assets on each origin matched the frozen local hashes. An unknown route returned 404. HTTP also served the site; no unobserved redirect behavior was claimed. Temporary upload and completion-token files were removed after publication.

An independent browser pass then repeated the full interaction suite against the custom domain. Its report records empty page-error and failed-request arrays, and final desktop and mobile screenshots were recaptured from production. `b87dd9b` recorded deployment details in `docs/deployment.md`; `2777486` later recorded completed research coverage and live verification. These documentation commits did not change the deployed application. Keeping those identities separate makes it possible to answer both which source produced the running site and which later commit contains the final evidence record.

### Closing the source review with explicit coverage methods

Research continued while the application was already built and verified. The exact five repositories contained 11,581 tracked paths. Their 1,187 classified current text/code paths reduced to 690 distinct blobs. The final ledger accounted for every one under a named method: 609 complete source-text reads, five normalized HTML reads, 71 complete delta reviews against covered bases, one complete template factorization, one deduplicated Figma node-text review and three generated-record analyses. Another 497 identical paths inherited their blob's coverage.

The generated exceptions were handled explicitly. Sejong's catalog snapshot and two SQL seeds were parsed without execution, including every record and statement template. Their 20,326 scalar instances contained 3,273 unique strings; 3,085 also appeared in the reviewed source, and all 188 remaining strings were read. This established source-text overlap and record coverage, not live database state. Hetras' generated catalog was read as deduplicated semantic node text. A mismatch between Unicode-aware and LF line splitting was caught at reviewer handoffs, and both boundary overlaps were reread before declaring that corpus complete.

All 1,101 commit messages, including bodies, were read, while changed paths were indexed separately. Upstream and merged history was not attributed wholesale to Rhee. Historical blobs and every historical diff were not exhaustively reread; every binary image, vector and vendor bundle was not independently inspected. These are boundaries of the completed work, not hidden omissions. The final public report names them, and the ignored `coverage/final-coverage-summary.json` preserves hashes and reviewer provenance. The resulting three-minute story is deliberately smaller than the research: two supported cases, eighteen explainable decisions, and a direct route from each claim to its source, screen and implementation.

History also resolved misleading intermediate states. `firstclass` had attempted a partial Sejong copy before withdrawing that duplicate and retaining a link portal; it was not evidence of another complete deployed product. FrontendLab evolved from original course pages through shared quizzes and a React/D1/Access platform, while preserving upstream course attribution. Hetras removed an earlier seventh presentation slide and consolidated its product information table. Sejong's older local flows used fictional booking and calendar records, whereas current modules distinguish sourced notices, unavailable information and unpaid requests. These changes explain why the final report uses the latest source for delivered behavior and older material for the reasoning that led there.

<a id="lemonade-publication"></a>

## Part IV — publishing Lemonade and expanding this journal

### 30 November 2026 — replacing the short development record

After the show had been published and its research closed, the owner made two further requirements explicit: include Lemonade in the public repository, and write the development record at full length from the beginning. The previous Portfolio Shows file was a short account of the brief, structure, verification, and publication. It did not explain the earlier portal or the succession of theme and touch changes in enough detail to serve as the requested development journal.

The rewrite therefore started with the repository's full commit sequence and the retained original design plan. The initial portal was reconstructed from commit 05ec40a, its source, image provenance, content-source notes, and first browser reports. The theme chapter read all ten implementation changes and their associated release records. The presentation chapter used the actual controller, timing model, loader, export normalizer, source ledgers, and local and production reports. This produced separate chronological drafts, which were reviewed and assembled into this file.

That method kept the temporary behavior visible. The automatic theme really did pass through a uniformly dark edition before returning to inversion. The first mobile logo gesture really did navigate on each tap. The 300ms response initially tightened the whole gesture before a separate continuation phase was added. The presentation really did encounter failed client-route payload requests even though its initial HTML rendered. A journal that described only the final implementation would hide why those pieces of code exist.

The rewrite also preserves the differences between source review and execution. Reading a project's test file explains its expected contract. A recorded passing test explains what ran at that time. A fresh deployment comparison identifies the files served by a particular release. Those are useful but different kinds of evidence. The journal uses each for the question it can answer, rather than turning every source comment or historical commit message into a newly verified result.

### 30 November 2026 — including the supplied Lemonade package intact

The owner’s instruction superseded the earlier decision to keep Lemonade local. The publication target was the supplied `lemonade-skills-main/` package. The similarly named `.lemonade/` working directory contains browser evidence, temporary drafts, raw repository extracts, and other research. It is a separate directory with a separate role. Publishing the skill did not require publishing that raw research area.

The supplied package has a repeated directory name, `lemonade-skills-main/lemonade-skills-main/`. That structure was preserved rather than flattened. The audit counted 2,152 files, 72,469,814 bytes, and 502 directories. It included hidden files, duplicate distribution copies, the current guide, references, scripts, examples, evaluation specifications, manifests, readable original sources, and both original-path ZIPs. The largest individual file was the 23,622,658-byte original source ZIP.

The whole package count differs from the immutable source inventory inside it. The initial source snapshot contains 2,069 files and 53 guides. A later limsflex import adds nine files and one guide. The supplied verifier checked that combined set of 2,078 files, 45,976,886 bytes, and 54 guides against the manifests and ZIP contents. Both ZIP archives passed their hash and entry checks. This verifies preservation of the source material; it does not say that every inherited tool was run or every historical design assertion is correct.

The source tree was checked before it entered Git. No symbolic links or nested Git repositories were found. The preserved limsflex pointer is named `.git.source`, so it remains inert. Original ignore and attribute examples use `.source` names as well. Archived agent permissions and installer instructions stayed inside the reference tree; none were copied into the active project configuration or executed as a setup procedure. A bounded credential-pattern scan found no matches in the 1,885 UTF-8 text files it inspected. ZIP paths were also checked for absolute or traversing paths.

License records stayed with their sources. The core retains the Leonxlnx MIT notice. The imported bundles retain their own MIT notices, nested UI styling material retains Apache 2.0, and the wordmark font retains its OFL notice. The supplied limsflex material has no separate license file; the package's existing notice states that limitation. The application's GPL declaration was not applied over the archive as if all of these materials had one author and one license. [The provenance record](lemonade-provenance.md) links the individual notices and records the exact inventories.

### 30 November 2026 — checking the actual Git contents

Removing the directory from `.gitignore` was only the first publication step. The archive includes byte-level manifests, so automatic line-ending conversion would have changed preserved files even if their rendered text looked the same. A root `.gitattributes` rule, `lemonade-skills-main/** -text`, now preserves original line endings and bytes. The package's existing `sources/.gitattributes` and `imports/.gitattributes` use the same policy.

All 2,152 files were explicitly staged, including hidden files. The staged index was then compared against the audited file inventory. For every path, the check verified its byte count and SHA-256 against the supplied filesystem file, calculated the corresponding Git blob identity from the exact bytes, and compared it with the index entry. The result was 2,152 matching staged blobs totaling 72,469,814 bytes, with no missing or extra archive paths. This catches a different class of problem from the package's own manifest verifier: a correct working directory can still be staged incorrectly.

The repository README, third-party notice, and current deployment instructions were updated to explain the included package. The original design specification retained its historical exclusion statement and received a dated note explaining that the owner later changed the publication decision. The existing TypeScript and ESLint configuration already exclude the archive from application checks, and its files sit outside `public/`. Cloudflare continues to serve the application export; including the reference package in Git does not send it to the browser.

Two existing public-site captures were copied into `docs/images/development/` to make this journal readable without access to the ignored working folder. The first documents the original portal. The second documents the settled presentation introduction after its reveal animations. They are original browser captures, not newly generated representations of the interface. Other raw research and test artifacts remain in their working area; the public journal and source records state what they establish.

![Settled Portfolio Shows introduction from the deployed site](images/development/portfolio-introduction.png)

The final publication change consists of documentation, its two evidence images, Git preservation settings, and the supplied skill package. The running application remains the already verified release from e4b5b8f. No new application behavior is claimed by this documentation update. The checks for this update concern source preservation, staged contents, document links, whitespace in authored files, and the final repository push. Future code changes can use the same journal as an append-only account of the next decision and its evidence, rather than erasing the earlier iterations.

<a id="journal-reader"></a>

## Part V — bringing the journal onto the site

### 30 November 2026 — keeping the entire record within reach

After the long journal and supplied Lemonade archive had been pushed, the owner asked for the journal to be readable directly on the IRIS website. The request was specific: put the full text on a page, connect it from the main portal, carry over automatic appearance and the second black mode, and deploy it. A short release announcement or a set of excerpts would not meet that request. The repository document already held the account; the new work was to give that account a place in the website.

The route became `/development/`. It has its own metadata and canonical URL and is listed in the sitemap. The main writing section now offers “Development journal” alongside the existing blog destination. The blog link was relabeled “READ THE BLOG” so the two destinations can be distinguished. Its original URL was preserved. A second, unnumbered journal entry was placed in the chapter index. It closes the existing dialog as navigation begins. The numbered chapter data was not changed, since the journal is a separate page rather than another scroll chapter in the main composition.

There was no reason to force the long account into the presentation's slide system. The earlier fullPage requirement applies to Portfolio Shows, where each arrow advances an argument and eventually a scene. A reader needs to follow paragraphs, select text, use browser search, and return to a source. The journal therefore uses ordinary document scrolling. The original landing page retains its GSAP composition, the presentation retains fullPage.js, and the journal has a continuous reading column.

### 30 November 2026 — one source for the repository and the reader

The page reads [this Markdown file](portfolio-development-log.md) during the Next.js build. It does not hold a second edited version in a React string or a separately maintained content array. A future paragraph added to the source therefore becomes part of the next exported reader. The server component emits the complete article in HTML, which also makes it available when JavaScript is disabled. The browser receives the document and the shared site behavior; it does not receive a Markdown parser to reconstruct the article after loading.

Marked 18.3.0 was installed as an exact dependency with its lockfile record. An isolated parser instance handles GitHub-style tables, headings, lists, emphasis, inline code, links and images. The renderer assigns stable, readable heading fragments and avoids duplicate IDs. It also preserves the four explicit part anchors already published in the original Markdown. The new fifth part receives its own anchor. The document's existing internal contents list remains in the article, while a separate navigation list is derived from the second-level headings. Both are ordinary links with fragment destinations.

The journal is repository-owned content. Its only required raw HTML is the set of empty anchor elements. The renderer accepts those anchor tags and rejects unsupported raw HTML during the build. This is a deliberately narrow contract for this document, not a claim that arbitrary external Markdown has been sanitized for a general publishing service. The first parser check revealed that Marked delivers an anchor's opening and closing tags as separate inline tokens. The initial implementation expected the complete anchor as one token and rejected the actual source. The handler was corrected to accept the supported opening tag and its closing tag, then the complete source rendered successfully. Unsupported tags and event-bearing anchors still fail the regression checks.

Repository-relative links required their own treatment. Inside a Markdown file under `docs/`, `content-sources.md` refers to another document in that directory, while `../lib/content.ts` refers to application source. Leaving those URLs unchanged in the web article would send a reader to nonexistent paths under `/development/`. The renderer resolves them against the original `docs/` location and produces GitHub file URLs. Fragment-only links remain local to the article. Existing external links retain their destinations.

The two screenshots also needed published asset URLs. Their canonical files remain in `docs/images/development/`. Preparation before development and production builds copies those files into a generated public image directory, which is ignored by Git because it can be reproduced from the tracked sources. The exported article points to `/images/development/initial-portal.png` and `/images/development/portfolio-introduction.png`. The images keep their original alternative text and aspect ratios. They are the same evidence images already included in the journal, not new illustrations of past results.

### 30 November 2026 — arranging a long document for reading

The desktop layout gives the text a bounded column and puts the contents beside it. The serif title and part headings keep a connection to the main portal's typography, while the body uses the existing sans-serif face. Paragraph spacing and line height carry the reading rhythm. The design does not add card borders, decorative shadows, or text-hover movement. Source links have persistent underlines so their purpose remains visible without a hover effect.

The header stays available while reading. It contains the iris wordmark, a presentation link, and a return to the top of the article. A skip link lets keyboard users move directly to the journal. The contents use native `details` and `summary`, with a real navigation list inside. The list starts open and can be collapsed without JavaScript. On narrower screens it moves above the article and returns to normal document flow. Heading and original-anchor scroll margins account for the sticky header so linked sections can land below it.

The commit sequence remains a table. On a small screen it may be wider than the reading column, so only its wrapper scrolls horizontally. That wrapper is keyboard reachable and named as a record table. Long repository paths and inline code wrap within the prose rather than widening the whole page. The journal's footer offers routes back to the portal and the presentation, plus another top link. It uses the same opposite-surface tokens as other areas of the site.

The same Lemonade code and markup contract used elsewhere informed this implementation: scoped styles within the existing foundation, native controls, stable fragments, meaningful headings, visible keyboard focus, and checks against actual rendered content. The supplied package remains in the repository as a reference archive. None of its archived installer instructions or agent configurations became part of the deployed reader.

### 30 November 2026 — sharing appearance and the hidden gesture

The reader uses the root layout's existing color-mode bootstrap and `DeepModeEasterEgg` component. No second storage key, page-specific preference, or visible theme switch was introduced. In automatic light appearance the reading surface is white with black text. In automatic dark appearance it is black with white text, while the footer follows the existing opposite-surface treatment. In Deep mode the reading surface stays black and the footer uses the shared near-black panel color. The source screenshots retain their own captured content in every mode.

The wordmark is connected to the same delegated logo gesture as the main page. A normal activation returns home. A completed touch sequence uses the established timing: the first two taps must be within 300 milliseconds, and subsequent taps may be separated by up to 700 milliseconds. The brief response after the second tap comes from the existing wordmark animation. Only the fifth tap changes the theme, and that gesture must preserve the reader's current scroll position and fragment. The persistent override continues to use `iris-color-mode`; clearing it returns to the browser's automatic appearance.

Text selection also comes from the existing tokens. Ordinary article text uses the global selection pair, while the footer uses the panel selection pair. The shared thin scrollbar rules apply to the document, the contents area when it needs to scroll, and the table wrapper. These choices keep the new page attached to the behavior already developed and corrected in Part II, rather than creating another mode with a similar name and different rules.

### 30 November 2026 — checking the source before release

The first complete reader build passed linting and TypeScript checks and exported the new route with the existing portal, presentation and transcript. The postbuild step normalized four Windows static-segment filenames, including the new route's payload. The three new journal tests checked the actual canonical file's headings, anchors, image references and table rows; checked source-relative URL resolution and rejected unsupported URL schemes; and exercised duplicate headings beside an existing fragment and rejection of unsupported raw HTML. The six existing presentation and static-segment tests also passed.

An independent source review ran the renderer against the original journal snapshot before this reader chapter was appended. That snapshot contained 39 headings, five second-level contents entries, four explicit part anchors and two screenshots. Its generated heading IDs were unique, its fragment links resolved, and its article heading matched the accessible label. These counts describe that snapshot, not a permanent restriction on the journal. The tests derive their expectations from the current source so this ongoing account can grow without changing a hardcoded list of paragraphs.

The initial browser run compared every text block against a frozen copy of the journal before this new part was appended. All 257 blocks matched in order at desktop width, at 320 pixels, and with JavaScript disabled. The comparison also covered 57 article links, 104 inline-code literals, 24 commit-table rows and the two source images. Contents links moved keyboard focus to their targets below the sticky header. The table scrolled within its own region instead of widening the page.

The same run checked automatic light and dark appearance, stored Deep mode, contrasting selection, reload restoration and an in-page toggle with storage blocked. Native touch sequences exercised the 300/700-millisecond timing and preserved the current position while enabling and disabling Deep mode; an isolated tap followed the logo's home destination. Client navigation covered both main-page entry links, entry into the presentation, exit 100 milliseconds into a presentation transition, restored document scrolling, and a subsequent single-instance presentation remount. No page errors or failed local requests were recorded in that run. The final source check must compare the later expanded document again, because these initial block and row counts intentionally describe the earlier snapshot.

The browser verification and release evidence for this page are recorded in [the verification notes](verification.md) and [the deployment record](deployment.md). Those records distinguish local interaction checks from the subsequent production upload and HTTP checks. The repository document and the live reader continue to share this source; recording a new implementation should extend the account rather than replace the preceding decisions with a shorter retrospective.

### 30 November 2026 — making the journal and publication part of every task

After the reading edition was live, the owner asked for the working agreement to be written into `AGENTS.md`: every future change must receive a detailed development account, and that work must finish with a site deployment and GitHub push. The four required subjects were the reason for the change, the implementation process, problems and their solutions, and verification results. The owner also explicitly rejected summaries. A short final chat reply can report completion, but it cannot substitute for the development account that remains available on the site.

Before this change, the root agent file contained only the automatically maintained Next.js instructions. Those instructions tell an agent to consult the installed version's documentation before writing application code and explain why the generated block should remain intact. They did not describe the journal, the production domain, or the publication sequence. A future contributor could therefore finish a code change and miss the owner's requirement even though the existing application already had a complete journal reader. The rule needed to live in the repository entry point used by subsequent agents.

The new section was added after the generated block in [AGENTS.md](../AGENTS.md). It applies to tasks that change this repository, including design, application code, fixes, content, configuration, documentation and the agent instructions themselves. This scope matters: the reader's content is built into static HTML, so a documentation-only change can still require a production release. The rule also states that a later explicit instruction from the owner may defer publication or change the scope. It does not authorize an agent to invent a deferral because a task is small or because updating the journal is inconvenient.

The writing requirements name `docs/portfolio-development-log.md` as the canonical source and `/development/` as its full reading edition. New entries extend the chronological account before the commit ledger, retain published fragments, and use English with dates in Asia/Seoul. Earlier entries must remain detailed; a new task cannot silently compress them into a shorter history. Factual corrections should identify the correction and preserve the distinction between an earlier implementation and its replacement. Observations should be recorded during the work so a later handoff does not erase the reasoning behind the final patch.

Each of the four subjects is explained in concrete terms. The reason includes the previous limitation and the requested result. The implementation describes the relevant files and mechanisms, meaningful intermediate changes, and the reasons for decisions. Problems are recorded from observed behavior: symptoms, an established cause, unsuccessful attempts when they occurred, and the correction. Anticipated risks are labeled as risks. When no implementation failure occurred, the entry should say that instead of adding an invented debugging episode. Verification identifies the commands or browser actions actually performed, the conditions tested, the outcomes, and any remaining limits. Screenshots and evidence links belong with visual work when they help establish what was checked.

There was no application defect to fix in this instruction change. The practical problem was incomplete delivery: a source file could be updated while its public reading edition remained on the previous export. Another risk was an endless release cycle if every deployment identifier had to be written into the journal and that journal change then required another deployment. The instructions address both. The narrative stays in this file; source commits, deployment identifiers and post-publication observations are recorded in [the deployment record](deployment.md) and [the verification notes](verification.md), which this narrative links. A receipt-only edit to those repository records does not alter rendered site content. Any edit to the canonical journal after a build, however, requires a fresh build and deployment.

The completion sequence now names the existing destinations instead of leaving “publish” undefined: the public `hslcrb/iris-theme` repository, the Cloudflare `iris-theme` Worker, and `https://iristheme.rhee.life`. It requires a verified export, an intended source commit, a remote-head check after pushing, a live check that the new journal text is present, and publication of the resulting release records. It also preserves the shared automatic appearance, Deep mode, the main page's journal links and native reading behavior. Checks are proportional to the affected behavior; a text-only journal addition does not create evidence that every theme gesture was retested.

The rule does not turn an authentication failure into permission to claim completion. If a real blocker occurs, the agent must keep the prepared work, continue independent authorized steps, and distinguish the local, pushed and live states. It must identify the specific action needed from the owner only when that action is necessary. Conversely, the already granted authorization to deploy and push should not trigger another routine permission question. Unrelated work, credentials and private raw research remain outside the published changes.

This instruction update follows its own delivery rule. The existing Next.js block is preserved, and this entry records why the new section exists and how its wording addresses the publication problem. Before the export, all three journal parser tests passed. The documentation checker resolved 56 local references, verified 48 recorded commit references, and confirmed that both evidence images were byte-identical to their retained originals. The whitespace check passed as well. The production build and direct comparison of the updated reader provide the remaining release checks; their observed results and the subsequent production receipt are recorded in the linked verification and deployment documents. The previously verified theme and gesture results remain historical evidence unless a new run is explicitly recorded; no new theme implementation is part of this task.

<a id="date-index-and-third-portfolio"></a>

## Part VI — date index and the third portfolio

### 1 December 2026 — Indexing the complete journal by date and task

The original reader exposed part titles in its sidebar. This was enough to reach one of the large parts, but it still left the reader to scroll through several related tasks to find a specific gesture, bug, or release. Showing every heading by default would exchange that problem for a long block of navigation before the article on narrow screens. The reader now offers one native disclosure per date, followed by a direct link to the recorded commit sequence. Each disclosure has a task count and contains its titles in reading order. Where a heading includes a time or range, that time appears above its task title without changing the fragment address.

The Markdown renderer remains the authority for heading identifiers and body HTML. The index derives its entries from the same heading list; it neither slices nor rewrites the rendered article. Undated follow-on tasks inherit the last explicit date, as in the Portfolio Shows account. The existing part anchors, text, tables, and evidence images remain. The header now offers a Contents link, and each task uses ordinary fragment navigation to its focusable heading. The 44-pixel minimum targets and single-column date list stay usable without a new script or motion.

The two grouping tests first failed because the old renderer returned no task index. The implementation then passed them alongside the source fidelity, image, and fragment checks. An initial dependency install failed because the default npm cache was not writable; using a writable cache allowed the locked dependencies to install. The release evidence and limitations are recorded separately in [Verification](verification.md) and [Deployment](deployment.md).

### 1 December 2026 — Moving the interactive portfolio work into IRIS

The interactive work belongs in the public IRIS repository rather than the separate portfolio site. The IRIS home, presentation, and journal remain intact. The new Third Portfolio reader brings the ASCII timeline, two language editions, and the artwork viewer into a separate static route referenced from the existing portal. The artwork uses only files already published by IRIS: the opening composition, the scent guide, and the usage reference. No portrait, private coursework, credentials, or landing assets from the other site were transferred. The illustrations keep their color against monochrome controls.

The ASCII panel generates printable characters, not a video. Its last frame exists before hydration; the controls then offer start, stop, replay, and three fixed scenes. Reduced-motion visitors can move between stills, while visibility and tab storage prevent automatic playback from repeatedly taking control. The native image dialog supports arrows, zoom, a direct-image fallback, and return of focus on close. English and Korean paths are generated at build time. The Korean edition uses the renamed, locally hosted Pretendard subset with its SIL OFL notice, so there is no cross-origin font request on that route. Explicit language paths win; only the neutral entrance consults the previously selected language and supported browser preferences. Without scripting, both language links, direct image links, and the ASCII fallback remain available.

The first lint pass flagged raw links to Next.js pages. Those links now use the IRIS router; local article fragments and the external artwork reference remain ordinary anchors. Production verification is separate from the verified local build.

<a id="ai-native-third-portfolio"></a>

## Part VII — rebuilding the Third Portfolio as an AI-native hero

### 1 December 2026 — replacing the previous portfolio composition

The next request changed the Third Portfolio's direction substantially. At the starting revision, [0bedb777](https://github.com/hslcrb/iris-theme/commit/0bedb777), its separate route contained an inset Big Bang ASCII player, artwork gallery, image inspector, and localized editions. The owner now wanted an English-only entrance at `/third-portfolio/en/`, with the hero occupying the experience. The brief described a city being built in ASCII, blue AI infrastructure coming alive, a collapse, and an interactive colored-dot composition surrounding continuously changing introductory text. The earlier gallery and language controls therefore left the rendered Third Portfolio. The previous account remains above because it describes a real, earlier implementation.

The scope stayed inside `hslcrb/iris-theme`. The main portal, presentation, and journal remain separate experiences. The neutral Third Portfolio route and its existing Korean path now render the same English hero, with canonical metadata identifying the English address. This preserves existing entrances without offering a language selector that contradicts the new brief. The route wiring lives in [the shared edition](../app/third-portfolio/edition.tsx) and [the localized route](../app/third-portfolio/[locale]/page.tsx).

### Establishing the visual target and the motion sequence

The supplied screenshot established the composition: a narrow black header, a dense and regular lattice of colored dots extending to the edges, an irregular black center, and white typography within that quiet space. Blue and cyan dominate the upper field; lime, yellow, cyan, and orange become stronger below. The owner's accompanying [Framer design-template reference](https://www.framer.com/marketplace/templates/categories/design/) provided context, but the attachment was the selected visual target. The screenshot was not republished as a website asset.

The relevant supplied Lemonade guidance and Product Design image-to-code instructions were read before implementation. Their role was to support the chosen composition, native semantics, and verification process. They did not justify adding another collection of sections or selecting a different visual direction. [The design record](superpowers/specs/2026-12-01-ai-native-hero-design.md) captures these decisions. The tall hero uses the existing Manrope typeface and permits ordinary document overflow on short screens instead of manufacturing length through empty sections.

### Building the city, the dot field, and the identity

[AiNativeHero](../app/third-portfolio/AiNativeHero.tsx) coordinates the HTML, controls, and Canvas 2D artwork. Meaningful copy remains selectable HTML; the canvas is decorative. [The scene renderer](../app/third-portfolio/hero-scene.ts) constructs a perspective ground plane, overlapping layers of towers, windows, rooflines, antennas, connected data paths, and server racks from characters. Blue and cyan highlights distinguish the AI infrastructure from the earlier construction. The city then contracts toward the center before the dot composition expands into place.

The dots occupy a regular grid rather than an unconstrained particle cloud. Cached noise fields determine their color and detail, while an irregular radial mask preserves the black reading area. A modest pointer influence displaces nearby dots and changes their color without moving the actual introduction. Typed arrays retain the scene data, and fills are grouped by color. These are implementation choices intended to bound repeated work; they are not measured frame-rate claims. Resize observation rebuilds the scene for its new dimensions while retaining elapsed time.

[The timeline model](../app/third-portfolio/hero-timeline.ts) places construction, connection, collapse, reveal, and the live composition on one clock. The initial sequence lasts 6.5 seconds. The introduction types “A new-generation” and “AI native.” while rising and fading into view. The subsequent 4.2-second role cycles type, hold, erase, and move downward before the next role rises: Publisher, Developer, (your) Partner, and A-HumanResource. The requested “Parther” spelling was normalized to “Partner”; the distinctive final role was retained.

The [scoped styles](../app/third-portfolio/AiNativeHero.module.css) reserve space during typing, keep the clay icon at the right of its role, and size its height at `0.7em`, following the requested proportion. Four separately generated transparent illustrations represent publishing, development, partnership, and talent. The normal asset pipeline trims empty padding, preserves aspect ratio and alpha, and encodes compact WebP files within a 290-by-160-pixel box. [The asset-source record](../public/images/third-portfolio/SOURCES.md) documents the subjects and conversion. Their empty alternatives avoid repeating the adjacent role names.

### Correcting intermediate defects and checking fallback behavior

The initial city renderer was too dim. Its architecture and infrastructure needed clearer separation from black, so the palette, illuminated windows, and rack details were strengthened in blue and cyan. This was a correction to the generated scene, not evidence of a completed browser review. An independent source review also found that the keyboard skip link could focus the introductory heading while its parent still had zero opacity. Its activation now calls the same `skipIntro` function as the visible control, advancing to the readable introduction before fragment focus.

Pause and resume share the timeline clock; replay resets it, and skip advances it. Hidden-tab handling suspends animation and clears the previous timestamp so returning cannot fast-forward through unseen scenes. Reduced-motion preference selects the completed still and a stable Publisher role. The initial HTML supplies the complete identity and real destinations before scripting. These behaviors were implemented explicitly; browser confirmation is distinguished below from model tests and source inspection.

### Verification before release

The release preparation passed `npm run lint`, `npm run typecheck`, four `npm run test:hero` tests, five `npm run test:journal` tests, and `npm run build`. [The hero tests](../scripts/test-ai-native-hero.mjs) check phase boundaries, all four role cycles, reduced-motion output, and clock behavior around pausing and delayed frames. The journal checks cover the existing reader contract. The successful build establishes that the static export compiles; it does not establish visual fidelity or working browser interactions.

Local browser inspection encountered two concrete environment blockers. The connected Chrome attempt to open `terminal.local:4173` returned `ERR_BLOCKED_BY_CLIENT`. The cloud preview attempt returned “Site Unavailable” with HTTP 403. Neither attempt produced a rendered local hero suitable for visual approval. Consequently, this entry makes no local browser verification claim. The existing Cloudflare target is the next release-verification surface, with observed outcomes to be recorded in [Verification](verification.md) and [Deployment](deployment.md).

### Release verification

The release candidate was inspected on the real production origin in connected Chrome. The desktop review observed the ASCII skyline and blue infrastructure, the subsequent dot field, and all four fully typed roles with their matching decoded clay images. Native replay, pause, resume, and skip controls were exercised. Activating the keyboard skip link brought the page to the live phase with the heading at full opacity. The Publisher icon measured approximately 51.8 pixels high beside 74-pixel role text, consistent with the authored `0.7em` ratio. The desktop page had no horizontal overflow and its recorded console contained no warnings or errors.

The browser's viewport override did not change its reported width, so that control was not accepted as responsive evidence. A temporary same-origin verification page instead embedded the actual production route in unscaled frames at 320 by 740, 390 by 844, 768 by 1024, and 1024 by 663 CSS pixels. The resulting images have those exact pixel dimensions. The longest role and its star remained inside the 320-pixel view, and the 390-pixel and tablet views retained visible footer controls and readable centered text. The narrow screenshots showed no page-level horizontal overflow. At the reference's shorter 663-pixel height, the intentionally tall hero continues below the fold through ordinary scrolling; it does not shrink the introduction to fit that height. The temporary helper is excluded from the final export.

The supplied reference and the 1024-pixel implementation capture were placed together in [one comparison image](design/ai-native-hero-comparison.jpg). This comparison checks the requested composition and palette while recognizing the intentionally different IRIS identity, introductory copy, clay icons, and longer hero. [The visual QA report](../design-qa.md) records the comparison and remaining limits. The iframe session logged duplicate declarations from the browser extension's own `chrome-extension://` script; these are distinguished from site JavaScript errors. Physical-device Safari, measured frame-rate performance, and browser-level reduced-motion emulation were not certified. Reduced-motion output, visibility cleanup, and no-script fallback have the separately described model-test and source-review coverage.

![The live ASCII city and connected AI infrastructure](images/development/ai-native-hero-city.jpg)

![The live desktop dot field and Developer role](images/development/ai-native-hero-desktop.jpg)

![The longest role and clay icon fitting a 320-pixel viewport](images/development/ai-native-hero-narrow.jpg)

The final verification run also passed the six existing presentation and static-segment tests alongside lint, type checking, the four hero tests, and the five journal tests. The completed journal and screenshots are included in the final production export. The source commit, deployment identifiers, and exact post-release checks are recorded separately in [Deployment](deployment.md) and [Verification](verification.md), so release receipts can be published without rewriting the already deployed narrative.

<a id="ai-native-hero-complete-account"></a>

## Part VIII — the complete AI-native hero implementation and release account

### 1 December 2026 — expanding the account into a record another contributor can follow

After the hero was published, the owner explicitly asked for the common repository journal and the on-site Development Journal to explain the work in much greater detail. The request covered the procedure, intermediate implementation, corrections, screenshots, publication, and commits, so another agent could understand how the result had been reached. Part VII had recorded 1,365 words and three inline screenshots. It established the direction and principal outcomes, but omitted several integration steps, the renderer's own inspection failures, the exact asset preparation, and much of the browser and publication sequence. This part supplies that missing account while preserving Part VII and the older parts as dated history.

The reconstruction used the actual application, its Git diff, the working-session observations, the four contributors' retained records, the generated image files, browser captures, build logs, export checks, upload manifest, and publication receipts. The implementation is fixed by [application commit 0c40a472a7bfb303fddf92dca9b4a526cc47b234](https://github.com/hslcrb/iris-theme/commit/0c40a472a7bfb303fddf92dca9b4a526cc47b234). The subsequent [receipt commit 1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2](https://github.com/hslcrb/iris-theme/commit/1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2) records its deployment and the verification boundary. Source links in the technical account deliberately use the application commit, so a later edit to `main` will not silently change the implementation being described.

The dates in this account use Asia/Seoul. A retained commit or deployment timestamp is an exact event in the publication history; it is not a reconstructed start time for an earlier coding session. The account does not manufacture individual timestamps for image captures or an exact duration for every experiment. Where an intermediate file was overwritten, that loss is stated. The [companion evidence inventory](evidence/ai-native-hero-2026-12-01.json) preserves image dimensions, byte counts, SHA-256 fingerprints, the original release identifiers, and the unsuccessful HTTP probe totals in a form another contributor can inspect alongside this prose.

### Establishing the repository boundary and the starting implementation

The repository at the start was [0bedb777c8ad324e86bf48a832e6606c8e7b9f9e](https://github.com/hslcrb/iris-theme/commit/0bedb777c8ad324e86bf48a832e6606c8e7b9f9e), the previous production-release and stylesheet-recovery receipt. The explicit working boundary was `hslcrb/iris-theme`, and the principal public address was `/third-portfolio/en/`. This mattered because a separate portfolio repository and other personal sites existed in the wider project context. No application code, asset library, database, or deployment from those other repositories was substituted for the requested IRIS change.

The existing Third Portfolio was inspected before replacement. Its edition assembled an inset Big Bang ASCII player, localized introduction, artwork gallery, image inspector, and language controls. The owner's new brief called for a long, English-only hero, with a city-construction entrance and a colored-dot final composition. The implementation therefore replaced the composition selected by the route. Earlier source modules remained in Git because their existence was part of the project's recorded history, but the active edition stopped importing them. Removing a component from the rendered composition and deleting its historical source are different operations; only the former was necessary for this brief.

The root `AGENTS.md` required a full canonical journal, publication to the existing repository, deployment to the existing Cloudflare Worker, and separate release receipts. It also required preservation of the other products and the shared appearance and Deep-mode behavior. Those requirements shaped the scope: the original portal, Portfolio Shows, transcript, and development reader stayed in the export. The hero's home link retained the existing Deep-mode logo hook. No GitHub Actions workflow was added or used. The working branch was named `feat/third-portfolio-ai-native`; the published destination remained the existing `main` branch.

The locked dependencies were installed with `npm ci --no-audit --no-fund`. The actual installed versions included Next.js 16.4.6, React 19.3.1, and TypeScript 6.0.3. The installed Next.js material for server/client boundaries, route layout, and static export was read before the route change. The project already had Manrope, Lucide icons, and GSAP, but the new hero did not need a second animation library or a new database. Its procedural scene could be expressed with the browser's Canvas 2D API and the existing React application.

### Reading the visual brief and assigning independent file ownership

The attached 1024 by 663 image was the primary visual source. It showed a narrow black header, a regular field of colored dots touching the viewport edges, a large irregular black pocket, and white text in that pocket. Blue, cyan, and violet were prominent above; brighter lime, yellow, and warmer patches appeared below. The requested result was an IRIS introduction in this visual relationship. The source site's logo, navigation labels, and investment-related paragraph were not copied into the portfolio.

The two supplied Framer tabs were reference context. The design marketplace and existing public portfolio were inspected, but no Framer template was downloaded or represented as the source of the implementation. The repository's supplied Lemonade entry point and its code/markup, motion/native, and implementation-review guidance were read. Product Design's reference-comparison workflow and the Superpowers planning workflow informed the written [design specification](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/docs/superpowers/specs/2026-12-01-ai-native-hero-design.md) and [implementation plan](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/docs/superpowers/plans/2026-12-01-ai-native-hero.md). The owner had already supplied a concrete composition and instruction to implement it, so the work did not stop for another visual-option selection.

The implementation was divided into file ownership that allowed parallel work without competing writes. The renderer contributor owned `hero-scene.ts` and its offline scene studies. The asset contributor owned the four generated illustrations and `SOURCES.md`. The primary contributor owned the pure timeline, React integration, scoped stylesheet, route wiring, tests, and publication. A separate code review looked for lifecycle, responsive, and keyboard failures. A design reviewer compared actual source and browser evidence and prepared the root QA record. The journal was integrated by one writer, so contributors' notes did not become several inconsistent public versions.

The renderer interface was agreed before integration: `drawHeroScene(context, width, height, elapsedMs, pointer, reducedMotion)`. That kept canvas drawing independent of DOM access and allowed the renderer author to produce deterministic frames while the component was still being built. It also made the first missing-module typecheck understandable: the integration referenced the agreed file before the parallel renderer task had created it. The later successful typecheck tested the assembled implementation. The original diagnostic text was not retained, so this account records the observed missing dependency without inventing a compiler quotation.

### Replacing the route without erasing its earlier history

The request replaced the previous localized portfolio composition with one English hero. In the preceding implementation, the shared edition imported the Big Bang player, artwork inspector, bilingual copy, language links, and three artwork references. The [edition change](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/edition.tsx) removed that composition and returns only `AiNativeHero`. This removed those elements from the rendered route; it did not delete their historical modules or the journal account of their development.

The [neutral entrance](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/page.tsx) stopped mounting `ChooseBrowserLanguage`. The [locale route](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/%5Blocale%5D/page.tsx) still statically generates `en` and `ko`, rejects other locale values, and renders the same edition for both. Consequently, the old Korean address remains usable but displays English; it is not an HTTP redirect. Both entry definitions point canonical metadata to `/third-portfolio/en/`. The sitemap drops the Korean duplicate, and localized Open Graph metadata becomes English. No browser-language decision remains in the active route.

### Dividing the implementation into three responsibilities

The [design specification](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/docs/superpowers/specs/2026-12-01-ai-native-hero-design.md) records the choice of Canvas 2D for the procedural artwork while retaining actual HTML for identity, descriptions, navigation, and controls. The timeline produces values from elapsed time; the renderer draws a reproducible scene; the React component owns the browser lifecycle. This division lets the text and drawing share one clock without placing readable copy inside a bitmap.

The [component](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/AiNativeHero.tsx) keeps elapsed time, pause state, reduced-motion state, and a refresh function in a ref. React state carries the visible frame and button state. Pointer coordinates have their own ref. Four image requests are started when the canvas effect initializes, before their corresponding roles necessarily appear. Image loading is not awaited, so the entrance is not blocked by a decorative asset.

### One timeline, with deliberately overlapping reveals

The [timeline](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/hero-timeline.ts) defines `INTRO_DURATION = 6500`, `ROLE_START = 5650`, and `ROLE_DURATION = 4200`, all in milliseconds. Its phase labels are construction below 2600, connection from 2600 to 4100, collapse from 4100 to 4800, reveal from 4800 to 6500, and live thereafter. Negative elapsed values clamp to zero, and a nonfinite value becomes zero in this model.

These labels do not create hard cuts between every visual layer. The headline opacity rises from zero at 4750 to one at 5550, while its vertical offset falls from 24 pixels to zero. “A new-generation” types across the interval beginning at 4800 and lasting 580 milliseconds; “AI native.” begins at 5150 with the same duration. The role clock begins at 5650, before the overall entrance ends. The dot renderer also starts at 4750, overlapping the final 50 milliseconds of the city. The account should therefore describe a continuous overlapping reveal, rather than say the role sequence starts only after all 6.5 seconds have elapsed.

Each role occupies 4200 milliseconds. Its entrance finishes after 420 milliseconds. Typing starts after a 260-millisecond local delay and finishes at `340 + 44 × character count`; that formula includes an additional fixed allowance, so it is not exactly a uniform 44 milliseconds per character. Erasure begins at 3040 and lasts 23 milliseconds per character. During the same exit interval, opacity reaches zero over 840 milliseconds and the line moves down 25 pixels. The next role enters from 24 pixels below. The four-role cycle repeats every 16.8 seconds.

Descriptions fade in for 350 milliseconds after typing completes and follow the exit opacity. The caret toggles every 460 milliseconds until erasure finishes. Publisher and Developer each finish typing at local time 736; `(your) Partner` finishes at 956, and `A-HumanResource` at 1000. Reduced motion selects a complete Publisher role directly, independent of elapsed time.

### Constructing a city from characters

The [renderer](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/hero-scene.ts) first builds reusable glyph records containing coordinates, character, palette index, appearance time, deterministic seed, and an infrastructure flag. The ground uses 19 perspective rays and eight horizontal bands. A horizon at 72% of the stage height anchors two overlapping building layers. Widths below 650 use a nominal count of 18 foreground towers; wider scenes use 26, with four additional towers in the background layer. Offscreen glyphs are rejected.

Seeded hashes vary tower dimensions and build delays; index-based rules define roofs, windows, and taper. Characters distinguish vertical edges, roofs, intermediate floors, and windows. Wider foreground towers gain a slanted return face, while every third foreground tower receives an antenna. Connections link antenna nodes through elevated horizontal routes. Server racks use three positions in compact scenes and five in wider scenes, with the labels COMPUTE, INFERENCE, NEURAL, DATA, and NETWORK drawn as individual characters. The compact arrangement includes the first three labels. Sparse aerial zeroes, ones, and plus signs add another scale.

Each glyph builds over 260 milliseconds with a small upward settling movement. Infrastructure pulses, selected windows activate during the connection phase, and a narrow construction highlight climbs the skyline. Collapse uses a smoothstep between 4100 and 4800: coordinates contract toward the center, a small swirl offsets them, glyph size shrinks, and opacity disappears near the end. This is a procedural sequence, not playback of a city video.

### Preserving a regular dot lattice and a readable center

The scene cache belongs to the canvas context through a `WeakMap` and is rebuilt when CSS width or height changes. Its pitch is the greater of 7.5 pixels below 650px or 8.5 pixels otherwise, and `sqrt(width × height / 17500)`. Extra boundary rows and columns mean 17,500 is a sampling target rather than an exact hard maximum; the code describes approximately 18,000 samples for ordinary layouts.

Nine floating-point arrays retain positions, noise-derived color and detail, mask distance, animation phase, radius, and displaced coordinates. An integer array and 64 bucket heads form reusable linked lists for color batching. A 64-color palette interpolates 12 color stops. Three noise scales determine broad regions and finer variation, with explicit upper cyan, lower bright regions, blue channels, and occasional upper-left violet.

The central void is an irregular ellipse centered at 50.5% width and 46% height. Its normalized horizontal radius expands from 0.355 to 0.61 below 650px; its vertical radius changes from 0.34 to 0.265. Angular waves and cached detail roughen the boundary. Small mask values are omitted entirely, protecting the real text. The reveal expands dots outward with a fourth-power easing expression. After the intro, two slow sine waves modulate radius masking and color.

Pointer influence reaches 19% of the smaller stage dimension. Nearby dots move outward by at most a factor based on `pitch × 1.7`, become slightly larger, and shift color; HTML stays fixed. Touch pointer events are ignored, and reduced motion ignores pointer influence. Dots are grouped by palette index and filled in batches, without allocating a particle object per frame. These choices explain the intended rendering budget; they do not establish a measured frame rate or battery result.

### Owning animation, resize, and teardown

The component obtains an opaque 2D context and listens to a `ResizeObserver` on the stage. The canvas backing store uses CSS dimensions multiplied by device pixel ratio, capped at 1.5 below 600px and 1.75 otherwise. The context transform restores CSS-pixel drawing coordinates after resizing. Dimensions and elapsed time remain separate, so resizing rebuilds geometry without restarting the story.

Animation uses `requestAnimationFrame`, with paint intervals of `1000 / 24` below 600px and `1000 / 30` otherwise. These are draw-rate ceilings, not measured throughput: callbacks still follow the browser scheduler, and the interval gate can yield a lower effective rate. Each paint updates both canvas and React frame state. `advanceHeroTime` refuses negative or nonfinite deltas and caps any accepted delta at 100 milliseconds, avoiding a large jump after a stall.

Refresh cancels the pending animation callback, clears the previous timestamp, paints the current state, and schedules work only when motion is allowed. Visibility changes cancel work and clear that timestamp; returning starts from the retained elapsed value. Cleanup cancels both the regular and initial callbacks, disconnects the observer, removes media-query, visibility, and pointer listeners, and replaces the exposed refresh callback with a no-op. The weakly held cache needs no global manual deletion.

### Controls, semantic copy, and fallback boundaries

Pause updates the shared playback ref and the button’s `aria-pressed` state; resume reuses the same elapsed value. Replay sets elapsed time to zero and clears pause. Skip assigns `ROLE_START + 1400`, or 7050 milliseconds, giving a live frame with the full Publisher role. Skip preserves an existing paused state. Repeated control actions operate on this shared state and cancel the previously scheduled frame, rather than creating independent animation timers.

The heading contains one complete screen-reader identity; the visually typed fragments and role animation are hidden from accessibility APIs. Icons have empty alternatives because the role text already names them. Native buttons carry English names, and the heading is a programmatic focus target. A visible-on-focus skip link keeps its fragment destination and calls the same skip function as the intro control.

Initial state is `heroFrame(0, true)`, deliberately exposing the complete introduction before the effect starts. With JavaScript disabled, the identity, Publisher image and description, and navigation remain in HTML, while controls requiring initialization remain absent. The canvas is blank: there is no static dot-field image or city fallback. A missing 2D context returns before initialization and leaves that readable initial state. These are source-supported fallback properties, not a newly performed no-script browser check.

An initial reduced-motion preference immediately draws the final still and keeps complete Publisher text. A runtime change to reduced motion sets elapsed time to 6500, cancels ongoing work, and draws the still; switching back resumes from the stored value. The CSS also disables transitions and animations under that preference. The still renderer fixes its wave time to zero and ignores pointer changes, so elapsed-time changes cannot animate its output.

### Reserving text width and fitting the clay assets

The [CSS module](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/AiNativeHero.module.css) places hidden full strings behind typed text to reserve their width. This prevents the current role and icon from shifting sideways character by character, though total width can change between roles. The role uses inline flex alignment, a `0.22em` gap, and a nonshrinking image at `height: 0.7em; width: auto`. The image’s aspect ratio remains intact instead of forcing every subject into a square.

The [asset record](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/public/images/third-portfolio/SOURCES.md) documents four independent transparent generation calls and subsequent Sharp normalization. Outer transparent padding was trimmed at threshold 4, the result fit within 290 × 160 without enlargement, and WebP used quality 88, alpha quality 100, and effort 6. The published dimensions are 130, 274, 262, and 165 pixels wide, each 160 high. Together the files total 37,860 bytes.

At 320px the stage has 18px side padding, leaving 284px. Ordinary role text bottoms out at 29px, while the longer talent role uses 24px. Mobile hides the edition label and process navigation, retains contact navigation, and reduces the role window to 68px. The stage minimum is 640px on mobile, 680px through tablet, 720px ordinarily, and 860px on very wide displays. These are minimum heights, so short screens scroll naturally instead of clipping the entire hero into a fixed viewport.

### Why separate clay illustrations were needed

The brief asked for a transparent claymorphism icon immediately to the right of each rotating identity: Publisher, Developer, (your) Partner, and A-HumanResource. The generation prompt targeted a recognizable silhouette around 48 pixels tall. The final responsive styling also needed it to work much smaller: 16.8 CSS pixels for Talent and 20.3 for the other roles at a 320-pixel width, up to 51.8 pixels on desktop. Their role was decorative reinforcement of words already present in the page. They were not replacements for accessible text, photographs of portfolio work, or evidence of physical objects. Four individual assets were generated rather than a combined sheet, so each could retain its own natural proportions and be selected with its corresponding role.

The Imagegen skill was read before generation. The built-in image-generation tool was used directly; no external image API, API key, CLI fallback, stock library, downloaded icon pack, or manually authored 3D model was involved. There was no source photograph or reference image supplied to these four calls. Coherence came from the common written art direction. Calling the results “hand-sculpted” would be inaccurate: they are generated raster illustrations with the appearance of soft sculpted material.

### The prompts and actual generation

Each request used `transparent_background: true`. Four independent tool calls were started together through `Promise.allSettled`, with one subject per call. The shared prompt was:

> Use case: stylized-concept. Asset type: small portfolio role icon. Create [subject]. Polished soft 3D plasticine/claymorphism, tactile puffy rounded forms, simple readable silhouette. Three-quarter camera, mild perspective, soft upper-left studio highlights, subtle self-shadow only. Isolated on a genuinely fully transparent background, no floor, no backing tile, no pedestal, no text, no lettering, no watermark, no framing, no drop shadow cast on background. Square composition, centered object, object fills 84% of the square with only 8% transparent padding. Consistent premium playful sculpted icon intended to appear at 48px beside white typography on black. Distinct saturated pastel colors, good edge contrast on black. Render only this single cohesive icon.

Publisher's subject was “a single puffy blue and cyan document page with a folded corner and three tiny mint layout insets.” The result has a blue page body, cyan corner, and mint layout shapes. Developer's subject was “two chunky lavender and electric-blue code angle brackets enclosing a small mint forward slash, as one cohesive icon.” Its three colored elements form a wide, immediately recognizable code symbol. Partner's subject was “two friendly hands meeting in a handshake, one warm apricot hand and one pastel lavender hand, with short simple cuffs.” Talent's subject was “a single butter-yellow puffy five-point star, with one small electric-blue sparkle accent close beside it.”

The upper-left lighting, rounded volume, simplified details, and pastel palette were consistent constraints. Blue and mint linked the publishing and coding illustrations to the technological scene; apricot and lavender distinguished the partnership image; the yellow star supplied the talent cue. The generation outputs were reviewed directly. Publisher and talent finished first, followed by developer and partner. All four calls succeeded. No rejected variant, regeneration, manual retouch, or alternative icon experiment occurred in this asset task.

The tool wrote four PNGs into the workspace's `generated_images/` directory. Their original filenames were `exec-2f9c1ef8-07c2-450b-bc75-1ba40826120c.png` for publisher, `exec-ed75eee8-be8a-40a0-8a55-5950d7719a4b.png` for developer, `exec-9d2f6e40-4284-475f-a392-73eb24d4d5b4.png` for partner, and `exec-0f41bac7-4ea5-49cf-8cc4-ad8e1defb5b6.png` for talent. They were copied into the project's asset directory under meaningful role names, leaving the generated originals in place.

### Transparency and the padding issue

Every generated PNG was 1254 × 1254 pixels in RGBA mode. Pillow was used to read metadata and inspect the alpha channel; it was not used to edit the artwork. All four alpha channels contained values from 0 to 255. Fully transparent pixel counts were 751,449 for publisher, 1,157,339 for developer, 983,871 for partner, and 952,566 for talent. These checks established real transparency rather than a painted checkerboard or black backdrop. They did not establish that every interior pixel was fully opaque; many nonzero alpha values were intermediate values.

The first important integration finding was that square PNG dimensions did not mean equally sized visible subjects. Developer and partner were wide objects surrounded by substantial vertical empty space. Bounding boxes computed at alpha greater than 128 were `(184,102,1046,1165)` for publisher, `(55,342,1192,1004)` for developer, `(26,294,1221,1023)` for partner, and `(108,156,1130,1148)` for talent. Thus their main visible heights occupied roughly 85%, 53%, 58%, and 79% of the original square. Applying the same CSS height directly to those untrimmed squares would make the code symbol and handshake visibly smaller than the page and star.

A second alpha inspection compared thresholds 4, 16, 32, and 64. Very faint nonzero pixels extended beyond the substantial object area. At threshold 4, the bounds already closely matched the recognizable forms: publisher `(183,99,1047,1167)`, developer `(53,341,1194,1006)`, partner `(23,291,1224,1025)`, and talent `(105,155,1132,1151)`. This supported normalizing transparent margins before the files were integrated. The observation was a sizing and delivery issue, not a failed generation or a claim that the original artwork needed creative correction.

### Preparing the actual website files

The primary agent explicitly requested normal web asset preparation. The installed Sharp package was available through the project dependency tree; its version was subsequently confirmed as 0.35.6. A short Node script processed publisher, developer, partner, and talent in sequence. For each PNG it applied `.trim({ background: '#00000000', threshold: 4 })`, then `.resize({ width: 290, height: 160, fit: 'inside', withoutEnlargement: true })`, then `.webp({ quality: 88, alphaQuality: 100, effort: 6 })`.

These settings removed surrounding transparent padding, kept the original aspect ratio, bounded the output at 290 pixels wide and 160 pixels high, and avoided enlargement. WebP compressed the color image while retaining an alpha channel. Resizing necessarily resampled pixels, so “preserved transparency” should not be read as byte-for-byte preservation of the original alpha values. No object, color arrangement, or illustration content was intentionally redrawn or replaced.

| Role | Source PNG bytes | Final WebP dimensions | Final bytes |
| --- | ---: | ---: | ---: |
| Publisher | 1,192,422 | 130 × 160 | 6,448 |
| Developer | 712,184 | 274 × 160 | 13,030 |
| Partner | 917,053 | 262 × 160 | 10,684 |
| Talent | 912,973 | 165 × 160 | 7,698 |

The final four files total 37,860 bytes, compared with 3,734,632 bytes for the original PNGs. This is a file-size observation, not a measured page-load benchmark. The production filenames are `publisher.webp`, `developer.webp`, `partner.webp`, and `talent.webp` beneath `public/images/third-portfolio/`. The project PNG copies were moved into ignored `.lemonade/hero/source-icons/`; they are retained as local working sources and are not public deployment assets. There was no source sheet to crop: the sources remain four separate generated images.

### Integration meaning and verification limits

The final metadata check confirmed RGBA output and an alpha range of 0–255 for every WebP. The optimized developer and partner files were reopened immediately after processing to check their silhouettes, edges, and color separation. During this journal reconstruction, all four WebPs were reopened and their dimensions, byte counts, and alpha metadata were checked again against the retained sources. No visual generation defect requiring another call was observed. These were direct asset inspections, not browser tests, colorimeter measurements, assistive-technology tests, or perceptual compression scores.

The committed [hero stylesheet](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/AiNativeHero.module.css) sets `.role-icon` to `height: 0.7em`, `width: auto`, `object-fit: contain`, and a small `margin-top: 0.045em`. Its parent is an inline flex row with centered alignment. The requested ratio, 2.1 divided by 3, is 0.7. Here it is implemented relative to the role's CSS font size, not a measured cap-height or the entire line box. Trimming makes that CSS dimension correspond much more closely to the visible object. Wide icons remain wider naturally; they are not stretched into squares.

The committed [hero component](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/app/third-portfolio/AiNativeHero.tsx) supplies each role's native image width, height 160, and an empty alternative because the written role supplies the meaning. The precise generation subjects and processing settings are retained in the immutable [SOURCES.md](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/public/images/third-portfolio/SOURCES.md). Actual desktop/mobile rendering, longest-role fit, animation timing, network loading, and deployment verification belong to the primary agent's integration record and should be described only from that separately observed evidence.

### Building and correcting the renderer's own inspection setup

The renderer contributor first tried to inspect the scene through Node's experimental TypeScript stripping and an ESM import of `@napi-rs/canvas`. That attempt returned `ERR_MODULE_NOT_FOUND`, even though a CommonJS `require.resolve` had already found the installed package in the primary runtime. The working command used CommonJS `require('@napi-rs/canvas')` and dynamically imported the TypeScript renderer. This changed the inspection helper; it did not add a server-side canvas dependency to the website.

The helper rendered five 1440 by 850 scenes at injected elapsed times of 1700, 3500, 4450, 5600, and 7500 milliseconds, plus a 390 by 800 final field. It passed an inactive pointer and `reducedMotion: false`, then wrote `canvas.toBuffer('image/png')` into the ignored working directory. These images made the procedural composition reviewable before a browser preview was available. They contained no header, HTML identity, clay images, navigation, or controls, so they could not establish page layout, font loading, keyboard behavior, or browser performance.

The first city looked too dim and thin. The first correction increased the city palette, replaced some foreground facade colons with denser `#` windows, and reduced the upper-left magenta region. The helper's offline text also needed a convincing monospace face. It registered the installed DejaVu Sans Mono file under the `Consolas` family with `GlobalFonts.registerFromPath`. That registration belonged to the Node inspection process. The application continued to use its browser monospace fallback list; the correction did not introduce a new downloadable font or change package configuration.

The primary review then requested stronger blue/cyan windows, more visible rooftop/server details, and finer texture within broad color regions. The final renderer correction raised the palette again, added a limited blue shadow to the brightest glyph categories, activated bright `#` windows during the connection interval, added font weight 500, and introduced a finer deterministic noise contribution. The central black pocket was retained. All six working PNG names were rendered again after this change. Their retained modification times are approximately 11:26:53–11:26:55 KST. Earlier dim versions had been overwritten, so the retained files cannot honestly be presented as a before/after pair.

The following montage is an overview of those six retained, corrected renderer studies. Its panels are scaled for presentation; their original dimensions and injected times appear in the labels and evidence inventory. It is development evidence for the artwork sequence, not a set of production browser captures.

![Six offline Canvas studies after the brightness correction: construction, infrastructure, collapse, reveal, final field, and narrow canvas](images/development/ai-native-renderer-studies.jpg)

The renderer contributor also ran an ephemeral pixel-output assertion command on a separate 1024 by 626 canvas. It checked that the PNG hashes differed at times 1000, 3500, 4450, 5700, and 7500; repeating 7500 reproduced the same bytes; reduced-motion renders at 100 and 99999 stayed identical despite a changed pointer; and an active pointer at `(100, 100)` changed the ordinary final-frame output. Those assertions passed. They were a command-line check, not a committed browser test or a continuous animation recording.

A standalone TypeScript command initially returned `TS5112` because explicit input files were combined with the project configuration. Adding `--ignoreConfig` and explicit module settings produced a successful renderer check, and ESLint also passed for that file. Node's module-type warning was left as an environment/tooling observation; the repository's package type was not changed just to suppress it. These small failures belong in the development history because they explain how the inspection evidence was produced and why it is distinct from the later browser review.

### Recorded integration failures and corrections

The working-session record states that the first typecheck ran before the separately developed `hero-scene.ts` module existed. It failed on that temporary missing integration dependency, then passed after the renderer arrived. The literal original diagnostic was not retained in the available record; no error number or reconstructed quotation belongs in the journal.

The recorded intermediate city was too dim. Its blue/cyan palette, illuminated windows, and rack details were strengthened. The final code and [city capture](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/docs/images/development/ai-native-hero-city.jpg) show the corrected result, but the final commit alone cannot reconstruct every earlier color value. No earlier browser screenshot is claimed.

Independent review found that the original keyboard skip link could focus the heading while its parent remained at opacity zero during the intro. Adding `onClick={skipIntro}` preserved native fragment behavior while advancing the displayed state. The later browser record observed the live phase and heading-parent opacity one. Review also identified unrelated generated vendor line-ending changes; the release record says they were restored before publication.

### What the automated tests actually establish

The [hero suite](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/scripts/test-ai-native-hero.mjs), invoked by `npm run test:hero`, contains four tests. The phase test samples 0, 2599, 2600, 4099, 4100, 4799, 4800, 6499, and 6500 milliseconds; it also checks completed progress, an initially empty title, and the complete title at 6000. The role test checks the exact four strings, empty text at each start, complete text and opacity above 0.99 at local 1700, erased text at 4000, and the next index at 4200.

The reduced-motion test samples 0, 3300, and 18000, expecting live phase, Publisher, complete title, zero vertical offset, and no caret. The clock test checks paused 30-second delay, an unpaused delay capped to 100 milliseconds, an ordinary 33-millisecond increment, rejection of a negative delta, and NaN frame input. These tests do not mount React, dispatch actual visibility events, test rapid button activation, or compare canvas pixels.

Recorded release checks passed lint, type checking, these four tests, five journal tests, six presentation/static-segment tests, production build, and whitespace checking. The export check found the complete canonical journal rendering, 56 headings, five image files, English content in three entrances, and no temporary helper. Those are historical results for this release, not fresh results for the later journal expansion.

### Trying local preview and identifying what had actually failed

The application compiled before visual approval. An ignored preview wrapper was prepared under `.lemonade/hero/preview/`, and the development process reported readiness on port 4173. The local preview relay also reported its own listening address. Those messages established that startup had been attempted; they did not establish that the connected browser could reach the process. A server saying “ready” and a page being visibly rendered are separate observations.

Opening `http://terminal.local:4173/third-portfolio/en/` in the connected Chrome surface produced `ERR_BLOCKED_BY_CLIENT`. A cloud-browser fallback produced “Site Unavailable” with HTTP 403. That failure was reported through the available browsing-issue mechanism, and a subsequent reload still showed the same unavailable page. Shell probes from another execution session also failed to establish a usable local preview path. The environment appeared to isolate the preview process from those consumers, but the exact networking cause was not established and is not promoted here to a confirmed diagnosis.

No screenshot from either failed preview was used as proof of the implemented page. The already authorized existing Cloudflare target became the next verification surface. The application was built into a static export, then deployed as a release candidate on the same IRIS Worker. This allowed actual HTML, stylesheets, scripts, fonts, and images to be inspected together. The process did not substitute offline renderer frames for browser evidence, create another portfolio repository, or require a new public hosting project.

The first candidate contained 114 files and 6,002,339 bytes. It was created as Worker version `f9a99c3b-98c3-4af0-987d-834c1f578606` and deployed under `95ae3f97-fc61-4dd5-b3a2-fac2fb995548`. That candidate already had the corrected city, optimized role assets, and keyboard skip correction. The later detailed journal and its screenshots were still being completed. Consequently, the candidate was sufficient for visual review of the hero but was not the final journal-bearing release.

### Inspecting the city and complete roles in the actual browser

The connected browser reloaded the real `/third-portfolio/en/` route and exposed the new English navigation and introduction. The old player/gallery was no longer the rendered page. Browser DOM inspection found the semantic heading and real link destinations, while screenshots showed the regular colored-dot field extending below the header. The initial desktop CSS viewport measured 1920 by 919; saved screenshots were 1916 by 917. That small output difference is retained in the evidence record rather than silently treating those files as a perfect 1920-pixel comparison source.

Replay was used to return to the construction sequence. The CONNECT label provided an observable infrastructure state, and pausing there produced the saved city screenshot. Towers, windows, antennas, elevated data routes, perspective ground, and labeled racks were visible in blue/cyan. This confirmed that the brightness correction survived integration into the actual browser. It did not prove that every intervening animation frame had been recorded.

![Actual browser capture of the corrected blue ASCII skyline, connected infrastructure, and intro controls](images/development/ai-native-hero-city.jpg)

Skipping from a paused intro moved directly to the complete Publisher introduction while preserving pause. Resume then allowed the role cycle to continue. Full Developer, Partner, and Talent states were observed and captured, with the corresponding images decoded. The role text, image source, natural image width, and geometric bounds were checked through the rendered DOM. The Publisher image measured approximately 51.8 pixels in height beside a 74-pixel CSS role size, which agrees with the `0.7em` rule; it is not a measurement of the visible capital-letter cap height.

The Developer capture shows the complete full-width composition, the real header, center hierarchy, description, role indicators, and bottom controls. Its play-triangle control indicates that this captured state was paused. The Partner and Talent captures establish their own complete strings and illustrations. Together with the Publisher reference-size capture later in this account, they preserve all four identities rather than asking a reader to infer the other three from one image.

![Actual desktop Developer role with the transparent code-bracket illustration and complete hero controls](images/development/ai-native-hero-desktop.jpg)

![Actual desktop Partner role with the apricot and lavender handshake illustration](images/development/ai-native-hero-partner.jpg)

![Actual desktop A-HumanResource role with the yellow clay star and blue accent](images/development/ai-native-hero-talent.jpg)

The desktop console check recorded no warnings or errors, and the measured page did not overflow horizontally. These results apply to the inspected desktop session. The tests for all four role strings, the still photographs of complete states, and the control operations support different claims: model correctness, visible composition, and interaction behavior respectively. None of them is presented as a frame-by-frame screen recording or a physical-device performance benchmark.

### Replacing an ineffective viewport override with measured responsive frames

The browser's advertised viewport override was tried for mobile inspection. It accepted the requested size, but the subsequent DOM measurement still reported a width of 1920. The override was checked on the explicitly selected browser handle and in a newly opened preview tab; the requested narrow size still was not reflected in the actual document. A desktop screenshot produced after those calls could not be counted as a mobile result. The ineffective override was reset when the test ended.

An ignored, temporary same-origin verification page was then created. It contained one ordinary iframe pointing to the actual production hero and a size selector for 320 by 740, 390 by 844, 768 by 1024, and 1024 by 663. The frame was not scaled with CSS transforms. Its border was absent, its dimensions were explicit, and its rectangle was measured before clipping screenshots. The wrapper occupied a 48-pixel control strip above the frame; that strip was excluded from the saved page captures. Selecting another size navigated the wrapper with a size query, while its reload control reloaded only the framed route.

The helper was added only to an intermediate export, increasing that candidate to 115 files and 6,005,243 bytes. Its Worker version was `3c2a20b5-98fe-46af-9f69-6931e38c4f75`, deployed under `dce2c8bb-1768-4975-851c-0f843ea94573`. It was not added to the application source or retained in the final export. This method tested the actual responsive CSS, canvas resizing, image layout, and HTML at the selected viewport widths. It did not simulate a physical phone's Safari engine, touch hardware, browser chrome, or independent hardware pixel ratio.

At 390 pixels, the screenshot shows the complete A-HumanResource label, star, description, simplified header, and lower controls. At 320 pixels, the complete longest role also fits on one line with its image and caret. The recorded role rectangle was about 214.9 pixels wide, between approximately x=52.5 and x=267.5 in the 320-pixel document. These are browser observations, which are stronger evidence for that acceptance condition than the earlier font-width estimates from source review.

![Actual 390 by 844 CSS-viewport capture of the longest role and responsive hero](images/development/ai-native-hero-mobile.jpg)

![Actual 320 by 740 CSS-viewport capture showing A-HumanResource and its icon within both edges](images/development/ai-native-hero-narrow.jpg)

The 768 by 1024 image shows the taller tablet composition with restored header identity and process link. It confirms how the black text pocket and field proportions change with available space. The 1024 by 663 image uses the same pixel dimensions as the supplied reference, but it shows the top of a taller document. The hero's authored minimum height keeps the introduction spacious; its lower controls remain reachable through normal scrolling below that shorter viewport. This is an intentional difference from shrinking the entire hero to fit one screenshot.

![Actual 768 by 1024 CSS-viewport capture of the Publisher role and complete tablet composition](images/development/ai-native-hero-tablet.jpg)

Several frame-scoped locator waits timed out while trying to stop the animation at a particular role. The saved screenshots and later DOM reads nevertheless showed those roles. The available evidence did not establish a precise cause for the automation waits, so this account does not turn them into either passed assertions or a diagnosed application timing bug. Native keyboard activation was used for the skip link and controls, and screenshots were taken from observed states. The keyboard skip operation reached the live phase with heading-parent opacity one.

A screenshot and its following DOM query are separate moments in a running animation. In one narrow capture the complete Talent word is visibly present, while the later text query is already partway through erasing it. The caption therefore identifies the image's actual visible state. It does not substitute the later query's characters, invent a shared frame number, or imply that React rendered two states at once. The paused reference comparison was checked separately before capture to keep its role stable.

The iframe session also logged duplicate declarations of `pickerOverlay` from a `chrome-extension://` script. That provenance was retained. The desktop site's empty warning/error log and the iframe session's extension messages are different observations. No site-origin error was reported in the iframe review, but the whole session was not described as an empty console.

### Comparing the implementation with the supplied visual target

The exact 1024 by 663 implementation capture shows Publisher fully typed with its page icon. The reference and this capture were placed together in one 2048 by 703 image: two unchanged 1024 by 663 content regions beneath a 40-pixel caption band. The design reviewer opened this combined input, then inspected the original reference and all eight browser images. Separate memories of two images were not treated as a side-by-side comparison.

![Actual 1024 by 663 comparison-state capture, with Publisher and the top of the taller hero](images/development/ai-native-hero-reference-size.jpg)

![Paired source and implementation comparison at equal 1024 by 663 image dimensions](images/development/ai-native-hero-comparison.jpg)

The review covered typography, spacing, colors, image quality, and copy explicitly. The reference's exact font could not be identified from the attachment alone; the implementation used the existing Manrope family and its own readable hierarchy. The regular lattice, irregular dark center, cool upper field, and brighter lower colors preserved the requested visual relationship. The taller header, new identity, role descriptions, clay imagery, and document height were accepted adaptations of the owner's brief. The images decoded, retained transparency, and did not visibly stretch into square tiles.

The first normalized comparison found no actionable P0, P1, or P2 finding, so no additional visual code change followed that comparison. A small increase in orange/red islands at the lower field was recorded as optional P3 artistic refinement. The earlier city-brightness correction and skip-link repair preceded this normalized review. Preview troubleshooting and screenshot-capture repair were not counted as additional design-QA passes. The complete judgment is preserved in [the application revision's design QA](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/design-qa.md).

At the time of the first hero release, the supplied reference and paired comparison were stored under `docs/design/` for repository review. They were not the hero's runtime background. This documentation follow-up copies the paired comparison's exact bytes into the reader's canonical image directory so the public development account can show the comparison inline. That is a new publication of development evidence; it does not change the live canvas artwork or erase the earlier account of how the original release used the reference.

### Freezing the export and excluding unrelated generated changes

The completed implementation passed ESLint, TypeScript, the four hero tests, the five journal tests, the six existing presentation/static-segment tests, and the production export. The successful build logs identify Next.js 16.4.6 and generation of all 11 reported static outputs, including the original portal, reader, presentation, transcript, neutral Third Portfolio, and English/Korean compatibility routes. Both retained hero builds reported zero static-segment filename normalizations. The four-filename correction described in an earlier Windows release is historical and was not borrowed as a result for this build.

The build's preparation step rewrote upstream fullPage license/CSS files with different line endings. Those unrelated generated changes caused a whitespace check to fail. They were restored from the current Git revision before the source publication; the new hero did not require a fullPage license or stylesheet edit. Later checks passed. The npm `http-proxy` environment warning and Node's module-type warning were also visible in command output. They were distinguished from application compiler failures and from the browser's site console.

An independent export check called the actual journal renderer and looked for its complete HTML verbatim inside `out/development/index.html`. For the hero release, it found 56 headings and all five referenced images: two older evidence images and three new hero captures. The canonical journal's SHA-256 at that point was `bef86232bbd9f7773dfa883367f4eb59634f7ec0019be7def1099430196e2217`. English initial copy was found in all three Third Portfolio entrances, and the temporary helper was absent. The build preparation copied the entire canonical image directory, so all eight hero screenshots were available as assets even though only three were then inline in the article.

The resulting frozen export contained 122 files and 8,504,041 bytes. These figures describe that historical hero release. The later journal expansion adds text and development figures and therefore needs a new export with new measurements. An agent reproducing this process should never copy the old hash or file count into a newer receipt simply because the application code has not changed.

### Publishing the source through GitHub's object APIs

Public repository cloning was available, but the local `gh` environment had no authenticated account. The already connected GitHub interface could create Git objects and update the existing branch. Publication therefore used that interface rather than requesting a new credential, enabling Actions, or creating a different repository. The implementation stayed in the same public `hslcrb/iris-theme` source history.

Before creating the release commit, the current `main` ref was fetched again. It still pointed to `0bedb777c8ad324e86bf48a832e6606c8e7b9f9e`. The corresponding commit supplied base tree `348c79b93433dc6250f422876a520cdf98cf8652`. Building on that base preserved every unchanged repository entry, including the supplied Lemonade archive and older project history. The intended changed paths were then inventoried and staged locally: 29 files, including 14 binary objects, totaling 3,778,094 source bytes. Installed dependencies, generated `out/`, raw working files, and credentials were excluded.

Text entries were sent as UTF-8 content in the new tree. Images were sent through `create_blob` with Base64 content, then referred to by the returned SHA. Large content was read through bounded JSON chunks in the local publication helper so tool-output truncation could not silently corrupt a file. Those chunks were an internal transfer mechanism, not additional application assets. The complete reconstructed length was checked before submission.

For each binary object, the returned Git blob identifier was compared with the local digest of the Git blob header and original bytes. The Git SHA-1 construction is different from the independent SHA-256 image fingerprints in the evidence inventory. After creating the new tree on the original base, its SHA was compared with `git write-tree`. Both were `6363f02108fb708db83673d6fd351f93326c0e25`. This establishes that the published source tree matched the staged, reviewed file set; it is not a claim about HTTP caches or runtime behavior.

The commit was created with the old main commit as its parent and the message “Rebuild Third Portfolio as an English AI-native hero.” It became [0c40a472a7bfb303fddf92dca9b4a526cc47b234](https://github.com/hslcrb/iris-theme/commit/0c40a472a7bfb303fddf92dca9b4a526cc47b234), recorded at 11:56:57 KST. The branch update used `expected_sha` for the observed old head and `force: false`. A changed head would have required inspection rather than an overwrite. After success, `git fetch origin main` retrieved the actual published commit and a soft reset aligned the local working branch with it while preserving the verified files. The working tree was clean.

### Uploading the static assets and activating the final Worker version

The deployment helper recursively walked `out/` and built a full manifest of public asset paths, sizes, and content identifiers. Each identifier used SHA-256 over the Base64 file bytes followed by the extension, truncated to 32 hexadecimal characters for the asset API. The upload session returned only the missing hash buckets. A full manifest still described the intended release, while deduplication avoided resending content already stored by previous candidates.

The upload helper read each requested file from the frozen export, Base64-encoded its bytes, and placed it in multipart form data under its hash. It supplied the actual type for HTML, CSS, JavaScript, JSON, text, XML, WebP, PNG, JPEG, SVG, fonts, and Markdown. The final session requested three buckets of 14, 13, and 13 assets. Their responses were 202, 202, and 201, with a completion credential retained locally for the version-creation call. Temporary upload and completion credentials were restricted to working files and removed after publication; they are not part of this journal or the repository.

The Worker version was created as an assets-only version with compatibility date `2026-11-29`, `force-trailing-slash` HTML handling, and the existing 404-page behavior. Its annotations identified the repository and application commit. No unrelated Worker bindings, authentication policy, domain, or account setting was changed. Creating a version and assigning traffic are distinct operations: the final version was created first, then a percentage deployment directed 100% of traffic to it. A subsequent deployment read confirmed that state.

| Stage of the hero work | Worker version | Deployment | What it contained |
| --- | --- | --- | --- |
| Initial browser-review candidate | `f9a99c3b-98c3-4af0-987d-834c1f578606` | `95ae3f97-fc61-4dd5-b3a2-fac2fb995548` | Corrected hero and optimized assets, before the final journal/evidence export |
| Responsive-review candidate | `3c2a20b5-98fe-46af-9f69-6931e38c4f75` | `dce2c8bb-1768-4975-851c-0f843ea94573` | The same hero plus the temporary same-origin iframe helper |
| Final hero release | `66ebd166-5bd7-4edd-b679-d8bcd11886ae` | `ef7daf0a-d466-4300-933c-d88c69ef62c5` | Frozen 122-file export, completed Part VII, screenshots, and no temporary helper |

The final deployment was created at 11:58:15.866571 KST on 1 December 2026, corresponding to `2026-12-01T02:58:15.866571Z`. The source annotation points to `0c40a472a7bfb303fddf92dca9b4a526cc47b234`. These are the actual identifiers for the hero release; the documentation follow-up will have its own later source and release records.

### Recording the failed HTTP verification without disguising its result

A bulk public-origin verification script was prepared after deployment. It mapped exported `index.html` files to their public directory URLs, fetched the 122 files with a limited thread pool, compared response SHA-256 values with the frozen files, and also requested the temporary helper and an unknown route. The first attempt stopped immediately because the current Python executable did not have the `requests` package. The helper was changed to Python's standard-library `urllib.request` and `urllib.error`, avoiding an unnecessary dependency installation.

The completed script was unsuccessful. It recorded 121 HTTP 403 responses and one HTTP 200 response for `robots.txt`; zero response bodies matched the corresponding frozen export files. Each 403 body was 17 bytes, with digest `2938e9f1284180959e33ab1718d0793a72ff6e4cdb8108c34dcd14e69446de5c`. A focused diagnostic printed `error code: 1010`, and that literal body with its newline has the same digest. This establishes what the automated requesting surface received. It does not establish that the working browser received the same response.

The `robots.txt` response contained 2,676 bytes and differed from the local static file. The available records do not establish why it differed, so no inferred managed-policy explanation is recorded as fact. Both negative-route probes also returned 403 in that script. In particular, that script did not verify the helper's 404. The helper's removal was confirmed later through the functioning browser, where the site's “404 / This page could not be found” screen was observed.

No access-control or WAF setting was weakened to force a passing bulk fetch. The final receipt distinguishes the frozen export's file count, the API-confirmed deployment, and the actual browser outcome. It expressly does not describe 122 successful live checks or a byte-for-byte origin certification. The failed totals are preserved in the [evidence inventory](evidence/ai-native-hero-2026-12-01.json), including the mismatched `robots.txt` hashes and the separate negative-route results.

### Verifying the final public page, journal, and lazy images

The original public hero was reloaded after the final deployment. The browser observed the live phase with playback running, a decoded Developer image, the expected English copy, and no horizontal overflow. Its recorded warning/error log was empty. This was a fresh final-origin observation after the candidate review; the earlier candidate's responsive captures were still valid visual evidence for the unchanged hero implementation, but they were not relabeled as newly captured after the final release.

The public reader was opened at `#ai-native-third-portfolio`. Its DOM contained Part VII, the completed Release verification text, and 56 headings. The new images initially had `complete: false`, natural dimensions of zero, and zero height because they were lazy images several thousand pixels below the current fragment position. An attempted click-based locator could not find a visible image at that point. This was investigated through their rendered rectangles and the document's scroll position rather than immediately treated as a broken file.

Native scrolling brought the evidence area into loading range. The city and desktop images then decoded at 1916 by 917, and the narrow image at 320 by 740. The two older evidence images remained far above the viewport and unloaded in that observation. Their lazy state was not counted as a failure. This sequence matters for future reader work: loading status, visibility, and asset availability are different conditions, especially in a long document whose images have no predeclared height.

The browser also opened the former helper URL and displayed the actual 404 page. The useful public hero tab was retained for review, while the temporary preview service was stopped. Upload credential files were removed, unrelated vendor changes were absent, and the local source was aligned with the published branch. Browser publication success and the deployment record were the production evidence; the unsuccessful HTTP path remained explicitly unsuccessful.

### Making the commit trail readable and separating receipts from rendered history

The original commit ledger at the end of this journal is explicitly a record of the earlier development period. It is preserved in that scope. The following chain identifies the later hero work, including which commit actually supplied the application and which only recorded release outcomes. This makes the history inspectable without assuming that the latest documentation-only commit is the version named in the Worker annotation.

| Commit | Recorded time, Asia/Seoul | Role in this work |
| --- | --- | --- |
| [0bedb777c8ad324e86bf48a832e6606c8e7b9f9e](https://github.com/hslcrb/iris-theme/commit/0bedb777c8ad324e86bf48a832e6606c8e7b9f9e) | 1 December 2026, 11:02:33 | Starting main revision and preceding release receipt |
| [0c40a472a7bfb303fddf92dca9b4a526cc47b234](https://github.com/hslcrb/iris-theme/commit/0c40a472a7bfb303fddf92dca9b4a526cc47b234) | 1 December 2026, 11:56:57 | Hero implementation, generated assets, tests, original Part VII, evidence, and design QA |
| [1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2](https://github.com/hslcrb/iris-theme/commit/1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2) | 1 December 2026, 12:05:28 | Deployment/verification receipts and completed implementation checklist |

The application diff can be inspected directly through the [starting-revision-to-implementation comparison](https://github.com/hslcrb/iris-theme/compare/0bedb777c8ad324e86bf48a832e6606c8e7b9f9e...0c40a472a7bfb303fddf92dca9b4a526cc47b234). The [implementation-to-receipt comparison](https://github.com/hslcrb/iris-theme/compare/0c40a472a7bfb303fddf92dca9b4a526cc47b234...1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2) shows the separate record update. The receipt commit was also published with a fresh expected-head check and without force. Its changes did not alter the rendered journal, so another website build was unnecessary for that receipt.

A new chapter in `docs/portfolio-development-log.md` is different: it changes the website's source content and must be built and deployed. Completing this follow-up requires source publication and a new website release. Its source commit, Worker version, deployment identifier, and fresh reader-verification results will be recorded after verification in the current sections of [Deployment](deployment.md) and [Verification](verification.md). Keeping those identifiers outside the rendered narrative prevents a release from repeatedly changing its own source merely to include its own final commit hash.

### Preparing this expanded chapter for the shared repository and reader

This follow-up began with a clean working tree at `1bcd078ff3ab00130904b1bbb6c5342c2e2e3ca2` and a fresh read of the remote main ref. The existing narrative and public fragments were saved for comparison. The renderer author reconstructed its actual inspection history; the asset author checked the originals and optimized images; the code reviewer audited the fixed application revision; and the design reviewer reopened the reference, comparison, and all browser captures and checked the publication/HTTP records. Their working notes were integrated into this canonical chapter rather than committed as competing development journals.

The assembled chapter then received independent technical and evidence reviews. The technical review corrected three wording issues: the icon-size discussion now distinguishes the 48-pixel generation prompt from the smaller final mobile sizes; the city description separates hashed dimensions and delays from index-based roof/window rules; and this follow-up's pending release checks are written as requirements until their outcomes are recorded. Those corrections changed the account, not the application. The evidence reviewer recomputed the dimensions, byte counts, and hashes of ten figures and four role assets, checked the six retained offline sources, resolved the fixed source links, and reconciled the commit/deployment history and failed HTTP totals. No remaining publication blocker was reported. These reviews were read-only; one writer applied the narrative corrections.

All earlier dated prose stays in place. The new part is inserted before the old commit ledger, with its own stable anchor and contents entry. The README points contributors to the detailed account, fixed implementation commit, design QA, and evidence inventory. This gives an arriving agent a path from the repository's front page to the narrative, then to the exact code and release record. The technical source links are fixed to the implementation commit; current release receipts remain discoverable through their stable document paths.

The eight retained browser images are shown where they explain the work. Their bytes are unchanged. The existing paired comparison is copied byte-for-byte from `docs/design/` into `docs/images/development/` because the journal renderer deliberately accepts inline image sources only from that canonical directory. A new labeled montage presents the six corrected offline renderer studies. Its label, panel sizes, original frame times, and evidence metadata make clear that it is a presentation of renderer outputs, not another native browser test. The earlier statement that the reference was not a website asset describes the original hero release; this follow-up newly publishes its paired comparison as journal evidence.

The website continues to read the complete Markdown source through `getDevelopmentJournal()` at build time. The same renderer supplies heading IDs, date-grouped task links, tables, and source URLs. The prebuild copies the canonical screenshot directory, while the browser retains ordinary document scrolling. No second shortened web edition, hand-maintained list of excerpts, database copy, or separate translated narrative is introduced. The application and reader components do not need a code change to publish this expanded account.

The publication workflow for this chapter requires fresh checks of the earlier parts' preservation, local source/image links, unique fragment IDs, exact equality between the rendered canonical body and exported article, and the bytes of the referenced figures. It also requires the journal tests and a production export of the expanded source. After publication, the live reader needs inspection for the new anchor, full expanded text, task-index destinations, and loaded evidence images. Those checks must be recorded from their actual results, separately from the earlier hero-release tests. Their detailed outcome belongs to this documentation release's own receipt, while this chapter preserves the implementation and publication history that prompted it.

### A practical reading path for the next agent

An agent continuing the hero should first read the fixed [design specification](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/docs/superpowers/specs/2026-12-01-ai-native-hero-design.md), then follow the code links in this chapter. `hero-timeline.ts` owns the identity/phase clock; `hero-scene.ts` owns the procedural visual response; `AiNativeHero.tsx` owns browser lifecycle and native controls; `AiNativeHero.module.css` owns responsive composition and role/icon geometry. The route files determine the English compatibility behavior. These responsibilities should be checked together when a timing or layout change crosses a boundary.

For an asset change, start with [the four-icon source record](https://github.com/hslcrb/iris-theme/blob/0c40a472a7bfb303fddf92dca9b4a526cc47b234/public/images/third-portfolio/SOURCES.md), retain alpha and native proportions, and inspect the role at the narrow width with its full text. For a motion change, examine the actual assertions in `scripts/test-ai-native-hero.mjs` before assuming they mount the component or certify the browser. For a visual change, open the reference and relevant browser evidence together, then capture the changed state under comparable dimensions. A saved still, a model test, a runtime observation, and a successful deployment each answer a different question.

For a documentation change, edit this canonical journal and keep older accounts intact. Put appropriate images in the canonical evidence directory, update the contents entry when adding a part, run the journal tests and export check, publish the source with a fresh main-head guard, deploy the frozen export, and record the resulting release separately. Do not copy the previous release's counts or call the failed HTTP probe successful. The historical boundary is intentional: the evidence is useful precisely because a later contributor can tell what was built, what was seen, what failed, what was corrected, and what remains unmeasured.

<a id="suwon-narrative-hero"></a>

## Part IX — Suwon, from restoration to a living field

### 1 December 2026 — continuing the existing hero with a local narrative

This task began at `99aa1670b614722d2617df6442df5e73b87a713f`, after the previous hero and its expanded implementation account had been published. The owner asked to strengthen the existing interactions: the dense dots should breathe in luminance, come into and out of focus, carry a more visible color flow, and respond more richly to the pointer. The four roles should transition smoothly at approximately one and a half times their original speed. The opening should gain a specific sequence: an existing small town, cranes restoring Hwaseong, new buildings and Suwon Station, Flying Suwon rising with a following camera, and celebratory sparks becoming the final dots. The personal significance was part of the artistic brief; no claim about local pride was added to the interface.

Before editing, the repository agreement, chronological journal, current release records, active hero components and the supplied nested Lemonade entry point were inspected. The exact initial remote main ref and tree were recorded. A shallow public clone succeeded and the work moved to `feat/suwon-narrative-interactions` inside the same repository. The locked dependencies installed successfully with `npm ci`; the command printed an npm proxy-configuration warning and an ESLint deprecation warning, neither of which was treated as an application build failure. The installed Next.js client-boundary documentation was consulted. An initial attempt used a `.mdx` documentation suffix; the installed guide is `.md`, which was then read successfully.

### Finding the discontinuities before changing the speed

The current browser showed the established full-width dot lattice, irregular dark center, white introductory hierarchy, clay illustrations, native controls and English navigation. The supplied Framer design-template tab was also inspected as context. It was not downloaded, purchased or used to replace the selected layout. Product Design's existing-target guidance and Lemonade's animation, markup and narrative resources informed this scoped extension. Magnific's operating guidance was read, but the requested artwork is a live procedural character scene; no paid media generation was needed.

Source inspection established two concrete causes of stepping. The component gated both Canvas drawing and React state to 24 frames per second on compact screens or 30 on wider screens. The role model also erased each word late in a 4200ms cycle and then left an interval before the next entrance. Simply dividing the interval by one and a half would speed up the gaps as well as the words. The implementation therefore separates the text cadence from the canvas budget and overlaps the outgoing and incoming role layers. The requested rate corresponds to 2800ms per role and an 11.2-second complete loop.

The visual target stays the existing hero. A video sequence was considered but would separate the opening from live interaction and require a different playback surface. A new WebGL renderer would add an unnecessary runtime and fallback. Extending Canvas 2D lets landmarks, fireworks, pointer response and the dot field share the existing clock. The recorded [design specification](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/docs/superpowers/specs/2026-12-01-suwon-narrative-design.md) and [implementation plan](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/docs/superpowers/plans/2026-12-01-suwon-narrative.md) make those implementer choices explicit.

### Assigning ownership and preserving the surrounding application

The work was divided by file responsibility before implementation. One contributor created `suwon-scene.ts` for landmark geometry, construction, camera and sparks. Another owned the role timeline, component, scoped stylesheet and timeline tests. The integration contributor retained `hero-scene.ts` for the final field and coordinated evidence, the canonical journal, publication and deployment. A separate contributor read the complete history and verified the established release path through read-only Cloudflare calls. The latter initially described a deployment helper as new after looking at its clone-time timestamp, then corrected the observation: `scripts/cloudflare-assets.mjs` was already tracked and byte-identical to the initial commit.

The shared scene interface uses elapsed milliseconds and CSS-pixel dimensions. `drawSuwonScene` draws transparent artwork into the caller's canvas; `getSuwonSpark` supplies deterministic ember coordinates for the last scene and the first dot-transition frame. The original page routes, main portal, presentation, transcript, appearance/Deep-mode behavior, role assets and native journal renderer remain outside the implementation scope. All public interface text remains English. The brief's geographical sequence is an artistic construction narrative, not a claim that the landmarks were literally built together in that order.

### Giving each part of the story enough time to be understood

The previous 6.5-second opening had four main visual actions: generic construction, connection, contraction, and reveal. The new brief had several more specific subjects whose order mattered. Compressing a damaged wall, restoration cranes, a station, new towers, a balloon ascent, and fireworks into that same interval would make their presence difficult to distinguish. The implementer chose a 13.2-second introduction, with the existing skip control available throughout. This is a pacing decision for the requested narrative, not a requirement to make every later visitor watch a long animation before reaching readable content.

The [updated timeline](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/hero-timeline.ts) divides its labels at the following elapsed times. The labels describe the dominant action; individual layers overlap those boundaries so the scene does not cut to a different drawing whenever a label changes.

| Elapsed interval | Dominant scene | Reason for the allocation |
| --- | --- | --- |
| 0–1,600 ms | Existing small town | Establish a place already inhabited before the larger construction begins |
| 1,600–4,300 ms | Hwaseong restoration | Give the stonework, scaffolding, gate and roof tiers a readable construction order |
| 4,300–7,000 ms | Contemporary construction and Suwon Station | Let separate towers rise and station spans assemble after the restored landmark is recognizable |
| 7,000–9,200 ms | Balloon ascent | Shift attention from the city to a moving subject and carry the camera with it |
| 9,200–10,800 ms | Celebration | Launch three distinct bursts instead of replacing the whole sky with one flash |
| 10,800–13,200 ms | Sparks becoming the field | Move from shared ember positions into the established lattice while the HTML identity appears |
| From 13,200 ms | Live field | Continue ambient light, color, focus and pointer response around the readable introduction |

The headline's opacity uses a smoothstep from 11,000 to 11,850 milliseconds. “A new-generation” types from 11,100 over 530 milliseconds; “AI native.” types from 11,500 over 550 milliseconds. The first role starts at 12,200, while the field is still settling. These overlapping times are deliberate. There is no second page load or separate introductory player between the city and the identity. The same elapsed value determines what the canvas draws, which phase caption appears, and how much of the semantic HTML introduction is visible.

### Starting with an inhabited place and restoring the fortress in layers

The new [Suwon renderer](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/suwon-scene.ts) stores character records rather than drawing a pre-rendered movie. Each glyph has CSS-pixel coordinates, its text, a shade, an appearance time, a completion duration, and a flag distinguishing existing material from new work. Rooflines, small windows, a street plane and a low ridge are already present in the first frame. Their darker blue makes the later cyan construction legible without suggesting that the city begins as an empty black site.

The fortress silhouette combines staggered masonry, an arched opening, explicit keystones, battlements, columns and two upturned roof tiers. Lower portions exist before restoration starts; missing portions receive later appearance times. Completed masonry therefore persists while the work advances upward. The roof tiers finish separately, giving the viewer a recognizable sequence instead of one global opacity fade applied to a finished building. The shapes are an interpretive ASCII image of Hwaseong, not a measured elevation or a survey of a particular gate.

Scaffolding is drawn in front of the restoration and retires after its work is complete. The cranes have more than a vertical line and a horizontal boom: their braced masts, counterweights, moving trolleys, suspended hooks and small character cargo units establish how the pictured work is happening. The restoration crane and the later tower/station cranes have separate activity intervals. Because their positions derive from elapsed time, pause stops the work at the displayed instant, and replay reconstructs it without leaving an old crane animation running behind the new one.

### Building the later skyline and station without losing the earlier town

Modern towers begin their schedules from 4,300 milliseconds. They do not all scale upward together. Their floors follow one another, with return faces, roof details and antennas arriving as the physical forms complete. Fine aerial data connections finish after the structures, keeping the technological character of the earlier hero while making its construction order easier to read. The existing town remains a separate layer beneath this development.

Suwon Station is expressed through a long glass facade, repeated roof spans, an overhead name, a platform edge, and converging tracks with sleepers. The spans assemble in order. The small `SUWON STATION` marking identifies the depicted building; it is not an additional portfolio claim or a paragraph explaining the author's relationship to the city. Likewise, the balloon's small `SUWON` marking belongs to the object. No sentence stating that the author is the pride of Suwon was added to the page. The landmarks and the progression carry the meaning the owner supplied.

The narrow composition was authored separately where necessary. On a wide canvas, the station is to the fortress's right. On a compact canvas it moves below the fortress, allowing both to remain readable instead of treating a phone as a crop of the desktop skyline. A later narrow-frame inspection also found that the balloon's initial position overlapped the gate's right roof. Its compact horizontal position moved to 78% of scene width; the wide composition retained 57%. This is a concrete responsive correction within the scene geometry, separate from the responsive CSS of the HTML heading and controls.

### Following the balloon with the same camera clock

Inflation begins before ascent, so the balloon is visibly part of the completed city before it becomes the camera's subject. Its perimeter, internal ribs, equator, suspension lines, basket and tether are characters. The tether remains an identifiable connection to the city rather than letting the object appear abruptly as an unrelated circle in the sky.

The ascent uses one smoothstep from 7,000 to 9,320 milliseconds. That value moves the balloon upward in world coordinates and also drives camera translation and zoom. The scene's label changes to celebration at 9,200, but the final part of the lift still overlaps that boundary. Zoom reaches a factor of 2.18 on compact scenes and 2.42 on wider scenes. The horizontal focus approaches the balloon's position while the vertical focus rises, so the architecture drops away as the subject becomes larger. These are transformations of the same character world, not a replacement with a second close-up asset.

Camera values are recomputed from the requested elapsed time. No independent camera timer or accumulated transform is retained between frames. This matters for replay, direct inspection at a later time, and resizing during the sequence. The renderer saves and restores the caller's canvas state around its transforms; screen-space fireworks can then remain in their intended positions without inheriting the city zoom.

### Making the celebration and the final dots share positions

Three fireworks begin at 9,220, 9,580 and 9,930 milliseconds. A short rising spark precedes each burst. Cyan, gold and lavender give the celebration variation while anticipating colors already used in the final field. Their offsets and expansion are deterministic, so successive development captures can inspect the same state rather than compare unrelated random arrangements.

The first burst design filled a radial disc. In the offline image it read more like a cloud of dots than an explosion with a visible direction. The correction organized each burst into forty rays with five beads along each ray. Three bursts therefore produce 600 shared ember positions. Limited plus signs and dim inward tails reinforce the early expansion without turning the whole scene into a solid disc. Each burst reaches its final geometry at 10,800 milliseconds, when the dot-field reveal begins.

`getSuwonSpark(index, width, height)` is used by both the firework drawing and the field's initial-position arrays. Its index repeats every 600 entries. A much larger lattice can therefore start from the same set of firework origins and spread into its destination cells. This is a deterministic many-to-one correspondence, not a claim that a physical simulation conserves one particle for every final dot. It provides the continuity the design needs: the next drawing begins from the ending geometry of the preceding one.

From 10,800 to 13,200 milliseconds, the field uses an eased expansion from those origins toward its regular positions. Firework opacity decreases over 10,800–11,300, the remaining city and balloon fade through their own overlapping intervals, and `drawSuwonScene` stops drawing from 11,600. The parent releases its construction cache when the overall intro reaches 13,200 or reduced motion selects the final still. Describing these separate intervals avoids the misleading impression that the entire city disappears at one exact phase boundary.

### Correcting transparent wireframes and preserving real intermediate evidence

The first offline city captures established that the masonry and roof geometry existed, but also exposed a readability problem: background house roofs and tower windows remained visible through the fortress, station and balloon. The image resembled several transparent wireframes placed over one another. The primary contributor independently identified the same issue in a narrow capture. This was a visual integration defect in the scene, not evidence that the underlying landmark records were missing.

The correction separated skyline, town, fortress and station layers, added black backings only within the foreground landmark silhouettes, and strengthened the blue/cyan palette. Restored roof edges and keystones received near-white highlights. The balloon gained its own elliptical backing before its contour and ribs were drawn. The backing shapes do not cover the entire canvas; they remove competing detail where a foreground object should occlude what is behind it. The scene remains predominantly character-built.

The renderer contributor retained early captures under their original names. Later files use `-v3` and `-final` suffixes, including the revised narrow balloon position. Unlike the overwritten early dim studies described in Part VIII, these files retain actual intermediate states. They can support a real before/after discussion if published with those distinctions. A final filename alone does not turn an offline canvas image into a browser screenshot, and this account keeps the two evidence types separate.

### Caching completed characters and then bounding their surfaces

Directly drawing every finished character on every frame exposed a software-rendering cost. A 45-frame Node Canvas sample around late construction at 1440 by 850 measured approximately 72.78 milliseconds at the median and 85.48 at its sampled 95th percentile. Thousands of already completed glyphs were being shaped and painted repeatedly. This was an offline diagnostic of the renderer under `@napi-rs/canvas`; it was not a browser frame-rate measurement.

The correction keeps four transparent `OffscreenCanvas` layers for the town, skyline, fortress and station. Each layer sorts glyphs by completion time and advances a cursor as characters finish. Completed glyphs are rasterized once into that layer; the current construction front is still drawn directly with its settling motion. The parent can then transform and composite the accumulated surfaces while only unfinished work changes. If elapsed time moves backward, the affected accumulated layers clear and their cursors reset before reconstruction, making replay deterministic.

An adapted Node Canvas run measured about 20.01 milliseconds at the median and 37.53 at the sampled 95th percentile. The corrected palette and foreground backings were also present in that version, so the two samples are not a controlled benchmark isolating only the cache. Their practical value was narrower: they showed that repeatedly painting completed text was avoidable, and that the revised offline path reduced the observed cost in that inspection setup.

Independent review then identified a resource risk in four unrestricted full-size rasters at high device pixel ratio. Each construction layer now has a two-million-pixel allocation budget. The chosen ratio is bounded by 1.5 and by the square root of that pixel budget divided by scene area. The ratio is captured when the scene is constructed, before its zoom transforms. An earlier approach reading scale inside the transformed drawing context could select a different cache resolution when a direct inspection began midway through ascent. That was a source-review correction; no browser defect was invented to justify it.

`releaseSuwonScene(context)` sets both dimensions of each allocated surface to zero, clears the layer map, and removes the weakly keyed scene entry. Resizing invokes release before replacing geometry. Repeated release is harmless. Without `OffscreenCanvas`, the glyph renderer retains its direct-drawing fallback. The allocation budget describes each authored surface, not the complete browser or GPU memory footprint, and the direct fallback has no measured device-performance certification in this work.

### Adding living light without losing the recognizable lattice

The integration remained in [hero-scene.ts](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/hero-scene.ts). Cached positions, multiscale noise, the existing irregular center mask and a 64-color palette continue to establish the field's composition. The pitch is at least 7.5 pixels on compact scenes or 8.5 on wider ones and grows with viewport area. Its sampling formula targets roughly 17,500 cells, with boundary rows and columns making the actual count somewhat larger. It is therefore not described as an exact hard maximum of 17,500 particles.

Three related variations make the field less static. Traveling waves shift color through neighboring palette entries; a separate breathing value changes apparent light and radius; a focus wave trades sharp core strength against a softer surrounding glow. Their phases come from cached spatial data, so adjacent points respond coherently rather than flickering independently. Small positional drift adds movement while preserving the visual reading of square lattice cells.

The center remains a protected reading area. The existing irregular elliptical mask is applied before pointer and ripple effects. Nearly empty mask values are omitted instead of being repopulated whenever the user presses near the heading. The headline stays in HTML and is not displaced with the canvas. The interaction can move and brighten light around the identity without making the words chase the pointer or placing a new interface layer over them.

### Replacing a costly per-dot glow path with one bounded composite

The first new focus treatment used a small sprite atlas and copied a soft image for individual dots. It was intended to avoid creating a blur filter for every particle, but the software inspection path exposed a substantial cost. Some rendering attempts ended with process exit 137. A separate three-frame probe recorded approximately 2,047, 1,700 and 133 milliseconds, with reported resident memory around 2.16 GB. Exit 137 records how those processes ended; it is not, by itself, proof of a browser out-of-memory diagnosis or a complete explanation of the operating system's decision.

The integration contributor replaced that approach instead of treating a successful final still as sufficient. The revised field reuses linked-list buckets across 64 colors and eight luminance bands. Softer halos are drawn as batched paths into one reduced-resolution surface, then composited onto the main canvas once with a blur. Sharp cores use the same buckets and retain the distinct lattice. This removes the per-dot image-copy path and keeps focus variation in the artwork.

The glow surface uses a maximum scale of one half and a 400,000-pixel budget. Its dimensions shrink further for large viewports. Replacing a field cache on resize zeros the old glow surface before creating another. If an auxiliary 2D surface cannot be obtained, the sharp-core field still draws; the readable HTML is independent of either surface. No generated video, downloaded texture or extra runtime package was introduced to create the glow.

Repeating the same three-frame software probe after the change produced approximately 84, 68 and 65 milliseconds, with reported resident memory about 92.7 MB. These values describe the same diagnostic method, not an achieved browser refresh rate. A separate retained 1440-by-850 integrated-renderer sample recorded its own minimum, mean and maximum times of about 90.90, 101.91 and 133.23 milliseconds. It was a different sample and is kept separate rather than selecting only the fastest number as a general performance claim. The concrete conclusion is that the revised inspection no longer showed the earlier per-dot copying cost and memory growth; actual device smoothness still required browser observation.

### Smoothing pointer response and letting a press leave a wave

The existing outward distortion was retained and expanded. The pointer lens reaches 23% of the smaller scene dimension. Within that region, dots receive radial displacement, a small tangential component and a bounded contribution from recent movement. They also sharpen and brighten, and their palette position shifts. This couples motion and light so the interaction is visible even where a particular displacement is small.

Following and fading use elapsed-time-based exponential factors rather than a fixed amount per frame. The position follows with a 72-millisecond scale and the strength fades with a 230-millisecond scale. Those values let the lens continue with a short decaying wake after departure while reducing dependence on whether a particular canvas is drawn at 30 or 60 scheduled frames per second. They are authored response constants, not measured input-latency results.

A primary left-button press on the non-control portion of the stage records a ripple origin and the current animation time. A radial front expands over 2.4 seconds, with a diminishing displacement, brightness, focus and hue effect. The ripple uses the shared elapsed clock, so pause also pauses its age. Only one current ripple is retained; a later accepted press replaces that record rather than accumulating an unbounded collection of particle effects.

Touch input is more selective. A touch becomes a ripple only after release within 500 milliseconds and within 12 CSS pixels of its starting point. Movement beyond that distance, cancellation, departure or an additional non-primary contact clears eligibility. Touch movement does not operate the hover lens, and the handlers do not prevent native scrolling. Links and buttons are excluded from starting a ripple. These rules implement the requested interaction without turning an ordinary scroll or control activation into an unintended burst.

### Making the role cadence exactly one and a half times faster

The role period changes from 4,200 to exactly 2,800 milliseconds. Its complete four-role loop therefore changes from 16,800 to 11,200 milliseconds. The four strings remain Publisher, Developer, (your) Partner and A-HumanResource, with the same descriptions and clay assets. The implementation does not substitute shorter wording merely to fit the faster motion.

Typing retains the preceding length-dependent completion formula, `(340 + 44 × character count)`, divided by 1.5, with a 70-millisecond initial offset. Every role is complete by local time 700 milliseconds and remains complete through the rest of its period until the handoff. The final model therefore provides more than two seconds of full wording in each cycle. Erasure moves into the outgoing layer during the overlap instead of removing the current role and leaving an empty tail before the next role exists.

The model returns four stable `roleLayers`, with one entering and the preceding one leaving during a 480-millisecond smoothstep. After the first entrance, their opacity weights sum to one. The previous role begins its exit from its complete resting state at the exact cycle boundary. The fourth-to-first handoff uses the same rule as every other boundary. There is no special reset frame after Talent that would briefly empty the role area.

### Keeping role images, width and descriptions continuous in the DOM

The [component](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/AiNativeHero.tsx) now mounts each role line with a stable key and its own image. All four occupy the same CSS grid area. Invisible full strings continue to reserve typing width, and the shared slot accommodates the widest line. Each role retains its own centered relationship between word and illustration. The existing `0.7em` image height, natural image proportions and smaller responsive Talent type remain in the [scoped stylesheet](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/AiNativeHero.module.css).

The four small WebP images are eager-loaded rather than repeatedly changing the source of one image node at the role boundary. That makes the outgoing illustration available until its motion is complete. The earlier separate `new Image()` preloading loop became redundant and was removed. Descriptions use their own layered slot, keeping its height stable while the outgoing sentence and incoming sentence transition.

Animated role and caption layers are hidden from accessibility APIs. A single complete semantic identity and a stable sentence containing the role descriptions remain available in ordinary HTML. This avoids turning each typed letter and overlapping caption into repeated announcements. The server-rendered initial state and the reduced-motion state both expose complete Publisher wording, its image and a stable description. Canvas availability remains irrelevant to whether the main introduction can be read.

### Correcting overlapping lines after the first continuity test passed

The first role implementation solved the empty interval but did not yet provide enough physical separation during the overlap. Its 22-pixel cubic entrance and exit placed the two role baselines only 5.5 pixels apart at the midpoint, when each line had opacity 0.5. Caption offsets were reduced by another factor of 0.3, leaving only 1.65 pixels between their baselines. Independent review correctly identified that constant summed opacity establishes coverage, not legibility. Two partially visible sentences can still sit almost on top of one another.

A fixed 52-pixel travel was considered. The actual type ranges from a 24-pixel Talent line on a narrow phone to 74-pixel regular text on large screens, however, so one pixel distance would not track the relevant line boxes across those layouts. The correction introduced `ROLE_TRAVEL_PERCENT = 120`. Incoming lines move from +120% of their own border-box height to zero; outgoing lines move from zero to -120%, using the same smoothstep. Role and caption windows clip their overflow, and captions use the same percentage rule rather than multiplying a small pixel offset.

The numeric `y` values returned by the model are consequently percentages consumed by `translateY(...%)`, not pixel distances. That unit change is part of the interface between the model and component. The new eighth test checks the resulting boxes at 8-millisecond intervals while both layers have opacity above 0.2. It exercises the current regular/Talent line-height pairs for desktop and narrow/wider mobile layouts, requiring the incoming top edge to remain below the outgoing bottom edge. Caption boxes receive a separate check. This supplements the earlier continuity test instead of rewriting it as though it had always checked geometric separation.

### Separating HTML motion from the canvas paint budget

The old animation callback advanced elapsed time but evaluated the entire visible frame only when the canvas's 24/30-rate gate admitted a paint. The updated component evaluates the UI model at `requestAnimationFrame` cadence. A `sameUiFrame` comparison avoids scheduling a React update during unchanged holds, while allowing typing, opacity and transforms to advance on each relevant callback. This separates the smoothness of the real text from the artwork's drawing budget.

The canvas now targets a 60-frame schedule at widths of at least 600 pixels and a 30-frame schedule below that width. A half-millisecond tolerance avoids rejecting a nominal 60 Hz callback solely because its timestamp is fractionally short of the interval. These values are scheduling targets; neither the constants nor the Node software samples establish that a particular device achieves them. The device-pixel-ratio caps remain 1.75 for the main wider canvas and 1.5 for the compact canvas.

There is still one animation owner. Refresh cancels the pending callback before painting and scheduling another. The elapsed-time helper caps a delayed accepted increment to 100 milliseconds and rejects negative or nonfinite deltas. The updated helper also normalizes an invalid accumulated time safely. Visibility changes clear the prior timestamp and pending touch gesture; returning resumes from retained elapsed time instead of interpreting time spent in another tab as unseen narrative progress.

### Recording a pointer target during pause without moving the paused frame

Review found a specific stale-target sequence: pause with the keyboard, move the pointer within the stage, then resume with the keyboard without moving it again. The first component revision discarded coordinates while paused. On resume, the renderer could still follow an obsolete target because no new pointer event arrived to correct it.

The correction records the latest non-touch coordinates while paused but does not request a paint or advance the clock. The renderer's smoothing factors use the difference between successive elapsed values; a zero difference produces no following or fading. The displayed frame therefore remains frozen while the future target stays current. On resume the next advancing frame moves toward the latest observed position. New click/tap ripples remain disabled while paused, and reduced motion continues to ignore pointer input.

This distinction between recording input and animating its response is intentional. It also avoids treating a pointer departure as permission to animate a paused field. Resize remains a legitimate reason to redraw the current state at new geometry. The review established the stale-target issue through source behavior and a reproducible input sequence; actual keyboard/pointer execution in the connected browser remains a separate integration check.

### Preserving skip, replay, reduced motion and cleanup through the new sequence

Replay resets elapsed time, clears pointer/ripple state and resumes playback. Skip clears that interaction state and sets the clock to `max(INTRO_DURATION, ROLE_START + 1000)`, which is 13,200 milliseconds in this version. That gives a live frame with a complete Publisher line. Skip continues to preserve an existing pause, and the keyboard skip link still invokes the same function before native fragment focus reaches the heading.

A reduced-motion preference selects the completed still immediately and stops scheduling animation. Its drawing fixes ambient time and ignores pointer and ripple input. The complete reduced-motion model is independent of requested elapsed time. Changing the preference clears pending touch and pointer effects so resuming ordinary motion does not inherit a stale press. When a canvas context is unavailable, initialization returns with the readable server state intact; there is still no assertion that a static screenshot of the decorative field appears without scripting.

Cleanup removes the new pointerdown, pointerup and pointercancel handlers as well as the existing movement, departure, visibility, media-query and resize observers. Both regular and initial animation callbacks are canceled, and the exposed refresh function becomes a no-op. These ownership rules preserve route exit and remount behavior without adding a global timer, a second animation library or a page-specific appearance preference.

### Recording implementation failures without turning them into product defects

The role contributor's first attempt to replace the timeline submitted delete and add operations for the same path in one patch. The patch tool rejected that request before modifying the file. An ordinary update patch then succeeded. This was an editing-tool correction, not a runtime failure of the website.

The first fresh seven-test role run passed six cases and failed an exact numeric boundary assertion: multiplying `-22` by zero produced JavaScript negative zero. There was no observed visible displacement; negative-zero and positive-zero pixel transforms are visually equivalent. The model now normalizes zero displacement to positive zero, making its returned boundary representation stable. The next seven-test run passed. The later separation correction added the eighth geometric test described above.

One integrated typecheck ran before the concurrently edited `HeroPointer` type contained the agreed optional `ripple` property. The component did not add an unsafe cast to conceal the mismatch. After the shared renderer type arrived, the complete typecheck passed. The dependency tools also printed their existing npm proxy and Node module-type warnings; those messages were not labeled as compiler failures. A whole-tree whitespace check separately caught the build preparation's generated FullPage license/CSS line-ending changes. Those files are unrelated to the new scene and require exclusion or restoration before source publication, rather than inclusion as an accidental part of the visual work.

### Inspecting actual renderer output and stating what those studies prove

The scene contributor rendered wide and narrow states through `@napi-rs/canvas`, registering DejaVu Sans Mono under the renderer's Consolas fallback for the inspection process. The first montage, desktop construction and narrow construction images were opened. Revised city, ascent and fireworks images were then rendered and inspected after the silhouette, brightness, radial-ray and mobile-position corrections. The tool-side font registration did not add a downloadable font to the application.

An ephemeral scene assertion rendered eleven distinct times from zero to 11,500 milliseconds and obtained eleven different output hashes. Rendering 6,850 again after later frames reproduced its earlier hash, exercising the cache's backward-time reset. All 600 shared spark coordinates were finite, and adding 600 to the index reproduced each position. A recording context separately checked the real renderer's requested layer allocations at 3840 by 2160, the per-layer budget, release to zero, repeated release and reconstruction at a narrow size. That allocation check did not create another large set of software bitmap buffers.

The integration contributor also rendered the combined narrative-to-field path and final live field, retaining `handoff-start`, `handoff-mid`, `handoff-end`, ordinary dots, later ambient dots, pointer, ripple, mobile and reduced-motion still studies. The retained integrated report records exact dimensions and hashes for those outputs. Its pixel checks establish that ambient time, pointer input and a tap ripple change ordinary rendered output, that reduced-motion output remains identical across time and input, and that the same elapsed value freezes pointer following. They do not mount the React component, load the role images or execute native pointer events.

An independent reviewer exercised seventeen phase-boundary states at each of five sizes: 320 by 640, 390 by 778, 834 by 680, 1440 by 850, and 3840 by 2160, for 85 instrumented renderer frames. Coordinates and alpha values remained finite, reduced-motion command sequences were identical, and the four narrative layers released and were recreated on replay. After the narrative, only the glow surface within its 400,000-pixel budget remained. Instrumented canvas calls can detect invalid geometry and allocation/lifecycle errors without proving a particular browser's visual quality or refresh rate. The scene-only and integrated-canvas images likewise contain no browser header, HTML identity, native controls or role layout. Their captions and eventual evidence links must preserve that scope.

### Running the assembled source checks before browser publication

After the role separation and paused-pointer corrections, the assembled application passed `npm run lint`, `npm run typecheck`, all eight hero tests, all five journal tests, all six presentation/static-segment tests, and `npm run build`. These are fresh checks of the application work at this checkpoint. The hero tests cover narrative boundaries, exact cadence, reading holds, opacity/text coverage through repeated handoffs, boundary continuity, responsive line separation, reduced-motion equality, skip output and paused/delayed/invalid clock inputs. The presentation suite protects the unaffected timing and export-normalization contracts.

The pure tests do not establish browser screenshots, measured frame rate, native touch scrolling or production availability. The production build establishes that the route and export compile. The journal was subsequently expanded with this detailed account, so its final source must be tested and exported again before release. The earlier successful journal/build run is not silently treated as verification of prose and images written after that run.

The connected local preview attempt at `terminal.local` was blocked. It did not produce a rendered local page suitable for claiming completion of browser QA. The previously inspected production page was useful as a baseline, but it still showed the preceding implementation. The established public origin therefore became the surface for a candidate deployment and actual integrated inspection of the changed code. Candidate observations are recorded separately below; they do not establish that the later final source and reader have already been released.

### Checking the established uploader without changing the release machinery

The release reconnaissance initially inferred that `scripts/cloudflare-assets.mjs` was a new helper from its filesystem timestamp. Git corrected that inference: the file was already tracked and its bytes matched the starting HEAD. The timestamp came from the clone. The helper was retained unchanged rather than extending infrastructure scope during a motion task.

An isolated copy was exercised against small local fixtures with networking explicitly forbidden. An independent Python calculation matched the helper's manifest hashes and byte sizes. Host configuration files were excluded as intended. An empty-bucket session produced a completion file without a request; that file used mode 0600, the session file was removed, and the fixture token did not appear in output. Unknown requested hashes and requested files changed after manifest preparation were rejected before any network call. These checks verified the helper's local contracts, not a successful remote upload.

The established sequence remains: freeze the verified export, prepare a complete manifest, create an upload session through the authenticated connector, upload only the requested missing buckets, create an assets-only Worker version with the completion token and source annotation, then activate that version separately. Read-only checks at the start still showed the preceding journal release at 100% traffic. The later candidate publication was a distinct action; it is not inferred from those earlier reads or from the offline fixture checks.

### Inspecting the first browser candidate and retaining its unresolved timing concern

The primary contributor published a candidate on the existing Worker and inspected the actual route in connected Chrome. Unscaled same-origin frames supplied measured 1440-by-900 and 390-by-844 CSS viewports. The inspected layouts had no horizontal overflow, and the role images loaded. These observations establish that the composed page rendered in those tested sizes; they are stronger evidence for integrated layout than the earlier canvas-only studies.

The same inspection raised a separate concern. Sampled animation-frame intervals averaged about 315 milliseconds in the desktop frame and 256 milliseconds in the mobile frame. Those are the observed browser samples and are not recorded as a performance pass. Background scheduling in the inspection surface was one possible explanation, but the cause had not been established at this checkpoint. The primary contributor continued isolating scheduling and rendering cost rather than treating a correct screenshot as proof of smooth animation. The offline cache improvements above remain valid observations of their own software test; they do not resolve or replace this browser result.

The candidate precedes the final illustrated journal and final release freeze. Its public version and deployment identifiers belong with the release receipts, and its intermediate measurements must remain distinguishable from any subsequent corrected run. Screenshot selection was also deferred until the next inspection, so this chapter does not refer to invented final filenames or relabel an intermediate capture as the completed release.

### Completing browser evidence, the full reader and the detailed pull request

At this writing checkpoint, the implementation, offline checks and first candidate observations above are recorded; the browser timing investigation and final publication remain in progress. The remaining browser review includes the recognizable restoration and station states, camera-following ascent, distinct fireworks, the shared-position field transition, all four full roles, their overlapping line separation, hover and press response, pause/resume, replay and both skip entrances. The paused-keyboard-pointer sequence identified in review needs an actual interaction check. Narrow views must show the complete longest role and reachable controls, with measured viewport dimensions rather than an assumed emulation result.

Final evidence should distinguish a canvas study from an integrated browser capture, a software timing sample from a device-performance observation, and a candidate check from the subsequently frozen release. Relevant figures belong in `docs/images/development/`, where the existing preparation script can copy them into the reader. The canonical Markdown remains the only narrative source; the date index and full article continue to be derived from it. No abbreviated website edition is being created.

The feature branch is `feat/suwon-narrative-interactions`. Its pull request should explain the original motion limitations, the Suwon scene sequence, exact role-speed change, cache and interaction decisions, real corrections and check results, with direct paths to the evidence. The source commit, Worker version, deployment identifier and actual post-release observations belong in [Deployment](deployment.md) and [Verification](verification.md). Those receipt files can be published after release without repeatedly changing the rendered journal. Any later change to this chapter or its deployed figures requires another export and deployment; the final live reader must not lag behind the canonical account.

### Establishing a paused baseline for the browser timing investigation

The investigation continued after the checkpoint above by pausing the hero and sampling the connected browser's own animation-frame delivery. In that condition, the measurement collected nine intervals across 5,422 milliseconds: the average interval was 602.4 milliseconds and the 95th percentile was 1,001.1 milliseconds. The document reported `visibilityState: "visible"`, document focus was true, and the measured iframe was visible. Pausing stopped the hero's advancing render loop; it did not remove the timing irregularity from the inspection environment.

This comparison changes what can reasonably be concluded from the preceding 315- and 256-millisecond running samples. The paused baseline was itself slower, so those browser intervals cannot isolate the cost of the hero renderer. The result does not establish the precise source of scheduling delays, and it does not establish that drawing is inexpensive. It establishes that this connected inspection surface is unsuitable for assigning its sampled RAF intervals directly to the animation. The visibility and focus observations are retained because assuming the tab was merely hidden would be another unsupported explanation.

The next step therefore separated two questions. Integrated Chrome review could still establish recognizable scenes, DOM layout, loaded assets and actual control behavior. A controlled software drawing comparison could locate a specific expensive operation and check whether changing that operation preserved the intended output. Neither kind of evidence was promoted into an unmeasured device frame-rate claim.

### Finding the cost inside large compound circle paths

The independent renderer review reproduced the live field through `@napi-rs/canvas` at a 1440-by-850 CSS viewport and device-pixel ratio 1.75. The field already grouped dots into the established color and light buckets. Each bucket, however, placed many spatially scattered circles into a single compound path before filling it. Reducing the number of JavaScript `fill()` calls had not guaranteed a cheap path for the software rasterizer to process. Isolating that operation identified the large compound paths as the dominant cost in this particular reproduction.

The correction in [the field renderer](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/hero-scene.ts) introduces `PATH_BATCH_SIZE = 8` in both drawing passes. After eight circles, the glow or sharp-core context fills the path, starts a new one, and continues through the same bucket. It also fills the remaining partial batch. The linked lists, bucket selection, order of dots, coordinates, color values, opacity values, radii, focus calculations and shared narrative clock remain unchanged. The change bounds the complexity of each submitted path without reducing the lattice or removing its moving light.

Six frames were measured before and after that one path-submission change in the same software setup. The first two frames are included in the record rather than silently discarded; the last four provide the stated settled comparison.

| Software sample | Before, milliseconds | After, milliseconds |
| --- | ---: | ---: |
| Frame 1 | 579.1 | 270.3 |
| Frame 2 | 444.7 | 230.5 |
| Frame 3 | 414.6 | 219.1 |
| Frame 4 | 410.1 | 214.1 |
| Frame 5 | 410.8 | 210.7 |
| Frame 6 | 419.6 | 220.6 |
| Mean of the final four frames, from the retained precision | 413.79 | 216.15 |

The final-four-frame mean fell by about 47.8% in this controlled software comparison. Process RSS was approximately 237.7 MB before and 238.1 MB after. That pair does not support a memory-reduction claim, and the code change was not presented as one. These values also belong to a different reproduction from the earlier three-frame glow investigation. Combining their fastest numbers would lose the conditions that make each result interpretable.

### Checking the small visual difference introduced by bounded paths

Submitting the same circles in separate fills can change rasterization where shapes overlap. The review therefore compared both the drawing inputs and their rendered pixels. At 390 by 778 and 1440 by 850, across six reveal/live times, the recorded per-circle coordinates, colors and alpha values matched the preceding implementation. The largest observed paths, previously 169 circles in one tested configuration and 469 in the other, were bounded to eight. This check directly addressed the risk that the optimization might accidentally change the wave math, bucket membership or reveal positions.

The resulting bitmap was close but not byte-identical. Mean absolute RGB difference was 0.169 on a 0–255 channel scale; 1.264% of pixels differed by more than three when the channel differences were averaged, and aggregate brightness increased by approximately 0.605%. Those measurements are recorded as a small rasterization difference caused by fill grouping, rather than erased by a claim of exact visual equality. The field's point geometry and animation calculations were preserved; overlap compositing could still differ slightly.

The input, replay, pause and reduced-motion hash checks also passed after the change. The reduced still remained independent of elapsed time and pointer/ripple input. Repeating a paused elapsed value retained the frozen result, and replay continued to reconstruct the earlier scene instead of reusing later narrative state incorrectly. These are renderer checks. They supplement the component tests and actual browser controls below, but do not imply that an operating-system motion preference or a physical touchscreen was exercised.

### Retaining the offline scene study beside the browser evidence

The earlier scene work is retained in one canonical montage so that the construction, restoration, ascent and celebration decisions can be reviewed together. The 1862-by-1630 image combines six 1440-by-850 scene studies and two 390-by-778 scene studies. It was rendered offline through the canvas adapter and arranged for inspection. Its panels are scaled within the montage; the montage's overall dimensions are not another browser viewport.

![Offline Suwon narrative study showing construction, restoration, ascent and fireworks at wide and narrow scene sizes](images/development/suwon-narrative-study-2026-12-01.png)

*Offline renderer study, 1862 by 1630 overall, assembled from six 1440-by-850 and two 390-by-778 scene images. This figure shows the narrative artwork and its responsive composition. It does not contain the mounted page, HTML role transitions or native controls, and it is not a browser-performance recording.*

Keeping this figure distinct from the following Chrome captures makes the development sequence inspectable. The scene studies helped adjust silhouettes and framing before the composed page could be reviewed. The browser captures then checked whether the same artwork remained legible inside the actual header, stage and controls. Both kinds of evidence are useful, provided their different scope remains visible in the account.

### Inspecting the connected city, ascent and fireworks in Chrome

The candidate review returned to the actual Chrome page and paused the animation at distinct narrative states. The connected-city state showed the restored fortress pavilion and arch, construction crane, taller buildings, the station's roof and label, and the balloon within the same scene. This established the intended coexistence of the older place and later construction in the browser, beyond the offline glyph study. It also gave the station and restoration enough visible identity to inspect rather than treating the scene as a generic skyline.

![Chrome candidate at the connected-city state, with Hwaseong, the construction crane, towers, Suwon Station and the balloon](images/development/suwon-city-browser-2026-12-01.jpg)

*Actual Chrome candidate, paused during the connected-city phase. The 1440-by-834 capture is cropped from a measured 1440-by-900 iframe, excluding its footer. The capture records a composed browser state; it is not the complete 900-pixel-high frame.*

The ascent was then inspected while paused. The balloon's increased scale and changed framing were visible in the actual stage, checking that camera-following survived integration with the responsive canvas. A still cannot demonstrate the entire easing curve, but it can reveal a broken transform, an absent balloon or framing that loses the intended subject. The moving transition remains governed by the common clock documented earlier in this chapter.

![Chrome candidate paused during the balloon's close approach and upward camera movement](images/development/suwon-ascent-browser-2026-12-01.jpg)

*Actual Chrome candidate at a paused ascent state, 1440 by 834, cropped from the same measured 1440-by-900 iframe with the footer excluded. This is evidence of the ascent composition and scale, not a frame-rate measurement.*

The celebration state was also paused and captured. The visible radial bursts confirmed that the fireworks read as a distinct narrative event after the balloon's rise. Their relationship to the later field still comes from the shared spark positions and reveal logic, rather than a hard switch between unrelated visual assets. The browser frame documents the celebration's actual rendering; the source checks and earlier integrated reveal studies document the transition contract.

![Chrome candidate paused on the colored fireworks celebration above Suwon](images/development/suwon-fireworks-browser-2026-12-01.jpg)

*Actual Chrome candidate at a paused celebration state, 1440 by 834, cropped from the measured 1440-by-900 iframe with the footer excluded. Colors and burst structure are browser output. The still does not by itself establish motion smoothness or the complete handoff into the live field.*

### Exercising the controls and checking the narrow role layout

Actual candidate interaction covered pause, resume, replay and skip. In the pause-to-skip sequence, skipping reached the live field while preserving the paused state, matching the intended component contract. Resume then continued motion, and replay restarted the narrative. The review separately observed Publisher, Developer, Partner and Talent in the real DOM, and all four role images decoded. These checks establish that the retained images and role states were available in the integrated page; a static canvas study could not establish either result.

Measured responsive inspections covered the following frame sizes. The distinction between the requested frame and the measured document is retained for the intermediate desktop size, where vertical scrolling affected the available document width.

| Inspected frame | Candidate observation |
| --- | --- |
| 1440 by 900 | No horizontal overflow; wide scene and controls inspected |
| 1024 by 768 | No horizontal overflow; document measured 1020 by 786 with vertical scrolling |
| 768 by 1024 | No horizontal overflow at the portrait tablet size |
| 390 by 844 | No horizontal overflow; mobile celebration and controls inspected |
| 320 by 740 | No horizontal overflow; narrow Partner role and controls inspected |

The mobile celebration frame retains its full measured dimensions, including the controls. It therefore records the space the actual scene occupied and the controls available around it, instead of cropping a desktop composition into an apparent phone view.

![Full Chrome candidate mobile frame showing the Suwon fireworks and animation controls](images/development/suwon-mobile-fireworks-browser-2026-12-01.jpg)

*Actual Chrome candidate, full 390-by-844 frame, including controls. This is a measured narrow browser viewport; it is not a physical-device or touch-performance test.*

At the narrowest reviewed width, Partner was captured with the full page frame and controls. This state exercises a real role line after the revised percentage-based travel and clipping work. Its value is the observed composition at 320 pixels: the role, surrounding identity and controls can be reviewed together. It does not replace the geometric boundary tests that examine every stage of the overlapping handoff.

![Full narrow Chrome candidate frame with the Partner role and animation controls](images/development/suwon-narrow-partner-browser-2026-12-01.jpg)

*Actual Chrome candidate, full 320-by-740 frame, showing the Partner state and controls without horizontal overflow. Later review identified that the main headline is absent in this capture; it is retained as failure evidence for the investigation below. The role is visible, but this figure does not establish that the complete identity was painted. The eight hero tests and renderer checks provide the separate continuity evidence.*

The review tab log contained no errors or warnings during these checks. That observation is limited to the inspected tab and review period. No operating-system reduced-motion emulation, physical-touch session, general device-performance certification or achieved-FPS pass is claimed. At this intermediate checkpoint, the earlier paused-pointer issue was supported by its source correction and frozen-input checks. Native pointer and keyboard follow-through was the next targeted check, recorded below.

### Reviewing the patched living field and executing the pointer sequence

After the bounded-path correction reached a new candidate, the primary contributor inspected the live page in the actual Chrome tab at 1916 by 917. The canvas measured 1916 by 860, and the document width was 1916. The live Publisher state was readable above the field, with the populated lattice, softer regions and shifting color present in the integrated composition. This wider capture extends the viewport evidence rather than replacing the earlier measured desktop, tablet and narrow inspections.

![Actual Chrome candidate showing the live Publisher role above the living dot field](images/development/suwon-living-dots-browser-2026-12-01.jpg)

*Actual Chrome candidate after the path-batching correction, full 1916-by-917 tab capture. The canvas occupies 1916 by 860 and the document width is 1916. This figure records the live Publisher composition and field appearance, without asserting an achieved frame rate.*

The native interaction check moved and clicked the pointer at viewport coordinates 360, 700, waited approximately 650 milliseconds, and then activated Pause through the keyboard. The captured state showed pronounced lens/ripple distortion and warmer color in the lower-left field, with Partner still clear in the identity area. The coordinates and delay describe the actual review sequence; the delay is not a timing benchmark for ripple duration or device responsiveness. The click response was now observed in the mounted page, supplementing the earlier renderer hashes that could establish input sensitivity without dispatching a browser event.

![Actual Chrome candidate after pointer movement and click, paused with a visible lower-left ripple and the Partner role](images/development/suwon-pointer-ripple-browser-2026-12-01.jpg)

*Actual Chrome candidate, full 1916-by-917 capture, after pointer movement and a click near 360, 700 followed by a roughly 650-millisecond wait and keyboard Pause. The visible distortion and warm lower-left region record an actual input response; Partner remains readable above it. Later review identified the absent main headline. This earlier capture is retained as failure evidence, not as proof that every identity line was painted.*

The targeted stale-pointer sequence then used the native controls. Resume was visibly available in the paused state. Moving the pointer to 1270, 700 left the paused state true; activating Resume through the keyboard changed it to false. This exercises the previously problematic order of pause, pointer movement and keyboard resume in the integrated page. The observed control state and input response support the correction without claiming that a screenshot alone measures the exact smoothing trajectory. The review tab again contained no errors or warnings.

These final interactions close the specific candidate checks that were still pending in the earlier checkpoint. They provide direct browser evidence for the live field, a click-induced response and the native paused-pointer/resume sequence. Reduced-motion behavior remains supported by the model and renderer checks, and physical touch remains outside the performed review. The paused-baseline scheduling limitation also remains in force: successful native controls and visible deformation are not a measured smoothness certificate.

### Freezing the illustrated narrative before the final release checks

This continuation resolves the candidate investigation into distinct recorded outcomes: the connected-browser RAF samples cannot attribute their delays to hero painting, the bounded-path software comparison demonstrates a specific drawing-cost improvement under stated conditions, and the actual browser review establishes the listed visual, layout, asset and control behavior. The software result does not certify device frame rate, and the browser captures do not certify the later source commit or its export.

The eight figures now live beside the canonical journal assets and use the reader's existing relative-image path. The whole account, including the initial concern and the subsequent investigation, remains in this Markdown source. The earlier checkpoints are deliberately retained: they show why the additional measurement and correction happened, rather than rewriting the process to appear successful from the first candidate.

After the path-batching change, the assembled source again passed lint, typecheck, all eight hero tests, all five journal tests, all six presentation/static-segment tests, and the production build. The patched candidate's visual and native-input checks are recorded immediately above. This gives the canonical freeze a verified implementation and concrete browser evidence. The completed illustrated journal still requires its final verification and export after this append; the earlier build is not relabeled as a build of subsequently written prose.

The final source commit, pull-request result, Worker version, traffic deployment and post-release checks remain reserved for the release receipts. This chapter is ready to hand off for that canonical freeze, without asserting the outcome of a later release step. Keeping those exact identifiers in [Deployment](deployment.md) and [Verification](verification.md) allows the final candidate, source and deployed reader to be compared without repeatedly changing the narrative merely to insert its own new release identifier.

### Reopening the freeze when screenshot review found an absent headline

The preceding freeze checkpoint was reopened after independent visual review noticed that the main headline was missing from the earlier Partner pointer/ripple capture and the narrow Partner capture. The animated role remained visible, which had made those images useful for their original interaction and width checks, but it did not establish that the complete identity was present. Both images are retained above, with captions identifying the failure. Replacing them silently with later captures would obscure the reason for this additional investigation.

Browser inspection found the expected full headline strings in the DOM. The headline and its typed lines had nonzero bounding rectangles, computed visibility was visible, opacity was one, and text fill was white. No mask, filter or animation explained the disappearance. A hit test with `elementFromPoint` returned the typed line at its expected position. These observations ruled out a missing string or a simple zero-size/hidden-style explanation in that inspected state; they did not establish what the browser had actually painted.

Pausing and taking a fresh capture restored the headline with Partner. During other observed running frames, the continuously changing canvas remained visible while the static heading disappeared. The evidence therefore demanded a paint-sensitive integration check beyond the existing model and DOM assertions. It did not prove a particular browser-engine defect, compositing bug or universal canvas interaction. The account records what changed the observed result without assigning an unverified internal cause.

### Testing paint and stacking changes without mistaking an experiment for a fix

The first attempt gave the heading its own transform with `translateZ(0)`. That change alone did not prevent the missing headline and was reverted. The next attempt made the canvas and HTML order explicit with canvas `z-index: 0` and identity `z-index: 1`, removed the center's permanent `will-change`, and stopped retaining the headline's inline entrance opacity/transform after its reveal reached one. Those changes clarified the final stacking and removed an unnecessary continuing entrance style, but they also failed to solve the observed disappearance by themselves. The explicit stacking and completed-entrance cleanup were retained for their clearer ownership, without being credited as a demonstrated standalone fix.

A native review button in an ignored temporary harness, labeled “Outline headline,” then applied an opaque `#552020` background and a two-pixel yellow outline. With that diagnostic styling, the headline persisted across a complete role cycle. This was evidence that a paint-affecting change could alter the symptom; it was not an acceptable final visual treatment and did not isolate which part of that change mattered. The next production-shaped attempt used only a black, text-sized opaque heading background. The headline still disappeared in an observed Developer state. An opaque background alone was therefore insufficient under the tested conditions.

These failed attempts matter because each was plausible from the initial screenshots. Keeping their actual outcomes avoids turning a collection of CSS changes into an unsupported causal story. The temporary colored diagnostic treatment also remained distinct from the intended black landing design. The final candidate retained explicit stacking and the text-sized black backing, but its remaining correction needed a more specific test.

### Isolating the completed headline's hidden reserve copies

On a fresh candidate, another native harness button, “Plain headline,” removed only the hidden `text-reserve` spans inside the `h1`. At that point the visible typed strings were already complete. The button did not apply the yellow outline or red background; the black heading treatment remained. After this isolated DOM change, the headline persisted through pointer movement and a click/ripple, an observed Developer state, and a complete role cycle returning to Publisher. Three screenshots recorded that diagnostic sequence.

The distinction between the heading's reserves and the role reserves is essential. The heading uses hidden full strings to reserve space while its two visible lines type in. Once a visible line equals that full string, its hidden duplicate adds no necessary width. The rotating role strings, in contrast, continue to type, erase and exchange positions across repeated cycles. The diagnostic removed only the completed heading duplicates, leaving the role layout and its reserves intact.

This experiment identifies a reproducible trigger/workaround within the observed candidate. It does not prove why hidden overlapping grid text affected paint in this browser session, and it does not justify a broad claim that hidden reserve spans are generally defective. The intervention was narrow enough to guide a corresponding source correction, while the unmodified production candidate still needed its own browser inspection.

### Moving the reserve workaround into the completed-heading lifecycle

The source correction in [the hero component](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/AiNativeHero.tsx) makes each heading reserve conditional on its own visible string. The pretitle keeps its reserve until `frame.pretitle` equals `"A new-generation"`; the title keeps its reserve until `frame.title` equals `"AI native."`. Completing a line removes that line's exact hidden duplicate. During typing, the reserve still holds the final dimensions. After completion, the visible text supplies those same dimensions itself. Replay can therefore restore the reserves for the incomplete lines through the ordinary render model, without introducing another timer or a one-way DOM mutation.

The semantic identity sentence and role reserves are unchanged. The existing black, text-sized heading background and explicit canvas/HTML order remain, while the failed `translateZ(0)`-only experiment is absent. The source now expresses the diagnostic's useful condition as part of the component lifecycle instead of depending on a review button or a manual browser edit.

At this writing checkpoint, the conditional-reserve change had been inspected in source and the unmodified candidate was building. The successful temporary-harness sequence above is not relabeled as verification of that new export. Fresh browser captures of the candidate, its full check results and the final release freeze remain to be recorded after they occur. The eight preceding figures remain available, including the two explicitly identified failure captures, so the later result can be assessed against the actual observation that reopened review.

### Recording that the reserve-only candidate still failed

The unmodified candidate with conditional heading reserves did not reproduce the apparent stability of the temporary DOM experiment. After an observed Developer state, the live headline disappeared again. Inspection confirmed that the completed heading contained zero reserve spans and that its full text was still present. The source change had applied; the observed symptom nevertheless remained.

This result limits the conclusion from the three earlier diagnostic screenshots. Removing the spans through the review button had appeared stable over that short sequence, but it was not sufficient to establish the conditional-reserve change as a complete production fix. A transient invalidation or repaint caused by the manual DOM change was one possible explanation, not a demonstrated mechanism. The completed-heading lifecycle remained a reasonable way to retire redundant layout copies, but it could not be credited with resolving the browser observation on its own.

### Keeping blur on detached surfaces and measuring that change separately

The next isolation step examined a different change from the preceding hero: the live canvas had been using the 2D context's blur filter for its glow composite. The renderer was revised so that blur work stays on detached, bounded canvases. One surface draws the glow circles; a second surface receives their blurred image. The visible DOM canvas then draws that prepared image without a blur filter. The sharp cores retain their existing drawing pass and eight-circle path limit.

Each detached surface has a maximum allocation of 400,000 pixels. This is a later change to the earlier single-surface design: the final live glow can retain two bounded surfaces, rather than the one surface recorded at the earlier reviewer checkpoint. Both backing canvases are released by setting their dimensions to zero when a resize replaces the cached scene. The blur radius is expressed in the smaller buffer's pixel scale so that the subsequent upscale preserves the intended CSS-sized effect. The narrative's separate four-layer cache and its release at completion remain governed by the lifecycle described earlier.

This filter isolation also had an independently measured software benefit. In the paired `@napi-rs/canvas` reproduction, the warm drawing mean fell from 206.31 to 164.70 milliseconds, approximately 20.2%, while the observed process RSS fell from about 207 MB to 122.7 MB. These are measurements of that reproduction, not a general browser-memory guarantee or a device-FPS result. They are a separate comparison from the earlier 413.79-to-216.15-millisecond path-batching experiment. Per-circle geometry and alpha matched at the five reviewed sizes, and the allocation check confirmed that both glow buffers released on resize.

Moving the blur was not immediately sufficient to make the headline persist in every observed frame. The first check of that candidate still showed missing text while the older review iframe continued running the preceding renderer in another review tab. That failure is retained here because attributing the eventual visual result solely to filter isolation would omit a material change in the inspection conditions.

### Repeating the review with one active candidate and ordinary controls

The primary contributor closed the older review tab, then paused and resumed the remaining active hero. Under those conditions, the headline persisted through Publisher, the Developer/Partner handoff, and Talent while native pointer clicks continued. This was followed by a fresh reload with a single active hero. Native Skip, pointer movement and clicks at 360, 700 and 1250, 700 again left the headline visible through Publisher and the Developer handoff. No diagnostic outline, colored background button or DOM-removal button was used in this final review.

The corrected desktop capture records the complete Talent identity with the headline present. It retains the full 1916-by-917 browser frame so the heading, role, field and controls can be judged together. The earlier Partner failure figures remain above for comparison.

![Corrected Chrome candidate showing the complete headline and Talent role above the living dot field](images/development/suwon-corrected-desktop-browser-2026-12-01.jpg)

*Final inspected candidate, full 1916-by-917 desktop capture, showing the main headline and complete Talent state. This observation used the final source and one active hero after the older running review tab was closed. No diagnostic CSS or DOM button was used. The result establishes the visible composition in those conditions, not a proven browser-engine cause or a measured frame-rate guarantee.*

For the narrow check, the desktop hero was paused and a fresh review iframe loaded the latest same candidate. At 320 by 740, the full Partner role, main headline and controls were visible together. The inspected state was paused rather than running. There was no horizontal overflow, and all four role images had decoded. This newly created iframe avoids treating a retained frame from an earlier candidate as evidence for the final code.

![Corrected narrow Chrome candidate showing the full headline, Partner role and animation controls](images/development/suwon-corrected-narrow-browser-2026-12-01.jpg)

*Final inspected candidate in a fresh 320-by-740 iframe, paused with the headline, full Partner role and controls visible. The desktop instance was paused during this narrow review. No horizontal overflow was observed and all four role icons decoded. This is browser viewport evidence, not a physical-touch or device-performance test.*

The final visual review therefore passed in the conditions actually inspected: the revised renderer and heading lifecycle, ordinary native controls, and one actively running hero at a time. Because the code and the presence of the older concurrent candidate both changed during the investigation, the result cannot be attributed conclusively to one alteration. The evidence supports the final observed behavior and the independent filter-cost improvement; it does not prove which change, or combination of changes, resolved the headline symptom. That distinction remains part of the release record.

### Retaining the final timing limitation and handing off the canonical source

A final paired timing sample in the 320-pixel review frame again showed why this environment cannot provide a reliable FPS certification. With the desktop hero paused, the running narrow hero produced 77 measured RAF intervals across 5,038.4 milliseconds, with a mean of 65.43 milliseconds and a 95th percentile of 233.6 milliseconds. The paused narrow baseline produced seven intervals across 5,105 milliseconds, with a mean of 729.29 milliseconds and a 95th percentile of 1,001.1 milliseconds. Both samples reported visible, focused documents. The markedly slower paused baseline remains inconsistent with treating these raw callback intervals as an isolated measure of hero rendering cost.

The final site's review log contained no warnings or errors. After evidence collection, the temporary final review frame was closed and the main hero was resumed. The latest code passed lint, typecheck, all eight hero tests and the production build. The earlier journal and presentation-suite passes remain recorded at their actual checkpoints; they are not silently moved to a later source revision. The illustrated journal's own final export follows this completed append.

The [structured evidence record](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/docs/evidence/suwon-narrative-hero-2026-12-01.json) accompanies the narrative with the reproducible conditions and results. This chapter now retains ten figures: the offline montage, earlier browser states, explicitly labeled headline failures and the two corrected final captures. Keeping those artifacts together makes the progression reviewable without removing the intermediate mistakes or overstating the software and browser measurements.

The canonical narrative is frozen at this point for the final source checks, export and detailed pull request. The exact source commit, Worker version, active traffic deployment and post-release reader checks belong in [Deployment](deployment.md) and [Verification](verification.md). The final candidate behavior above has been observed; those subsequent publication results remain separate receipts rather than promises embedded in the history.

### 1 December 2026, after 14:40 Asia/Seoul — revoking acceptance after the published-page reproduction

The previous freeze and visual acceptance were reopened after a concrete reproduction on the published page. The source was [0e37a735](https://github.com/hslcrb/iris-theme/commit/0e37a735), associated with Worker version prefix `19909fd3` and deployment prefix `f6c8ff8e`, published at 14:40:14 Asia/Seoul on 1 December 2026. These identifiers distinguish this observation from the earlier candidate checks; the complete publication identifiers belong in the release receipts. The newly observed failure occurred after publication, rather than being inferred from the retained intermediate screenshots.

The primary contributor reloaded the live page and activated Skip. The first screenshot showed the complete Publisher role and both headline lines. A subsequent native pointer move and click at viewport coordinates 1500, 690 was followed by another screenshot during the Talent typing state, with `A-HumanRe` visible. In that capture, both “A new-generation” and “AI native.” were absent. The partially typed role records the observed moment in its ordinary animation; the defect was the disappearance of the already completed static headline.

Inspection again found the full visible heading strings in the DOM, valid rectangles, and normal computed styles on the `h1`, its visible spans and their parent. Those DOM conditions did not establish successful painting. Native Pause followed by a later screenshot restored the full headline. The sequence records the temporal relationship between input, animation and the captures; it does not prove that the pointer click itself caused the disappearance or establish the browser's internal paint mechanism.

No older review iframe was present in this reproduction. That detail directly weakens the earlier explanation that removing concurrent old-candidate rendering was sufficient to accept the final state. The prior corrected screenshots remain real observations of their captured states, but the subsequent single-page failure means that the previous combined-condition acceptance is historical and insufficient. **That acceptance is revoked, and the canonical freeze is revoked with it.** The issue remains open for the published implementation under investigation.

The successful source checks, deterministic renderer checks and bounded-rendering measurements above retain their stated scope. They do not override an actual missing headline in the browser. Likewise, the brief stability of the outline, reserve-removal and later candidate checks cannot be promoted to a durable fix after this reproduction. The production export succeeding established a buildable release, not sustained visual correctness during native input and role motion.

The primary contributor and reviewers resumed investigation of the final implementation. The earlier PR draft and release-acceptance wording must be updated after an actual correction and fresh observed results; they must not be used as evidence that this defect is closed. At this checkpoint, no further fix, final browser pass or replacement release is claimed. The preceding account and figures remain intact so the later resolution can be assessed against this explicit reopening.

### Separating the completed headline from the changing role subtree

The next structural trial made the heading's update ownership explicit. A memoized `HeroHeadline` receives only the pretitle and title strings. Once both strings are complete, it renders ordinary block text instead of retaining the nested typing grids. The `h1` and its identity/focus target remain stable. During the entrance, the typing markup still reserves the complete line widths; after completion, the headline has no dependency on the continuously changing role-layer values.

The heading and a new `role-sequence` wrapper also received separate `contain: layout paint` boundaries. The wrapper keeps the role window, caption and progression indicators together in normal flow. It does not use size containment, which would require another way to preserve the content height, and it does not reintroduce the previously unsuccessful transform promotion. These changes tested whether separating the stable text from the animated subtree would prevent the visible disappearance while preserving the existing layout and semantic identity.

Fresh lint, typecheck and all eight hero tests passed for this trial. Those results justified building and inspecting the candidate, but did not establish a browser-paint result. The trial was published around 14:51 Asia/Seoul as Worker version prefix `d8e74714`, deployment prefix `4704b801`. The version identifies the structural experiment and must not be confused with an accepted correction.

### Rejecting the structural trial after another native-input reproduction

On the fresh primary page, Skip and the first pointer interaction produced a Developer screenshot with the headline visible. The next pointer movement and click at 1590, 410 was followed by a screenshot in which the headline was absent. A later read-only capture still showed it missing during Talent while the page reported `paused: false`. The initial successful Developer frame therefore did not hold through the subsequent observed running states.

This result rejected the structural trial as a complete solution to the visual defect. The memoized component, ordinary completed text and separate containment boundaries had been implemented, yet the symptom remained. The trial could still clarify ownership in the source, but that architectural clarity was not treated as proof of visual correctness. Acceptance remained revoked, and the investigation continued from this concrete failed run.

### Testing canvas visibility in a measured review frame

The primary page was paused before opening a 1440-by-900 review iframe. A native “Toggle canvas” control in the temporary review helper changed the canvas's CSS visibility to hidden while role animation continued. Screenshots taken at the start and after approximately 24 seconds of wall time showed the headline. The control then restored the canvas's visibility; after pointer interaction and another approximately 12-second wait, the headline was still visible in that 1440-pixel frame.

This diagnostic did not reproduce a repeatable visible-canvas failure followed by hidden-canvas recovery and renewed failure when restored. It therefore did not isolate canvas visibility as the cause. The review size also differed from the primary page that had just failed, and changing visibility could itself alter painting. The observations are useful boundaries on this particular test, not a final acceptance or a demonstrated causal mechanism.

The waits are recorded as wall time only. The shared animation clock caps delayed increments, and the connected browser had already shown irregular RAF delivery. A 24-second wait consequently does not establish that two complete 11.2-second role cycles were observed. The screenshots prove the visible state at their capture times; the recorded continued role activity does not expand that evidence into uninterrupted frame-by-frame coverage.

A subsequent whole-browser viewport request for 320 pixels returned, but the readback still reported `innerWidth` of 1920. The override was reset. That ineffective request was not counted as a narrow-viewport test, and further narrow inspection was assigned to a measured iframe. The next implementation trial would request a fresh 2D context with `alpha: true` instead of `alpha: false`. At this checkpoint that change was a new hypothesis under preparation, with no browser outcome claimed. The headline defect and release acceptance remained open.

### Rejecting the alpha-enabled context after a separately captured failure

The `alpha: true` trial was published at 15:00:49 Asia/Seoul on 1 December 2026 as Worker version `adaf83e9-da46-4345-b0ff-5539c86ab4de`, deployment `d11c6a23-c225-4918-a60e-9ce874525b87`. A fresh page reload and Skip were followed by a later read-only screenshot showing the complete Developer role and headline. The new context option therefore produced a normal visible state at that checkpoint, but that first capture was not accepted as a sustained correction.

The primary contributor then performed native pointer movement and clicks at 1500, 690, then 290, 300, then 1590, 410. A separate later screenshot again showed Developer with the main headline absent. The native actions and screenshot were issued in distinct review calls. The recurrence consequently could not be dismissed solely as taking a screenshot in the same call as the immediately preceding input action. The observed sequence still did not identify the browser's internal paint cause.

This result rejected the alpha-enabled context as a solution by itself. The complete strings had appeared after the fresh reload, then the static headline disappeared again during the observed live interaction. Acceptance remained revoked. No previously successful still, passing model test or context-option change overrode this latest browser result.

### Preparing separate paint and role controls at the failing width

The next diagnostic preparation moved to a temporary 1920-by-919 review helper, matching the wide case more closely than the earlier 1440-by-900 frame. It added a native “Freeze canvas paint” control intended to suppress the main context's `fillRect`, `fill` and `drawImage` operations while the animation clock and role updates continued. A complementary “Toggle roles” control would hide the role content while retaining its layout space. These controls were designed to distinguish ongoing canvas drawing from the animated HTML subtree without relying only on CSS visibility of the canvas.

At this writing checkpoint, the controls were diagnostic preparation rather than an observed solution. No result from them is claimed here, and they are not part of the intended production interface. The review team was also examining whether drawing cost justified a scheduling correction, but any such change still required its own evidence and browser checks. The issue remained open, and the next account must distinguish what these controlled interventions actually showed from what they were intended to test.

### Stopping the additional public diagnostic upload after automatic review

Automatic approval review rejected the attempted upload of the new temporary review helper containing “Freeze canvas paint” and “Toggle roles.” The stated reason was that it would create an unrequested public test surface. The primary contributor informed the owner of the rejected action and its reason. The upload was not retried or routed through another mechanism.

The new 1920-by-919 helper had only been prepared. There are no browser results from its proposed independent paint and role controls, and the intended experiment above must not be read as a completed investigation. This rejection is a publication boundary in the working process, not evidence for or against a particular rendering hypothesis.

Work continued through a safer path within the existing task: remove the diagnostic helper from the public export, discard the blocked upload's temporary credentials, and use the actual hero candidate's native browser controls alongside internal checks. The continuation did not depend on asking for permission to publish the rejected helper. It preserved the ability to investigate and improve the requested page without introducing another public diagnostic interface. No temporary credential values belong in this account or the repository.

### Addressing measured drawing cost without claiming a headline cause

The reviewer next began implementing scheduling based on measured drawing cost. The intended policy retains the existing 60 Hz wide-screen and 30 Hz compact-screen canvas budgets when drawing is inexpensive, while yielding additional frames to the DOM when canvas work is costly. This responds to a concrete resource concern identified in the software and browser investigation: the changing artwork and HTML must share the rendering opportunity. It is a scheduling correction to be checked on its own terms, not a demonstrated explanation of the missing headline.

The unsuccessful `alpha: true` trial was also assigned to return to the original `alpha: false` context option. Its failed live check supplied no reason to retain that option as a presumed fix. At this checkpoint, scheduling work and the reversion were the next implementation direction; their final code, tests and native-browser results had not yet been recorded. Acceptance remained revoked, and no outcome from the unpublished diagnostic helper was used to justify a closure.

### Removing the public helper before the next candidate

The public review helper was removed in Worker version prefix `5c5b5600`, deployment prefix `b677418b`, at 15:08:10 Asia/Seoul on 1 December 2026. Subsequent prepared manifests contained no review helper. This completed the safer continuation after the blocked diagnostic upload: later candidates could be inspected through the actual page and ordinary native controls, without publishing the proposed additional control surface.

The removal does not create a result for the unpublished “Freeze canvas paint” or “Toggle roles” experiment. Those controls remained preparation only. Keeping the removal and the absence of experimental results explicit prevents the later rendering decision from appearing to rest on a diagnostic that never ran.

### Retaining the drawing budget while rejecting it as a headline fix

The cost-aware drawing policy reached the next candidate at 15:12:18 Asia/Seoul, Worker version `4b72359a-a4f5-429b-a841-27d367ee3e76`, deployment `aaff84c7-ce1c-4f92-92c8-6cef3fc03c82`. The implementation measures each synchronous draw. If its cost exceeds half the selected frame interval, it adds a recovery window equal to that cost and yields at least one canvas-free animation callback. The clock and HTML model update before this decision. Inexpensive work retains the 60 Hz wide-screen or 30 Hz compact-screen schedule, and forced control/resize paints can bypass recovery.

Four additional tests raised the hero suite to twelve. They check the inexpensive 60/30 cadence model, the explicit canvas-free callback and measured recovery after an expensive draw, continued clock/HTML opportunities while artwork waits, and forced paints using the latest measured cost. The twelve tests passed. These checks establish the scheduling policy's behavior, not a measured frame rate or a guarantee that static HTML will paint correctly in the inspected browser.

The actual primary-page check again began with a complete Publisher role and visible headline. Native input then moved and clicked at 1500, 690, then 290, 300, then 1590, 410. A separate capture showed Partner with the headline absent while the page reported `paused: false`. The cost-budget candidate therefore also failed the concrete headline acceptance check.

The drawing budget was retained as a verified resource correction: expensive canvas work should leave opportunities for HTML updates rather than immediately demand another costly draw. It was not retained under a claim that it solved the headline defect. The latest observed failure remained controlling evidence, and acceptance stayed revoked.

### Choosing one drawing owner for the artwork and decorative headline

After the repeated failure with normal DOM content and styles, the next architectural decision moved the two visible decorative headline lines into the main canvas's own final drawing pass. The intended order is artwork first, then headline ink. This assigns the visible text and its surrounding animated field to the same frame owner instead of depending on the separately painted static text over that field. It is a deliberate rendering boundary change, not proof of the browser mechanism behind the earlier disappearance.

The complete semantic `h1` remains in HTML, including server-rendered output and a readable fallback if no canvas context is available. Roles, descriptions and controls remain HTML. Only the decorative headline spans are intended to become transparent after the canvas path is ready; their geometry is retained, and the old opaque heading backing is removed so it cannot cover the canvas text. This keeps the accessibility identity and ordinary control surface separate from the decorative drawing responsibility.

The planned canvas text uses font and layout metrics read from the DOM and cached on resize and when fonts are ready, rather than measuring layout on every animation frame. Typed strings, entrance alpha and the existing 24-pixel vertical entrance shift come from the same timeline as the scene. The change therefore preserves the authored entrance instead of adding another clock or replacing the requested typing sequence with a permanently visible label.

At this checkpoint the role contributor was implementing that ownership change. Exact source details, text-metric checks, fallback behavior and browser evidence still needed to follow. Drawing the headline last states the intended ordering inside an artwork frame; it is not yet a claim that the new candidate has passed native-input review. The canonical journal remains open for those results, with the budget failure and all prior acceptance reversals intact.

### Recording the private narrow-wrapper limitation

A private, script-free `data:` HTML wrapper was prepared in the browser with only a 320-by-740 iframe of the real public hero. It required no public upload. The browser's security policy rejected the navigation because only HTTP and HTTPS protocols were allowed. The attempt was not retried through another URL, protocol or surface, and the policy was not weakened. It produced no responsive result.

This is a limitation of the attempted review method, not an application failure. Native inspection of the actual HTTPS hero continued. The earlier measured 320- and 390-pixel browser captures remain historical evidence for their earlier candidates; they do not establish narrow-layout acceptance of the new canvas-headline architecture. A supported fresh narrow inspection is still required before making that later responsive claim.

### Implementing and checking the canvas headline's measurement contract

The implementation added [a dedicated headline measurement and drawing module](https://github.com/hslcrb/iris-theme/blob/feat/suwon-narrative-interactions/app/third-portfolio/hero-headline.ts). Measurement runs during the existing resize work and a guarded `document.fonts.ready` callback. It reads the full-label spans' DOM rectangles and computed font style, weight, size, family, kerning, letter spacing, color and line height. It subtracts the center's actual `DOMMatrix` translation from those rectangles so the cached coordinates preserve fractional CSS positions without applying the entrance displacement twice.

The baseline uses the measured font bounding-box ascent and descent within the CSS line height: `top + (lineHeight - ascent - descent) / 2 + ascent`. Drawing uses the common frame's typed strings, headline opacity and `24 * (1 - opacity)` vertical shift. The text pass saves and restores the context, retains the existing DPR transform, and selects ordinary source-over composition without a filter. Native letter spacing is used where supported; the fallback uses cached glyph offsets. No per-frame layout read or text remeasurement is introduced.

The headline is drawn after the artwork and before the cost-aware scheduling measurement finishes, so its work counts toward the same drawing budget. The HTML heading retains complete static labels and the full semantic sentence. The decorative spans become transparent only after valid metrics and a drawing path are available; geometry remains. The opaque heading background is removed, including the focus-visible background, while the focus outline remains. Null or unsupported metrics preserve the HTML fallback. Roles, descriptions and controls keep their HTML rendering.

The first typecheck exposed a compatibility-branch issue: TypeScript's canvas declarations treated `letterSpacing` as mandatory, so an `in` check narrowed the older-context branch to `never` and produced TS2339. Runtime detection was changed to `Reflect.has`. The subsequent lint, typecheck, twelve hero tests and whitespace check passed, and an independent recording-context review passed the measurement/drawing contracts. These were internal checks, not browser acceptance. The implementation also has a stated interaction tradeoff: the hidden decorative spans no longer show a native selection highlight, although their semantic content remains in HTML. The initial server-rendered and no-context fallback behavior is supported by the source, without claiming a new JavaScript-disabled browser session.

### Rejecting the canvas-ink candidate after the second pointer pass

The canvas-ink candidate was published at 15:26:03 Asia/Seoul on 1 December 2026 as Worker version `9c751047-118a-45db-9522-cbdc23de782d`, deployment `df7af037-27dc-43d4-b73f-f213c7830328`. DOM inspection confirmed the active canvas-headline class, decorative-span opacity zero, a transparent heading background and complete semantic text. The inspected page had entered the intended canvas-text path rather than merely retaining its visible HTML fallback.

The initial Publisher capture showed the full headline ink. The first repetition of the native pointer sequence also produced a frame with a partially typed Partner role and both headline lines present. Those good frames establish that the new text pass could render the intended identity in the integrated page. The partial role was an ordinary typing state and was not treated as a defect.

The second pointer pass clicked at 650, 730 and then 1690, 550. A separate subsequent screenshot showed Developer while both headline lines were absent. This failed the sustained acceptance check despite the earlier visible frames and the confirmed canvas-text activation. The candidate was not accepted, and no claim was made that moving the text into the artwork had solved the symptom.

Native Pause, Replay, Pause and Skip were then exercised; the resulting state still reported `paused: true` and phase `live`. That confirms the observed control/state sequence. It is not evidence that the missing headline had been corrected, and it does not expand the internal rendering contracts into a successful browser result. Acceptance and the canonical freeze remained revoked.

### Preparing complete-frame presentation after the canvas-text recurrence

The next trial changes how a finished artwork frame reaches the visible canvas. Its intended design draws the entire artwork and the final headline into a detached canvas with the same dimensions as the visible canvas, then presents the completed result with one image copy. The visible canvas would no longer be cleared before the separate scene and text operations are performed. This moves the presentation boundary from a sequence of visible-canvas operations to one completed-frame blit.

The decision addresses rendering ownership and presentation order. It does not establish that a partially presented frame caused the preceding screenshot, nor does it identify a browser-engine mechanism. The new backing surface, resize handling, complete-frame draw and final copy still require source review and actual native-input inspection. At this checkpoint they were the next implementation trial, with no corrected browser outcome claimed. The initial good canvas-ink frames and the later failed Developer frame remain part of the same observed candidate history.

### 1 December 2026 — Stopping at the owner's request and preserving an honest review boundary

The owner explicitly asked to stop and finish the session. Further development, browser experiments and production deployments were therefore stopped. The work is being preserved as a draft pull request rather than described as a fully accepted release. The implemented Suwon narrative, living-dot interactions, faster role cadence, measured drawing schedule and semantic/canvas headline architecture remain available for review; the intermittent missing-headline capture is still unresolved.

Immediately before that instruction, the complete-frame buffer trial had compiled its application bundle but failed the production TypeScript gate with TS18047: the nested paint function could not treat `visibleContext` as definitely non-null. The candidate was never uploaded or deployed. During stop cleanup, only that final unverified buffer patch was reversed. The retained application source returns to the preceding single-canvas candidate whose lint, typecheck, twelve hero tests and production build had passed. Those passing source checks do not reverse its failed sustained visual acceptance. No new passing build is claimed for the final journal-and-receipt checkpoint, and no further implementation trial was started after the stop instruction.

The most recent public candidate is Worker version `9c751047-118a-45db-9522-cbdc23de782d`, deployment `df7af037-27dc-43d4-b73f-f213c7830328`. The version was created at 15:26:03 Asia/Seoul. Its initial Publisher and first pointer-response captures retained the heading, while the later repeated-input capture did not. This is the live candidate, not a declared resolution. The temporary public review page had already been removed; it is absent from this and subsequent prepared production manifests. No blocked diagnostic upload or private-protocol navigation was retried.

The feature branch remains separate from `main`. The final checkpoint includes this complete chronological record, the new headline helper, the twelve-test scheduling source, an explicit supersession of the earlier acceptance in the structured evidence, and current deployment/verification status. The original dated account and commit ledger remain intact. The stop request also ends the normal release loop: this closing entry is preserved in GitHub, but is not newly built into or deployed to the live reader. Future work must resume from the known visual failure and current source, not from the earlier provisional passing screenshots. The draft PR must remain unmerged until that acceptance boundary is deliberately revisited.

<a id="complete-bilingual-portfolio"></a>

## Part X — a complete, bilingual portfolio around the work

### 1 December 2026 — resuming with a new brief below the landing

The owner reopened the work after the explicit stop recorded in Part IX. The new request was larger than another adjustment to the Suwon sequence: complete the Third Portfolio below it, make the 2026 employment-linked work the first substantive content, and provide enough evidence to understand both the result and the decisions that produced it. The requested page needed school and department, the author's own portrait, qualifications, tools and AI practice, project detail pages, original presentations and Figma destinations. It also needed English as the default and a usable Korean edition. The owner rejected a light overall design, unnecessary small labels and mechanically punctuated headings, and asked for active use of Framer Motion and continued improvements to Lemonade.

This was a new authorization to continue. It did not retroactively cancel the earlier stop or convert the previously observed headline failure into a passing result. Before changing the repository, the complete canonical journal was read again, including the failed hero experiments and the final stop boundary. The source branch still held the last published Suwon work. The implementation would extend that branch and its existing pull request so reviewers could see the sequence without rewriting its history.

The information order follows the hiring task. Sejong Center and Hetras lead because the prior source investigation identified them as the two substantial visual projects in the requested 2026 collection. Other code and public-data work follows, then the person, qualifications and contact. The wider GitHub collection supplies context without crowding the main projects out of the page. Each featured project needs a working destination, an explanation of the author's contribution and a real detail route; an attractive card alone would not complete that requirement.

### Reading the references as interactions and separating their useful decisions

The supplied Framer images showed two useful patterns: large project imagery moving through a broad horizontal composition, and quiet cards that reveal more material through interaction. The live marketplace was also opened and actual preview buttons were used for KORVEX, Soren and Agentic. KORVEX's dramatic stock hero was not adopted; Soren's light canvas was outside the brief; Agentic's large project panels demonstrated a clear relationship between project identity and the work image. The resulting direction uses large authentic work, restrained dark framing and deliberate transitions into a project. It does not import template agency claims, invented client lists or metrics. The Toss page was inspected for the sequencing of information and cards, while its bright palette was excluded.

The requested `www.iris.rhee.life` address failed to resolve in the browser during this pass. That is a failed observation of that exact address, not evidence that the existing `iristheme.rhee.life` deployment was unavailable. The two hosts remain distinct in the record. The supplied project destinations and the existing repository's source investigation provide the basis for the portfolio content.

The Figma connector could read the Sejong FigJam board, but operations on the requested design-file nodes returned an edit-access error. The connected identity being valid did not make those failed operations successful. The authorized browser viewer then provided the missing read-only path. The teacher's Sejong text at node `2697:724` was read without modifying the design. It begins with four performances receiving equal visual emphasis and no obvious first choice, then distinguishes audiences from people hiring a venue. The proposed solution reorganizes content by purpose and order: five navigation groups, a focused performance hero, three quick routes, a calendar and useful visitor information.

That text also makes the AI practice more specific. AI was used to examine a proposed menu structure against the intentions of the references and find omissions; the author still chose the structure. The portfolio should show this kind of decision, not substitute a generic claim of AI proficiency. At node `2330:66`, the teacher's example sequence was also read: cover, overview, research and planning, reference analysis, section plan and wireframe, before/after, and final design. It is a magnesium product example, not the owner's Hetras work. Its explanatory order is useful; its product facts and artwork do not belong in this portfolio.

### Establishing authentic evidence before composing the case studies

The source pass downloaded and verified the supplied portrait against its Git blob. It remains the original 413 by 531 image. The supplied school record established Hanbom High School and the Big Data Information Department; the English department name is a descriptive translation. No extra personal record fields were carried into public assets. The qualification list preserves the owner's four entries, including the B, C and A grades rather than replacing them with implied proficiency scores.

The original Sejong analysis presentation and its matching PDF were read across all 62 slides. The journey on page 43 and the revised information architecture on slide 44 were selected. A standalone journey SVG clipped peripheral labels, and a separately archived IA represented an earlier version. The published source evidence therefore uses a faithful full-page render for the journey and the actual slide-embedded SVG for the revised architecture. The tall FigJam wireframe contains unrelated restaurant navigation, impossible sample dates and provisional copy; publishing it wholesale would misrepresent the project. Those portions were excluded. Responsive dark diagrams in the case page can explain the selected relationships while keeping links to the original evidence.

The Hetras detail images were copied in their existing order into a dedicated project folder, with source records. Their cream and brown product identity remains visible inside the dark portfolio framing. Changing the artwork to pretend the original project was dark would undermine the evidence. The portrait and ordered project files together occupy approximately 2.04 MB. Full private presentation downloads and the raw school record were kept out of public assets. The detailed extraction decisions and integrity checks are recorded in [the source evidence report](research/2026-12-01-portfolio-source-evidence.md).

### Building the language and motion foundations

The new content module separates translated text from stable project identities and source URLs. English remains the neutral-route default; Korean is an explicit language choice. The language switch preserves the project suffix and section hash so changing language does not send a reader away from the work they were inspecting. Localized metadata provides self-canonical and alternate language destinations. A language wrapper also gives Korean content the correct semantics before client-side code runs.

Wanted Sans was selected through Noonnu and checked against the official upstream repository and font license. The unmodified variable font is self-hosted. Its CSS Unicode range covers Hangul syllables and Jamo while excluding printable ASCII, so Manrope continues to draw Latin text and numbers. Coverage inspection found all 11,172 modern Hangul syllables and every Korean syllable in the new content. These are file and coverage checks, not a claim that every responsive line break has already been reviewed in a browser. The source and locale details are recorded in [the foundation report](research/2026-12-01-portfolio-foundation.md).

The official Motion documentation was consulted before installing the current `motion` package and using its `motion/react` entry point. Motion handles interruptible card feedback, selected-state transitions and the movement between project evidence. Reduced-motion preferences are part of the component state model. The established canvas landing remains its own renderer, and its expensive work must suspend when it leaves the viewport now that the page continues below it. Live project frames are activated deliberately, with a real external destination and bounded lifetime. A frame's load event alone will not be recorded as proof of a working embedded interface.

Lemonade gained focused project-evidence guidance and evaluation scenarios. The additions cover mixed Figma boards, honest distinctions between live embeds and reconstructed excerpts, keyboard and touch equivalents for hover, preview lifetimes, locale continuity, Hangul-only typography and faithful qualification data. The preserved source archive was checked again: 2,078 original files and 54 source guides remained byte-identical. The scenarios are specifications until actual interaction checks execute them. They do not change approval rules or authorize unrelated work.

## Recorded commit sequence

These are the repository records available before the mandatory journal-and-delivery rule was added. Deployment-note commits record releases; they are kept separate from the application changes they describe.

| Commit | Recorded time (Asia/Seoul) | Change |
| --- | --- | --- |
| [05ec40a](https://github.com/hslcrb/iris-theme/commit/05ec40a) | 2026-11-29T14:51:56+09:00 | Build IRIS personal art portal and deploy to Cloudflare |
| [360c844](https://github.com/hslcrb/iris-theme/commit/360c844) | 2026-11-30T00:13:55+09:00 | Add automatic inverse dark edition based on browser preference |
| [fd59c7a](https://github.com/hslcrb/iris-theme/commit/fd59c7a) | 2026-11-30T00:15:52+09:00 | Record automatic theme release deployment |
| [698100a](https://github.com/hslcrb/iris-theme/commit/698100a) | 2026-11-30T00:21:00+09:00 | Keep every OS dark mode surface black or charcoal |
| [97e3693](https://github.com/hslcrb/iris-theme/commit/97e3693) | 2026-11-30T00:22:54+09:00 | Record fully dark theme deployment |
| [05245e6](https://github.com/hslcrb/iris-theme/commit/05245e6) | 2026-11-30T00:36:29+09:00 | Add hidden Alt DEEP second black mode with inverse selection |
| [51859ed](https://github.com/hslcrb/iris-theme/commit/51859ed) | 2026-11-30T00:39:05+09:00 | Record deep mode release deployment |
| [756247d](https://github.com/hslcrb/iris-theme/commit/756247d) | 2026-11-30T01:20:19+09:00 | Persist deep mode and add subtle custom scrollbars |
| [e4cc565](https://github.com/hslcrb/iris-theme/commit/e4cc565) | 2026-11-30T01:22:49+09:00 | Record persistent deep mode and scrollbar deployment |
| [52808f1](https://github.com/hslcrb/iris-theme/commit/52808f1) | 2026-11-30T01:39:23+09:00 | Add five-tap mobile logo shortcut for deep mode |
| [7b636ee](https://github.com/hslcrb/iris-theme/commit/7b636ee) | 2026-11-30T01:41:02+09:00 | Record mobile deep mode gesture deployment |
| [e18731b](https://github.com/hslcrb/iris-theme/commit/e18731b) | 2026-11-30T01:52:28+09:00 | Keep mobile logo theme gestures at the current scroll position |
| [e261fc7](https://github.com/hslcrb/iris-theme/commit/e261fc7) | 2026-11-30T01:53:55+09:00 | Record in-place mobile deep gesture deployment |
| [e6a7be7](https://github.com/hslcrb/iris-theme/commit/e6a7be7) | 2026-11-30T01:56:57+09:00 | Suppress queued legacy touch clicks throughout logo gestures |
| [952aba1](https://github.com/hslcrb/iris-theme/commit/952aba1) | 2026-11-30T01:58:35+09:00 | Record touch compatibility correction deployment |
| [eae7222](https://github.com/hslcrb/iris-theme/commit/eae7222) | 2026-11-30T02:02:57+09:00 | Shorten mobile logo tap response to 300ms |
| [fb01213](https://github.com/hslcrb/iris-theme/commit/fb01213) | 2026-11-30T02:04:29+09:00 | Record faster mobile logo timing deployment |
| [ca165d9](https://github.com/hslcrb/iris-theme/commit/ca165d9) | 2026-11-30T02:21:38+09:00 | Allow slower logo taps after the initial quick double tap |
| [a3f41df](https://github.com/hslcrb/iris-theme/commit/a3f41df) | 2026-11-30T02:23:14+09:00 | Record forgiving deep gesture continuation deployment |
| [4551946](https://github.com/hslcrb/iris-theme/commit/4551946) | 2026-11-30T02:33:10+09:00 | Acknowledge the initial mobile logo double tap |
| [0ca5f1c](https://github.com/hslcrb/iris-theme/commit/0ca5f1c) | 2026-11-30T02:34:59+09:00 | Record initial double-tap feedback deployment |
| [e4b5b8f](https://github.com/hslcrb/iris-theme/commit/e4b5b8f) | 2026-11-30T04:52:44+09:00 | Add three-minute IRIS portfolio presentation with fullPage and evidence |
| [b87dd9b](https://github.com/hslcrb/iris-theme/commit/b87dd9b) | 2026-11-30T05:00:30+09:00 | Record portfolio presentation production deployment |
| [2777486](https://github.com/hslcrb/iris-theme/commit/2777486) | 2026-11-30T10:54:42+09:00 | Document complete portfolio research coverage and live verification |
| [0ecf8e9](https://github.com/hslcrb/iris-theme/commit/0ecf8e9) | 30 November 2026 | Publish the supplied Lemonade package and full development journal |
| [f2a199d](https://github.com/hslcrb/iris-theme/commit/f2a199d) | 30 November 2026 | Publish the full development journal as a themed reader |
| [b1d4c4c](https://github.com/hslcrb/iris-theme/commit/b1d4c4c) | 30 November 2026 | Record the development journal production deployment |
