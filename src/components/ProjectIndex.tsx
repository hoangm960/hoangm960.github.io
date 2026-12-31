import { ArrowDown, ArrowUp } from "lucide-react";
import type { Project } from "@/lib/data";
import {
    domainMeta,
    getProjectDomain,
    workCopy,
    type DomainFilter,
} from "@/lib/work";

type ProjectIndexProps = {
    projects: Project[];
    filteredProjects: Project[];
    domain: DomainFilter;
    selectedProjectId: string;
    onDomainChange: (domain: DomainFilter) => void;
    onSelectProject: (id: string) => void;
};

const filterOrder: DomainFilter[] = ["all", "web", "ai", "systems"];

export function ProjectIndex({
    projects,
    filteredProjects,
    domain,
    selectedProjectId,
    onDomainChange,
    onSelectProject,
}: ProjectIndexProps) {
    const selected = projects.find((p) => p._id === selectedProjectId);
    const selectedIndex = projects.findIndex((p) => p._id === selectedProjectId);
    const selectedCopy = selected ? workCopy[selected._id] : null;

    return (
        <aside
            id="index"
            aria-label="Project index"
            className="flex flex-col border-t-[3px] border-blue bg-paper px-5 pb-5 pt-6 sm:px-8 xl:sticky xl:top-0 xl:h-screen xl:overflow-y-auto xl:border-l-[3px] xl:border-t-0 xl:px-[22px] xl:pb-[18px] xl:pt-[26px]"
        >
            <h2 className="font-display text-[46px] uppercase leading-[0.9] tracking-[0.01em] text-pink">
                The Work
            </h2>

            <div
                role="group"
                aria-label="Filter projects by domain"
                className="mt-3 flex flex-wrap gap-1.5"
            >
                {filterOrder.map((key) => {
                    const active = domain === key;
                    const count =
                        key === "all"
                            ? projects.length
                            : projects.filter(
                                  (p) => getProjectDomain(p) === key,
                              ).length;
                    const label =
                        key === "all" ? `All ${count}` : domainMeta[key].short;

                    return (
                        <button
                            key={key}
                            type="button"
                            aria-pressed={active}
                            aria-label={`${domainMeta[key].long} — ${count} projects`}
                            onClick={() => onDomainChange(key)}
                            className={`border-[1.6px] border-blue px-2 py-1 font-mono text-[10px] font-bold uppercase leading-none tracking-[0.02em] transition-colors ${
                                active
                                    ? "bg-blue text-paper"
                                    : "text-blue hover:bg-wash/70"
                            }`}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>

            {filteredProjects.length === 0 ? (
                <p className="mt-6 border-y-2 border-blue py-4 font-sans text-sm font-medium text-ink">
                    No projects in this domain yet. Pick another filter.
                </p>
            ) : (
                <ul className="mt-3 flex flex-col">
                    {filteredProjects.map((project) => {
                        const isSelected = project._id === selectedProjectId;
                        const number = projects.findIndex(
                            (p) => p._id === project._id,
                        );
                        const copy = workCopy[project._id];

                        return (
                            <li key={project._id} className="border-b-[1.5px] border-blue">
                                <button
                                    type="button"
                                    data-project-row
                                    data-project-id={project._id}
                                    aria-current={
                                        isSelected ? "true" : undefined
                                    }
                                    onClick={() => onSelectProject(project._id)}
                                    className={`-mx-2 flex w-[calc(100%+16px)] items-baseline gap-2.5 px-2 py-[7px] text-left font-display text-[17px] uppercase leading-none tracking-[0.015em] transition-colors ${
                                        isSelected
                                            ? "print-surface border-b-[1.5px] border-pink bg-sun text-ink"
                                            : "text-blue hover:bg-wash/60"
                                    }`}
                                >
                                    <span className="w-[22px] shrink-0 font-mono text-[10px] font-bold tabular-nums text-berry">
                                        {String(number + 1).padStart(2, "0")}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        {copy.shortName}
                                        <span className="sr-only">
                                            {" "}
                                            — {domainMeta[getProjectDomain(project)].long}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}

            <div className="mt-5 flex items-center justify-between gap-2 border-t-2 border-pink pt-2.5 font-mono text-[10px] font-bold uppercase leading-none tracking-[0.04em] text-blue xl:mt-auto">
                <span className="min-w-0 truncate tabular-nums">
                    {selectedCopy ? selectedCopy.shortName : "No selection"}{" "}
                    {selectedIndex >= 0
                        ? `${String(selectedIndex + 1).padStart(2, "0")} / ${projects.length}`
                        : `0 / ${projects.length}`}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-berry">
                    <ArrowUp aria-hidden="true" className="h-3 w-3" strokeWidth={2.75} />
                    <ArrowDown aria-hidden="true" className="h-3 w-3" strokeWidth={2.75} />
                    <span className="sr-only">Use up and down arrow keys to browse projects</span>
                    <span aria-hidden="true">Browse</span>
                </span>
            </div>

            <a
                href="#skills"
                className="mt-2 inline-flex items-center justify-between border-b-[1.5px] border-blue pb-1 font-mono text-[10px] font-bold uppercase leading-none tracking-[0.05em] text-blue hover:border-berry hover:text-berry"
            >
                Scroll for skills
                <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.75} />
            </a>
        </aside>
    );
}
