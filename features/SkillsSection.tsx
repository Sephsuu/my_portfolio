import type { CSSProperties } from "react"

import { SkillsMotion } from "@/features/SkillsMotion"

// Brand hexes from Simple Icons 16.37.0; AWS, ChatGPT and Codex are not in Simple Icons.
export const layers = [
    {
        name: "Languages",
        tools: [
            { name: "JavaScript", logo: "javascript", brand: "#F7DF1E" },
            { name: "TypeScript", logo: "typescript", brand: "#3178C6" },
            { name: "Dart", logo: "dart", brand: "#0175C2" },
            { name: "Python", logo: "python", brand: "#3776AB" },
            { name: "HTML", logo: "html", brand: "#E34F26" },
            { name: "CSS", logo: "css", brand: "#663399" },
        ],
    },
    {
        name: "Frameworks",
        tools: [
            { name: "React", logo: "react", brand: "#61DAFB" },
            { name: "Next.js", logo: "nextjs", brand: "#000000" },
            { name: "Flutter", logo: "flutter", brand: "#02569B" },
            { name: "Django", logo: "django", brand: "#092E20" },
            { name: "FastAPI", logo: "fastapi", brand: "#009688" },
        ],
    },
    {
        name: "Databases",
        tools: [
            { name: "PostgreSQL", logo: "postgresql", brand: "#4169E1" },
            { name: "MySQL", logo: "mysql", brand: "#4479A1" },
            { name: "MongoDB", logo: "mongodb", brand: "#47A248" },
            { name: "Supabase", logo: "supabase", brand: "#3FCF8E" },
        ],
    },
    {
        name: "Tools & Cloud",
        tools: [
            { name: "Git", logo: "git", brand: "#F03C2E" },
            { name: "Postman", logo: "postman", brand: "#FF6C37" },
            { name: "Selenium", logo: "selenium", brand: "#43B02A" },
            { name: "Docker", logo: "docker", brand: "#2496ED" },
            { name: "AWS", logo: "aws", brand: "#FF9900" },
            { name: "Digital Ocean", logo: "digitalocean", brand: "#0080FF" },
        ],
    },
    {
        name: "AI Tools",
        tools: [
            { name: "Claude", logo: "claude", brand: "#D97757" },
            { name: "ChatGPT", logo: "chatgpt", brand: "#10A37F" },
            { name: "Codex", logo: "codex", brand: "#000000" },
            { name: "GitHub Copilot", logo: "githubcopilot", brand: "#000000" },
            { name: "pen.dev", logo: "pendev", brand: "#000000" },
        ],
    },
]

export function SkillsSection() {
    return (
        <SkillsMotion
            id="skills"
            aria-labelledby="skills-title"
            className="mx-auto max-w-360 scroll-mt-20 px-5 py-20 sm:px-10 md:py-24 lg:px-24"
        >
            <h2
                id="skills-title"
                data-anim="heading"
                className="text-foreground mb-12 text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-tight md:mb-14"
            >
                Technologies I work with.
            </h2>

            <div className="border-border border-b">
                {layers.map((layer) => (
                    <div
                        key={layer.name}
                        data-anim="row"
                        className="relative flex flex-col gap-5 py-7 md:flex-row md:items-center md:gap-12"
                    >
                        <span data-anim="rule" aria-hidden="true" className="bg-border absolute inset-x-0 top-0 h-px" />
                        <h3 id={`skills-${layer.name.replace(/\W+/g, "-").toLowerCase()}`} data-anim="label" className="text-foreground text-xl font-semibold md:w-75 md:shrink-0">
                            {layer.name}
                        </h3>

                        {/* role="list" keeps list semantics in Safari/VoiceOver, which drops them when list-style is none. */}
                        <ul
                            role="list"
                            aria-labelledby={`skills-${layer.name.replace(/\W+/g, "-").toLowerCase()}`}
                            className="flex flex-wrap gap-2.5">
                            {layer.tools.map((tool) => (
                                <li
                                    key={tool.name}
                                    data-anim="chip"
                                    style={{ "--brand": tool.brand, "--logo": `url(/images/technologies/${tool.logo}.svg)` } as CSSProperties}
                                    className="group border-border bg-background text-foreground flex items-center gap-2.5 rounded-full border py-2.5 pr-4.5 pl-3.5 text-base font-medium transition-[translate,border-color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--brand)_45%,transparent)] hover:bg-[color-mix(in_oklab,var(--brand)_7%,var(--background))] hover:shadow-[0_8px_20px_-10px_color-mix(in_oklab,var(--brand)_60%,transparent)]"
                                >
                                    {/* Mask lets one monochrome SVG render in the theme brown at rest and its brand color on hover. */}
                                    <span
                                        aria-hidden="true"
                                        className="bg-primary size-4.5 shrink-0 transition-[background-color,rotate,scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] [mask:var(--logo)_center/contain_no-repeat] group-hover:scale-125 group-hover:-rotate-8 group-hover:bg-(--brand)"
                                    />
                                    {tool.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </SkillsMotion>
    )
}
