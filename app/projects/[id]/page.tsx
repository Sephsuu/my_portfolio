import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { promises as fs } from "node:fs";
import path from "node:path";
import { MockDataNotice } from "@/components/custom/MockDataNotice";
import { ProjectModules } from "@/components/custom/ProjectModules";
import { ProjectMotion } from "@/features/ProjectMotion";
import { ScrollToTopButton } from "@/components/custom/ScrollToTopButton";
import type { ProjectDetail, ProjectSummary } from "@/types/project";
import { cn } from "@/lib/utils";

const instrumentSerif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"] });

type ProjectPageProps = {
    params: Promise<{ id: string }>;
};

const dataDirectory = path.join(process.cwd(), "public", "data");

async function readJson<T>(relativePath: string): Promise<T | null> {
    const normalizedPath = path.posix.normalize(relativePath);

    if (
        normalizedPath.startsWith("..") ||
        path.isAbsolute(normalizedPath) ||
        !normalizedPath.endsWith(".json")
    ) {
        return null;
    }

    try {
        const content = await fs.readFile(
            path.join(dataDirectory, normalizedPath),
            "utf8",
        );
        return JSON.parse(content) as T;
    } catch {
        return null;
    }
}

async function getProject(id: string): Promise<ProjectDetail | null> {
    const projects = await readJson<ProjectSummary[]>("projects.json");
    const summary = projects?.find((project) => project.id === id);

    if (!summary?.detailPath) return null;

    const project = await readJson<ProjectDetail>(summary.detailPath);
    return project?.id === id ? project : null;
}

export async function generateStaticParams() {
    const projects = await readJson<ProjectSummary[]>("projects.json");

    return (projects ?? [])
        .filter((project) => project.detailPath)
        .map((project) => ({ id: project.id }));
}

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { id } = await params;
    const project = await getProject(id);

    if (!project) return { title: "Project not found | Sephsuu" };

    return {
        title: `${project.title} | Sephsuu`,
        description: project.description,
    };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { id } = await params;
    const project = await getProject(id);

    if (!project) notFound();

    // Only projects with a case study are navigable; "next" wraps around to the first.
    const caseStudies = ((await readJson<ProjectSummary[]>("projects.json")) ?? []).filter((item) => item.detailPath);
    const position = caseStudies.findIndex((item) => item.id === project.id);
    const next = caseStudies.length > 1 ? caseStudies[(position + 1) % caseStudies.length] : undefined;

    const facts = [
        { label: "Role", value: project.role },
        { label: "Type", value: project.projectType },
        { label: "Team", value: project.contributors.length > 1 ? `${project.contributors.length} developers` : "Solo project" },
        { label: "Modules", value: `${project.modules.length} core ${project.modules.length === 1 ? "module" : "modules"}` },
    ];

    return (
        <ProjectMotion id="project-top" className="bg-background text-foreground overflow-hidden">
            {project.isMockData && <MockDataNotice key={project.id} />}
            <ScrollToTopButton />

            <nav aria-label="Project navigation" className="mx-auto flex max-w-360 items-center justify-between gap-4 px-5 py-6 sm:px-10 lg:px-24">
                <Link
                    href="/#experiences"
                    className="group border-border hover:bg-muted focus-visible:ring-ring/50 inline-flex items-center gap-2 rounded-full border px-4.5 py-2.5 text-sm font-medium outline-none focus-visible:ring-[3px]"
                >
                    <ArrowLeft aria-hidden="true" className="size-4 transition-[translate] group-hover:-translate-x-0.5" />
                    All projects
                </Link>
                {position >= 0 && (
                    <p className="text-muted-foreground text-[0.8125rem] tabular-nums">
                        Case study {position + 1} of {caseStudies.length}
                    </p>
                )}
            </nav>

            <header className="mx-auto grid max-w-360 items-center gap-14 px-5 pt-6 pb-16 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,38.75rem)] lg:gap-16 lg:px-24 lg:pt-10 lg:pb-18">
                <div className="flex flex-col gap-6">
                    <p data-anim="intro" className="text-primary text-[0.8125rem] font-medium tracking-[0.15em] uppercase">{project.projectType}</p>
                    <h1 data-anim="intro" className="text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.05] font-semibold tracking-tight text-balance">{project.title}</h1>
                    <p data-anim="intro" className="text-muted-foreground max-w-2xl text-lg leading-relaxed sm:text-xl">{project.subtitle}</p>
                    <ul role="list" aria-label="Technologies used" className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                            <li key={technology} data-anim="chip" className="bg-muted rounded-full px-3 py-1.5 text-[0.8125rem] font-medium">
                                {technology}
                            </li>
                        ))}
                    </ul>
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-anim="intro"
                            className="group bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-2 inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
                        >
                            View live app
                            <ArrowUpRight aria-hidden="true" className="size-4 transition-[translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            <span className="sr-only">(opens in a new tab)</span>
                        </a>
                    )}
                </div>

                {project.images[0] && (
                    <figure data-anim="photo" className="-rotate-2 bg-[#fffdf8] p-3 pb-4 shadow-[0_24px_48px_-12px_color-mix(in_oklab,var(--primary)_25%,transparent)]">
                        <div className={cn("bg-muted relative overflow-hidden", project.projectType === "Mobile Application" ? "mx-auto aspect-[9/20] w-1/2 max-w-64" : "aspect-[600/354]")}>
                            <Image
                                src={`/images/projects/${project.images[0]}`}
                                alt={`${project.title} screenshot`}
                                fill
                                preload
                                sizes="(min-width: 1024px) 620px, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <figcaption aria-hidden="true" className={`${instrumentSerif.className} text-primary/70 mt-2.5 truncate text-xl`}>
                            {project.title.split(":")[0]}
                        </figcaption>
                    </figure>
                )}
            </header>

            <div className="mx-auto max-w-360 px-5 sm:px-10 lg:px-24">
                <dl data-anim="facts" className="border-border grid grid-cols-2 border-y md:grid-cols-4">
                    {facts.map((fact, index) => (
                        <div
                            key={fact.label}
                            data-anim="fact"
                            className={`flex flex-col-reverse gap-1.5 py-6 ${index % 2 ? "border-border border-l pl-5 md:pl-7" : "pr-5 md:pr-7"} ${index === 2 ? "md:border-border md:border-l md:pl-7" : ""}`}
                        >
                            <dd className="text-[1.0625rem] font-semibold">{fact.value}</dd>
                            <dt className="text-muted-foreground text-xs tracking-[0.1em] uppercase">{fact.label}</dt>
                        </div>
                    ))}
                </dl>
            </div>

            <section aria-label="Overview" data-anim="overview" className="mx-auto grid max-w-360 gap-12 px-5 py-20 sm:px-10 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_23.75rem] lg:gap-16 lg:px-24">
                <div data-anim="story" className="flex flex-col gap-3.5">
                    <h2 className="text-2xl font-semibold">The challenge</h2>
                    <p className="text-muted-foreground text-[1.0625rem] leading-relaxed">{project.overview.challenge}</p>
                </div>
                <div data-anim="story" className="flex flex-col gap-3.5">
                    <h2 className="text-2xl font-semibold">The solution</h2>
                    <p className="text-muted-foreground text-[1.0625rem] leading-relaxed">{project.overview.solution}</p>
                </div>
                {project.highlights.length > 0 && (
                    <div data-anim="highlights" className="bg-muted flex flex-col gap-3.5 rounded-[1.25rem] p-7">
                        <h2 className="text-[0.9375rem] font-semibold">Highlights</h2>
                        <ul className="flex flex-col gap-3.5">
                            {project.highlights.map((highlight) => (
                                <li key={highlight} className="flex gap-2.5 text-sm leading-snug">
                                    <Check data-anim="check" aria-hidden="true" className="text-primary mt-px size-4 shrink-0" />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>

            {project.modules.length > 0 && (
                <section aria-labelledby="modules-title" data-anim="modules" className="bg-muted px-5 py-20 sm:px-10 md:py-24 lg:px-24">
                    <div className="mx-auto flex max-w-312 flex-col gap-10">
                        <h2 id="modules-title" data-anim="modules-title" className="text-[clamp(2rem,3.5vw,2.5rem)] font-semibold tracking-tight">
                            Modules and workflows
                        </h2>
                        <div data-anim="modules-body">
                            <ProjectModules modules={project.modules} portrait={project.projectType === "Mobile Application"} />
                        </div>
                    </div>
                </section>
            )}

            {next && (
                <Link
                    href={`/projects/${next.id}`}
                    data-anim="next"
                    className="group bg-primary text-primary-foreground focus-visible:ring-ring flex items-center justify-between gap-6 px-5 py-14 outline-none focus-visible:ring-[3px] focus-visible:ring-inset sm:px-10 lg:px-24"
                >
                    <span data-anim="next-text" className="flex flex-col gap-2">
                        <span className="text-accent text-[0.8125rem] font-medium tracking-[0.15em] uppercase">Next project</span>
                        <span className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight font-semibold tracking-tight">{next.title.split(":")[0]}</span>
                    </span>
                    <span data-anim="next-arrow" aria-hidden="true" className="bg-primary-foreground text-primary grid size-16 shrink-0 place-items-center rounded-full transition-[translate] group-hover:translate-x-1 sm:size-18">
                        <ArrowRight className="size-6.5" />
                    </span>
                </Link>
            )}
        </ProjectMotion>
    );
}
