"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

const routes = [
    { title: "Home", id: "home" },
    { title: "Education", id: "education" },
    { title: "Skills", id: "skills" },
    { title: "Experiences", id: "experiences" },
    { title: "Contacts", id: "contacts" },
]

export function Navbar() {
    const [active, setActive] = useState("home")
    const [atTop, setAtTop] = useState(true)
    const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null)
    const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

    // Moves the brown highlight under the active link; re-measured on resize since link widths change at breakpoints.
    useLayoutEffect(() => {
        const measure = () => {
            const link = linkRefs.current[active]
            setIndicator(link ? { left: link.offsetLeft, width: link.offsetWidth } : null)
        }
        measure()
        window.addEventListener("resize", measure)
        return () => window.removeEventListener("resize", measure)
    }, [active])

    useEffect(() => {
        const onScroll = () => setAtTop(window.scrollY < 8)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    // Highlights the section crossing the middle of the screen; sections not in the nav clear it.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue
                    const id = entry.target.id
                    setActive(routes.some((route) => route.id === id) ? id : "")
                }
            },
            { rootMargin: "-45% 0px -50% 0px" },
        )
        document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    // Header strip is see-through and lets clicks pass; only the pill itself is frosted and interactive.
    return (
        <header className="pointer-events-none sticky top-0 z-50 flex h-16 items-center justify-center px-2 sm:h-20">
            <nav
                aria-label="Primary navigation"
                className={cn(
                    "pointer-events-auto max-w-full transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    atTop && "translate-y-5",
                )}
            >
                <ul className="border-border/70 bg-background/55 relative flex items-center backdrop-blur-xl backdrop-saturate-150 gap-0 overflow-x-auto rounded-full border p-1 shadow-[0_8px_24px_-12px_color-mix(in_oklab,var(--primary)_30%,transparent)] [scrollbar-width:none] sm:gap-2 sm:p-2">
                    <span
                        aria-hidden="true"
                        className={cn(
                            "bg-primary absolute inset-y-1 rounded-full shadow-[0_6px_16px_-6px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none sm:inset-y-2",
                            !indicator && "opacity-0",
                        )}
                        style={indicator ?? undefined}
                    />
                    {routes.map((route) => {
                        const isActive = route.id === active
                        return (
                            <li key={route.id}>
                                <a
                                    ref={(element) => {
                                        linkRefs.current[route.id] = element
                                    }}
                                    href={`#${route.id}`}
                                    aria-current={isActive ? "location" : undefined}
                                    className={cn(
                                        "focus-visible:ring-ring/50 relative block rounded-full px-2.5 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors duration-500 outline-none focus-visible:ring-[3px] sm:px-6 sm:py-2.5 sm:text-base",
                                        isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                                    )}
                                >
                                    {route.title}
                                    {/* <span
                                        aria-hidden="true"
                                        className={cn(
                                            "bg-accent absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full transition-[scale,opacity] duration-300 sm:bottom-1.5",
                                            isActive ? "scale-100 opacity-100 delay-300" : "scale-0 opacity-0",
                                        )}
                                    /> */}
                                </a>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </header>
    )
}
