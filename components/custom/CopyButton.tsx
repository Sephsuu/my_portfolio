"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

type CopyButtonProps = {
    value: string
    label: string
}

export function CopyButton({ value, label }: CopyButtonProps) {
    const [copied, setCopied] = useState(false)

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            // Clipboard can be blocked (insecure origin, permissions); the value stays visible as a link to use instead.
        }
    }

    return (
        <button
            type="button"
            onClick={copy}
            aria-label={`Copy ${label}`}
            className="bg-primary text-primary-foreground hover:bg-primary/85 focus-visible:ring-ring/50 flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-[3px]"
        >
            {copied ? <Check aria-hidden="true" className="text-accent size-3.5" /> : <Copy aria-hidden="true" className="text-accent size-3.5" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
    )
}
