import Link from "next/link"
import { ArrowLeft, Download } from "lucide-react"

import { Button } from "@/components/ui/button"

type PdfViewerPageProps = {
    title: string
    file: string
}

export function PdfViewerPage({ title, file }: PdfViewerPageProps) {
    return (
        <main className="bg-muted flex h-dvh flex-col">
            <header className="border-border bg-background flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
                <Button asChild variant="ghost" size="sm">
                    <Link href="/">
                        <ArrowLeft aria-hidden="true" />
                        Back to portfolio
                    </Link>
                </Button>
                <h1 className="text-foreground hidden truncate text-sm font-semibold sm:block">{title}</h1>
                <Button asChild size="sm">
                    <a href={file} download>
                        <Download aria-hidden="true" />
                        Download
                        <span className="sr-only">{title} (PDF)</span>
                    </a>
                </Button>
            </header>
            <iframe src={`${file}#view=FitH&navpanes=0`} title={`${title} (PDF)`} className="w-full flex-1" />
        </main>
    )
}
