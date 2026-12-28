import type { WorkCopy } from "@/lib/work-types";

export const workA: Record<string, WorkCopy> = {
    "proj-drawft": {
        shortName: "Drawft",
        subline: "Infinite canvas",
        whatTitle: "Draw at infinite scale.",
        whatBody:
            "Five Path2D shape tools, affine pan and zoom, and an R-tree over every shape.",
        proof: ["17 JEST SUITES", "6 PLAYWRIGHT SPECS"],
        plate: {
            kind: "image",
            src: "/projects/drawft-canvas.webp",
            alt: "Real Drawft canvas capture: a yellow rectangle with blue outline, pink circle, blue-outlined diamond, diagonal arrow and pink line on a white canvas, with the Stroke panel and shape toolbar visible.",
            caption: "DRAWFT · LIVE APP CAPTURE",
            tag: "REAL CAPTURE",
            position: "center bottom",
            fit: "cover",
            tone: "paper",
        },
        notesLead:
            "A 2D drawing app built on HTML5 Canvas that stays fast while the canvas grows without bounds.",
        bullets: [
            {
                label: "Canvas engine",
                text: "5 Path2D shape tools with pan/zoom affine matrix transforms, group anchor scaling, center-pivot rotation, and keyboard shortcuts.",
            },
            {
                label: "Spatial index",
                text: "Shape bounding boxes live in an rbush R-tree, kept in sync across live mutations and undo/redo snapshots.",
            },
            {
                label: "State & tests",
                text: "5 modular Zustand stores, checked by 17 Jest suites and 6 Playwright visual regression specs.",
            },
        ],
    },
    "proj-email-agent": {
        shortName: "Email Agent",
        subline: "Approve before send",
        whatTitle: "Draft, check, ask first.",
        whatBody:
            "A 3-service email platform where a LangGraph agent drafts and a human approves.",
        proof: ["18 GEMINI TOOLS", "11 PYTEST MODULES"],
        plate: {
            kind: "diagram",
            name: "email",
            alt: "Factual three-service diagram: React SPA to FastAPI backend to LangGraph agent server, with two WebSocket streams and a human approval gate.",
            caption: "EMAIL AGENT · SYSTEM MAP",
            tag: "FACTUAL DIAGRAM",
        },
        notesLead:
            "An email automation platform split into three services: a FastAPI backend, a LangGraph agent server, and a React TypeScript SPA.",
        bullets: [
            {
                label: "Workflow",
                text: "Stateful LangGraph workflow with human-in-the-loop interrupt approval and 18 Google Gemini ReAct tools for email drafting, calendar conflict checks, and PDF parsing.",
            },
            {
                label: "Auth & streams",
                text: "JWT/bcrypt authentication and dual WebSocket notification streams.",
            },
            {
                label: "Retrieval & tests",
                text: "Local SentenceTransformers + FAISS RAG pipeline, verified by 11 Pytest modules.",
            },
        ],
    },
    "proj-snuggle": {
        shortName: "Snuggle",
        subline: "Adopt · verify · sign",
        whatTitle: "Pet adoption, end to end.",
        whatBody:
            "eKYC checks, live chat, and e-signed contracts for a full-stack adoption platform.",
        proof: ["24 JEST SUITES", "14 VITEST SUITES"],
        plate: {
            kind: "diagram",
            name: "snuggle",
            alt: "Factual adoption pipeline diagram: eKYC, 6-digit OTP email check, RBAC admin review, then a PDFKit contract with dual-party e-signatures.",
            caption: "SNUGGLE · ADOPTION FLOW",
            tag: "FACTUAL DIAGRAM",
        },
        notesLead:
            "A pet adoption platform with a Next.js 14 App Router frontend and an Express.js TypeScript backend.",
        bullets: [
            {
                label: "Data & identity",
                text: "14 Cloud Firestore collections behind multi-step eKYC with 6-digit OTP email validation and RBAC admin review.",
            },
            {
                label: "Real-time & contracts",
                text: "Socket.io chat plus a PDFKit digital adoption contract service with dual-party e-signatures.",
            },
            {
                label: "Tests",
                text: "Verified across 24 Jest + Supertest suites and 14 Vitest test suites.",
            },
        ],
    },
    "proj-security": {
        shortName: "Smart Security",
        subline: "Edge vision, 3 nodes",
        whatTitle: "Three nodes watch the door.",
        whatBody:
            "A Raspberry Pi vision gateway and two ESP32 sensor nodes on MQTT.",
        proof: ["3-NODE EDGE IOT", "YUNET + SFACE"],
        plate: {
            kind: "image",
            src: "/projects/security-card.webp",
            alt: "Smart Security hardware on a desk: two laptops showing the security dashboard and logs, breadboards and sensor modules linked by jumper wires, and an orange enclosure with a blue front panel.",
            caption: "SMART SECURITY · PROJECT PHOTO",
            tag: "HARDWARE + DASHBOARD",
            position: "center",
            fit: "cover",
            tone: "paper",
        },
        notesLead:
            "A 3-node edge IoT security system built in a 3-person team: a Raspberry Pi AI gateway and two dual-core FreeRTOS ESP32 nodes linked over CoreIoT MQTT telemetry and RPC channels.",
        bullets: [
            {
                label: "Gateway",
                text: "Async Python gateway running OpenCV YuNet/SFace face recognition with 3-frame debounced intruder alerts and an aiohttp dashboard.",
            },
            {
                label: "Firmware",
                text: "Multi-tasking ESP32 C++ firmware running on-device TensorFlow Lite Micro anomaly detection.",
            },
            {
                label: "Link",
                text: "CoreIoT MQTT telemetry and RPC channels connect the gateway and both nodes.",
            },
        ],
    },
};
