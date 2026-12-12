// Plain configuration data: no Cloudflare CLI dependency is needed to build
// the Next.js application. Keep the canonical filename understood by cf.
export default {
    accountId: "bff4e9826cfff5627a12a9bcb9bbb356",
    worker: {
        name: "iris-theme",
        compatibilityDate: "2026-11-29",
        domains: ["blog.rhee.life", "iristheme.rhee.life", "ui.shows.rhee.life"],
        workersDev: true,
        assets: {
            htmlHandling: "force-trailing-slash",
            notFoundHandling: "404-page",
        },
    },
};
