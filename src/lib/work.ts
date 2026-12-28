import type { Project } from "@/lib/data";
import type { Domain, DomainFilter, WorkCopy } from "@/lib/work-types";
import { workA } from "@/lib/work-a";
import { workB } from "@/lib/work-b";
import { workC } from "@/lib/work-c";

export type { Domain, DomainFilter, PlateSpec, WorkCopy } from "@/lib/work-types";

export const workCopy: Record<string, WorkCopy> = {
    ...workA,
    ...workB,
    ...workC,
};

export function getProjectDomain(project: Project): Domain {
    const stack = project.techStack.join(" ").toLowerCase();
    const desc = project.description.toLowerCase();
    if (
        stack.includes("esp32") ||
        stack.includes("freertos") ||
        stack.includes("c++") ||
        stack.includes("posix") ||
        stack.includes("antlr4") ||
        stack.includes("arduino")
    ) {
        return "systems";
    }
    if (
        stack.includes("langgraph") ||
        stack.includes("gemini") ||
        stack.includes("mediapipe") ||
        stack.includes("scipy") ||
        desc.includes("agent")
    ) {
        return "ai";
    }
    return "web";
}

export const domainMeta: Record<
    DomainFilter,
    { short: string; long: string }
> = {
    all: { short: "ALL 12", long: "All projects" },
    web: { short: "WEB", long: "Web & full-stack" },
    ai: { short: "AI / DSP", long: "AI & DSP" },
    systems: { short: "SYSTEMS", long: "Embedded & systems" },
};

export function formatPeriod(start: string, end?: string) {
    const fmt = (value: string) => {
        if (!value || value === "present") return "Present";
        const [year, month] = value.split("-");
        const months = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
        ];
        return `${months[parseInt(month, 10) - 1] || month} ${year}`;
    };
    return `${fmt(start)} — ${fmt(end || "present")}`;
}
