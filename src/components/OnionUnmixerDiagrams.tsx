const BLUE = "var(--color-blue)";
const INK = "var(--color-ink)";
const PAPER = "var(--color-paper)";
const PINK = "var(--color-pink)";
const SUN = "var(--color-sun)";
const ON_INK = "#11164d";
const PRINT_BLUE = "#1e3fff";

export function OnionDiagram() {
    return (
        <svg
            viewBox="0 0 600 310"
            className="h-full w-full"
            role="img"
            aria-label="Language pipeline: S-expression source, ANTLR4 grammar, parse tree, modular visitor evaluation with lexical scope, lambda closures and optional static types, then a REPL and CLI with AST export. Verified by 41 test programs."
        >
            <rect x="24" y="38" width="156" height="94" fill={PINK} stroke={PRINT_BLUE} strokeWidth="3" />
            <text x="102" y="80" textAnchor="middle" className="font-display" fontSize="28" fill={ON_INK}>
                SOURCE
            </text>
            <text x="102" y="108" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="13" fill={ON_INK}>
                S-EXPRESSIONS
            </text>

            <path d="M184 84 H214 M205 76 L214 84 L205 92" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="220" y="38" width="160" height="94" fill={BLUE} stroke={BLUE} strokeWidth="3" />
            <text x="300" y="80" textAnchor="middle" className="font-display" fontSize="32" fill={PAPER}>
                ANTLR4
            </text>
            <text x="300" y="108" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="14" fill={PAPER}>
                GRAMMAR
            </text>

            <path d="M384 84 H414 M405 76 L414 84 L405 92" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="420" y="38" width="156" height="94" fill={SUN} stroke={PRINT_BLUE} strokeWidth="3" />
            <text x="498" y="78" textAnchor="middle" className="font-display" fontSize="25" fill={ON_INK}>
                PARSE TREE
            </text>
            <text x="498" y="106" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="13" fill={ON_INK}>
                MODULAR VISITORS
            </text>

            <rect x="24" y="174" width="344" height="92" fill={PAPER} stroke={BLUE} strokeWidth="3" />
            <text x="44" y="207" className="font-display" fontSize="25" fill={BLUE}>
                VISITOR EVALUATION
            </text>
            <text x="44" y="233" className="font-mono" fontWeight="700" fontSize="14" fill={INK}>
                LEXICAL SCOPE · LAMBDA CLOSURES
            </text>
            <text x="44" y="253" className="font-mono" fontWeight="700" fontSize="14" fill={INK}>
                OPTIONAL STATIC TYPES
            </text>

            <path d="M374 220 H394 M386 212 L394 220 L386 228" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="400" y="174" width="176" height="92" fill={PINK} stroke={PRINT_BLUE} strokeWidth="3" />
            <text x="488" y="212" textAnchor="middle" className="font-display" fontSize="28" fill={ON_INK}>
                REPL + CLI
            </text>
            <text x="488" y="238" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="14" fill={ON_INK}>
                AST EXPORT
            </text>

            <text x="24" y="296" className="font-mono" fontWeight="700" fontSize="14" fill={BLUE}>
                41 AUTOMATED TEST PROGRAMS
            </text>
        </svg>
    );
}

export function UnmixerDiagram() {
    return (
        <svg
            viewBox="0 0 600 310"
            className="h-full w-full"
            role="img"
            aria-label="Color math flow: the live app default color #83c5e6 is converted into D65 CIELAB, measured with CIE76 Delta-E, then optimized by SciPy SLSQP to find subtractive CMY watercolor mixing ratios."
        >
            <rect x="24" y="36" width="150" height="114" fill="#83c5e6" stroke={PRINT_BLUE} strokeWidth="4" />
            <text x="99" y="94" textAnchor="middle" className="font-display" fontSize="27" fill={ON_INK}>
                #83c5e6
            </text>
            <text x="99" y="124" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="13" fill={ON_INK}>
                TARGET HEX
            </text>

            <path d="M180 93 H208 M200 85 L208 93 L200 101" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="214" y="36" width="150" height="114" fill={BLUE} stroke={BLUE} strokeWidth="3" />
            <text x="289" y="90" textAnchor="middle" className="font-display" fontSize="26" fill={PAPER}>
                D65 CIELAB
            </text>
            <text x="289" y="120" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="12" fill={PAPER}>
                COLOR SPACE
            </text>

            <path d="M370 93 H400 M391 85 L400 93 L391 101" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="406" y="36" width="170" height="114" fill={SUN} stroke={PRINT_BLUE} strokeWidth="3" />
            <text x="491" y="80" textAnchor="middle" className="font-display" fontSize="32" fill={ON_INK}>
                CIE76
            </text>
            <text x="491" y="112" textAnchor="middle" className="font-display" fontSize="24" fill={ON_INK}>
                DELTA-E
            </text>

            <rect x="24" y="178" width="330" height="88" fill={PINK} stroke={PRINT_BLUE} strokeWidth="3" />
            <text x="189" y="215" textAnchor="middle" className="font-display" fontSize="25" fill={ON_INK}>
                SLSQP CONSTRAINED
            </text>
            <text x="189" y="244" textAnchor="middle" className="font-display" fontSize="25" fill={ON_INK}>
                OPTIMIZER
            </text>

            <path d="M360 222 H388 M379 214 L388 222 L379 230" stroke={BLUE} strokeWidth="4" fill="none" />

            <rect x="394" y="178" width="182" height="88" fill={PAPER} stroke={BLUE} strokeWidth="3" />
            <text x="485" y="214" textAnchor="middle" className="font-display" fontSize="27" fill={BLUE}>
                CMY MIX
            </text>
            <text x="485" y="240" textAnchor="middle" className="font-mono" fontWeight="700" fontSize="13" fill={INK}>
                WATERCOLOR RATIOS
            </text>

            <text x="24" y="296" className="font-mono" fontWeight="700" fontSize="14" fill={BLUE}>
                FLASK REST API · NUMPY + SCIPY
            </text>
        </svg>
    );
}
