"use client"

import { ComponentPropsWithoutRef, useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const once = "play none none none"

export function ProjectMotion({ className, ...props }: ComponentPropsWithoutRef<"main">) {
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const main = ref.current
        if (!main) return
        const mm = gsap.matchMedia(main)

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // Start values mirror the .project-motion rules in globals.css, so the first paint is already the start frame.
            gsap.timeline({ defaults: { ease: "expo.out" } })
                .fromTo("[data-anim=intro]", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 })
                .fromTo("[data-anim=chip]", { y: 12, scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.04, ease: "back.out(2)" }, 0.45)
                // The screenshot is tossed onto the page like a photo landing on a desk; GSAP owns rotation, so it ends on the -2deg resting tilt itself.
                .fromTo("[data-anim=photo]", { y: -70, rotation: -14, scale: 1.08, opacity: 0 }, { y: 0, rotation: -2, scale: 1, opacity: 1, duration: 1.1, ease: "back.out(1.4)" }, 0.2)

            // While scrolling past, the photo settles from its tilt toward the opposite angle.
            gsap.fromTo("[data-anim=photo]", { rotation: -2, y: 0 }, {
                rotation: 3,
                y: 40,
                ease: "none",
                immediateRender: false,
                scrollTrigger: { trigger: "[data-anim=photo]", start: "top 20%", end: "bottom top", scrub: true },
            })

            gsap.timeline({ scrollTrigger: { trigger: "[data-anim=facts]", start: "top 85%", toggleActions: once } })
                .from("[data-anim=facts]", { clipPath: "inset(0 100% 0 0)", duration: 1, ease: "power3.inOut" })
                .from("[data-anim=fact]", { y: 16, opacity: 0, duration: 0.6, stagger: 0.08, ease: "expo.out" }, "<0.3")

            gsap.timeline({ scrollTrigger: { trigger: "[data-anim=overview]", start: "top 80%", toggleActions: once } })
                .from("[data-anim=story]", { y: 32, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out" })
                .from("[data-anim=highlights]", { x: 40, opacity: 0, duration: 0.9, ease: "expo.out" }, "<0.15")
                // Each highlight is "ticked off" like a checklist.
                .from("[data-anim=check]", { scale: 0, rotation: -45, duration: 0.4, stagger: 0.09, ease: "back.out(3)" }, "<0.4")

            gsap.timeline({ scrollTrigger: { trigger: "[data-anim=modules]", start: "top 75%", toggleActions: once } })
                .from("[data-anim=modules-title]", { y: 32, opacity: 0, duration: 0.9, ease: "expo.out" })
                .from("[data-anim=modules-body]", { y: 48, opacity: 0, duration: 1, ease: "expo.out" }, "<0.15")

            gsap.timeline({ scrollTrigger: { trigger: "[data-anim=next]", start: "top 90%", toggleActions: once } })
                .from("[data-anim=next-text]", { x: -48, opacity: 0, duration: 0.9, ease: "expo.out" })
                .from("[data-anim=next-arrow]", { scale: 0, rotation: -180, duration: 0.8, ease: "back.out(1.8)" }, "<0.1")
        })

        return () => mm.revert()
    }, [])

    return (
        <>
            {/* Without JS the CSS start state would never be animated away, so drop it. */}
            <noscript>
                <style>{".project-motion [data-anim] { opacity: 1 !important; transform: none !important; }"}</style>
            </noscript>
            <main ref={ref} className={`project-motion ${className ?? ""}`} {...props} />
        </>
    )
}
