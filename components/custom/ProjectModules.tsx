"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"

import { PolaroidDeck } from "@/components/custom/PolaroidDeck"
import { AppTabSwitcher } from "@/components/shared/AppTabSwitcher"
import type { ProjectModule } from "@/types/project"

export function ProjectModules({ modules, portrait = false }: { modules: ProjectModule[]; portrait?: boolean }) {
    const [selected, setSelected] = useState(modules[0]?.id ?? "")
    const active = modules.find((module) => module.id === selected) ?? modules[0]
    const panelRef = useRef<HTMLDivElement>(null)
    const previousIndex = useRef<number | null>(null)
    const activeIndex = modules.findIndex((module) => module.id === active?.id)

    // Animate only on tab changes (the first render is handled by the page's scroll-in); direction follows the tab order.
    useEffect(() => {
        const panel = panelRef.current
        const from = previousIndex.current
        previousIndex.current = activeIndex
        if (!panel || from === null || from === activeIndex) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const direction = activeIndex > from ? 1 : -1
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } })
            .fromTo(panel.querySelector("[data-anim=module-title]"), { clipPath: "inset(0 100% 0 0)", x: direction * 16 }, { clipPath: "inset(0 0% 0 0)", x: 0, duration: 0.7, ease: "power3.out" })
            .fromTo(panel.querySelector("[data-anim=module-description]"), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "<0.1")
            .fromTo(panel.querySelectorAll("[data-anim=module-feature]"), { x: direction * -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.06 }, "<0.1")
            // The new pile is dealt onto the desk from the side you're moving toward.
            .fromTo(panel.querySelector("[data-anim=pile]"), { x: direction * 120, y: -24, rotation: direction * 10, opacity: 0 }, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.9, ease: "back.out(1.3)" }, 0)

        return () => {
            tl.kill()
        }
    }, [activeIndex])

    if (!active) return null

    return (
        <div className="flex flex-col gap-10">
            {modules.length > 1 && (
                <AppTabSwitcher
                    tabs={modules.map((module) => ({ key: module.id, title: module.title }))}
                    selectedTab={active.id}
                    setSelectedTab={setSelected}
                    sliding
                />
            )}

            <div ref={panelRef} className="grid items-center gap-12 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-14">
                <div className="flex flex-col gap-5">
                    <h3 data-anim="module-title" aria-live="polite" className="text-foreground text-[1.75rem] font-semibold tracking-tight">{active.title}</h3>
                    <p data-anim="module-description" className="text-muted-foreground leading-relaxed">{active.description}</p>
                    <ul className="flex flex-col gap-2.5">
                        {active.features.map((feature) => (
                            <li key={feature} data-anim="module-feature" className="text-foreground flex items-center gap-2.5 text-[0.9375rem]">
                                <span aria-hidden="true" className="bg-primary size-1.5 shrink-0 rounded-full" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="h-105">
                    {/* key remounts the deck so each module starts on its own first screenshot */}
                    <PolaroidDeck key={active.id} images={active.images} title={active.title} portrait={portrait} />
                </div>
            </div>
        </div>
    )
}
