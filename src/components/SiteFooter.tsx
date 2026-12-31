import type { SocialLink } from "@/lib/data";

const platformNames: Record<string, string> = {
    github: "GitHub",
    linkedin: "LinkedIn",
    facebook: "Facebook",
};

export function SiteFooter({
    name,
    socialLinks,
    year,
}: {
    name: string;
    socialLinks: SocialLink[];
    year: number;
}) {
    return (
        <footer className="on-ink relative isolate overflow-hidden border-t-[3px] border-blue bg-blue text-paper dark:bg-deep dark:text-ink">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <div className="halftone-paper absolute inset-0 opacity-[0.11]" />
                <div className="press-grain absolute inset-0 opacity-[0.4] mix-blend-overlay" />
            </div>
            <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-end md:justify-between xl:px-[64px]">
                <div>
                    <p className="font-display text-[32px] uppercase leading-none tracking-[0.01em]">
                        Minh Hoang
                    </p>
                    <p className="mt-2.5 font-mono text-[10px] font-bold uppercase leading-none tracking-[0.07em]">
                        Full-stack Developer · District 7, HCMC
                    </p>
                </div>

                <div className="font-mono text-[10px] font-bold uppercase leading-[1.7] tracking-[0.05em] md:text-right">
                    <div className="flex flex-wrap gap-x-4 gap-y-2 md:justify-end">
                        {socialLinks.map((link) => (
                            <a
                                key={link.platform}
                                href={link.url}
                                target={
                                    link.url.startsWith("http")
                                        ? "_blank"
                                        : undefined
                                }
                                rel={
                                    link.url.startsWith("http")
                                        ? "noopener noreferrer"
                                        : undefined
                                }
                                className="underline decoration-2 underline-offset-4 hover:decoration-sun"
                            >
                                {platformNames[link.platform] ?? link.title}
                            </a>
                        ))}
                    </div>
                    <p className="mt-3">
                        Set in Anton, Archivo &amp; Courier Prime.
                        <br />
                        Two inks on warm paper · © {year} {name}
                    </p>
                </div>
            </div>
        </footer>
    );
}
