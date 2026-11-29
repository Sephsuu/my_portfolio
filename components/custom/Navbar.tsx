"use client"

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react"

import gsap from "gsap"
import { Menu, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const routes = [
    { title: "Home", id: "home" },
    { title: "Education", id: "education" },
    { title: "Skills", id: "skills" },
    { title: "Experiences", id: "experiences" },
    { title: "Contacts", id: "contacts" },
]

const subscribeNoop = () => () => {}

export function Navbar() {
    const [active, setActive] = useState("home")
    const [atTop, setAtTop] = useState(true)
    const { resolvedTheme, setTheme } = useTheme()
    // resolvedTheme is unknown on the server; pressed state is only exposed after mount so markup matches.
    const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false)
    const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null)
    const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
    const themeGroupRef = useRef<HTMLDivElement>(null)
    const themeThumbRef = useRef<HTMLSpanElement>(null)
    const themeAnimated = useRef(false)

    // Reveals the new theme as a circle growing from the clicked toggle; falls back to an instant switch.
    const switchTheme = (value: string, origin: HTMLElement) => {
        if (value === resolvedTheme) return
        const root = document.documentElement
        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setTheme(value)
            return
        }
        const { left, top, width, height } = origin.getBoundingClientRect()
        const x = left + width / 2
        const y = top + height / 2
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
        const duration = 0.7
        gsap.set(root, { "--theme-x": `${x}px`, "--theme-y": `${y}px`, "--theme-reveal": "0px", "--theme-duration": `${duration}s` })
        const transition = document.startViewTransition(() => {
            // Apply the class synchronously so the "new" snapshot already has the next theme.
            root.classList.toggle("dark", value === "dark")
            setTheme(value)
        })
        transition.ready.then(() => gsap.to(root, { "--theme-reveal": `${radius}px`, duration, ease: "power2.inOut" }))
    }

    // Slides the theme thumb and spins the new icon; the first run only places the thumb so page load stays still.
    useLayoutEffect(() => {
        if (!mounted || !resolvedTheme) return
        const thumb = themeThumbRef.current
        const icon = themeGroupRef.current?.querySelector("[aria-pressed=true] svg")
        const instant = !themeAnimated.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const xPercent = resolvedTheme === "dark" ? 100 : 0
        const x = resolvedTheme === "dark" ? 2 : 0
        themeAnimated.current = true
        if (instant) {
            gsap.set(thumb, { xPercent, x, autoAlpha: 1 })
            return
        }
        gsap.to(thumb, { xPercent, x, duration: 0.5, ease: "back.out(1.6)" })
        if (icon) gsap.fromTo(icon, { rotate: -120, scale: 0.5 }, { rotate: 0, scale: 1, duration: 0.5, ease: "back.out(2)" })
    }, [mounted, resolvedTheme])

    // Moves the brown highlight under the active link; re-measured on resize since link widths change at breakpoints.
    useLayoutEffect(() => {
        const measure = () => {
            const link = linkRefs.current[active]
            setIndicator(link?.offsetWidth ? { left: link.offsetLeft, width: link.offsetWidth } : null)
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
                    "pointer-events-auto flex max-w-full items-center gap-2 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    atTop && "translate-y-5",
                )}
            >
                <ul className="border-border/70 bg-background/55 relative flex min-w-0 items-center backdrop-blur-xl backdrop-saturate-150 gap-0 overflow-x-auto rounded-full border p-1 shadow-[0_8px_24px_-12px_color-mix(in_oklab,var(--primary)_30%,transparent)] [scrollbar-width:none] sm:gap-2 sm:p-2">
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
                            <li key={route.id} className="hidden md:block">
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
                                </a>
                            </li>
                        )
                    })}
                    <li aria-hidden="true" className="bg-border mx-2 hidden h-6 w-px shrink-0 md:block" />
                    <li className="shrink-0">
                        <div ref={themeGroupRef} role="group" aria-label="Color theme" className="bg-muted relative flex items-center gap-0.5 rounded-full p-0.5">
                            <span
                                ref={themeThumbRef}
                                aria-hidden="true"
                                className="bg-background invisible absolute top-0.5 left-0.5 size-8 rounded-full opacity-0 shadow-sm sm:size-9"
                            />
                            {[
                                { value: "light", label: "Light theme", icon: Sun },
                                { value: "dark", label: "Dark theme", icon: Moon },
                            ].map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={(event) => switchTheme(option.value, event.currentTarget)}
                                    aria-label={option.label}
                                    aria-pressed={mounted ? resolvedTheme === option.value : undefined}
                                    className={cn(
                                        "text-muted-foreground hover:text-foreground aria-pressed:text-foreground focus-visible:ring-ring/50 relative grid size-8 place-items-center rounded-full transition-colors duration-300 outline-none focus-visible:ring-[3px] sm:size-9",
                                    )}
                                >
                                    <option.icon aria-hidden="true" className="size-4" />
                                </button>
                            ))}
                        </div>
                    </li>
                    {/* Below md the links move into a sheet so the pill never overflows. */}
                    <li className="shrink-0 md:hidden">
                        <Sheet>
                            <SheetTrigger
                                aria-label="Open navigation menu"
                                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 ml-1 grid size-9 place-items-center rounded-full transition-colors outline-none focus-visible:ring-[3px]"
                            >
                                <Menu aria-hidden="true" className="size-5" />
                            </SheetTrigger>
                            <SheetContent side="top" className="rounded-b-3xl px-4 pt-6 pb-4">
                                <SheetTitle className="sr-only">Menu</SheetTitle>
                                <ul className="flex flex-col gap-1">
                                    {routes.map((route) => (
                                        <li key={route.id}>
                                            <SheetClose asChild>
                                                <a
                                                    href={`#${route.id}`}
                                                    aria-current={route.id === active ? "location" : undefined}
                                                    className={cn(
                                                        "focus-visible:ring-ring/50 block rounded-full px-3 py-3 text-base font-medium transition-colors outline-none focus-visible:ring-[3px]",
                                                        route.id === active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                                                    )}
                                                >
                                                    {route.title}
                                                </a>
                                            </SheetClose>
                                        </li>
                                    ))}
                                </ul>
                            </SheetContent>
                        </Sheet>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
