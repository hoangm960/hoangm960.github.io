import type { Metadata } from "next";
import { Anton, Archivo, Courier_Prime } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/lib/data";

const anton = Anton({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-anton",
    display: "swap",
});

const archivo = Archivo({
    subsets: ["latin"],
    variable: "--font-archivo",
    display: "swap",
});

const courierPrime = Courier_Prime({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-courier",
    display: "swap",
});

export const metadata: Metadata = {
    title: `${personalInfo.name} — ${personalInfo.role}`,
    description: `${personalInfo.name} is a ${personalInfo.role} in ${personalInfo.location}. ${personalInfo.tagline}`,
};

const themeInitScript = `(function () {
    try {
        var root = document.documentElement;
        var stored = null;
        try {
            stored = window.localStorage.getItem("theme");
        } catch (error) {}
        var media = window.matchMedia("(prefers-color-scheme: dark)");
        function apply(isDark) {
            var dark = Boolean(isDark);
            root.dataset.theme = dark ? "dark" : "light";
            root.style.colorScheme = dark ? "dark" : "light";
            var meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute("content", dark ? "#0b103a" : "#fff6e8");
        }
        apply(stored === "dark" || (stored !== "light" && media.matches));
        var onChange = function (event) {
            var current = null;
            try {
                current = window.localStorage.getItem("theme");
            } catch (error) {}
            if (current === "light" || current === "dark") return;
            apply(event.matches);
        };
        if (media.addEventListener) media.addEventListener("change", onChange);
        else if (media.addListener) media.addListener(onChange);
    } catch (error) {}
})();`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${anton.variable} ${archivo.variable} ${courierPrime.variable}`}
        >
            <head>
                <meta name="theme-color" content="#fff6e8" />
                <script
                    dangerouslySetInnerHTML={{ __html: themeInitScript }}
                />
            </head>
            <body className="min-h-screen antialiased">{children}</body>
        </html>
    );
}
