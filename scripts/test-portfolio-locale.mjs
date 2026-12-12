import assert from "node:assert/strict";
import test from "node:test";
import { isPortfolioLocale, portfolioLocaleHref } from "../app/third-portfolio/locale.ts";

test("switching language retains the selected project and evidence fragment", () => {
    assert.equal(
        portfolioLocaleHref("ko", "/third-portfolio/en/work/hetras/", "#comparison"),
        "/third-portfolio/ko/work/hetras/#comparison",
    );
    assert.equal(
        portfolioLocaleHref("en", "/third-portfolio/ko/work/sejong/", "#case-preview"),
        "/third-portfolio/en/work/sejong/#case-preview",
    );
});

test("neutral and localized home links retain the current section", () => {
    for (const pathname of ["/third-portfolio/", "/third-portfolio/en/", "/third-portfolio/ko/"]) {
        assert.equal(portfolioLocaleHref("ko", pathname, "#credentials"), "/third-portfolio/ko/#credentials");
    }
    assert.equal(portfolioLocaleHref("en"), "/third-portfolio/en/");
});

test("unrelated routes and a non-fragment argument cannot become a language destination", () => {
    assert.equal(portfolioLocaleHref("en", "/development/", "https://example.com"), "/third-portfolio/en/");
    assert.equal(portfolioLocaleHref("ko", "/third-portfolio/en/", "work"), "/third-portfolio/ko/");
});

test("only the two exported portfolio languages are accepted", () => {
    for (const locale of ["en", "ko"]) assert.equal(isPortfolioLocale(locale), true);
    for (const locale of ["", "fr", "EN", "ko-KR", "en-US"]) assert.equal(isPortfolioLocale(locale), false);
});
