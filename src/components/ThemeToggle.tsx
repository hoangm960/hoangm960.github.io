"use client";

import { Moon, Sun } from "lucide-react";

type ThemeToggleProps = {
    compact?: boolean;
    className?: string;
};

export function ThemeToggle({ compact = false, className = "" }: ThemeToggleProps) {
    function toggleTheme() {
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        root.style.colorScheme = next;
        try {
            window.localStorage.setItem("theme", next);
        } catch {
            // Storage can be unavailable in private or restricted contexts.
        }
        const meta = document.querySelector<HTMLMetaElement>(
            'meta[name="theme-color"]',
        );
        if (meta) meta.content = next === "dark" ? "#0b103a" : "#fff6e8";
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            title="Switch colour theme"
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 border-[1.6px] border-blue font-mono font-bold uppercase leading-none tracking-[0.04em] text-blue transition-colors hover:bg-wash/70 ${
                compact
                    ? "relative h-7 w-7 text-[10px] after:absolute after:-inset-2 after:content-['']"
                    : "px-2 py-1 text-[10px]"
            } ${className}`}
        >
            <Moon
                aria-hidden="true"
                className="h-3.5 w-3.5 dark:hidden"
                strokeWidth={2.5}
            />
            <Sun
                aria-hidden="true"
                className="hidden h-3.5 w-3.5 dark:block"
                strokeWidth={2.5}
            />
            {!compact && (
                <>
                    <span aria-hidden="true" className="dark:hidden">
                        Dark
                    </span>
                    <span aria-hidden="true" className="hidden dark:inline">
                        Light
                    </span>
                </>
            )}
            <span className="sr-only dark:hidden">Switch to dark theme</span>
            <span className="sr-only hidden dark:inline">
                Switch to light theme
            </span>
        </button>
    );
}
