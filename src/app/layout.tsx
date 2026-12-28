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

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${anton.variable} ${archivo.variable} ${courierPrime.variable}`}
        >
            <body className="min-h-screen antialiased">{children}</body>
        </html>
    );
}
