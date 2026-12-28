import type { WorkCopy } from "@/lib/work-types";

export const workB: Record<string, WorkCopy> = {
    "proj-fire": {
        shortName: "Fire Detection",
        subline: "Six tasks on ESP32",
        whatTitle: "Six FreeRTOS tasks, one chip.",
        whatBody:
            "Concurrent sensing, LCD updates, and suppression control on an ESP32.",
        proof: ["6 PINNED TASKS", "8 KB TFLM MODEL"],
        plate: {
            kind: "image",
            src: "/projects/fire_alarm-card.webp",
            alt: "Three LCD readings from the ESP32 fire alarm prototype, showing Normal, Warning and Critical hazard states on a breadboard setup.",
            caption: "FIRE SYSTEM · LCD STATES",
            tag: "3 HAZARD STATES",
            fit: "contain",
            tone: "ink",
        },
        notesLead:
            "A 6-task ESP32 hazard monitoring and suppression system in C++, with FreeRTOS tasks pinned across cores.",
        bullets: [
            {
                label: "Concurrency",
                text: "Concurrent DHT20/ultrasonic sensing, I2C LCD updates, and actuator control.",
            },
            {
                label: "Synchronization",
                text: "Inter-task communication through FreeRTOS mutexes, binary semaphores, and overwrite queues.",
            },
            {
                label: "On-device ML & web",
                text: "An on-device 8 KB TensorFlow Lite Micro 3-class hazard model alongside a LittleFS Wi-Fi SoftAP web server.",
            },
        ],
    },
    "proj-onion": {
        shortName: "Onion",
        subline: "A Lisp in Python",
        whatTitle: "A small language from zero.",
        whatBody:
            "An interpreted Lisp- and Python-inspired language with closures, optional types, and a REPL.",
        proof: ["41 TEST PROGRAMS", "ANTLR4 GRAMMAR"],
        plate: {
            kind: "diagram",
            name: "onion",
            alt: "Factual language pipeline diagram: S-expression source goes through an ANTLR4 grammar to a parse tree, then a modular visitor hierarchy for lexical scope, closures and optional types, feeding a REPL and CLI.",
            caption: "ONION · LANGUAGE PIPELINE",
            tag: "FACTUAL DIAGRAM",
        },
        notesLead:
            "An interpreted Lisp- and Python-inspired S-expression programming language built from scratch with an ANTLR4 grammar and a modular parse-tree visitor hierarchy in Python.",
        bullets: [
            {
                label: "Language",
                text: "Lexical scoping, environment-capturing lambda closures, functional list primitives, and optional static type checking.",
            },
            {
                label: "Tooling",
                text: "An interactive REPL and CLI runner with AST export.",
            },
            {
                label: "Checks",
                text: "Verified by 41 automated test programs.",
            },
        ],
    },
    "proj-eq-hand": {
        shortName: "EQ Hand",
        subline: "Gesture-controlled EQ",
        whatTitle: "Equalize with your hands.",
        whatBody:
            "A 3-band desktop EQ driven by two-hand tracking and a real-time Python DSP chain.",
        proof: ["3-BAND PYQT6 EQ", "44.1 KHZ STREAMING"],
        plate: {
            kind: "image",
            src: "/projects/eq_hand-card.webp",
            alt: "EQ Hand desktop app screenshot with webcam hand landmarks and sliders for high, band and low pass frequency and gain.",
            caption: "EQ HAND · APP SCREENSHOT",
            tag: "PYQT6 DESKTOP",
            position: "center 45%",
            fit: "cover",
            tone: "paper",
        },
        notesLead:
            "A real-time, gesture-controlled 3-band audio equalizer desktop app in Python. I led a team of 3 developers to build it.",
        bullets: [
            {
                label: "Audio path",
                text: "Threaded 44.1 kHz sounddevice streaming through 2nd-order SciPy Butterworth filters and a dynamic peak limiter.",
            },
            {
                label: "Tracking & gestures",
                text: "OpenCV + MediaPipe dual-hand tracking feeding a state-machine gesture controller with 3-step palm-scale calibration.",
            },
            {
                label: "Interface",
                text: "A PyQt6 desktop app; the stack also includes NumPy, pydub, and FFmpeg.",
            },
        ],
    },
    "proj-unmixer": {
        shortName: "Unmixer",
        subline: "Unmix watercolor",
        whatTitle: "Work backwards from a color.",
        whatBody:
            "A Flask + React app that turns a target hex color into watercolor mixing ratios.",
        proof: ["CIE76 IN CIELAB", "SLSQP OPTIMIZER"],
        plate: {
            kind: "diagram",
            name: "unmixer",
            alt: "Factual color math diagram: target hex color #83c5e6 enters D65 CIELAB, then CIE76 Delta-E distance and a SciPy SLSQP constrained optimizer, producing subtractive CMY watercolor mixing ratios.",
            caption: "UNMIXER · COLOR MATH",
            tag: "FACTUAL DIAGRAM",
        },
        notesLead:
            "A full-stack color unmixing web app that decomposes target hex colors into exact watercolor pigment mixing ratios.",
        bullets: [
            {
                label: "API",
                text: "Python and Flask REST API using NumPy and SciPy SLSQP constrained optimization.",
            },
            {
                label: "Color math",
                text: "Minimizes CIE76 Delta-E perceptual distance in D65 CIELAB space across subtractive CMY mixtures.",
            },
            {
                label: "Client",
                text: "An interactive React 19, TypeScript and Tailwind CSS client; the live app opens on #83c5e6.",
            },
        ],
    },
};
