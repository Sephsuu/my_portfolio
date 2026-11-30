"use client"

import { ComponentPropsWithoutRef, useEffect, useRef } from "react"
import gsap from "gsap"

export function HeroMotion(props: ComponentPropsWithoutRef<"section">) {
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const section = ref.current
        if (!section) return
        const mm = gsap.matchMedia(section)

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // Start values mirror the .hero-motion rules in globals.css, so the first paint is already the start frame.
            gsap.timeline({ defaults: { ease: "expo.out", duration: 1 } })
                .fromTo("[data-anim=text]", { y: 28, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 })
                .fromTo("[data-anim=arch]", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3 }, 0.1)
                .fromTo("[data-anim=outline]", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "power3.inOut" }, 0.25)
                // The photo is only moved, never hidden, so it still counts for LCP.
                .fromTo("[data-anim=photo]", { yPercent: 6, scale: 1.04, transformOrigin: "50% 100%" }, { yPercent: 0, scale: 1, duration: 1.4 }, 0.1)
                .fromTo("[data-anim=pencil]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut", stagger: 0.35 }, 0.8)
                .fromTo("[data-anim=pop]", { scale: 0.85, y: 12, opacity: 0 }, { scale: 1, y: 0, opacity: 1, stagger: 0.15, ease: "back.out(2)", duration: 0.7 }, 0.9)
        })

        // Subtle depth on desktop: photo follows the pointer, arch drifts the opposite way.
        mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
            const photoX = gsap.quickTo("[data-anim=photo]", "x", { duration: 0.8, ease: "power3" })
            const photoY = gsap.quickTo("[data-anim=photo]", "y", { duration: 0.8, ease: "power3" })
            const archX = gsap.quickTo("[data-anim=arch], [data-anim=outline]", "x", { duration: 1.2, ease: "power3" })

            const onMove = (event: PointerEvent) => {
                const box = section.getBoundingClientRect()
                const dx = (event.clientX - box.left) / box.width - 0.5
                const dy = (event.clientY - box.top) / box.height - 0.5
                photoX(dx * 18)
                photoY(dy * 10)
                archX(dx * -12)
            }
            const onLeave = () => {
                photoX(0)
                photoY(0)
                archX(0)
            }

            section.addEventListener("pointermove", onMove)
            section.addEventListener("pointerleave", onLeave)
            return () => {
                section.removeEventListener("pointermove", onMove)
                section.removeEventListener("pointerleave", onLeave)
            }
        })

        return () => mm.revert()
    }, [])

    return (
        <>
            {/* Without JS the CSS start state would never be animated away, so drop it. */}
            <noscript>
                <style>{".hero-motion [data-anim] { opacity: 1 !important; transform: none !important; clip-path: none !important; stroke-dashoffset: 0 !important; }"}</style>
            </noscript>
            <section ref={ref} {...props} className={`hero-motion ${props.className ?? ""}`} />
        </>
    )
}
