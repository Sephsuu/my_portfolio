import { promises as fs } from "node:fs"
import path from "node:path"

import { ExperienceList } from "@/features/ExperienceList"
import { SITE_URL } from "@/lib/site"
import type { ProjectSummary } from "@/types/project"

// Read at build time (like app/projects/[id]) so projects ship in the HTML instead of loading client-side.
export async function ExperienceSection() {
    const file = await fs.readFile(path.join(process.cwd(), "public", "data", "projects.json"), "utf8")
    const projects = JSON.parse(file) as ProjectSummary[]

    // Only 3 projects render until "View more"; this lists all of them for search engines.
    const projectsJsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Projects by Joseph Emanuel Bataller",
        itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
                "@type": "CreativeWork",
                name: project.title,
                description: project.description,
                image: `${SITE_URL}/images/projects/${project.images[0]}`,
                ...(project.detailPath && { url: `${SITE_URL}/projects/${project.id}` }),
                ...(project.liveUrl && { sameAs: project.liveUrl }),
                keywords: project.technologies.join(", "),
            },
        })),
    }

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }} />
            <ExperienceList projects={projects} />
        </>
    )
}
