const BLUE = "var(--color-blue)";
const INK = "var(--color-ink)";
const PAPER = "var(--color-paper)";
const PINK = "var(--color-pink)";
const SUN = "var(--color-sun)";
const ON_INK = "#11164d";
const PRINT_BLUE = "#1e3fff";

export function EmailDiagram() {
    return (
        <svg
            viewBox="0 0 600 310"
            className="h-full w-full"
            role="img"
            aria-label="Three-service map: React SPA, FastAPI backend, and LangGraph agent server, with two WebSocket streams and a human approval gate."
        >
            <rect x="24" y="48" width="144" height="126" fill={PINK} stroke={PRINT_BLUE} strokeWidth="3" />
            <text x="96" y="94" textAnchor="middle" className="font-display" fontSize="28" fill={ON_INK}>
                REACT
            </text>
            <text x="96" y="124" textAnchor="middle" className="font-display" fontSize="28" fill={ON_INK}>
                SPA
            </text>
            <text x="96" y="152" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="14" fill={ON_INK}>
                TypeScript
            </text>

            <path d="M176 110 H214 M204 102 L214 110 L204 118" stroke={BLUE} strokeWidth="4" fill="none" />
            <path d="M214 110 H176 M186 102 L176 110 L186 118" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="228" y="48" width="144" height="126" fill={BLUE} stroke={BLUE} strokeWidth="3" />
            <text x="300" y="96" textAnchor="middle" className="font-display" fontSize="30" fill={PAPER}>
                FASTAPI
            </text>
            <text x="300" y="126" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="15" fill={PAPER}>
                JWT / bcrypt
            </text>
            <text x="300" y="152" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="14" fill={PAPER}>
                backend
            </text>

            <path d="M380 110 H418 M408 102 L418 110 L408 118" stroke={BLUE} strokeWidth="4" fill="none" />
            <path d="M418 110 H380 M390 102 L380 110 L390 118" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="432" y="48" width="144" height="126" fill={SUN} stroke={PRINT_BLUE} strokeWidth="3" />
            <text x="504" y="92" textAnchor="middle" className="font-display" fontSize="26" fill={ON_INK}>
                LANGGRAPH
            </text>
            <text x="504" y="122" textAnchor="middle" className="font-display" fontSize="24" fill={ON_INK}>
                18 TOOLS
            </text>
            <text x="504" y="150" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="13" fill={ON_INK}>
                Gemini ReAct
            </text>

            <rect x="24" y="222" width="552" height="58" fill={PAPER} stroke={BLUE} strokeWidth="3" />
            <text x="44" y="258" className="font-display" fontSize="25" fill={BLUE}>
                HUMAN APPROVAL GATE
            </text>
            <rect x="418" y="235" width="142" height="32" fill={PINK} stroke={PRINT_BLUE} strokeWidth="2" />
            <text x="489" y="256" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="14" fill={ON_INK}>
                2 WS STREAMS
            </text>
        </svg>
    );
}

export function SnuggleDiagram() {
    const steps = [
        { x: 24, fill: BLUE, stroke: BLUE, title: [["eKYC", 32]], sub: "Identity", color: PAPER },
        { x: 168, fill: SUN, stroke: PRINT_BLUE, title: [["6-DIGIT", 26], ["OTP", 28]], sub: "Email check", color: ON_INK },
        { x: 312, fill: PINK, stroke: PRINT_BLUE, title: [["ADMIN", 28], ["REVIEW", 28]], sub: "RBAC", color: ON_INK },
        { x: 456, fill: PAPER, stroke: BLUE, title: [["PDF", 28], ["CONTRACT", 22]], sub: "Dual e-sign", color: BLUE },
    ];

    return (
        <svg
            viewBox="0 0 600 310"
            className="h-full w-full"
            role="img"
            aria-label="Adoption pipeline: eKYC identity check, 6-digit OTP email validation, RBAC admin review, then a PDFKit contract with dual-party e-signatures. Backed by 14 Firestore collections and Socket.io chat."
        >
            {steps.map((step, index) => (
                <g key={step.sub}>
                    <rect
                        x={step.x}
                        y="52"
                        width="120"
                        height="152"
                        fill={step.fill}
                        stroke={step.stroke}
                        strokeWidth="3"
                    />
                    {step.title.map(([label, size], line) => (
                        <text
                            key={label}
                            x={step.x + 60}
                            y={line === 0 ? 104 + (step.title.length > 1 ? -8 : 0) : 130}
                            textAnchor="middle"
                            className="font-display"
                            fontSize={size}
                            fill={step.color}
                        >
                            {label}
                        </text>
                    ))}
                    <text
                        x={step.x + 60}
                        y="172"
                        textAnchor="middle"
                        className="font-sans font-bold"
                        fontSize="14"
                        fill={step.color}
                    >
                        {step.sub}
                    </text>
                    {index < steps.length - 1 && (
                        <path
                            d={`M${step.x + 124} 128 H${step.x + 140} M${step.x + 133} 120 L${step.x + 140} 128 L${step.x + 133} 136`}
                            stroke={BLUE}
                            strokeWidth="4"
                            fill="none"
                        />
                    )}
                </g>
            ))}

            <rect x="24" y="230" width="552" height="50" fill={PAPER} stroke={BLUE} strokeWidth="2.5" />
            <text x="300" y="262" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="16" fill={INK}>
                14 FIRESTORE COLLECTIONS · SOCKET.IO CHAT
            </text>
        </svg>
    );
}
