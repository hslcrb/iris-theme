# Third Portfolio GitHub contribution calendar

## Actual account and data

The live profile widget reads `hslcrb`, not the archived demonstration's default `shadcn` account. Its request is `https://github-contributions-api.jogruber.de/v4/hslcrb?y=last`, the same public contribution-calendar service used by the inspected 21st component. That service reads GitHub's public profile calendar. It is an independent public API service, not GitHub's authenticated GraphQL API. The widget links to both the actual profile and the data endpoint.

The initial fallback contains only actual daily dates, counts and GitHub intensity levels, plus the source URLs and capture time. On 2 December 2026, the API response contained 368 dates from 30 November 2025 through 2 December 2026, totaling 25,455 contributions. The official public page at `https://github.com/users/hslcrb/contributions` was retrieved independently. Every date, count and level in its 368 calendar cells matched the API response exactly. Its heading also reported 25,455. The last date contained 143 contributions. This is a capture-time observation; the profile and live API can subsequently change.

The public calendar can include aggregated private contributions when the owner's GitHub profile settings expose those aggregate counts. The widget does not receive or publish private repository names, commits, source, credentials or event payloads. It describes these values as profile contribution records rather than a count of public commits. Neither event counts nor repository counts are substituted for contributions.

The raw public GitHub HTML used for the independent comparison had SHA-256 `e959e73ce48abbb683446bc58f6cb2fe46087a5d9aadeba14c98f58ee56f153a`. Raw HTML and event payloads are not shipped. The source snapshot is `app/third-portfolio/github-activity-snapshot.json`.

## Runtime behavior

`GitHubActivity` displays the saved real calendar immediately and refreshes it once when its profile section enters the viewport. It retains the saved data during the request and if the request fails or times out after fifteen seconds. The compact status identifies saved, connecting, current and unavailable states. It does not convert a network failure into a graph of invented zeroes. Counts and dates are validated before use: dates must be valid and consecutive, counts must be nonnegative safe integers, intensity must be between zero and four, and zero counts must have zero intensity. A partial or malformed calendar is rejected.

The graph preserves GitHub's Sunday-first, seven-row calendar. Leading and trailing padding is blank, not a claim about activity on unreturned or future days. A single entrance wave fills the real green cells when the section becomes visible. There is no random data or ambient twinkle. Reduced-motion preferences show the completed static calendar. The graph has a scoped horizontal scroller on small screens, keeping the dates in their calendar positions. Keyboard users enter the calendar through one tab stop and move through dates with arrows, Home and End. Hover, click and focus expose the exact date and count in Korean on Korean routes.

To intentionally refresh the checked-in offline fallback, run `node scripts/update-github-activity.mjs` with Node 24 and network access. It validates a successful response before replacing the JSON. It is not attached to the production build, so a third-party data outage cannot block a source deployment. The deployed browser request supplies fresh data independently of build timing. No API token or new server infrastructure is required.

## Reference and limits

The original 21st source is retained unchanged at `reference/21st/packages/unlumen-github-graph/components/ui/github-graph.tsx`, with its source registry at `reference/21st/registries/unlumen-github-graph.json`. The new owned component adapts its seven-day calendar, green contribution levels and wave concept to the portfolio's Korean interface, actual account, real fallback and keyboard interaction. It does not modify the archived source or generated original demonstration.

GitHub's [REST events documentation](https://docs.github.com/en/rest/activity/events) was checked during implementation. The public-user events endpoint successfully returned real recent activity, but the current documentation limits the feed to up to 300 events from the past thirty days. Those events are different from contribution-calendar values, so no yearly total was derived from them. The connected repository tool does not expose a contribution-calendar or authenticated GraphQL operation, and the local GitHub CLI had no authentication. The implementation uses the verified public-calendar API instead of embedding credentials or claiming direct GraphQL access. The calendar remains dependent on that public service for refresh; its dated fallback remains usable if the service is unavailable.
