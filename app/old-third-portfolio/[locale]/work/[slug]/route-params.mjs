import { portfolioLocales } from "../../../locale.ts";
import { featuredProjects } from "../../../portfolio-content.ts";
export function routeParams() { return portfolioLocales.flatMap(locale => featuredProjects.map(project => ({ locale, slug: project.id }))); }
