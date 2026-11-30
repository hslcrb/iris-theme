# IRIS design

IRIS is an English-language personal gateway for Rhee Creative: a thinker, artist and maker. It introduces a connected practice and leads visitors to the actual work, writing and wider personal universe. Public source evidence governs factual copy; the authorial positioning follows the user's own description.

The requested visual direction is an art exhibition in a browser: pure black and white interface, oversized typography, a floating iris, bold scroll transitions, text-background wipes, occasional color photography, and a swipeable visual essay. No borders, shadows, emoji, text-hover decoration, fabricated credentials or science-fiction filler. Keyboard focus uses black/white inversion rather than outlines. Reduced motion preserves all content and navigation.

Implementation choice: genuine Next.js App Router and GSAP ScrollTrigger, statically exported with client interactions, deployed on Cloudflare Workers Static Assets at iristheme.rhee.life. A database is not needed for public editorial content. The public repository is iris-theme; the local reference-skill archive is excluded from publication.

Historical note, 30 November 2026: the owner later explicitly requested publication of the supplied Lemonade archive. That publication choice is superseded by `docs/lemonade-provenance.md`; the archive still remains outside the website runtime and production export.

Composition: white iris cover; black manifesto with reading highlights; horizontal photographic essay; selected real projects; a personal practice section; writing gateway; large typographic doors to the wider site. User choices establish the direction; routine composition details are implementation decisions.

Alternatives considered: a conventional portfolio grid would understate the requested artistic introduction; a full WebGL world would create unnecessary loading and accessibility costs. The chosen editorial exhibition concentrates motion at section transitions and keeps genuine links usable.

Verification: production build, TypeScript and lint; rendered desktop/mobile checks; navigation and index keyboard behavior; real external destinations; reduced-motion handling; clean public repository; HTTPS deployment response and assets.
