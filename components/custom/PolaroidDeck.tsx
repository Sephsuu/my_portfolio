"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Instrument_Serif } from "next/font/google"
import { ChevronLeft, ChevronRight } from "lucide-react"
import gsap from "gsap"
import { Draggable } from "gsap/Draggable"

import { cn } from "@/lib/utils"

gsap.registerPlugin(Draggable)

const instrumentSerif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"] })

// Fixed scattered resting spots [x px, y px, rotate deg] per photo, so server and client render the same layout.
// Photos underneath fan out wide below the active one, alternating left and right; the side facing the project card tucks behind it.
const SCATTER = [
    [-150, 44, -12], [160, 38, 11], [-210, 66, -8], [220, 60, 9], [-110, 28, -15],
    [120, 24, 14], [-180, 84, -5], [190, 80, 6], [-60, 72, -9], [70, 64, 8],
]
const ACTIVE = [0, -24, -1]

type PolaroidDeckProps = {
    images: string[]
    title: string
    portrait?: boolean
}

export function PolaroidDeck({ images, title, portrait = false }: PolaroidDeckProps) {
    const [order, setOrder] = useState(() => images.map((_, i) => i))
    const cardRefs = useRef<(HTMLDivElement | null)[]>([])
    const busy = useRef(false)
    const top = order[0]
    const caption = title.split(":")[0]

    // Slide the top photo out to the side, drop it to the bottom of the pile, then tuck it back in underneath.
    const next = (direction = 1) => {
        const card = cardRefs.current[top]
        if (busy.current || images.length < 2 || !card) return
        busy.current = true
        const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1
        gsap.timeline({
            onComplete: () => {
                gsap.set(card, { clearProps: "transform" })
                busy.current = false
            },
        })
            .to(card, { x: direction * 300, y: -20, rotation: direction * 14, duration: 0.3 * speed, ease: "power2.out" })
            .call(() => setOrder((current) => [...current.slice(1), current[0]]))
            .to(card, { x: 0, y: 0, rotation: 0, duration: 0.55 * speed, ease: "power3.inOut" })
    }

    // Mirror of next(): pull the bottom photo out from behind the pile, lift it on top, then settle it in the center.
    const previous = () => {
        const card = cardRefs.current[order[order.length - 1]]
        if (busy.current || images.length < 2 || !card) return
        busy.current = true
        const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1
        gsap.timeline({
            onComplete: () => {
                gsap.set(card, { clearProps: "transform" })
                busy.current = false
            },
        })
            .to(card, { x: -300, y: -20, rotation: -14, duration: 0.35 * speed, ease: "power2.out" })
            .call(() => setOrder((current) => [current[current.length - 1], ...current.slice(0, -1)]))
            .to(card, { x: 0, y: 0, rotation: 0, duration: 0.55 * speed, ease: "power3.inOut" })
    }

    useEffect(() => {
        const card = cardRefs.current[top]
        if (!card || images.length < 2) return
        const [draggable] = Draggable.create(card, {
            type: "x,y",
            zIndexBoost: false,
            onDrag() {
                gsap.set(card, { rotation: this.x / 18 })
            },
            onRelease() {
                if (Math.abs(this.x) > 110) {
                    next(this.x > 0 ? 1 : -1)
                } else {
                    gsap.to(card, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "back.out(2)" })
                }
            },
            onClick() {
                next()
            },
        })
        return () => {
            draggable.kill()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- rebind only when a new card is on top
    }, [top])

    return (
        <div className={cn("flex h-full w-full flex-col items-center justify-center", portrait ? "gap-12" : "gap-24")}>
            {/* Portrait frames match phone screenshots (~9:19.5) and are sized by height so they fit the stage. */}
            <div data-anim="pile" className={cn("relative", portrait ? "aspect-[9/20] h-[70%]" : "aspect-[24/19] w-[72%] max-w-105 sm:w-[64%]")}>
                {order.map((imageIndex, depth) => {
                    const [x, y, rotate] = depth === 0 ? ACTIVE : SCATTER[imageIndex % SCATTER.length]
                    return (
                        <div
                            key={imageIndex}
                            aria-hidden={depth !== 0}
                            className="absolute inset-0 transition-[translate,rotate,scale] duration-500 ease-out"
                            style={{
                                zIndex: images.length - depth,
                                rotate: `${rotate}deg`,
                                translate: `${x}px ${y}px`,
                                scale: `${1 - Math.min(depth, 5) * 0.02}`,
                            }}
                        >
                            {/* Outer layer holds the pile position (CSS); this inner layer is the only thing GSAP drags or throws. */}
                            <div
                                ref={(element) => {
                                    cardRefs.current[imageIndex] = element
                                }}
                                className={cn(
                                    "relative h-full bg-[#fffdf8] p-2 pb-8 shadow-[0_18px_30px_-12px_rgba(54,42,34,0.5)] sm:p-3 sm:pb-10",
                                    depth === 0 && "cursor-grab active:cursor-grabbing",
                                )}
                            >
                                <div className="bg-muted relative h-full overflow-hidden">
                                    <Image
                                        src={`/images/projects/${images[imageIndex]}`}
                                        alt={depth === 0 ? `${title} screenshot ${imageIndex + 1} of ${images.length}` : ""}
                                        fill
                                        draggable={false}
                                        sizes="(max-width: 1024px) 70vw, 420px"
                                        className={cn("pointer-events-none select-none", portrait ? "object-contain" : "object-cover")}
                                    />
                                </div>
                                <span
                                    aria-hidden="true"
                                    className={cn(instrumentSerif.className, "text-primary/70 absolute inset-x-3 bottom-1.5 truncate text-left text-base sm:bottom-2.5 sm:text-lg")}
                                >
                                    {caption}
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>

            {images.length > 1 && (
                <div className="relative z-10 flex items-center gap-3">
                    <button
                        type="button"
                        onClick={previous}
                        aria-label={`Previous ${caption} screenshot`}
                        className="border-border bg-background/90 text-foreground hover:bg-muted focus-visible:ring-ring/50 grid size-9 place-items-center rounded-full border shadow-sm outline-none focus-visible:ring-[3px]"
                    >
                        <ChevronLeft aria-hidden="true" className="size-4" />
                    </button>
                    <p aria-live="polite" className="text-muted-foreground min-w-14 text-center text-sm tabular-nums">
                        <span className="sr-only">Screenshot </span>
                        {top + 1} / {images.length}
                    </p>
                    <button
                        type="button"
                        onClick={() => next()}
                        aria-label={`Next ${caption} screenshot`}
                        className="border-border bg-background/90 text-foreground hover:bg-muted focus-visible:ring-ring/50 grid size-9 place-items-center rounded-full border shadow-sm outline-none focus-visible:ring-[3px]"
                    >
                        <ChevronRight aria-hidden="true" className="size-4" />
                    </button>
                </div>
            )}
        </div>
    )
}
