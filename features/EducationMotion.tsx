"use client"

import { ComponentPropsWithoutRef, useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function EducationMotion(props: ComponentPropsWithoutRef<"section">) {
    const ref = useRef<HTMLElement>(null)

    useEffect(() => {
        const mm = gsap.matchMedia(ref.current ?? undefined)

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const section = ref.current
            if (!section) return

            gsap.timeline({
                scrollTrigger: { trigger: section, start: "top 70%", toggleActions: "play none none none" },
                defaults: { ease: "expo.out" },
            })
                .from("[data-anim=seal]", { scale: 0.4, opacity: 0, duration: 1.2 })
                .from("[data-anim=ring]", { scale: 0.7, opacity: 0, duration: 1.4, stagger: 0.12 }, "<0.1")
                .from("[data-anim=photo]", { yPercent: 14, opacity: 0, duration: 1.2 }, "<0.15")
                .from("[data-anim=spine]", { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power3.inOut" }, "<0.3")
                .from("[data-anim=heading]", { y: 40, opacity: 0, duration: 1 }, 0.2)
                .from("[data-anim=honors]", { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power2.inOut" }, ">-0.4")
                .from("[data-anim=copy]", { y: 24, opacity: 0, duration: 0.9 }, "<0.2")
                .from("[data-anim=stat]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, "<0.1")
                .from("[data-count]", { textContent: 0, snap: { textContent: 1 }, duration: 1.4, ease: "power2.out", stagger: 0.1 }, "<")
                // The ribbon lands last, like a seal being stamped onto the diploma.
                .from("[data-anim=ribbon]", { scale: 1.8, rotation: -25, opacity: 0, duration: 0.6, ease: "back.out(2.2)" }, "-=0.8")

            gsap.to("[data-anim=seal], [data-anim=ring]", {
                y: -30,
                ease: "none",
                scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
            })
        })

        return () => mm.revert()
    }, [])

    return <section ref={ref} {...props} />
}
