import Image from "next/image"
import { Instrument_Serif } from "next/font/google"
import Link from "next/link"
import { ArrowUpRight, Award } from "lucide-react"

import { EducationMotion } from "@/features/EducationMotion"
import { cn } from "@/lib/utils"

const instrumentSerif = Instrument_Serif({
    weight: "400",
    style: "italic",
    subsets: ["latin"],
})

// Professional work started March 2025; counts whole months elapsed since then.
function monthsSince(year: number, monthIndex: number, now = new Date()) {
    return Math.max(0, (now.getFullYear() - year) * 12 + now.getMonth() - monthIndex)
}

const professionalMonths = monthsSince(2025, 2)

const highlights = [
    { value: 4, suffix: "", unit: "years", label: "Web development experience" },
    { value: professionalMonths, suffix: "", unit: professionalMonths === 1 ? "month" : "months", label: "Professional experience" },
    { value: 10, suffix: "+", unit: "projects", label: "Software projects completed" },
]

export function EducationSection() {
    return (
        <EducationMotion
            id="education"
            aria-labelledby="education-title"
            className="mx-auto grid max-w-360 scroll-mt-20 gap-12 overflow-hidden px-5 pt-16 sm:px-10 md:min-h-145 md:grid-cols-[minmax(0,560px)_minmax(0,1fr)] md:items-center md:gap-18 md:pt-0 lg:px-24"
        >
            <div className="flex flex-col gap-9 md:order-2">
                <div data-anim="heading" className="flex flex-col gap-4">
                    <h2
                        id="education-title"
                        className="text-foreground text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-balance"
                    >
                        Bachelor of Science in Information Technology
                    </h2>
                    <p className="text-muted-foreground md:sr-only">
                        Cavite State University · 2023 – 2026
                    </p>
                    <p
                        data-anim="honors"
                        className={cn(instrumentSerif.className, "text-primary w-fit text-[2.125rem] leading-tight")}
                    >
                        Magna Cum Laude
                    </p>
                </div>

                <p data-anim="copy" className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
                    A strong academic foundation shaped by hands-on work across
                    frontend, backend, and database development — turning ideas
                    into thoughtful, reliable digital products.
                </p>

                <dl className="border-border grid grid-cols-3 border-y">
                    {highlights.map((item, index) => (
                        <div
                            key={item.label}
                            data-anim="stat"
                            className={cn(
                                "flex flex-col-reverse gap-1.5 py-6",
                                index > 0 && "border-border border-l pl-4 sm:pl-7",
                                index < highlights.length - 1 && "pr-4 sm:pr-7",
                            )}
                        >
                            <dt className="text-muted-foreground text-[0.8125rem] leading-snug">{item.label}</dt>
                            <dd className="flex flex-wrap items-baseline gap-x-1.5">
                                <span className="text-foreground text-3xl leading-none font-semibold tracking-tight tabular-nums sm:text-[2.75rem]">
                                    <span data-count>{item.value}</span>
                                    {item.suffix}
                                </span>
                                <span className="text-primary text-[0.9375rem] font-medium">{item.unit}</span>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Percentages mirror the 560×580 "Seal Stage" frame in design/sephsuu.pen */}
            <div className="relative mx-auto aspect-560/580 w-full max-w-140 self-end overflow-hidden md:order-1">
                <div data-anim="ring" aria-hidden="true" className="border-primary absolute top-[20.7%] left-[8.9%] aspect-square w-[82.1%] rounded-full border" />
                <div
                    data-anim="seal"
                    aria-hidden="true"
                    className="absolute top-[24.7%] left-[13%] aspect-square w-[73.9%] rounded-full bg-[radial-gradient(circle_at_50%_35%,color-mix(in_oklab,var(--accent)_40%,white),var(--accent))]"
                />
                <div data-anim="ring" aria-hidden="true" className="border-primary/25 absolute top-[28.1%] left-[16.6%] aspect-square w-[66.8%] rounded-full border" />

                <div data-anim="photo" className="absolute top-[-10%] left-[2.5%] aspect-2/3 w-[95%]">
                    <Image
                        src="/images/sephsuu_black_robe_2.png"
                        alt="Joseph Emanuel Bataller in graduation robe with honors medal"
                        fill
                        sizes="(min-width: 768px) 532px, 95vw"
                        className="object-contain"
                    />
                </div>

                {/* Diploma-margin label; the university is also in the sr-only line above for screen readers */}
                <div
                    data-anim="spine"
                    aria-hidden="true"
                    className="absolute bottom-[19%] left-[0.7%] hidden rotate-180 items-center gap-3 text-xs [writing-mode:vertical-rl] md:flex"
                >
                    <span className="bg-primary h-7 w-px" />
                    <span className="text-primary font-semibold tracking-[0.25em]">CAVITE STATE UNIVERSITY</span>
                    <span className="text-muted-foreground tracking-[0.17em]">2023 — 2026</span>
                </div>

                <Link
                    href="/documents"
                    data-anim="ribbon"
                    className="bg-primary text-primary-foreground focus-visible:ring-ring absolute right-[5.9%] bottom-[max(4%,1.25rem)] flex -rotate-6 items-center gap-2 overflow-hidden rounded-full px-4.5 py-3 text-[0.9375rem] font-semibold whitespace-nowrap shadow-[0_10px_24px_-6px_color-mix(in_oklab,var(--primary)_45%,transparent)] transition-[scale,rotate] duration-300 outline-none hover:scale-105 hover:rotate-0 focus-visible:ring-[3px] focus-visible:ring-offset-2"
                >
                    <span aria-hidden="true" className="ribbon-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] -skew-x-20 bg-linear-to-r from-transparent via-white/45 to-transparent" />
                    <Award aria-hidden="true" className="text-accent size-4.5" />
                    Supporting documents
                    <ArrowUpRight aria-hidden="true" className="size-4 opacity-80" />
                </Link>
            </div>
        </EducationMotion>
    )
}
