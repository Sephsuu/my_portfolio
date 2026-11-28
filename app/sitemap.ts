import type { MetadataRoute } from "next"

import { generateStaticParams } from "@/app/projects/[id]/page"
import { SITE_URL } from "@/lib/site"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projects = await generateStaticParams()

    return [
        { url: SITE_URL, priority: 1 },
        { url: `${SITE_URL}/resume`, priority: 0.8 },
        { url: `${SITE_URL}/documents`, priority: 0.6 },
        { url: `${SITE_URL}/playground`, priority: 0.6 },
        { url: `${SITE_URL}/resume-aligner`, priority: 0.6 },
        ...projects.map(({ id }) => ({ url: `${SITE_URL}/projects/${id}`, priority: 0.8 })),
    ]
}
