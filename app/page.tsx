import type { Metadata } from "next";

import { Navbar } from "@/components/custom/Navbar";
import { ContactSection } from "@/features/ContactSection";
import { EducationSection } from "@/features/EducationSection";
import { ExperienceSection } from "@/features/ExperienceSection";
import { HeroSection } from "@/features/HeroSection";
import { SkillsSection } from "@/features/SkillsSection";

// Re-render the static page daily so date-based figures (e.g. months of experience) stay current.
export const revalidate = 86400;

// Canonical lives here, not in the root layout, so sub-pages don't inherit "/" as theirs.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
    return (
        <>
            <Navbar />
            <main className="overflow-hidden">
                <HeroSection />
                <EducationSection />
                <SkillsSection />
                <ExperienceSection />
                <ContactSection />
            </main>
        </>
    );
}
