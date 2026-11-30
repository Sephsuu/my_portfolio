import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FileText } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SITE_URL } from "@/lib/site"
import { HeroMotion } from "@/features/HeroMotion"
import { layers } from "@/features/SkillsSection"
// "Ask me anything" chat is hidden for now; uncomment this import and the JSX usage in the portrait to restore it.
// import { FloatingPortfolioChat } from "@/features/playground/sephsuu_ai/FloatingPortfolioChat"

const facts = [
    { value: "4 yrs", label: "Hands-on experience" },
    { value: "Full-stack", label: "Next.js · TypeScript · APIs" },
    { value: "Philippines", label: "Remote-friendly", flag: "/images/flags/ph.svg" },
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
            className="mx-auto grid max-w-360 scroll-mt-20 gap-10 px-5 pt-12 sm:px-10 md:min-h-[calc(100svh-5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,600px)] md:items-center md:pt-0 lg:px-24"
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
                        I&apos;m <strong className="text-foreground relative inline-block font-semibold">
                            Joseph Emanuel Bataller
                            {/* Hand-drawn pencil underline: wobbly main stroke plus a fainter second pass. */}
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 300 14"
                                preserveAspectRatio="none"
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                className="text-primary pointer-events-none absolute -bottom-0.5 left-0 h-3 w-full overflow-visible"
                            >
                                <filter id="pencil-grain">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" />
                                    <feDisplacementMap in="SourceGraphic" scale="2.5" />
                                </filter>
                                <g filter="url(#pencil-grain)">
                                    <path data-anim="pencil" pathLength={1} strokeDasharray={1} strokeWidth={2.4} d="M2 8 C 60 7.4, 120 8.6, 170 8 S 260 7.4, 298 7.2" />
                                    <path data-anim="pencil" pathLength={1} strokeDasharray={1} strokeWidth={1.3} opacity={0.55} d="M14 10 C 80 9.6, 150 10.4, 210 10 S 270 9.7, 286 10" />
                                </g>
                            </svg>
                        </strong>, an IT student with nearly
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
                            <dd className="text-foreground flex items-center gap-2 text-xl font-semibold">
                                {fact.flag && (
                                    <Image src={fact.flag} alt="" width={22} height={22} className="ring-border size-5.5 shrink-0 rounded-full ring-1" />
                                )}
                                {fact.value}
                            </dd>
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

                {/* <FloatingPortfolioChat /> */}
            </div>
        </HeroMotion>
    )
}
