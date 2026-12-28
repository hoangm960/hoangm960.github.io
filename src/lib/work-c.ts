import type { WorkCopy } from "@/lib/work-types";

export const workC: Record<string, WorkCopy> = {
    "proj-trivia": {
        shortName: "Trivia Scoring",
        subline: "Live quiz scoreboard",
        whatTitle: "Quiz night, scored live.",
        whatBody:
            "Real-time trivia and credit wagering with projector scoreboards for 20+ players.",
        proof: ["UNDER 30S A ROUND", "20+ LIVE PLAYERS"],
        plate: {
            kind: "image",
            src: "/projects/trivia_scoring-card.webp",
            alt: "A crowded hall at a STEM Club career day event, with a speaker on stage and a slide projected behind the audience.",
            caption: "TRIVIA SCORING · LIVE EVENT",
            tag: "STEM CLUB EVENTS",
            position: "center",
            fit: "cover",
            tone: "paper",
        },
        notesLead:
            "A real-time multiplayer trivia and credit-wagering web platform used in live STEM Club events.",
        bullets: [
            {
                label: "Live scale",
                text: "20+ concurrent participants; manual score tallying dropped from ~10 minutes to under 30 seconds per round.",
            },
            {
                label: "Game sync",
                text: "4-stage game state transitions, countdown timers, and live projector scoreboards across 6 route views.",
            },
            {
                label: "Stack & delivery",
                text: "Socket.io, Express.js REST APIs, and Firebase CI/CD; GitHub Actions is also in the stack.",
            },
        ],
        liveNote: "Team login required on the live demo.",
    },
    "proj-terminal": {
        shortName: "Terminal Emulator",
        subline: "A UNIX shell in C",
        whatTitle: "A shell you could write.",
        whatBody:
            "A UNIX command-line shell in C with pipelines, redirects, and background jobs.",
        proof: ["4 BUILT-IN COMMANDS", "POSIX PIPES + DUP2"],
        plate: {
            kind: "image",
            src: "/projects/terminal-card.webp",
            alt: "Four students in a Fulbright meeting room holding a laptop that shows a Terminal app screen.",
            caption: "TERMINAL EMULATOR · PROJECT PHOTO",
            tag: "FULBRIGHT DEMO",
            position: "center 35%",
            fit: "cover",
            tone: "paper",
        },
        notesLead:
            "A UNIX command-line shell in C built around an interactive read-parse-execute loop.",
        bullets: [
            {
                label: "Built-ins & processes",
                text: "4 built-in commands (cd, ls, help, exit) and external process execution via fork, execvp, and waitpid.",
            },
            {
                label: "Pipelines",
                text: "Multi-stage command pipelining (|) using POSIX pipe and dup2 file-descriptor redirection.",
            },
            {
                label: "Jobs & signals",
                text: "Concurrent background job execution (&) and child signal termination diagnostics.",
            },
        ],
    },
    "proj-sea": {
        shortName: "S.E.A",
        subline: "Ocean energy telemetry",
        whatTitle: "A station's numbers, on your phone.",
        whatBody:
            "Flutter monitoring and an IoT bridge streaming 8 power metrics, GPS, and fingerprint auth.",
        proof: ["2ND PRIZE / HUE FAIR", "8 DC/AC METRICS"],
        plate: {
            kind: "image",
            src: "/projects/sea-card.webp",
            alt: "Orange-framed ocean energy prototype rig with a central cylinder, four swinging arms ending in red-orange floats, electronics on the top shelf, and two monitors plus a laptop showing live data.",
            caption: "S.E.A · PROJECT PHOTO",
            tag: "OCEAN ENERGY",
            position: "center 55%",
            fit: "cover",
            tone: "paper",
        },
        notesLead:
            "A cross-platform Flutter monitoring application and IoT telemetry pipeline for ocean renewable energy stations.",
        bullets: [
            {
                label: "Hardware bridge",
                text: "A 3-process Python hardware bridge interfaces with an Arduino controller at 9600 baud.",
            },
            {
                label: "Telemetry",
                text: "Streams 8 DC/AC power metrics, GPS coordinates, and fingerprint auth states to a remote MySQL database.",
            },
        ],
        award: "2nd Prize — Hue Science and Engineering Fair",
    },
    "proj-astrea": {
        shortName: "Astrea",
        subline: "Classroom code judge",
        whatTitle: "A grader for the classroom.",
        whatBody:
            "A desktop app that runs student Python and Free Pascal code and diffs the output.",
        proof: ["3RD PRIZE / HUE FAIR", "2-SECOND TIMEOUT"],
        plate: {
            kind: "image",
            src: "/projects/astrea-card.webp",
            alt: "Three students holding an ASTRAEA science fair poster that shows a system diagram and app screenshots; its Vietnamese title describes software supporting programming education.",
            caption: "ASTREA · FAIR POSTER",
            tag: "HUE FAIR",
            position: "center 30%",
            fit: "cover",
            tone: "paper",
        },
        notesLead:
            "A desktop programming education and automated code-grading platform in Python and PyQt5. I led the 3-member team that built it.",
        bullets: [
            {
                label: "Judging engine",
                text: "Compiles and evaluates student Python and Free Pascal submissions through subprocess pipes, with 2-second execution timeouts and stdout diffing.",
            },
            {
                label: "Classrooms",
                text: "Encrypted MySQL virtual classrooms.",
            },
            {
                label: "Outcome",
                text: "Won 3rd Prize at the Hue Science and Engineering Fair.",
            },
        ],
        award: "3rd Prize — Hue Science and Engineering Fair",
    },
};
