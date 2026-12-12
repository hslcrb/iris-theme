# Suwon narrative and living dot field

## Intent

Extend the current English Third Portfolio hero in `hslcrb/iris-theme`. The owner requested a more responsive, luminous dot field, smoother roles at approximately 1.5 times their current speed, and a precise ASCII opening rooted in Suwon. The city's significance is communicated by its landmarks and motion, without adding a claim about hometown pride to the interface.

## Existing target and implementation choices

The existing regular dot lattice, irregular black reading pocket, white identity, clay role illustrations, header and controls remain the visual target. The supplied Framer tabs are reference context. The request is a scoped extension to an already selected composition, so it does not require a separate template or a new website.

Three implementation approaches were considered. A video would permit cinematic detail but lose real pointer response and procedural continuity. A new WebGL engine could simulate depth but add an unnecessary runtime and fallback surface. Extending the current Canvas 2D renderer keeps its existing responsive composition and a single controllable timeline. The latter is the implementer's choice under the owner's instruction to execute.

## Story and timing

The 13.2-second intro gives the new landmarks room to read: small existing town (0–1.6s), Hwaseong restoration and scaffolding (1.6–4.3s), modern construction and Suwon Station (4.3–7.0s), Flying Suwon lift with a tracked camera (7.0–9.2s), several celebratory bursts (9.2–10.8s), and shared spark positions expanding into the dot lattice (10.8–13.2s). Headline and role reveal overlap the settling field. These are compositional timings, not claims about Suwon's literal historical construction order.

`suwon-scene.ts` owns reusable landmark geometry, construction choreography, camera and firework positions. `hero-scene.ts` retains cached dot geometry and owns the soft focus, luminance, hue flow and pointer response. The scene uses actual characters as explicitly requested, without a generated movie or paid asset generation.

## Continuous interaction

Dots retain their lattice while neighboring waves vary brightness, apparent focus and hue. A smoothed pointer lens displaces points, sharpens nearby light and leaves a short decaying wake. An unobstructed pointer/touch press can start a radial wave without blocking scrolling or navigation. Each firework particle has a deterministic position shared with the dot reveal, avoiding an unrelated scene cut.

Roles advance every 2800ms instead of 4200ms. Incoming and outgoing roles overlap in one reserved area, with eased opacity and translation. All four exact existing labels and assets remain. DOM motion should follow animation frames independently of a lower canvas paint budget.

## Behavioral constraints

All visible interface copy remains English. Keep semantic identity in HTML, stable heading/fragment targets, `0.7em` illustration height, pause/resume, skip, replay, native scrolling, resize continuity, background-tab suspension and teardown. Reduced motion immediately presents complete stationary content; pointer input must not animate it. No JavaScript or unavailable canvas must still leave useful readable HTML. Preserve other routes, automatic appearance, Deep mode and main-page links. Do not add or use GitHub Actions.

## Verification and publication

Test phase boundaries, exact speed, role continuity, malformed times, pause/resume and reduced motion in the pure model. Inspect actual renderer frames at multiple dimensions, and inspect live browser interaction, full/long roles and responsive sizing. Record limits rather than infer physical-device performance. Run lint, type checking, hero/journal/presentation tests, production build and exact full-journal export comparison. Append a detailed English Part IX with actual process, failures, corrections and evidence. Publish a feature branch and detailed PR; deploy the verified export to the established IRIS Worker and record release receipts separately from the frozen journal.
