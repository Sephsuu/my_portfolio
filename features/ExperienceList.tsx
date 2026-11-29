"use client"

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Button } from "@/components/ui/button";
import { PolaroidDeck } from "@/components/custom/PolaroidDeck";
import { cn } from "@/lib/utils";
import type { ProjectSummary } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);


export function ExperienceList({ projects }: { projects: ProjectSummary[] }) {
    const [projCount, setProjCount] = useState(3);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const mm = gsap.matchMedia(section);

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from("[data-anim=heading]", {
                y: 32,
                opacity: 0,
                duration: 1,
                ease: "expo.out",
                scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none none" },
            });

            // Only animate cards that haven't been animated, so "View more" doesn't replay earlier ones.
            for (const card of gsap.utils.toArray<HTMLElement>("article:not([data-animated])", section)) {
                card.dataset.animated = "true";
                const fromLeft = card.dataset.side === "left";

                gsap.timeline({ scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none none" } })
                    .from(card.querySelector("[data-anim=pile]"), { y: 48, rotation: -8, scale: 0.9, opacity: 0, duration: 1, ease: "expo.out" })
                    .from(card.querySelector("[data-anim=details]"), { x: fromLeft ? 48 : -48, opacity: 0, duration: 0.9, ease: "expo.out" }, "<0.15")
                    .from(card.querySelector("[data-anim=glow]"), { scale: 0.5, opacity: 0, duration: 1.4, ease: "expo.out" }, 0);
            }

            // Stack drifts slower than the page while scrolling, so it reads as a layer above the card.
            for (const card of gsap.utils.toArray<HTMLElement>("article", section)) {
                gsap.fromTo(card.querySelector("[data-anim=stack]"), { y: 40 }, {
                    y: -40,
                    ease: "none",
                    scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
                });
            }
        });

        // Stack tilts toward the pointer in 3D; mouse only.
        mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
            const cleanups = gsap.utils.toArray<HTMLElement>("[data-anim=stack]", section).map((stack) => {
                const area = stack.parentElement!;
                const rotateX = gsap.quickTo(stack, "rotationX", { duration: 0.6, ease: "power3" });
                const rotateY = gsap.quickTo(stack, "rotationY", { duration: 0.6, ease: "power3" });
                const onMove = (event: PointerEvent) => {
                    const box = area.getBoundingClientRect();
                    rotateY(((event.clientX - box.left) / box.width - 0.5) * 14);
                    rotateX(((event.clientY - box.top) / box.height - 0.5) * -10);
                };
                const onLeave = () => {
                    rotateX(0);
                    rotateY(0);
                };
                area.addEventListener("pointermove", onMove);
                area.addEventListener("pointerleave", onLeave);
                return () => {
                    area.removeEventListener("pointermove", onMove);
                    area.removeEventListener("pointerleave", onLeave);
                };
            });
            return () => cleanups.forEach((cleanup) => cleanup());
        });

        return () => mm.revert();
    }, [projects.length, projCount]);

    return (
        <section
            ref={sectionRef}
            id="experiences"
            aria-labelledby="experience-title"
            className="relative isolate scroll-mt-20 overflow-hidden px-5 py-16 sm:px-10 sm:py-20 lg:px-24 lg:py-24"
        >
            <header className="mx-auto mb-12 max-w-340 sm:mb-16">
                <h2
                    id="experience-title"
                    data-anim="heading"
                    className="text-foreground max-w-3xl text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-balance"
                >
                    Experience built through real-world projects.
                </h2>
            </header>


            <div id="experience-projects" className="mx-auto max-w-340 space-y-10 sm:space-y-14">
                {projects.slice(0, projCount).map((item, i) => {
                    const imageFirst = i % 2 === 0;

                    return (
                        <article
                            key={item.id}
                            data-side={imageFirst ? "left" : "right"}
                            aria-labelledby={`project-${item.id}`}
                            className="group grid gap-4 lg:grid-cols-2 lg:gap-0"
                        >
                            <div className={cn("relative min-h-90 min-w-0 [perspective:1200px] sm:min-h-115", imageFirst ? "lg:order-1" : "lg:order-2")}>
                                <div
                                    data-anim="glow"
                                    aria-hidden="true"
                                    className="absolute -inset-[6%] rounded-full bg-[radial-gradient(closest-side,var(--accent)_0%,color-mix(in_oklab,var(--accent)_60%,transparent)_55%,transparent_100%)]"
                                />
                                <div data-anim="stack" className="absolute inset-0 [transform-style:preserve-3d]">
                                    <PolaroidDeck images={item.images} title={item.title} portrait={item.projectType === "Mobile Application"} />
                                </div>

                                <span className="text-primary absolute top-5 left-5 z-10 rounded-full border border-border bg-background/85 px-4 py-2 text-xs font-bold tracking-wider uppercase shadow-sm backdrop-blur-md transition-colors duration-300 group-hover:bg-background">
                                    {item.projectType}
                                </span>
                            </div>

                            <div
                                data-anim="details"
                                className={cn(
                                    "border-border bg-background/80 relative z-10 flex min-w-0 flex-col items-start justify-center rounded-2xl border p-6 text-left shadow-[0_20px_55px_-38px_rgba(88,56,42,0.65)] backdrop-blur-sm transition-[translate,box-shadow] duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_28px_60px_-36px_rgba(88,56,42,0.7)] sm:p-9 lg:p-10 xl:p-12",
                                    imageFirst ? "lg:order-2" : "lg:order-1",
                                )}
                            >
                                <h3 id={`project-${item.id}`} className="text-foreground text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                                    {item.detailPath ? (
                                        <Link
                                            href={`/projects/${item.id}`}
                                            className="hover:text-primary decoration-1 underline-offset-4 transition-colors duration-300 hover:underline"
                                        >
                                            {item.title}
                                        </Link>
                                    ) : (
                                        item.title
                                    )}
                                </h3>
                                <p className="text-muted-foreground mt-4 leading-relaxed sm:text-lg">
                                    {item.description}
                                </p>

                                <ul role="list" aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
                                    {item.technologies.map((tech) => (
                                        <li
                                            key={tech}
                                            className="border-border bg-muted text-foreground/80 rounded-full border px-3 py-1 text-xs font-medium"
                                        >
                                            {tech}
                                        </li>
                                    ))}
                                </ul>

                                <dl className="border-border mt-7 grid w-full gap-3 border-y py-4 text-sm sm:grid-cols-2">
                                    <div>
                                        <dt className="text-muted-foreground text-xs tracking-wider uppercase">Role</dt>
                                        <dd className="text-primary font-semibold">{item.role}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-muted-foreground text-xs tracking-wider uppercase">Project type</dt>
                                        <dd className="text-primary font-semibold">{item.projectType}</dd>
                                    </div>
                                </dl>

                                <div className="mt-6 flex flex-wrap items-center gap-3">
                                    {item.detailPath ? (
                                        <Button asChild className="h-auto rounded-full px-5 py-2.5 text-sm">
                                            <Link href={`/projects/${item.id}`}>
                                                View project
                                                <ArrowRight aria-hidden="true" className="transition-[translate] duration-300 group-hover:translate-x-0.5" />
                                                <span className="sr-only">: {item.title}</span>
                                            </Link>
                                        </Button>
                                    ) : (
                                        <span className="text-muted-foreground rounded-full border border-dashed px-4 py-2.5 text-sm">
                                            No available information
                                        </span>
                                    )}

                                    {item.liveUrl && (
                                        <Button asChild variant="outline" className="h-auto rounded-full px-5 py-2.5 text-sm">
                                            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">
                                                Live App
                                                <ExternalLink aria-hidden="true" />
                                                <span className="sr-only">: {item.title} (opens in a new tab)</span>
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {projCount < projects.length && (
                <button
                    type="button"
                    onClick={() => setProjCount((prev) => prev + 3)}
                    aria-controls="experience-projects"
                    className="border-border text-foreground hover:bg-muted focus-visible:ring-ring/50 mx-auto mt-12 flex items-center justify-center rounded-full border px-6 py-3 font-semibold transition-colors duration-300 outline-none focus-visible:ring-[3px]"
                >
                    View more projects
                </button>
            )}
        </section>
    );
}
