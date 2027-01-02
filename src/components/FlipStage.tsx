import type { ReactNode } from "react";

type FlipStageProps = {
    flipped: boolean;
    front: ReactNode;
    back: ReactNode;
    /** Applied to the back face; the target of the trigger's aria-controls. */
    id: string;
};

/**
 * Two-sided flip sheet. Fills its parent's flex column: the active face sits
 * in normal flow so the stage height always matches the visible face; the
 * inactive face is absolutely positioned, inert, and aria-hidden. The CSS
 * contract (stage-scene / stage-card / stage-face) lives in globals.css and
 * is referenced only here.
 */
export function FlipStage({ flipped, front, back, id }: FlipStageProps) {
    return (
        <div className="stage-scene relative flex flex-1 flex-col">
            <div
                className={`stage-card relative flex flex-1 flex-col ${
                    flipped ? "is-flipped" : ""
                }`}
            >
                <div
                    className={`stage-face stage-face-front flex flex-col ${
                        flipped
                            ? "pointer-events-none absolute inset-x-0 top-0"
                            : "relative flex-1"
                    }`}
                    aria-hidden={flipped}
                    inert={flipped}
                >
                    {front}
                </div>

                <div
                    id={id}
                    className={`stage-face stage-face-back flex flex-col ${
                        flipped
                            ? "relative flex-1"
                            : "pointer-events-none absolute inset-x-0 top-0"
                    }`}
                    aria-hidden={!flipped}
                    inert={!flipped}
                >
                    {back}
                </div>
            </div>
        </div>
    );
}