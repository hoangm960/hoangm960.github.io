"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type {
    PersonalInfo,
    Project,
    SkillCategory,
    SocialLink,
} from "@/lib/data";
import {
    getProjectDomain,
    workCopy,
    type DomainFilter,
} from "@/lib/work";
import { StageHeader } from "@/components/StageHeader";
import { WorkStage } from "@/components/WorkStage";
import { ProjectIndex } from "@/components/ProjectIndex";
import { ProjectNotes } from "@/components/ProjectNotes";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeToggle } from "@/components/ThemeToggle";

type PortfolioProps = {
    personalInfo: PersonalInfo;
    projects: Project[];
    skillCategories: SkillCategory[];
    socialLinks: SocialLink[];
};

const navLinkClass =
    "transition-colors hover:text-berry focus-visible:underline";

export function Portfolio({
    personalInfo,
    projects,
    skillCategories,
    socialLinks,
}: PortfolioProps) {
    const firstProjectId = projects[0]?._id ?? "";
    const [domain, setDomain] = useState<DomainFilter>("all");
    const [selectedId, setSelectedId] = useState(firstProjectId);
    const [notesOpen, setNotesOpen] = useState(false);
    const stageActionRef = useRef<HTMLButtonElement | null>(null);

    const filteredProjects = useMemo(
        () =>
            projects.filter(
                (project) =>
                    domain === "all" ||
                    getProjectDomain(project) === domain,
            ),
        [domain, projects],
    );

    const selectedProject =
        filteredProjects.find((project) => project._id === selectedId) ??
        filteredProjects[0] ??
        projects[0];
    const selectedProjectId = selectedProject?._id ?? "";

    const scrollWorkTop = useCallback(() => {
        if (!window.matchMedia("(max-width: 1279px)").matches) return;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        window.requestAnimationFrame(() => {
            document.getElementById("work")?.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "start",
            });
        });
    }, []);

    const focusStageAction = useCallback(() => {
        window.requestAnimationFrame(() => {
            stageActionRef.current?.focus({ preventScroll: true });
        });
    }, []);

    const handleOpenNotes = useCallback(() => {
        setNotesOpen(true);
        focusStageAction();
        scrollWorkTop();
    }, [focusStageAction, scrollWorkTop]);

    const handleCloseNotes = useCallback(() => {
        setNotesOpen(false);
        focusStageAction();
        scrollWorkTop();
    }, [focusStageAction, scrollWorkTop]);

    const handleDomainChange = useCallback(
        (nextDomain: DomainFilter) => {
            setDomain(nextDomain);
            const nextList = projects.filter(
                (project) =>
                    nextDomain === "all" ||
                    getProjectDomain(project) === nextDomain,
            );
            const nextId = nextList.some(
                (project) => project._id === selectedProjectId,
            )
                ? selectedProjectId
                : (nextList[0]?._id ?? selectedProjectId);
            setSelectedId(nextId);
            if (notesOpen && nextId !== selectedProjectId) {
                setNotesOpen(false);
                focusStageAction();
                scrollWorkTop();
            }
        },
        [
            focusStageAction,
            notesOpen,
            projects,
            scrollWorkTop,
            selectedProjectId,
        ],
    );

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement | null;
            if (
                target &&
                (target.tagName === "INPUT" ||
                    target.tagName === "TEXTAREA" ||
                    target.tagName === "SELECT" ||
                    target.isContentEditable)
            ) {
                return;
            }

            if (event.key === "Escape") {
                if (notesOpen) {
                    setNotesOpen(false);
                    focusStageAction();
                    scrollWorkTop();
                    return;
                }
                if (domain !== "all" || selectedId !== firstProjectId) {
                    setDomain("all");
                    setSelectedId(firstProjectId);
                }
                return;
            }

            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            if (filteredProjects.length === 0) return;

            event.preventDefault();
            const currentIndex = filteredProjects.findIndex(
                (project) => project._id === selectedId,
            );
            const direction = event.key === "ArrowDown" ? 1 : -1;
            const nextIndex =
                currentIndex === -1
                    ? 0
                    : (currentIndex +
                          direction +
                          filteredProjects.length) %
                      filteredProjects.length;
            const nextProject = filteredProjects[nextIndex];
            const active = document.activeElement as HTMLElement | null;
            const fromRow = Boolean(
                active?.hasAttribute("data-project-row"),
            );
            setSelectedId(nextProject._id);

            if (notesOpen && nextProject._id !== selectedProjectId) {
                setNotesOpen(false);
                if (!fromRow) focusStageAction();
                scrollWorkTop();
            }

            if (fromRow) {
                window.requestAnimationFrame(() => {
                    const row = document.querySelector<HTMLButtonElement>(
                        `[data-project-row][data-project-id="${nextProject._id}"]`,
                    );
                    row?.focus();
                });
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [
        domain,
        filteredProjects,
        firstProjectId,
        focusStageAction,
        notesOpen,
        scrollWorkTop,
        selectedId,
        selectedProjectId,
    ]);

    const handleSelectProject = useCallback(
        (id: string) => {
            setSelectedId(id);
            if (notesOpen && id !== selectedProjectId) {
                setNotesOpen(false);
                focusStageAction();
            }
            scrollWorkTop();
        },
        [focusStageAction, notesOpen, scrollWorkTop, selectedProjectId],
    );

    if (!selectedProject) return null;

    const selectedCopy = workCopy[selectedProject._id];
    const selectedIndex = projects.findIndex(
        (project) => project._id === selectedProject._id,
    );
    const github = socialLinks.find((link) => link.platform === "github");
    const linkedin = socialLinks.find((link) => link.platform === "linkedin");
    const year = new Date().getFullYear();

    return (
        <div className="on-paper min-h-screen">
            <a
                href="#work"
                className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:border-2 focus:border-blue focus:bg-paper focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:text-ink"
            >
                Skip to selected work
            </a>

            <p role="status" aria-live="polite" className="sr-only">
                Selected project: {selectedProject.name}.{" "}
                {selectedCopy.subline}.
            </p>

            <div className="mx-auto w-full max-w-[1600px] xl:grid xl:min-h-screen xl:grid-cols-[206px_minmax(0,1fr)_288px]">
                <header className="border-b-[3px] border-blue xl:hidden">
                    <div className="flex items-center justify-between gap-3 px-5 py-3 sm:px-8">
                        <a
                            href="#work"
                            aria-label="Minh Hoang — selected work"
                            className="font-display text-[27px] uppercase leading-[0.84] tracking-[-0.01em]"
                        >
                            <span className="block text-pink">Minh</span>
                            <span className="block text-blue">Hoang</span>
                        </a>
                        <nav
                            aria-label="Primary"
                            className="flex items-center gap-4 font-display text-[19px] uppercase leading-none tracking-[0.01em] text-blue sm:gap-6 sm:text-[21px]"
                        >
                            <a
                                href="#work"
                                className={`${navLinkClass} border-b-[2.5px] border-pink pb-0.5`}
                            >
                                Work
                            </a>
                            <a href="#skills" className={navLinkClass}>
                                Skills
                            </a>
                            <a href="#contact" className={navLinkClass}>
                                Contact
                            </a>
                        </nav>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t-2 border-blue px-5 py-1.5 font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.06em] text-blue sm:px-8">
                        <span className="min-w-0 truncate">
                            Full-stack Developer
                        </span>
                        <span className="flex shrink-0 items-center gap-3">
                            <span>District 7, HCMC</span>
                            <ThemeToggle compact />
                        </span>
                    </div>
                </header>

                <aside
                    aria-label="About and navigation"
                    className="hidden xl:sticky xl:top-0 xl:flex xl:h-screen xl:flex-col xl:border-r-[3px] xl:border-blue xl:px-[22px] xl:py-7"
                >
                    <a
                        href="#work"
                        aria-label="Minh Hoang — selected work"
                        className="self-start font-display text-[44px] uppercase leading-[0.86] tracking-[-0.015em]"
                    >
                        <span className="block text-pink">Minh</span>
                        <span className="block text-blue">Hoang</span>
                    </a>

                    <p className="mt-4 font-mono text-[10.5px] font-bold uppercase leading-[1.55] tracking-[0.08em] text-ink">
                        Full-stack Developer
                        <br />
                        {personalInfo.location}
                        <br />
                        Portfolio · {year}
                    </p>

                    <nav
                        aria-label="Primary"
                        className="mt-10 flex flex-col gap-3.5 font-display text-[23px] uppercase leading-none tracking-[0.02em] text-blue"
                    >
                        <a
                            href="#work"
                            className={`${navLinkClass} inline-flex w-fit items-center gap-1.5 border-b-[3px] border-pink pb-1`}
                        >
                            Work
                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-[19px] w-[19px] text-berry"
                                strokeWidth={2.5}
                            />
                        </a>
                        <a href="#skills" className={`${navLinkClass} w-fit`}>
                            Skills
                        </a>
                        <a href="#contact" className={`${navLinkClass} w-fit`}>
                            Contact
                        </a>
                    </nav>

                    <div className="mt-8 flex items-center justify-between gap-2">
                        <div aria-hidden="true" className="flex gap-2">
                            <span className="block h-3 w-3 rounded-full bg-pink" />
                            <span className="block h-3 w-3 rounded-full bg-blue" />
                            <span className="block h-3 w-3 rounded-full bg-sun" />
                        </div>
                        <ThemeToggle />
                    </div>
                    <p className="mt-2.5 font-mono text-[10px] font-bold uppercase leading-[1.65] tracking-[0.04em] text-blue">
                        One grey mouse
                        <br />
                        makes twelve projects
                        <br />
                        across web, AI &amp; hardware.
                    </p>

                    <div className="print-surface mt-auto -rotate-[1.4deg] border-[2.5px] border-blue bg-sun p-3 text-ink shadow-[4px_4px_0_var(--color-pink)]">
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-1.5 font-display text-[24px] uppercase leading-none text-ink hover:text-blue"
                        >
                            Say hello
                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-5 w-5 text-blue"
                                strokeWidth={2.5}
                            />
                        </a>
                        <a
                            href={`mailto:${personalInfo.email}`}
                            className="mt-2 block font-mono text-[9.5px] font-bold leading-[1.45] text-ink underline decoration-2 underline-offset-4 hover:decoration-berry"
                        >
                            {personalInfo.email}
                        </a>
                        <div className="mt-2 flex gap-3 font-mono text-[10px] font-bold uppercase leading-none">
                            {github && (
                                <a
                                    href={github.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline decoration-2 underline-offset-4 hover:decoration-berry"
                                >
                                    GitHub
                                </a>
                            )}
                            {linkedin && (
                                <a
                                    href={linkedin.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline decoration-2 underline-offset-4 hover:decoration-berry"
                                >
                                    LinkedIn
                                </a>
                            )}
                        </div>
                    </div>
                </aside>

                <section
                    id="work"
                    aria-label="Selected work"
                    className="relative min-w-0 overflow-clip xl:min-h-screen"
                >
                    <div className="relative flex flex-col xl:min-h-screen">
                        <StageHeader
                            project={selectedProject}
                            copy={selectedCopy}
                            notesOpen={notesOpen}
                            onOpenNotes={handleOpenNotes}
                            onCloseNotes={handleCloseNotes}
                            actionButtonRef={stageActionRef}
                        />

                        <div className="stage-scene relative flex flex-1 flex-col">
                            <div
                                className={`stage-card relative flex flex-1 flex-col ${
                                    notesOpen ? "is-flipped" : ""
                                }`}
                            >
                                <div
                                    className={`stage-face stage-face-front flex flex-col ${
                                        notesOpen
                                            ? "pointer-events-none absolute inset-x-0 top-0"
                                            : "relative flex-1"
                                    }`}
                                    aria-hidden={notesOpen}
                                    inert={notesOpen}
                                >
                                    <WorkStage
                                        project={selectedProject}
                                        copy={selectedCopy}
                                    />
                                </div>

                                <div
                                    className={`stage-face stage-face-back flex flex-col ${
                                        notesOpen
                                            ? "relative flex-1"
                                            : "pointer-events-none absolute inset-x-0 top-0"
                                    }`}
                                    aria-hidden={!notesOpen}
                                    inert={!notesOpen}
                                >
                                    <ProjectNotes
                                        project={selectedProject}
                                        copy={selectedCopy}
                                        index={selectedIndex}
                                        total={projects.length}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-20 mt-2 px-5 pb-6 sm:px-8 xl:absolute xl:inset-x-0 xl:bottom-0 xl:mt-0 xl:px-[30px] xl:pb-5">
                        <p className="paper-rise rise-4 max-w-[560px] border-b-[3px] border-pink pb-1.5 font-display text-[clamp(1.05rem,1.75vw,1.35rem)] uppercase leading-[1.18] text-blue">
                            {personalInfo.tagline}
                        </p>
                    </div>
                </section>

                <ProjectIndex
                    projects={projects}
                    filteredProjects={filteredProjects}
                    domain={domain}
                    selectedProjectId={selectedProject._id}
                    onDomainChange={handleDomainChange}
                    onSelectProject={handleSelectProject}
                />
            </div>

            <SkillsSection skillCategories={skillCategories} />

            <ContactSection
                personalInfo={personalInfo}
                socialLinks={socialLinks}
            />

            <SiteFooter
                name={personalInfo.name}
                socialLinks={socialLinks}
                year={year}
            />
        </div>
    );
}
