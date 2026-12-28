import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import {
    domainMeta,
    formatPeriod,
    getProjectDomain,
    type WorkCopy,
} from "@/lib/work";

type ProjectNotesProps = {
    project: Project;
    copy: WorkCopy;
    index: number;
    total: number;
};

export function ProjectNotes({
    project,
    copy,
    index,
    total,
}: ProjectNotesProps) {
    const period = formatPeriod(project.startDate, project.endDate);
    const domain = domainMeta[getProjectDomain(project)];

    return (
        <section
            id="notes"
            aria-labelledby="notes-title"
            className="relative border-t-[3px] border-blue bg-paper"
        >
            <div className="relative mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 xl:px-0 xl:py-16">
                <div className="xl:grid xl:grid-cols-[206px_minmax(0,1fr)_288px]">
                    <div
                        aria-hidden="true"
                        className="hidden justify-end pr-5 pt-1 xl:flex"
                    >
                        <p className="rotate-180 font-display text-[34px] uppercase leading-none tracking-[0.08em] text-berry [writing-mode:vertical-rl]">
                            Notes
                        </p>
                    </div>

                    <div className="min-w-0 xl:px-[30px]">
                        <div
                            key={project._id}
                            className="ink-swap"
                        >
                            <h2
                                id="notes-title"
                                className="max-w-[18ch] font-display text-[clamp(2.6rem,4.8vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.005em] text-blue"
                            >
                                {project.name}
                            </h2>
                            <p className="mt-2.5 font-display text-[clamp(1.2rem,2vw,1.65rem)] uppercase leading-none tracking-[0.015em] text-berry">
                                {copy.subline}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold uppercase leading-none tracking-[0.05em]">
                                <span className="border-[1.8px] border-blue bg-paper-bright px-2.5 py-1.5 text-blue tabular-nums">
                                    {period}
                                </span>
                                <span className="border-[1.8px] border-blue bg-blue px-2.5 py-1.5 text-paper">
                                    {domain.long}
                                </span>
                                {copy.award && (
                                    <span className="border-[1.8px] border-blue bg-pink px-2.5 py-1.5 text-ink">
                                        {copy.award}
                                    </span>
                                )}
                            </div>

                            <p className="mt-5 max-w-[65ch] text-[17px] font-medium leading-[1.6] text-ink sm:text-[18px]">
                                {copy.notesLead}
                            </p>

                            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_250px]">
                                <div className="min-w-0">
                                    <h3 className="border-b-2 border-blue pb-1.5 font-mono text-[11px] font-bold uppercase leading-none tracking-[0.12em] text-blue">
                                        How it was built
                                    </h3>
                                    <dl className="divide-y-[1.5px] divide-blue/30">
                                        {copy.bullets.map((bullet) => (
                                            <div
                                                key={bullet.label}
                                                className="grid gap-1 py-3.5 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-4"
                                            >
                                                <dt className="font-display text-[17px] uppercase leading-[1.1] tracking-[0.01em] text-berry">
                                                    {bullet.label}
                                                </dt>
                                                <dd className="text-[15.5px] leading-[1.55] text-ink">
                                                    {bullet.text}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>

                                <aside className="self-start border-[2.5px] border-blue bg-sun p-4 text-ink shadow-[5px_5px_0_#ff3ea5]">
                                    <h3 className="font-display text-[27px] uppercase leading-none text-blue">
                                        Fact sheet
                                    </h3>
                                    <dl className="mt-3.5 space-y-3 text-[13.5px] leading-[1.45]">
                                        <div>
                                            <dt className="font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.1em]">
                                                Period
                                            </dt>
                                            <dd className="mt-1 font-semibold tabular-nums">
                                                {period}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.1em]">
                                                Domain
                                            </dt>
                                            <dd className="mt-1 font-semibold">
                                                {domain.long}
                                            </dd>
                                        </div>
                                        {copy.award && (
                                            <div>
                                                <dt className="font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.1em]">
                                                    Award
                                                </dt>
                                                <dd className="mt-1 font-semibold">
                                                    {copy.award}
                                                </dd>
                                            </div>
                                        )}
                                        <div>
                                            <dt className="font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.1em]">
                                                Stack
                                            </dt>
                                            <dd className="mt-1 font-semibold">
                                                {project.techStack.join(" · ")}
                                            </dd>
                                        </div>
                                    </dl>

                                    <div className="mt-4 flex flex-col gap-2.5 border-t-2 border-blue pt-3">
                                        {project.liveUrl && (
                                            <div>
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 font-display text-[19px] uppercase leading-none text-ink underline decoration-[2.5px] decoration-blue underline-offset-[4px] hover:text-berry hover:decoration-berry"
                                                >
                                                    Open live app
                                                    <ArrowUpRight
                                                        aria-hidden="true"
                                                        className="h-[17px] w-[17px]"
                                                        strokeWidth={2.75}
                                                    />
                                                </a>
                                                {copy.liveNote && (
                                                    <p className="mt-1.5 font-mono text-[10px] font-bold leading-[1.4] text-ink">
                                                        {copy.liveNote}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 font-display text-[19px] uppercase leading-none text-ink underline decoration-[2.5px] decoration-blue underline-offset-[4px] hover:text-berry hover:decoration-berry"
                                        >
                                            View source
                                            <ArrowUpRight
                                                aria-hidden="true"
                                                className="h-[17px] w-[17px]"
                                                strokeWidth={2.75}
                                            />
                                        </a>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </div>

                    <div
                        aria-hidden="true"
                        className="hidden flex-col pl-5 pt-1 font-mono text-[10px] font-bold uppercase leading-[1.8] tracking-[0.04em] text-blue xl:flex"
                    >
                        <span className="tabular-nums">
                            Plate {String(index + 1).padStart(2, "0")} /{" "}
                            {total}
                        </span>
                        <span>Drawn from the project record</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
