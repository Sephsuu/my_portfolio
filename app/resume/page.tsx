import type { Metadata } from "next"

import { PdfViewerPage } from "@/components/custom/PdfViewerPage"

export const metadata: Metadata = {
    title: "Resume | Sephsuu",
    description: "Resume of Joseph Emanuel Bataller, full-stack developer from the Philippines.",
    alternates: { canonical: "/resume" },
}

export default function ResumePage() {
    return (
        <PdfViewerPage
            title="Resume — Joseph Emanuel Bataller"
            file="/files/JOSEPH%20EMANUEL%20BATALLER_RESUME.pdf"
        />
    )
}
