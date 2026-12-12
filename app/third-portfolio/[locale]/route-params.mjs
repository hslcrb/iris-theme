import { portfolioLocales } from "../locale.ts";
export function routeParams() { return portfolioLocales.map(locale => ({ locale })); }
