/** Locally stored marks for the tools named in the portfolio and the owner's brief. */
export type PortfolioTool = {
    id: string;
    name: string;
    category: string;
    detail: string;
    logo: string;
    color: string;
    monochrome?: boolean;
};

const asset = (name: string) => `/images/third-portfolio/archived-landing/tools/${name}.svg`;

export const portfolioTools: readonly PortfolioTool[] = [
    { id: "claude", name: "Claude", category: "AI", detail: "Reasoning and creative collaboration", logo: asset("claude"), color: "#D97757" },
    { id: "codex", name: "Codex", category: "AI", detail: "Agentic coding and implementation", logo: "/third-portfolio/archived-landing/profile/codex-white.svg", color: "#E8ECEF", monochrome: true },
    { id: "blender", name: "Blender", category: "3D", detail: "3D scenes and visual production", logo: asset("blender"), color: "#EA7600" },
    { id: "figma", name: "Figma", category: "Design", detail: "Interface design and prototypes", logo: "/images/third-portfolio/archived-landing/figma.svg", color: "#A259FF" },
    { id: "figjam", name: "FigJam", category: "Design", detail: "Journeys, planning and wireframes", logo: asset("figjam"), color: "#9747FF" },
    { id: "illustrator", name: "Illustrator", category: "Design", detail: "Vector artwork and graphics", logo: asset("illustrator"), color: "#FF9A00" },
    { id: "vscode", name: "VS Code", category: "Code", detail: "Editing and development", logo: asset("vscode"), color: "#23A9F2" },
    { id: "cursor", name: "Cursor", category: "Code", detail: "AI assisted development", logo: asset("cursor"), color: "#D8DFEB", monochrome: true },
    { id: "chatgpt", name: "ChatGPT", category: "AI", detail: "Research, planning and review", logo: asset("chatgpt"), color: "#E8ECEF", monochrome: true },
    { id: "magnific", name: "Magnific", category: "AI", detail: "Image creation and refinement", logo: asset("magnific"), color: "#E8ECEF", monochrome: true },
    { id: "html", name: "HTML", category: "Web", detail: "Semantic document structure", logo: asset("html"), color: "#E44D26" },
    { id: "css", name: "CSS", category: "Web", detail: "Responsive layout and visual styling", logo: asset("css"), color: "#1572B6" },
    { id: "javascript", name: "JavaScript", category: "Web", detail: "Browser behavior and interaction", logo: asset("javascript"), color: "#F7DF1E" },
    { id: "typescript", name: "TypeScript", category: "Web", detail: "Typed application code", logo: asset("typescript"), color: "#3178C6" },
    { id: "react", name: "React", category: "Web", detail: "Reusable interfaces and state", logo: asset("react"), color: "#61DAFB" },
    { id: "nextjs", name: "Next.js", category: "Web", detail: "Application routes and production builds", logo: asset("nextjs"), color: "#E8ECEF" },
    { id: "motion", name: "Framer Motion", category: "Web", detail: "Responsive animation and interaction", logo: asset("motion"), color: "#FFF312" },
    { id: "python", name: "Python", category: "Code", detail: "Automation and data work", logo: asset("python"), color: "#FFD343" },
    { id: "cpp", name: "C++", category: "Code", detail: "Native conversion engines", logo: asset("cpp"), color: "#659AD2" },
    { id: "webassembly", name: "WebAssembly", category: "Code", detail: "Native engines in the browser", logo: asset("webassembly"), color: "#654FF0" },
    { id: "mcp", name: "MCP", category: "Integration", detail: "Tools connected to AI workflows", logo: asset("mcp"), color: "#E8ECEF", monochrome: true },
    { id: "git", name: "Git", category: "Delivery", detail: "Version history and small commits", logo: asset("git"), color: "#F05032" },
    { id: "github", name: "GitHub", category: "Delivery", detail: "Source, reviews and project records", logo: asset("github"), color: "#E8ECEF", monochrome: true },
    { id: "cloudflare", name: "Cloudflare", category: "Delivery", detail: "Native builds and web publishing", logo: asset("cloudflare"), color: "#F38020" },
    { id: "powerpoint", name: "PowerPoint", category: "Documents", detail: "Presentation design and delivery", logo: asset("powerpoint"), color: "#D24726" },
    { id: "excel", name: "Excel", category: "Documents", detail: "Spreadsheets and data organization", logo: asset("excel"), color: "#217346" },
    { id: "hancom", name: "Hangul / HanShow / HanCell", category: "Documents", detail: "Hancom Office documents, slides and sheets", logo: asset("hancom"), color: "#FC5E20" },
    { id: "markdown", name: "Markdown", category: "Documents", detail: "Readable development journals", logo: asset("markdown"), color: "#E8ECEF", monochrome: true },
];

export const portfolioToolColors = portfolioTools.map(tool => tool.color);
