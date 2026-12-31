import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import type { WorkCopy } from "@/lib/work-types";
import { CoverPlate } from "@/components/CoverPlate";

type WorkStageProps = {
    project: Project;
    copy: WorkCopy;
};

export function WorkStage({ project, copy }: WorkStageProps) {
    return (
        <div className="relative flex flex-1 flex-col overflow-x-clip px-5 pb-6 sm:px-8 xl:px-[30px] xl:pb-28">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
            >
                <div className="absolute right-[-48px] top-[8px] h-[168px] w-[168px] rounded-full bg-sun sm:right-[-55px] sm:top-[10px] sm:h-[230px] sm:w-[230px] xl:right-[-70px] xl:top-[8px] xl:h-[340px] xl:w-[340px]" />
                <div className="decor-slab absolute left-[38%] top-[120px] hidden h-[250px] w-[360px] rotate-[-9deg] bg-pink lg:block" />
            </div>

            <div className="relative z-10 grid flex-1 content-start gap-6 xl:grid-cols-[minmax(0,1fr)_216px] xl:gap-x-6 xl:gap-y-0">
                <div className="paper-rise rise-2 min-w-0">
                    <CoverPlate project={project} copy={copy} />
                </div>

                <div className="paper-rise rise-3 flex min-w-0 flex-col gap-2.5 xl:mt-8">
                    <article className="print-surface border-[2.5px] border-blue bg-sun p-3 text-ink shadow-[4px_4px_0_var(--color-pink)]">
                        <p className="font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.12em]">
                            What it does
                        </p>
                        <h2 className="mt-2 font-display text-[25px] uppercase leading-[0.96] text-blue">
                            {copy.whatTitle}
                        </h2>
                        <p className="mt-1.5 text-[12.5px] font-medium leading-[1.35]">
                            {copy.whatBody}
                        </p>
                    </article>

                    <article className="print-surface relative isolate overflow-hidden border-[2.5px] border-blue bg-pink p-3 text-ink shadow-[4px_4px_0_var(--color-blue)]">
                        <div
                            aria-hidden="true"
                            className="halftone-ink pointer-events-none absolute inset-0 -z-10 opacity-[0.18] mix-blend-multiply"
                        />
                        <div
                            aria-hidden="true"
                            className="press-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.5] mix-blend-overlay"
                        />
                        <p className="font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.12em]">
                            Proof
                        </p>
                        <p className="mt-2 font-display text-[23px] uppercase leading-[1.02]">
                            {copy.proof[0]}
                            <br />
                            {copy.proof[1]}
                        </p>
                    </article>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-0.5 py-0.5">
                        {project.liveUrl ? (
                            <>
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={copy.liveNote}
                                    className="group inline-flex items-center gap-1.5 border-b-[3px] border-blue pb-0.5 font-display text-[21px] uppercase leading-none text-blue transition-colors hover:border-berry hover:text-berry"
                                >
                                    Open live app
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-[19px] w-[19px] text-berry transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        strokeWidth={2.75}
                                    />
                                </a>
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-blue underline decoration-2 hover:text-berry"
                                >
                                    Source
                                </a>
                            </>
                        ) : (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-1.5 border-b-[3px] border-blue pb-0.5 font-display text-[21px] uppercase leading-none text-blue transition-colors hover:border-berry hover:text-berry"
                            >
                                View source
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-[19px] w-[19px] text-berry transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    strokeWidth={2.75}
                                />
                            </a>
                        )}
                    </div>

                    {copy.liveNote && (
                        <p className="-mt-1 px-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.03em] text-berry">
                            {copy.liveNote}
                        </p>
                    )}

                    <article className="border-[2.5px] border-blue bg-paper-bright p-3 text-ink shadow-[4px_4px_0_var(--color-pink)]">
                        <p className="font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.12em] text-berry">
                            Stack
                        </p>
                        <p className="mt-1.5 text-[11.5px] font-semibold leading-[1.45]">
                            {project.techStack.join(" · ")}
                        </p>
                    </article>
                </div>
            </div>
        </div>
    );
}
