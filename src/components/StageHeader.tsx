import type { RefObject } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/lib/data";
import type { WorkCopy } from "@/lib/work-types";

type StageHeaderProps = {
    project: Project;
    copy: WorkCopy;
    notesOpen: boolean;
    onOpenNotes: () => void;
    onCloseNotes: () => void;
    actionButtonRef: RefObject<HTMLButtonElement | null>;
    /** Must match the id of the flip stage's back face. */
    controlsId: string;
};

export function StageHeader({
    project,
    copy,
    notesOpen,
    onOpenNotes,
    onCloseNotes,
    actionButtonRef,
    controlsId,
}: StageHeaderProps) {
    const length = copy.shortName.length;
    const titleSize =
        length <= 7
            ? "text-[clamp(5rem,9.4vw,8.5rem)]"
            : length <= 11
              ? "text-[clamp(3.9rem,6.6vw,6.2rem)]"
              : "text-[clamp(3rem,5.2vw,4.9rem)]";

    return (
        <div className="relative z-10 px-5 pb-6 pt-5 sm:px-8 sm:pb-7 sm:pt-6 xl:px-7.5 xl:py-8">
            <h1
                className={`paper-rise rise-1 font-display uppercase leading-[0.82] tracking-[-0.015em] text-blue dark:text-[#dce6ff] ${titleSize}`}
                style={{
                    textShadow: "0.05em 0.04em 0 var(--display-shadow-pink)",
                }}
            >
                <span key={project._id} className="ink-swap block">
                    {copy.shortName}
                </span>
            </h1>

            <div className="mt-1.5 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
                <p
                    key={`sub-${project._id}`}
                    className="ink-swap relative z-10 min-w-0 font-display text-[clamp(1.9rem,3.4vw,3rem)] uppercase leading-[0.95] tracking-[0.005em] text-berry"
                    style={{
                        textShadow: "3px 2px 0 var(--display-shadow-blue)",
                    }}
                >
                    {copy.subline}
                </p>
                <button
                    ref={actionButtonRef}
                    type="button"
                    onClick={notesOpen ? onCloseNotes : onOpenNotes}
                    aria-expanded={notesOpen}
                    aria-controls={controlsId}
                    className="group inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 border-[2.5px] border-blue bg-blue px-4 py-2.5 font-display text-[20px] uppercase leading-none tracking-[0.02em] text-paper shadow-[4px_4px_0_var(--color-pink)] transition-colors hover:bg-ink sm:min-w-47 sm:w-auto"
                >
                    {notesOpen ? (
                        <>
                            <ArrowLeft
                                aria-hidden="true"
                                className="size-5 transition-transform duration-200 group-hover:-translate-x-1"
                                strokeWidth={2.75}
                            />
                            Back
                        </>
                    ) : (
                        <>
                            Read the notes
                            <ArrowRight
                                aria-hidden="true"
                                className="size-5 transition-transform duration-200 group-hover:translate-x-1"
                                strokeWidth={2.75}
                            />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
