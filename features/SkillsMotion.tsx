"use client"

import { ComponentPropsWithoutRef, useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function SkillsMotion(props: ComponentPropsWithoutRef<"section">) {
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const section = ref.current
        if (!section) return
        const mm = gsap.matchMedia(section)

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from("[data-anim=heading]", {
                y: 32,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: "expo.out",
                scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none none" },
            })

            // Each layer assembles on its own as it scrolls in: the rule draws, the label slides, then chips snap into place.
            for (const row of gsap.utils.toArray<HTMLElement>("[data-anim=row]", section)) {
                gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play none none none" } })
                    .from(row.querySelector("[data-anim=rule]"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.9, ease: "power3.inOut" })
                    .from(row.querySelector("[data-anim=label]"), { x: -24, opacity: 0, duration: 0.7, ease: "expo.out" }, "<0.2")
                    .from(row.querySelectorAll("[data-anim=chip]"), {
                        y: 14,
                        scale: 0.9,
                        opacity: 0,
                        duration: 0.55,
                        stagger: 0.05,
                        ease: "back.out(2)",
                    }, "<0.1")
            }
        })

        return () => mm.revert()
    }, [])

    return <section ref={ref} {...props} />
}
