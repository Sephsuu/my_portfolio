import { ArrowUp, Github, Linkedin } from "lucide-react"

import { CopyButton } from "@/components/custom/CopyButton"

const channels = [
    { label: "email address", value: "batallerjem208@gmail.com", href: "mailto:batallerjem208@gmail.com" },
    { label: "mobile number", value: "+63 947 545 3783", href: "tel:+639475453783" },
]

const socials = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sephsuu", icon: Linkedin },
    { label: "GitHub", href: "https://github.com/Sephsuu", icon: Github },
]

export function ContactSection() {
    return (
        <section
            id="contacts"
            aria-labelledby="contact-title"
            className="bg-primary text-primary-foreground scroll-mt-20 px-5 pt-24 pb-10 sm:px-10 md:pt-32 lg:px-24"
        >
            <div className="mx-auto flex max-w-360 flex-col items-center gap-9 text-center">
                <p className="text-accent text-[0.8125rem] font-medium tracking-[0.15em] uppercase">Get in touch</p>
                <h2
                    id="contact-title"
                    className="text-[clamp(2.25rem,5.2vw,3.75rem)] leading-[1.05] font-semibold tracking-tight text-balance"
                >
                    Let&apos;s build something together.
                </h2>

                <address className="flex w-full flex-col items-center gap-3 not-italic">
                    {channels.map((channel) => (
                        <div
                            key={channel.label}
                            className="bg-primary-foreground flex max-w-full items-center gap-3 rounded-full py-2 pr-2 pl-6 sm:gap-4 sm:pl-7"
                        >
                            <a
                                href={channel.href}
                                className="text-primary focus-visible:ring-ring/50 truncate rounded-sm text-base font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] sm:text-xl"
                            >
                                {channel.value}
                            </a>
                            <CopyButton value={channel.value} label={channel.label} />
                        </div>
                    ))}
                    <p className="text-primary-foreground/70 mt-3 text-lg">Trece Martires, Cavite, Philippines</p>
                </address>
            </div>

            <footer className="border-primary-foreground/20 text-primary-foreground/70 mx-auto mt-24 flex max-w-360 flex-col items-center justify-between gap-4 border-t pt-7 text-base sm:flex-row md:mt-28">
                <p>© {new Date().getFullYear()} Joseph Emanuel Bataller</p>
                <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                    {socials.map((social) => (
                        <li key={social.label}>
                            <a
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-foreground hover:text-accent focus-visible:ring-ring/50 flex items-center gap-2 rounded-sm font-medium outline-none focus-visible:ring-[3px]"
                            >
                                <social.icon aria-hidden="true" className="text-accent size-5" />
                                {social.label}
                                <span className="sr-only">(opens in a new tab)</span>
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href="#home"
                            className="text-primary-foreground hover:text-accent focus-visible:ring-ring/50 flex items-center gap-2 rounded-sm font-medium outline-none focus-visible:ring-[3px]"
                        >
                            Back to top
                            <ArrowUp aria-hidden="true" className="text-accent size-5" />
                        </a>
                    </li>
                </ul>
            </footer>
        </section>
    )
}
