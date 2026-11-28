import type { Metadata } from "next"

import { PdfViewerPage } from "@/components/custom/PdfViewerPage"

export const metadata: Metadata = {
    title: "Supporting Documents | Sephsuu",
    description: "Supporting documents and academic records of Joseph Emanuel Bataller, Magna Cum Laude, Cavite State University.",
    alternates: { canonical: "/documents" },
}

export default function DocumentsPage() {
    return (
        <PdfViewerPage
            title="Supporting Documents — Joseph Emanuel Bataller"
            file="/files/BATALLER_ADDITIONAL_FILES.pdf"
        />
    )
}
