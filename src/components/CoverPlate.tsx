import Image from "next/image";
import type { Project } from "@/lib/data";
import type { WorkCopy } from "@/lib/work-types";
import {
    EmailDiagram,
    SnuggleDiagram,
} from "@/components/EmailSnuggleDiagrams";
import {
    OnionDiagram,
    UnmixerDiagram,
} from "@/components/OnionUnmixerDiagrams";

function Diagram({ name }: { name: "email" | "snuggle" | "onion" | "unmixer" }) {
    switch (name) {
        case "email":
            return <EmailDiagram />;
        case "snuggle":
            return <SnuggleDiagram />;
        case "onion":
            return <OnionDiagram />;
        case "unmixer":
            return <UnmixerDiagram />;
    }
}

export function CoverPlate({
    project,
    copy,
}: {
    project: Project;
    copy: WorkCopy;
}) {
    const { plate } = copy;

    return (
        <figure
            key={project._id}
            className="plate-fresh relative mx-auto w-full max-w-[600px] rotate-[-1.2deg] xl:mx-0"
        >
            <div
                aria-hidden="true"
                className="plate-layer-pink absolute inset-0 border-[3px] border-blue bg-pink"
            />
            <div
                aria-hidden="true"
                className="plate-layer-blue absolute inset-0 bg-blue"
            />
            <div className="relative z-10 border-[3px] border-blue bg-paper-bright shadow-[0_10px_24px_rgba(17,22,77,0.16)]">
                <div className="flex h-[34px] items-center justify-between gap-3 border-b-2 border-blue px-3 font-mono text-[9px] font-bold uppercase leading-none tracking-[0.06em] sm:text-[10.5px]">
                    <span className="truncate text-blue">{plate.caption}</span>
                    <span className="shrink-0 text-berry">{plate.tag}</span>
                </div>
                <div
                    className={`relative aspect-[566/308] w-full overflow-hidden ${
                        plate.kind === "diagram"
                            ? "bg-paper-bright"
                            : plate.tone === "ink"
                              ? "bg-deep"
                              : "bg-paper-bright"
                    }`}
                >
                    {plate.kind === "image" ? (
                        <>
                            <Image
                                src={plate.src}
                                alt={plate.alt}
                                fill
                                priority={project._id === "proj-drawft"}
                                sizes="(max-width: 1279px) 92vw, 600px"
                                className={
                                    plate.fit === "contain"
                                        ? "object-contain p-2"
                                        : "object-cover"
                                }
                                style={{
                                    objectPosition: plate.position ?? "center",
                                }}
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0"
                            >
                                <div className="press-grain absolute inset-0 opacity-[0.46] mix-blend-overlay" />
                                <div className="halftone-blue absolute inset-0 opacity-[0.14]" />
                            </div>
                        </>
                    ) : (
                        <Diagram name={plate.name} />
                    )}
                </div>
            </div>
        </figure>
    );
}
