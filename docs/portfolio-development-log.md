# IRIS development journal

This is the development record of IRIS from the original portal request on 29 November 2026 through the theme and gesture revisions, the three-minute portfolio presentation, the source investigation, deployment, publication of the supplied Lemonade package, and the on-site journal reader on 30 November. Dates and commit times use Asia/Seoul.

The journal was expanded retrospectively on 30 November at the owner's request. It is grounded in the conversation requirements, committed implementations, dated release notes, source documents, and retained browser reports. Where an older report was overwritten by a later test, that distinction is stated. A commit timestamp identifies when a change was recorded; it does not establish the minute at which every preceding experiment happened. Missing experiments, measurements, and failure captures have not been reconstructed as though they were observed.

The original short Portfolio Shows log has been replaced by this continuous account. The filename remains stable so existing repository links still work. The narrative explains the requirements, implementation choices, temporary behavior, corrections, and checks, while the linked research and verification documents retain their more specialized detail.

- [Part I — the original portal](#original-portal)
- [Part II — automatic appearance, Deep mode, and mobile gestures](#themes-and-gestures)
- [Part III — Portfolio Shows, evidence, and deployment](#portfolio-shows)
- [Part IV — publishing Lemonade and expanding this journal](#lemonade-publication)
- [Part V — bringing the journal onto the site](#journal-reader)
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

## Recorded commit sequence

These are the repository records available before the on-site journal reader commit. Deployment-note commits record releases; they are kept separate from the application changes they describe.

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
