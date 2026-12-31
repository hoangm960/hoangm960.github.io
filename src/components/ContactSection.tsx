"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { siGithub } from "simple-icons";
import type { PersonalInfo, SocialLink } from "@/lib/data";

type CopyState = "idle" | "copied" | "error";

type LegacyDocument = {
    execCommand?: (commandId: string) => boolean;
};

const LINKEDIN_ICON_PATH =
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

function BrandIcon({ path, className }: { path: string; className?: string }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d={path} />
        </svg>
    );
}

export function ContactSection({
    personalInfo,
    socialLinks,
}: {
    personalInfo: PersonalInfo;
    socialLinks: SocialLink[];
}) {
    const [copyState, setCopyState] = useState<CopyState>("idle");
    const email = personalInfo.email;
    const github = socialLinks.find((link) => link.platform === "github");
    const linkedin = socialLinks.find((link) => link.platform === "linkedin");

    useEffect(() => {
        if (copyState === "idle") return;
        const timer = window.setTimeout(() => setCopyState("idle"), 2800);
        return () => window.clearTimeout(timer);
    }, [copyState]);

    async function copyEmail() {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(email);
                setCopyState("copied");
                return;
            }
            throw new Error("Clipboard API unavailable");
        } catch {
            try {
                const field = document.createElement("textarea");
                field.value = email;
                field.setAttribute("readonly", "");
                field.style.position = "fixed";
                field.style.opacity = "0";
                document.body.appendChild(field);
                field.select();
                const legacyDocument = document as unknown as LegacyDocument;
                const ok = legacyDocument.execCommand?.("copy") ?? false;
                document.body.removeChild(field);
                setCopyState(ok ? "copied" : "error");
            } catch {
                setCopyState("error");
            }
        }
    }

    return (
        <section
            id="contact"
            aria-labelledby="contact-title"
            className="relative overflow-x-clip border-t-[3px] border-blue bg-sun dark:bg-paper"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
            >
                <div className="halftone-ink absolute inset-0 opacity-[0.12]" />
                <div className="press-grain absolute inset-0 opacity-[0.42] mix-blend-overlay" />
                <div className="halftone-ink absolute -bottom-8 -left-8 h-57.5 w-82.5 rotate-[8deg] opacity-50" />
                <div className="halftone-pink absolute -right-8 top-10 h-57.5 w-65 opacity-45" />
            </div>

            <div className="relative mx-auto w-full max-w-360 px-5 py-14 sm:px-8 xl:px-16 xl:py-20">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
                    <div className="min-w-0">
                        <h2
                            id="contact-title"
                            className="font-display text-[clamp(3.4rem,6vw,6rem)] uppercase leading-[0.85] tracking-[-0.01em] text-blue dark:text-[#dce6ff]"
                            style={{
                                textShadow:
                                    "5px 4px 0 var(--display-shadow-pink)",
                            }}
                        >
                            Say hello.
                        </h2>
                        <p className="mt-5 max-w-[52ch] text-[17px] font-medium leading-[1.6] text-ink sm:text-[18px]">
                            No contact form, no scheduling maze. Copy the
                            address, open your mail app, or find me on GitHub
                            and LinkedIn. I&apos;m based in District 7, Ho Chi
                            Minh City.
                        </p>
                        <div className="mt-7 border-[3px] border-blue bg-paper-bright p-4 text-ink shadow-[6px_6px_0_var(--color-pink)] sm:p-5">
                            <p className="font-mono text-[10px] font-bold uppercase leading-none tracking-[0.12em] text-berry">
                                Email
                            </p>
                            <p className="mt-2.5 break-all font-sans text-[clamp(1.15rem,2.1vw,1.65rem)] font-bold leading-tight tracking-[-0.01em] text-ink">
                                {email}
                            </p>
                            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                                <button
                                    type="button"
                                    onClick={copyEmail}
                                    className="inline-flex items-center gap-2 border-2 border-blue bg-blue px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase leading-none tracking-[0.06em] text-paper transition-colors hover:border-berry hover:bg-berry"
                                >
                                    {copyState === "copied" ? (
                                        <Check
                                            aria-hidden="true"
                                            className="size-4"
                                            strokeWidth={2.75}
                                        />
                                    ) : (
                                        <Copy
                                            aria-hidden="true"
                                            className="size-4"
                                            strokeWidth={2.5}
                                        />
                                    )}
                                    {copyState === "copied"
                                        ? "Copied"
                                        : "Copy email"}
                                </button>
                                <a
                                    href={`mailto:${email}`}
                                    className="group inline-flex items-center gap-1.5 font-display text-[21px] uppercase leading-none text-blue underline decoration-[2.5px] underline-offset-4 hover:text-berry"
                                >
                                    Open mail app
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-4.75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        strokeWidth={2.75}
                                    />
                                </a>
                            </div>
                            <p
                                role="status"
                                aria-live="polite"
                                className={`mt-2.5 min-h-[1.1rem] font-mono text-[10.5px] font-bold uppercase leading-[1.4] tracking-[0.04em] ${
                                    copyState === "error"
                                        ? "text-berry"
                                        : "text-ink"
                                }`}
                            >
                                {copyState === "copied"
                                    ? "Copied to clipboard."
                                    : copyState === "error"
                                      ? "Couldn't copy automatically — use the mail app link or select the address."
                                      : ""}
                            </p>
                        </div>
                        <div className="mt-7 flex flex-wrap gap-3">
                            {github && (
                                <a
                                    href={github.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 border-2 border-blue bg-blue px-4 py-2.5 font-display text-[20px] uppercase leading-none text-paper transition-colors hover:border-ink hover:bg-ink"
                                >
                                    <BrandIcon
                                        path={siGithub.path}
                                        className="size-4.75"
                                    />
                                    GitHub
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-4.25"
                                        strokeWidth={2.5}
                                    />
                                </a>
                            )}
                            {linkedin && (
                                <a
                                    href={linkedin.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 border-2 border-blue px-4 py-2.5 font-display text-[20px] uppercase leading-none text-ink transition-colors hover:bg-blue hover:text-paper"
                                >
                                    <BrandIcon
                                        path={LINKEDIN_ICON_PATH}
                                        className="size-4.75"
                                    />
                                    LinkedIn
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-4.25"
                                        strokeWidth={2.5}
                                    />
                                </a>
                            )}
                        </div>
                    </div>

                    <aside className="mx-auto w-full max-w-105 lg:mx-0 lg:max-w-none">
                        <figure className="relative mx-auto w-[min(84%,330px)] rotate-[1.3deg] lg:mx-0">
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 -translate-x-2 -translate-y-1.5 border-[3px] border-blue bg-pink"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 translate-2 bg-blue"
                            />
                            <div className="portrait-shadow relative z-10 border-[3px] border-blue bg-paper-bright">
                                <div className="flex h-7.5 items-center justify-between gap-2 border-b-2 border-blue px-2.5 font-mono text-[9px] font-bold uppercase leading-none tracking-[0.06em] text-blue">
                                    <span>Minh · District 7</span>
                                    <span className="text-berry">HCMC</span>
                                </div>
                                <div className="relative aspect-4/5 w-full overflow-hidden">
                                    <Image
                                        src={personalInfo.aboutImage}
                                        alt="Hoang Nhat Minh sitting on a chair beside a staircase, flowers and candles."
                                        fill
                                        loading="eager"
                                        sizes="(max-width: 1024px) 330px, 340px"
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </figure>

                        <p className="mx-auto mt-7 max-w-[48ch] text-[15.5px] font-medium leading-[1.65] text-ink lg:mx-0">
                            {personalInfo.bio}
                        </p>
                        <p className="mx-auto mt-3 max-w-[48ch] font-display text-[21px] uppercase leading-none text-blue lg:mx-0">
                            — Minh
                        </p>
                    </aside>
                </div>
            </div>
        </section>
    );
}
