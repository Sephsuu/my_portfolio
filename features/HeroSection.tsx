import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FileText, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SITE_URL } from "@/lib/site"
import { HeroMotion } from "@/features/HeroMotion"
import { layers } from "@/features/SkillsSection"
import { FloatingPortfolioChat } from "@/features/playground/sephsuu_ai/FloatingPortfolioChat"

const facts = [
    { value: "4 yrs", label: "Hands-on experience" },
    { value: "Full-stack", label: "Next.js · TypeScript · APIs" },
    { value: "Philippines", label: "Remote-friendly" },
]

const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Joseph Emanuel Bataller",
    alternateName: "Sephsuu",
    url: SITE_URL,
    image: `${SITE_URL}/images/sephsuu_avatar.png`,
    jobTitle: "Full-Stack Developer",
    address: { "@type": "PostalAddress", addressCountry: "PH" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Cavite State University" },
    knowsAbout: layers.flatMap((layer) => layer.tools.map((tool) => tool.name)),
}

export function HeroSection() {
    return (
        <HeroMotion
            id="home"
            aria-labelledby="hero-title"
            className="mx-auto grid max-w-360 scroll-mt-16 gap-10 px-5 pt-12 sm:px-10 md:min-h-[calc(100svh-4rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,600px)] md:items-center md:pt-0 lg:px-24"
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
            />

            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-5">
                    <p data-anim="text" className="text-primary text-[0.8125rem] font-medium tracking-[0.15em] uppercase">
                        Full-stack developer
                    </p>
                    <h1
                        data-anim="text"
                        id="hero-title"
                        className="text-foreground text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-balance"
                    >
                        Building scalable apps with user-first design.
                    </h1>
                    <p data-anim="text" className="text-muted-foreground max-w-xl text-lg leading-relaxed">
                        I&apos;m Joseph Emanuel Bataller, an IT student with nearly
                        4 years of hands-on experience shipping full-stack web
                        applications — from database design to polished, accessible
                        interfaces.
                    </p>
                </div>

                <div data-anim="text" className="flex flex-wrap gap-3">
                    <Button asChild size="lg" className="h-12 px-6 text-[0.9375rem]">
                        <Link href="#experiences">
                            View experience
                            <ArrowRight aria-hidden="true" />
                        </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="h-12 px-6 text-[0.9375rem]">
                        <Link href="/resume">
                            <FileText aria-hidden="true" />
                            View resume
                        </Link>
                    </Button>
                </div>

                <dl data-anim="text" className="border-border flex flex-wrap gap-x-12 gap-y-5 border-t pt-7">
                    {facts.map((fact) => (
                        <div key={fact.label} className="flex flex-col-reverse gap-1">
                            <dt className="text-muted-foreground text-[0.8125rem]">{fact.label}</dt>
                            <dd className="text-foreground text-xl font-semibold">{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Percentages mirror the 600×796 "Portrait Stage" frame in design/sephsuu.pen */}
            <div className="relative mx-auto aspect-600/796 w-full max-w-150 self-end overflow-hidden">
                <div
                    data-anim="outline"
                    aria-hidden="true"
                    className="border-primary absolute top-[22.9%] bottom-0 left-[12.7%] w-[83.3%] rounded-t-full border-[1.5px] border-b-0"
                />
                <div
                    data-anim="arch"
                    aria-hidden="true"
                    className="absolute top-[26.4%] bottom-0 left-[8.3%] w-[83.3%] rounded-t-full bg-[radial-gradient(55%_40%_at_50%_85%,color-mix(in_oklab,var(--accent)_35%,transparent),transparent),linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_80%,white),color-mix(in_oklab,var(--primary)_70%,black))]"
                />
                <div data-anim="photo" className="absolute top-[-16%] left-[-5.5%] aspect-2/3 w-[111.2%]">
                    <Image
                        src="/images/sephsuu2.png"
                        alt="Portrait of Joseph Emanuel Bataller"
                        fill
                        preload
                        sizes="(min-width: 768px) 670px, 112vw"
                        className="object-contain"
                    />
                </div>

                <Link
                    data-anim="pop"
                    href="/resume-aligner"
                    className="bg-background/95 border-border focus-visible:ring-ring/50 absolute top-[78%] left-0 flex flex-col gap-1.5 rounded-xl border px-4 py-3 shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--primary)_30%,transparent)] backdrop-blur-md transition-[translate] outline-none hover:-translate-y-0.5 focus-visible:ring-[3px]"
                >
                    <span className="text-muted-foreground text-[0.6875rem] font-medium tracking-[0.12em] uppercase">
                        Now building
                    </span>
                    <span className="text-foreground flex items-center gap-2 text-sm font-semibold">
                        <Sparkles aria-hidden="true" className="text-primary size-4" />
                        Resume Aligner — AI tool
                    </span>
                </Link>

                <FloatingPortfolioChat />
            </div>
        </HeroMotion>
    )
}
