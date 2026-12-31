import type { SkillCategory } from "@/lib/data";

export function SkillsSection({
    skillCategories,
}: {
    skillCategories: SkillCategory[];
}) {
    const totalSkills = skillCategories.reduce(
        (sum, category) => sum + category.skills.length,
        0,
    );

    return (
        <section
            id="skills"
            aria-labelledby="skills-title"
            className="relative overflow-x-clip border-t-[3px] border-blue bg-paper"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
            >
                <div className="absolute right-[-120px] top-[20px] hidden h-[310px] w-[310px] rounded-full bg-sun lg:block" />
                <div className="decor-slab absolute bottom-[22px] left-[17%] hidden h-[66px] w-[160px] rotate-[-6deg] bg-pink xl:block" />
            </div>

            <div className="relative mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 xl:px-0 xl:py-16">
                <div className="xl:grid xl:grid-cols-[206px_minmax(0,1fr)_288px]">
                    <div
                        aria-hidden="true"
                        className="hidden justify-end pr-5 pt-1 xl:flex"
                    >
                        <p className="rotate-180 font-display text-[34px] uppercase leading-none tracking-[0.08em] text-berry [writing-mode:vertical-rl]">
                            Skills
                        </p>
                    </div>

                    <div className="min-w-0 xl:px-[30px]">
                        <h2
                            id="skills-title"
                            className="relative z-10 max-w-[15ch] font-display text-[clamp(2.6rem,4.8vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.005em] text-blue dark:text-[#dce6ff]"
                            style={{
                                textShadow:
                                    "3px 3px 0 var(--display-shadow-pink)",
                            }}
                        >
                            Tools I reach for
                        </h2>
                        <p className="relative z-10 mt-4 max-w-[58ch] text-[16.5px] font-medium leading-[1.6] text-ink sm:text-[17.5px]">
                            Six groups, no star ratings. Just the languages,
                            frameworks, and hardware I work with.
                        </p>

                        <div className="relative z-10 mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                            {skillCategories.map((category) => (
                                <div key={category._id} className="min-w-0">
                                    <div className="flex items-baseline justify-between gap-2 border-b-[2.5px] border-blue pb-1.5">
                                        <h3 className="font-display text-[25px] uppercase leading-none tracking-[0.01em] text-blue">
                                            {category.name}
                                        </h3>
                                        <span className="shrink-0 font-mono text-[9.5px] font-bold uppercase leading-none tracking-[0.06em] text-berry tabular-nums">
                                            {category.skills.length} items
                                        </span>
                                    </div>
                                    <ul className="mt-3 text-[15px] font-semibold leading-[1.6] text-ink">
                                        {category.skills.map((skill, index) => (
                                            <li
                                                key={skill.name}
                                                className="inline"
                                            >
                                                {skill.name}
                                                {index <
                                                    category.skills.length -
                                                        1 && (
                                                    <span
                                                        aria-hidden="true"
                                                        className="font-mono font-bold text-berry"
                                                    >
                                                        {" "}
                                                        ·
                                                    </span>
                                                )}{" "}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div
                        aria-hidden="true"
                        className="hidden flex-col pl-5 pt-1 font-mono text-[10px] font-bold uppercase leading-[1.8] tracking-[0.04em] text-blue xl:flex"
                    >
                        <span className="tabular-nums">
                            {skillCategories.length} groups
                        </span>
                        <span className="tabular-nums">{totalSkills} tools</span>
                        <span>No progress bars</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
