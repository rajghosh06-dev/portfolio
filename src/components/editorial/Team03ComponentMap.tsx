export default function Team03ComponentMap() {
  return (
    <figure className="editorial-diagram">
      <div className="editorial-diagram__frame">
        <svg
          className="editorial-diagram__svg"
          viewBox="0 0 880 278"
          role="img"
          aria-labelledby="sciml-diag-title sciml-diag-desc"
        >
          <title id="sciml-diag-title">Collaborative Scientific Machine Learning Component Map</title>
          <desc id="sciml-diag-desc">
            Component map showing five technical modules explored collaboratively around a shared
            dataset and common model/scale optimization objective—presented as related components
            rather than a sequential execution pipeline.
          </desc>

          {/* Shared Context Header Box */}
          <rect x="20" y="16" width="840" height="58" rx="6" className="diag-panel" />
          <text x="440" y="39" textAnchor="middle" className="diag-label-copper">
            SHARED DATASET &amp; OPTIMIZATION OBJECTIVE
          </text>
          <text x="440" y="59" textAnchor="middle" className="diag-box-sub">
            Component map of five collaborative techniques (not depicted as a sequential execution pipeline)
          </text>

          {/* Connector ticks from shared band to components */}
          <line x1="158" y1="74" x2="158" y2="96" className="diag-divider" />
          <line x1="440" y1="74" x2="440" y2="96" className="diag-divider" />
          <line x1="722" y1="74" x2="722" y2="96" className="diag-divider" />

          {/* Top Row: 3 Core Components */}
          <rect x="20" y="96" width="276" height="76" rx="6" className="diag-box-accent" />
          <text x="36" y="121" className="diag-box-title">1. Surrogate Modeling</text>
          <text x="36" y="140" className="diag-box-sub">Reflection-Symmetric 1D FNO</text>
          <text x="36" y="158" className="diag-box-mono">FlexibleFNO1d</text>

          <rect x="302" y="96" width="276" height="76" rx="6" className="diag-box" />
          <text x="318" y="121" className="diag-box-title">2. Uncertainty Quantification</text>
          <text x="318" y="140" className="diag-box-sub">Noise-Calibrated Conformal Pred.</text>
          <text x="318" y="158" className="diag-box-mono">90% nominal uncertainty bands</text>

          <rect x="584" y="96" width="276" height="76" rx="6" className="diag-box" />
          <text x="600" y="121" className="diag-box-title">3. Distribution Shift Check</text>
          <text x="600" y="140" className="diag-box-sub">Out-of-Distribution Detection</text>
          <text x="600" y="158" className="diag-box-mono">rank_max detector</text>

          {/* Bottom Row: 2 Centered Interpretability Components */}
          <rect x="161" y="186" width="276" height="76" rx="6" className="diag-box" />
          <text x="177" y="211" className="diag-box-title">4. Equation Discovery</text>
          <text x="177" y="230" className="diag-box-sub">Governing PDE Recovery</text>
          <text x="177" y="248" className="diag-box-mono">Weak-form SINDy</text>

          <rect x="443" y="186" width="276" height="76" rx="6" className="diag-box" />
          <text x="459" y="211" className="diag-box-title">5. Explainability</text>
          <text x="459" y="230" className="diag-box-sub">Input Sensitivity Attribution</text>
          <text x="459" y="248" className="diag-box-mono">Integrated Gradients</text>
        </svg>
      </div>
      <figcaption className="editorial-diagram__caption">
        Component map summarizing the five technical building blocks explored collaboratively during
        the Scientific ML project. Shown as related components rather than an asserted sequential
        runtime pipeline.
      </figcaption>
    </figure>
  );
}
