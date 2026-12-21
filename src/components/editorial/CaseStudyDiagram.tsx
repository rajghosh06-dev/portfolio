import type { CaseStudyDiagramId } from "@/data/projectCaseStudies";

type CaseStudyDiagramProps = {
  diagramId: CaseStudyDiagramId;
  caption?: string;
};

function AxoraArchitectureDiagram() {
  return (
    <svg
      className="editorial-diagram__svg"
      viewBox="0 0 880 390"
      role="img"
      aria-labelledby="axora-diag-title axora-diag-desc"
    >
      <title id="axora-diag-title">AXORA Desktop Dual Implementation Architecture</title>
      <desc id="axora-diag-desc">
        Two parallel desktop tracks: Axora-Desktop-WinUI using WinUI 3, MVVM, and .NET 9 C# services,
        and Axora-Desktop-MaterialUI using React 18, Tauri IPC, and Rust core services.
      </desc>

      {/* Left Track Container — WinUI 3 */}
      <rect x="16" y="16" width="408" height="358" rx="8" className="diag-panel" />
      <text x="36" y="46" className="diag-label-copper">TRACK A · NATIVE WINDOWS</text>
      <text x="36" y="68" className="diag-heading">Axora-Desktop-WinUI (.NET 9 / C# 13)</text>

      <rect x="36" y="88" width="368" height="58" rx="6" className="diag-box" />
      <text x="52" y="113" className="diag-box-title">WinUI 3 XAML Views</text>
      <text x="52" y="132" className="diag-box-sub">Data Binding &amp; XAML Event Handlers</text>

      <line x1="220" y1="146" x2="220" y2="170" className="diag-arrow" />
      <polygon points="215,166 225,166 220,174" className="diag-arrow-head" />

      <rect x="36" y="174" width="368" height="58" rx="6" className="diag-box" />
      <text x="52" y="199" className="diag-box-title">CommunityToolkit.Mvvm ViewModels</text>
      <text x="52" y="218" className="diag-box-sub">Microsoft.Extensions DI · Service Contracts</text>

      <line x1="220" y1="232" x2="220" y2="256" className="diag-arrow" />
      <polygon points="215,252 225,252 220,260" className="diag-arrow-head" />

      <rect x="36" y="260" width="368" height="94" rx="6" className="diag-box-accent" />
      <text x="52" y="285" className="diag-box-title">C# Domain Services</text>
      <text x="52" y="305" className="diag-box-sub">ScholarExtractionOrchestrator · WinRtOcrService</text>
      <text x="52" y="322" className="diag-box-sub">StreamingVaultService · DirectMlEmbeddingService</text>
      <text x="52" y="339" className="diag-box-sub">ResumePdfCompiler · P2pSync · WiaScanner</text>

      {/* Center Separator Note */}
      <line x1="440" y1="36" x2="440" y2="354" className="diag-divider" />
      <rect x="424" y="174" width="32" height="42" rx="4" className="diag-badge" />
      <text x="440" y="199" textAnchor="middle" className="diag-badge-text">!=</text>

      {/* Right Track Container — MaterialUI / Tauri */}
      <rect x="456" y="16" width="408" height="358" rx="8" className="diag-panel" />
      <text x="476" y="46" className="diag-label-copper">TRACK B · CROSS-PLATFORM</text>
      <text x="476" y="68" className="diag-heading">Axora-Desktop-MaterialUI (Tauri v2)</text>

      <rect x="476" y="88" width="368" height="58" rx="6" className="diag-box" />
      <text x="492" y="113" className="diag-box-title">React 18 + TypeScript UI</text>
      <text x="492" y="132" className="diag-box-sub">Tailwind MD3 Tokens · Zustand Stores</text>

      <line x1="660" y1="146" x2="660" y2="170" className="diag-arrow" />
      <polygon points="655,166 665,166 660,174" className="diag-arrow-head" />

      <rect x="476" y="174" width="368" height="58" rx="6" className="diag-box" />
      <text x="492" y="199" className="diag-box-title">Tauri v2 IPC Bridge</text>
      <text x="492" y="218" className="diag-box-sub">JSON Invoke · src-tauri/src/commands/</text>

      <line x1="660" y1="232" x2="660" y2="256" className="diag-arrow" />
      <polygon points="655,252 665,252 660,260" className="diag-arrow-head" />

      <rect x="476" y="260" width="368" height="94" rx="6" className="diag-box-accent" />
      <text x="492" y="285" className="diag-box-title">Rust Core Services (Tokio)</text>
      <text x="492" y="305" className="diag-box-sub">vault.rs (Argon2id + AES-256-GCM AEAD)</text>
      <text x="492" y="322" className="diag-box-sub">network/ (Axum HTTP/WS + mDNS) · academic.rs</text>
      <text x="492" y="339" className="diag-box-sub">anki.rs (SM-2) · rag.rs · scanner.rs · processor.rs</text>
    </svg>
  );
}

function AeroLoadPipelineDiagram() {
  const nodes = [
    { x: 20, y: 36, w: 190, title: "1. Input & State", sub: "CSV / JSON / Templates", file: "ui/state.py" },
    { x: 240, y: 36, w: 190, title: "2. CSP Formulation", sub: "Variables X, Domains D, C", file: "engine/csp.py" },
    { x: 460, y: 36, w: 190, title: "3. AC-3 Propagation", sub: "Arc Consistency Pruning", file: "engine/ac3.py" },
    { x: 680, y: 36, w: 180, title: "4. Backtracking", sub: "MRV + LCV Heuristics", file: "engine/backtracking.py" },
    { x: 680, y: 158, w: 180, title: "5. Safety Checks", sub: "CG, Balance & Hazmat", file: "constraints.py · cg.py" },
    { x: 460, y: 158, w: 190, title: "6. Hill Climbing", sub: "MOVE / SWAP Trim", file: "engine/local_search.py" },
    { x: 240, y: 158, w: 190, title: "7. Explainability", sub: "PASS/FAIL Rationale", file: "engine/explainability.py" },
    { x: 20, y: 158, w: 190, title: "8. Console & Charts", sub: "Cargo Deck & Plotly CG", file: "aircraft_view · charts" },
  ];

  return (
    <svg
      className="editorial-diagram__svg"
      viewBox="0 0 880 264"
      role="img"
      aria-labelledby="aero-diag-title aero-diag-desc"
    >
      <title id="aero-diag-title">AeroLoad-AI Deterministic Reasoning Pipeline</title>
      <desc id="aero-diag-desc">
        Eight-stage pipeline from input state through CSP formulation, AC-3 propagation, MRV/LCV
        backtracking, safety checks, hill-climbing trim optimization, explainability, and Streamlit visualization.
      </desc>

      {nodes.map((node, i) => (
        <g key={node.title}>
          <rect
            x={node.x}
            y={node.y}
            width={node.w}
            height="78"
            rx="6"
            className={i === 3 || i === 5 ? "diag-box-accent" : "diag-box"}
          />
          <text x={node.x + 14} y={node.y + 26} className="diag-box-title">{node.title}</text>
          <text x={node.x + 14} y={node.y + 46} className="diag-box-sub">{node.sub}</text>
          <text x={node.x + 14} y={node.y + 64} className="diag-box-mono">{node.file}</text>
        </g>
      ))}

      {/* Top row arrows (left to right) */}
      <line x1="210" y1="75" x2="234" y2="75" className="diag-arrow" />
      <polygon points="232,70 232,80 240,75" className="diag-arrow-head" />

      <line x1="430" y1="75" x2="454" y2="75" className="diag-arrow" />
      <polygon points="452,70 452,80 460,75" className="diag-arrow-head" />

      <line x1="650" y1="75" x2="674" y2="75" className="diag-arrow" />
      <polygon points="672,70 672,80 680,75" className="diag-arrow-head" />

      {/* Turn down on right */}
      <line x1="770" y1="114" x2="770" y2="152" className="diag-arrow" />
      <polygon points="765,150 775,150 770,158" className="diag-arrow-head" />

      {/* Bottom row arrows (right to left) */}
      <line x1="680" y1="197" x2="656" y2="197" className="diag-arrow" />
      <polygon points="658,192 658,202 650,197" className="diag-arrow-head" />

      <line x1="460" y1="197" x2="436" y2="197" className="diag-arrow" />
      <polygon points="438,192 438,202 430,197" className="diag-arrow-head" />

      <line x1="240" y1="197" x2="216" y2="197" className="diag-arrow" />
      <polygon points="218,192 218,202 210,197" className="diag-arrow-head" />

      {/* Knowledge base note bar */}
      <text x="20" y="254" className="diag-box-mono">
        Supporting module: engine/knowledge_base.py (O(1) symmetric hazard incompatibility pairs)
      </text>
    </svg>
  );
}

function NexusArchitectureDiagram() {
  return (
    <svg
      className="editorial-diagram__svg"
      viewBox="0 0 880 398"
      role="img"
      aria-labelledby="nexus-diag-title nexus-diag-desc"
    >
      <title id="nexus-diag-title">Nexus AI Workspace Multi-Service Architecture</title>
      <desc id="nexus-diag-desc">
        Local orchestration via start.bat and PyInstaller launcher running three separate services:
        nexus-ai (FastAPI, port 8000) with SQLite, FAISS RAG, multimodal processor, and LLM routing;
        nexus-academic-agent (FastAPI, port 8001) with difflib checks and citation extraction;
        and nexus-gamer (Flask, port 5000) sending speedtest metrics to nexus-ai /api/analytics/evaluate.
      </desc>

      {/* Orchestration Header */}
      <rect x="20" y="14" width="840" height="44" rx="6" className="diag-panel" />
      <text x="440" y="34" textAnchor="middle" className="diag-label-copper">
        LOCAL ORCHESTRATION LAYER
      </text>
      <text x="440" y="50" textAnchor="middle" className="diag-box-mono">
        start.bat · NexusLauncher-x64.exe (PyInstaller) · Shared Conda Environment
      </text>

      {/* Vertical ticks to 3 services */}
      <line x1="175" y1="58" x2="175" y2="82" className="diag-divider" />
      <line x1="490" y1="58" x2="490" y2="82" className="diag-divider" />
      <line x1="748" y1="58" x2="748" y2="82" className="diag-divider" />

      {/* Service 1: nexus-ai (FastAPI :8000) */}
      <rect x="20" y="82" width="310" height="218" rx="8" className="diag-panel" />
      <text x="36" y="106" className="diag-label-copper">SERVICE 1 · FASTAPI :8000</text>
      <text x="36" y="126" className="diag-heading">nexus-ai (Core Engine)</text>

      <rect x="36" y="140" width="278" height="46" rx="6" className="diag-box" />
      <text x="50" y="160" className="diag-box-title">API &amp; SSE Chat Stream</text>
      <text x="50" y="177" className="diag-box-mono">main.py · /api/chat/stream · Vanilla JS</text>

      <rect x="36" y="196" width="134" height="46" rx="6" className="diag-box-accent" />
      <text x="48" y="216" className="diag-box-title">Scholar RAG</text>
      <text x="48" y="232" className="diag-box-mono">FAISS · PyMuPDF</text>

      <rect x="180" y="196" width="134" height="46" rx="6" className="diag-box" />
      <text x="192" y="216" className="diag-box-title">Ingestion (v3.0)</text>
      <text x="192" y="232" className="diag-box-mono">DOCX/PPTX/XLSX</text>

      <rect x="36" y="252" width="278" height="36" rx="6" className="diag-box" />
      <text x="50" y="274" className="diag-box-mono">api_key_manager · models_config.json</text>

      {/* Service 2: nexus-academic-agent (FastAPI :8001) */}
      <rect x="352" y="82" width="276" height="218" rx="8" className="diag-panel" />
      <text x="368" y="106" className="diag-label-copper">SERVICE 2 · FASTAPI :8001</text>
      <text x="368" y="126" className="diag-heading">nexus-academic-agent</text>

      <rect x="368" y="140" width="244" height="58" rx="6" className="diag-box-accent" />
      <text x="382" y="162" className="diag-box-title">Dual-Agent Review Loop</text>
      <text x="382" y="179" className="diag-box-sub">AsyncGroq + difflib check</text>
      <text x="382" y="192" className="diag-box-mono">/api/academic/stream-logs</text>

      <rect x="368" y="208" width="244" height="46" rx="6" className="diag-box" />
      <text x="382" y="228" className="diag-box-title">Citation Extraction</text>
      <text x="382" y="244" className="diag-box-mono">httpx + BeautifulSoup</text>

      <text x="368" y="280" className="diag-box-mono">Isolated static frontend (no shared DB)</text>

      {/* Service 3: nexus-gamer (Flask :5000) */}
      <rect x="650" y="82" width="210" height="218" rx="8" className="diag-panel" />
      <text x="666" y="106" className="diag-label-copper">SERVICE 3 · FLASK :5000</text>
      <text x="666" y="126" className="diag-heading">nexus-gamer</text>

      <rect x="666" y="140" width="178" height="58" rx="6" className="diag-box" />
      <text x="680" y="162" className="diag-box-title">Speedtest Telemetry</text>
      <text x="680" y="179" className="diag-box-sub">Matplotlib PNG charts</text>
      <text x="680" y="192" className="diag-box-mono">/api/speedtest/stream</text>

      <rect x="666" y="208" width="178" height="46" rx="6" className="diag-box" />
      <text x="680" y="228" className="diag-box-title">HTTP Relay</text>
      <text x="680" y="244" className="diag-box-mono">POST /analytics/evaluate</text>

      <text x="666" y="280" className="diag-box-mono">Flask (not FastAPI)</text>

      {/* Bottom Row: Persistence & External Providers */}
      <line x1="175" y1="300" x2="175" y2="322" className="diag-arrow" />
      <polygon points="170,318 180,318 175,326" className="diag-arrow-head" />

      <rect x="20" y="326" width="310" height="56" rx="6" className="diag-box" />
      <text x="36" y="349" className="diag-box-title">Local Persistence (nexus-ai only)</text>
      <text x="36" y="367" className="diag-box-mono">SQLite DB · FAISS index · uploads/ · JSON memory</text>

      {/* Providers box spanning right */}
      <rect x="352" y="326" width="508" height="56" rx="6" className="diag-box-accent" />
      <text x="368" y="349" className="diag-box-title">External LLM Providers (Env-Key Pool)</text>
      <text x="368" y="367" className="diag-box-mono">Groq Cloud (Services 1 &amp; 2) · Google Gemini · Pollinations AI (Service 1)</text>

      {/* Arrow from Service 2 to Providers */}
      <line x1="490" y1="300" x2="490" y2="322" className="diag-arrow" />
      <polygon points="485,318 495,318 490,326" className="diag-arrow-head" />

      {/* Dashed relay line from Service 3 back toward Service 1 */}
      <path d="M 755 300 L 755 314 L 285 314 L 285 300" fill="none" className="diag-divider" />
      <text x="632" y="311" textAnchor="middle" className="diag-box-mono">
        HTTP eval relay → localhost:8000
      </text>
    </svg>
  );
}

function UrbanAqiPipelineDiagram() {
  return (
    <svg
      className="editorial-diagram__svg"
      viewBox="0 0 880 340"
      role="img"
      aria-labelledby="uaq-diag-title uaq-diag-desc"
    >
      <title id="uaq-diag-title">Urban Air Quality Index and Pollutant Drift Pipeline</title>
      <desc id="uaq-diag-desc">
        End-to-end R analytical pipeline from OpenAQ and Open-Meteo ingestion through daily
        aggregation and VERIFIED_SUBSET_PM25_PM10_O3 AQI policy, branching to statistical drift
        analysis, supervised regression/classification with frozen baselines, and separate
        unsupervised PCA/K-Means regimes, ending in static GitHub Pages reporting and scheduled
        GitHub Actions live refreshes.
      </desc>

      {/* Row 1: Ingestion -> Processing -> Policy */}
      <rect x="20" y="20" width="256" height="72" rx="6" className="diag-box" />
      <text x="36" y="45" className="diag-box-title">1. Data Sources (API)</text>
      <text x="36" y="64" className="diag-box-sub">OpenAQ (pollutants) · Open-Meteo</text>
      <text x="36" y="81" className="diag-box-mono">21 unique stations · Mar 2025–Sep 2026</text>

      <line x1="276" y1="56" x2="306" y2="56" className="diag-arrow" />
      <polygon points="304,51 304,61 312,56" className="diag-arrow-head" />

      <rect x="312" y="20" width="256" height="72" rx="6" className="diag-box" />
      <text x="328" y="45" className="diag-box-title">2. Aggregation &amp; QC</text>
      <text x="328" y="64" className="diag-box-sub">24h means / 8h O3 max (&gt;=70% valid)</text>
      <text x="328" y="81" className="diag-box-mono">R/22_harmonize · 23_daily_aggregation</text>

      <line x1="568" y1="56" x2="598" y2="56" className="diag-arrow" />
      <polygon points="596,51 596,61 604,56" className="diag-arrow-head" />

      <rect x="604" y="20" width="256" height="72" rx="6" className="diag-box-accent" />
      <text x="620" y="45" className="diag-box-title">3. Verified AQI Policy</text>
      <text x="620" y="64" className="diag-box-sub">CPCB sub-indices: PM2.5, PM10, O3</text>
      <text x="620" y="81" className="diag-box-mono">CO/NO2/SO2 excluded from AQI</text>

      {/* Connector down from Row 1 center/right to 3 parallel analytical branches */}
      <line x1="732" y1="92" x2="732" y2="112" className="diag-divider" />
      <line x1="158" y1="112" x2="732" y2="112" className="diag-divider" />
      <line x1="158" y1="112" x2="158" y2="132" className="diag-arrow" />
      <polygon points="153,128 163,128 158,136" className="diag-arrow-head" />
      <line x1="440" y1="112" x2="440" y2="132" className="diag-arrow" />
      <polygon points="435,128 445,128 440,136" className="diag-arrow-head" />
      <line x1="722" y1="112" x2="722" y2="132" className="diag-arrow" />
      <polygon points="717,128 727,128 722,136" className="diag-arrow-head" />

      {/* Row 2: Three Decoupled Analytical Tracks */}
      <rect x="20" y="136" width="276" height="92" rx="6" className="diag-panel" />
      <text x="36" y="159" className="diag-label-copper">PHASE 3 · DRIFT &amp; INFERENCE</text>
      <text x="36" y="180" className="diag-box-title">Temporal Pollutant Drift</text>
      <text x="36" y="198" className="diag-box-sub">30d vs. 90d baseline Dz score</text>
      <text x="36" y="216" className="diag-box-mono">Moving-Block Bootstrap (MBB)</text>

      <rect x="302" y="136" width="276" height="92" rx="6" className="diag-panel" />
      <text x="318" y="159" className="diag-label-copper">PHASES 4 &amp; 5B · SUPERVISED</text>
      <text x="318" y="180" className="diag-box-title">Forecasting &amp; Classification</text>
      <text x="318" y="198" className="diag-box-sub">MLR · Logistic · RBF SVM</text>
      <text x="318" y="216" className="diag-box-mono">vs. Persistence baseline (tie-safe PR)</text>

      <rect x="584" y="136" width="276" height="92" rx="6" className="diag-panel" />
      <text x="600" y="159" className="diag-label-copper">PHASE 5A · UNSUPERVISED</text>
      <text x="600" y="180" className="diag-box-title">PCA &amp; K-Means Regimes</text>
      <text x="600" y="198" className="diag-box-sub">6 physical features (no AQI input)</text>
      <text x="600" y="216" className="diag-box-mono">4 PCs (&gt;=80% var) · k=3 regimes</text>

      {/* Connector down to Output & Automation */}
      <line x1="158" y1="228" x2="158" y2="248" className="diag-divider" />
      <line x1="440" y1="228" x2="440" y2="248" className="diag-divider" />
      <line x1="722" y1="228" x2="722" y2="248" className="diag-divider" />
      <line x1="158" y1="248" x2="722" y2="248" className="diag-divider" />
      <line x1="250" y1="248" x2="250" y2="264" className="diag-arrow" />
      <polygon points="245,260 255,260 250,268" className="diag-arrow-head" />
      <line x1="650" y1="248" x2="650" y2="264" className="diag-arrow" />
      <polygon points="645,260 655,260 650,268" className="diag-arrow-head" />

      {/* Row 3: Output + Automated Refresh */}
      <rect x="20" y="268" width="460" height="56" rx="6" className="diag-box" />
      <text x="36" y="291" className="diag-box-title">Static Reports &amp; GitHub Pages Site (Phase 6)</text>
      <text x="36" y="309" className="diag-box-mono">Canonical summaries · Frozen splits · Public visualizations</text>

      <rect x="500" y="268" width="360" height="56" rx="6" className="diag-box-accent" />
      <text x="516" y="291" className="diag-box-title">Scheduled Live Refresh (GitHub Actions)</text>
      <text x="516" y="309" className="diag-box-mono">Daily 02:17 / Monthly 02:47 UTC · Frozen scoring</text>
    </svg>
  );
}

function SvaFlowDiagram() {
  return (
    <svg
      className="editorial-diagram__svg"
      viewBox="0 0 880 236"
      role="img"
      aria-labelledby="sva-diag-title sva-diag-desc"
    >
      <title id="sva-diag-title">Smart Visualization Agent Request and Rendering Flow</title>
      <desc id="sva-diag-desc">
        Local FastAPI backend ingests CSV or XLSX datasets via Pandas and OpenPyXL, parses natural
        language prompts using either an optional local GPT4All model or a rule-based heuristic
        fallback, builds a Plotly Express figure JSON payload, and sends it to the browser where
        Plotly.js loaded from cdn.plot.ly renders the interactive chart.
      </desc>

      <rect x="20" y="24" width="184" height="86" rx="6" className="diag-box" />
      <text x="36" y="50" className="diag-box-title">1. Dataset Upload</text>
      <text x="36" y="70" className="diag-box-sub">CSV / XLSX files</text>
      <text x="36" y="90" className="diag-box-mono">Pandas · OpenPyXL</text>

      <line x1="204" y1="67" x2="228" y2="67" className="diag-arrow" />
      <polygon points="226,62 226,72 234,67" className="diag-arrow-head" />

      <rect x="234" y="24" width="212" height="86" rx="6" className="diag-box-accent" />
      <text x="250" y="50" className="diag-box-title">2. Hybrid Parser</text>
      <text x="250" y="70" className="diag-box-sub">GPT4All local LLM (optional)</text>
      <text x="250" y="90" className="diag-box-mono">or heuristic regex fallback</text>

      <line x1="446" y1="67" x2="470" y2="67" className="diag-arrow" />
      <polygon points="468,62 468,72 476,67" className="diag-arrow-head" />

      <rect x="476" y="24" width="184" height="86" rx="6" className="diag-box" />
      <text x="492" y="50" className="diag-box-title">3. Figure Build</text>
      <text x="492" y="70" className="diag-box-sub">Plotly Express JSON</text>
      <text x="492" y="90" className="diag-box-mono">core/visualization.py</text>

      <line x1="660" y1="67" x2="684" y2="67" className="diag-arrow" />
      <polygon points="682,62 682,72 690,67" className="diag-arrow-head" />

      <rect x="690" y="24" width="170" height="86" rx="6" className="diag-panel" />
      <text x="706" y="50" className="diag-label-copper">BROWSER</text>
      <text x="706" y="70" className="diag-box-title">4. Render Chart</text>
      <text x="706" y="90" className="diag-box-mono">Plotly.js (CDN)</text>

      {/* Bottom boundary callout */}
      <rect x="20" y="142" width="640" height="68" rx="6" className="diag-panel" />
      <text x="38" y="168" className="diag-label-copper">LOCAL BACKEND BOUNDARY (FASTAPI)</text>
      <text x="38" y="190" className="diag-box-sub">
        Dataset parsing, GPT4All inference (orca-mini-3b Q4), and rule-based fallback execute locally.
      </text>

      <rect x="678" y="142" width="182" height="68" rx="6" className="diag-panel" />
      <text x="694" y="168" className="diag-label-copper">EXTERNAL ASSETS</text>
      <text x="694" y="186" className="diag-box-mono">cdn.plot.ly (2.24.1)</text>
      <text x="694" y="201" className="diag-box-mono">fonts.googleapis.com</text>
    </svg>
  );
}

export default function CaseStudyDiagram({ diagramId, caption }: CaseStudyDiagramProps) {
  return (
    <figure className="editorial-diagram">
      <div className="editorial-diagram__frame">
        {diagramId === "axora-architecture" ? (
          <AxoraArchitectureDiagram />
        ) : diagramId === "nexus-architecture" ? (
          <NexusArchitectureDiagram />
        ) : diagramId === "urban-aqi-pipeline" ? (
          <UrbanAqiPipelineDiagram />
        ) : diagramId === "sva-flow" ? (
          <SvaFlowDiagram />
        ) : (
          <AeroLoadPipelineDiagram />
        )}
      </div>
      {caption ? <figcaption className="editorial-diagram__caption">{caption}</figcaption> : null}
    </figure>
  );
}
