import { useState, useRef, useCallback } from "react";

// ── Styles injected globally ──────────────────────────────────────────────────
const GLOBAL_STYLE = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --navy:   #0D1B3E;
  --teal:   #00C9B1;
  --lteal:  #00F5D4;
  --amber:  #F59E0B;
  --red:    #EF4444;
  --green:  #22C55E;
  --mgray:  #1E293B;
  --lgray:  #64748B;
  --bg:     #07111F;
  --surface:#0F1F38;
  --border: #1E2D4A;
  --text:   #E2E8F0;
  --muted:  #94A3B8;
}

body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; }

.app {
  min-height: 100vh;
  background: var(--bg);
  background-image:
    radial-gradient(ellipse 60% 40% at 80% 10%, rgba(0,201,177,0.07) 0%, transparent 60%),
    radial-gradient(ellipse 40% 30% at 5% 90%, rgba(245,158,11,0.05) 0%, transparent 50%);
}

.header {
  padding: 24px 40px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(12px);
  position: sticky; top: 0; z-index: 50;
  background: rgba(7,17,31,0.85);
}

.logo-badge {
  background: var(--teal);
  color: var(--navy);
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: 4px;
}

.header-title {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 18px;
  color: var(--text);
}
.header-sub { font-size: 12px; color: var(--muted); font-weight: 300; }

.main { max-width: 980px; margin: 0 auto; padding: 48px 24px 80px; }

.hero-label {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.15em;
  color: var(--teal);
  text-transform: uppercase;
  margin-bottom: 12px;
}

.hero-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.05;
  color: var(--text);
  margin-bottom: 16px;
}

.hero-title span { color: var(--teal); }

.hero-desc {
  font-size: 15px;
  color: var(--muted);
  line-height: 1.7;
  max-width: 560px;
  margin-bottom: 40px;
}

/* Upload zone */
.upload-zone {
  border: 2px dashed var(--border);
  border-radius: 16px;
  padding: 56px 32px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
  background: var(--surface);
  position: relative;
  overflow: hidden;
}
.upload-zone:hover, .upload-zone.drag-over {
  border-color: var(--teal);
  background: rgba(0,201,177,0.04);
}
.upload-zone input[type=file] {
  position: absolute; inset: 0; opacity: 0; cursor: pointer;
}
.upload-icon {
  font-size: 40px;
  margin-bottom: 16px;
  display: block;
}
.upload-title {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 18px;
  color: var(--text);
  margin-bottom: 8px;
}
.upload-sub { font-size: 13px; color: var(--muted); }
.upload-pill {
  display: inline-block;
  margin-top: 16px;
  padding: 6px 16px;
  border-radius: 999px;
  background: rgba(0,201,177,0.12);
  color: var(--teal);
  font-size: 12px;
  font-family: 'DM Mono', monospace;
  letter-spacing: 0.06em;
}

.file-ready {
  display: flex; align-items: center; gap: 12px;
  background: rgba(0,201,177,0.08);
  border: 1px solid rgba(0,201,177,0.2);
  border-radius: 10px;
  padding: 14px 20px;
  margin-top: 16px;
}
.file-icon { font-size: 22px; }
.file-name { font-family: 'DM Mono', monospace; font-size: 13px; color: var(--teal); }
.file-size { font-size: 11px; color: var(--muted); margin-top: 2px; }
.remove-btn {
  margin-left: auto;
  background: none; border: none; cursor: pointer;
  color: var(--lgray); font-size: 18px;
  transition: color 0.15s;
}
.remove-btn:hover { color: var(--red); }

/* Button */
.btn-analyze {
  display: flex; align-items: center; gap: 10px;
  margin-top: 24px;
  padding: 14px 32px;
  background: var(--teal);
  color: var(--navy);
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 15px;
  border: none; border-radius: 10px;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s, box-shadow 0.2s;
  box-shadow: 0 4px 20px rgba(0,201,177,0.3);
}
.btn-analyze:hover { background: var(--lteal); transform: translateY(-1px); box-shadow: 0 6px 24px rgba(0,201,177,0.4); }
.btn-analyze:active { transform: translateY(0); }
.btn-analyze:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

/* Progress */
.progress-block {
  margin-top: 32px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
}
.progress-label {
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  color: var(--teal);
  margin-bottom: 12px;
  display: flex; align-items: center; gap: 8px;
}
.progress-bar-bg {
  height: 6px; border-radius: 999px;
  background: var(--border);
  overflow: hidden;
}
.progress-bar-fill {
  height: 100%; border-radius: 999px;
  background: linear-gradient(90deg, var(--teal), var(--lteal));
  transition: width 0.4s ease;
}
.progress-steps { margin-top: 16px; display: flex; flex-direction: column; gap: 8px; }
.progress-step {
  display: flex; align-items: center; gap: 10px;
  font-size: 13px; color: var(--muted);
  transition: color 0.2s;
}
.progress-step.active { color: var(--teal); }
.progress-step.done { color: var(--green); }
.step-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--border); flex-shrink: 0;
  transition: background 0.2s;
}
.progress-step.active .step-dot { background: var(--teal); animation: pulse-dot 1s infinite; }
.progress-step.done .step-dot { background: var(--green); }
@keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.4} }

/* Results */
.results-header {
  margin-top: 48px;
  margin-bottom: 8px;
  display: flex; align-items: baseline; gap: 12px;
}
.results-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800; font-size: 22px; color: var(--text);
}
.results-count {
  font-family: 'DM Mono', monospace; font-size: 12px; color: var(--muted);
}

.score-row {
  display: flex; gap: 12px; flex-wrap: wrap;
  margin-bottom: 28px;
}
.score-chip {
  display: flex; align-items: center; gap: 7px;
  padding: 8px 16px;
  border-radius: 8px;
  font-family: 'DM Mono', monospace;
  font-size: 13px;
  font-weight: 500;
}
.chip-v { background: rgba(34,197,94,0.1);  color: var(--green); border: 1px solid rgba(34,197,94,0.2); }
.chip-i { background: rgba(245,158,11,0.1); color: var(--amber); border: 1px solid rgba(245,158,11,0.2); }
.chip-f { background: rgba(239,68,68,0.1);  color: var(--red);   border: 1px solid rgba(239,68,68,0.2); }

/* Claim cards */
.claims-list { display: flex; flex-direction: column; gap: 14px; }

.claim-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 0.2s;
}
.claim-card:hover { border-color: #2a4060; }
.claim-card.verified  { border-left: 3px solid var(--green); }
.claim-card.inaccurate{ border-left: 3px solid var(--amber); }
.claim-card.false     { border-left: 3px solid var(--red);   }

.claim-top {
  display: flex; align-items: flex-start; gap: 14px;
  padding: 18px 20px;
}
.verdict-badge {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 6px;
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-top: 2px;
}
.badge-verified   { background: rgba(34,197,94,0.15);  color: var(--green); }
.badge-inaccurate { background: rgba(245,158,11,0.15); color: var(--amber); }
.badge-false      { background: rgba(239,68,68,0.15);  color: var(--red);   }

.claim-content { flex: 1; min-width: 0; }
.claim-text {
  font-size: 14px;
  color: var(--text);
  line-height: 1.6;
  margin-bottom: 8px;
}
.claim-type {
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  color: var(--lgray);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.claim-detail {
  padding: 14px 20px 18px;
  border-top: 1px solid var(--border);
  background: rgba(0,0,0,0.15);
}
.detail-row { display: flex; gap: 10px; margin-bottom: 10px; align-items: flex-start; }
.detail-row:last-child { margin-bottom: 0; }
.detail-icon { font-size: 14px; flex-shrink: 0; margin-top: 1px; }
.detail-label {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  color: var(--lgray);
  min-width: 90px;
  flex-shrink: 0;
  margin-top: 2px;
}
.detail-value {
  font-size: 13px;
  color: var(--muted);
  line-height: 1.5;
}
.detail-value.correct { color: var(--green); font-weight: 500; }
.detail-value.source { color: var(--teal); }

/* Spinner */
.spin { animation: spin 1s linear infinite; display: inline-block; }
@keyframes spin { to { transform: rotate(360deg); } }

/* Summary footer */
.summary-box {
  margin-top: 32px;
  background: linear-gradient(135deg, rgba(0,201,177,0.06) 0%, rgba(0,0,0,0) 100%);
  border: 1px solid rgba(0,201,177,0.15);
  border-radius: 12px;
  padding: 24px;
}
.summary-title {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: var(--teal);
  margin-bottom: 12px;
}
.summary-text { font-size: 14px; color: var(--muted); line-height: 1.7; }
.summary-text strong { color: var(--text); }

.reset-btn {
  margin-top: 32px;
  padding: 10px 24px;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--muted);
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}
.reset-btn:hover { border-color: var(--teal); color: var(--teal); }

.error-box {
  margin-top: 24px;
  background: rgba(239,68,68,0.08);
  border: 1px solid rgba(239,68,68,0.2);
  border-radius: 10px;
  padding: 16px 20px;
  color: var(--red);
  font-size: 13px;
}
`;

// ── Helper: read PDF as base64 ────────────────────────────────────────────────
function readFileAsBase64(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result.split(",")[1]);
    r.onerror = () => rej(new Error("Read failed"));
    r.readAsDataURL(file);
  });
}

// ── Anthropic API call ────────────────────────────────────────────────────────
async function callClaude(messages, system = "", tools = []) {
  const body = {
    model: "claude-sonnet-4-20250514",
    max_tokens: 1000,
    system,
    messages,
  };
  if (tools.length > 0) body.tools = tools;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  const text = data.content.filter(b => b.type === "text").map(b => b.text).join("");
  return text;
}

// ── Step 1: Extract claims from PDF ──────────────────────────────────────────
async function extractClaims(base64Pdf) {
  const system = `You are a fact-checking assistant. Extract specific verifiable claims from the document.
Focus ONLY on: statistics with numbers/percentages, dates of events, financial figures, technical specifications, study results, market data.
Respond ONLY with valid JSON (no markdown, no preamble). Format:
{"claims": [{"id":"c1","text":"full claim text","type":"statistic|date|financial|technical|study"},...]}
Extract 6-12 claims. If fewer exist, extract all. Skip vague opinions.`;

  const text = await callClaude([{
    role: "user",
    content: [
      { type: "document", source: { type: "base64", media_type: "application/pdf", data: base64Pdf } },
      { type: "text", text: "Extract all specific verifiable claims from this document." }
    ]
  }], system);

  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);
  return parsed.claims || [];
}

// ── Step 2: Verify claims with web search ─────────────────────────────────────
async function verifyClaimsWithSearch(claims) {
  // Build one prompt that asks Claude to verify all claims using web search
  const system = `You are a rigorous fact-checker with access to web search. 
Verify each provided claim against real-world data.
For each claim determine: VERIFIED (accurate), INACCURATE (wrong or outdated number/date/figure), or FALSE (completely unsupported or fabricated).
Respond ONLY with valid JSON (no markdown, no preamble). Format:
{"results":[{"id":"c1","verdict":"verified|inaccurate|false","explanation":"1-2 sentence explanation","correct_fact":"the real fact if inaccurate/false, else null","source":"source name or URL if known, else null"},...]}`;

  const claimsList = claims.map((c, i) => `${i + 1}. [${c.id}] (${c.type}): ${c.text}`).join("\n");

  const text = await callClaude(
    [{ role: "user", content: `Please verify these claims from a marketing document:\n\n${claimsList}\n\nSearch for current data for each claim and classify each as verified, inaccurate, or false.` }],
    system,
    [{ type: "web_search_20250305", name: "web_search" }]
  );

  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);
  return parsed.results || [];
}

// ── Step 3: Generate summary ──────────────────────────────────────────────────
async function generateSummary(claims, results) {
  const verified = results.filter(r => r.verdict === "verified").length;
  const inaccurate = results.filter(r => r.verdict === "inaccurate").length;
  const falseCount = results.filter(r => r.verdict === "false").length;

  const system = `You are a fact-checking expert. Write a brief (2-3 sentences) editorial summary of the fact-check results.
Be direct and professional. Mention specific patterns if notable (e.g. outdated stats, specific categories of errors).
Start with "This document..." Do NOT use markdown.`;

  const summary = await callClaude([{
    role: "user",
    content: `Fact-check summary: ${verified} verified, ${inaccurate} inaccurate, ${falseCount} false out of ${claims.length} total claims.
Notable issues: ${results.filter(r => r.verdict !== "verified").map(r => r.explanation).join(" | ")}`
  }], system);

  return summary;
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | analyzing | done | error
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(-1);
  const [claims, setClaims] = useState([]);
  const [results, setResults] = useState([]);
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef();

  const steps = [
    "Reading PDF & identifying claims…",
    "Cross-referencing claims with live web data…",
    "Generating verdict report…",
  ];

  const handleFile = useCallback((f) => {
    if (f && f.type === "application/pdf") {
      setFile(f);
      setError("");
    } else {
      setError("Please upload a PDF file.");
    }
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  }, [handleFile]);

  const analyze = async () => {
    if (!file) return;
    setPhase("analyzing");
    setProgress(5);
    setActiveStep(0);
    setError("");
    setClaims([]);
    setResults([]);
    setSummary("");

    try {
      const b64 = await readFileAsBase64(file);

      // Step 1: extract
      setProgress(15);
      const extractedClaims = await extractClaims(b64);
      setClaims(extractedClaims);
      setProgress(40);
      setActiveStep(1);

      // Step 2: verify
      const verificationResults = await verifyClaimsWithSearch(extractedClaims);
      setResults(verificationResults);
      setProgress(80);
      setActiveStep(2);

      // Step 3: summary
      const sum = await generateSummary(extractedClaims, verificationResults);
      setSummary(sum);
      setProgress(100);

      setTimeout(() => setPhase("done"), 300);
    } catch (e) {
      console.error(e);
      setError(e.message || "An unexpected error occurred. Please try again.");
      setPhase("error");
    }
  };

  const reset = () => {
    setFile(null); setPhase("idle"); setProgress(0); setActiveStep(-1);
    setClaims([]); setResults([]); setSummary(""); setError("");
  };

  // Merge claims + results
  const merged = claims.map(c => ({
    ...c,
    ...(results.find(r => r.id === c.id) || {})
  }));

  const verdictCounts = {
    verified: merged.filter(m => m.verdict === "verified").length,
    inaccurate: merged.filter(m => m.verdict === "inaccurate").length,
    false: merged.filter(m => m.verdict === "false").length,
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_STYLE }} />
      <div className="app">
        {/* Header */}
        <header className="header">
          <span className="logo-badge">GEO</span>
          <div>
            <div className="header-title">Fact-Check Agent</div>
            <div className="header-sub">Truth Layer for AI-Generated Content</div>
          </div>
        </header>

        <main className="main">
          {/* Hero */}
          <div className="hero-label">AI-Powered · Live Web Verification · v1.0</div>
          <h1 className="hero-title">
            Find the lies<br />
            <span>before they ship.</span>
          </h1>
          <p className="hero-desc">
            Upload a PDF containing marketing content, press releases, or research reports.
            The agent extracts every verifiable claim and cross-references it against live web data —
            flagging outdated stats, wrong numbers, and fabricated facts.
          </p>

          {/* Upload */}
          {phase === "idle" || phase === "error" ? (
            <>
              <div
                className={`upload-zone${dragging ? " drag-over" : ""}`}
                onDragOver={e => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                onClick={() => !file && inputRef.current?.click()}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={e => handleFile(e.target.files[0])}
                />
                {!file ? (
                  <>
                    <span className="upload-icon">📄</span>
                    <div className="upload-title">Drop your PDF here</div>
                    <div className="upload-sub">or click to browse files</div>
                    <span className="upload-pill">PDF only · Max 10MB</span>
                  </>
                ) : (
                  <span className="upload-icon">✅</span>
                )}
              </div>

              {file && (
                <div className="file-ready">
                  <span className="file-icon">📑</span>
                  <div>
                    <div className="file-name">{file.name}</div>
                    <div className="file-size">{(file.size / 1024).toFixed(1)} KB</div>
                  </div>
                  <button className="remove-btn" onClick={reset}>✕</button>
                </div>
              )}

              {error && <div className="error-box">⚠ {error}</div>}

              <button
                className="btn-analyze"
                onClick={analyze}
                disabled={!file}
              >
                <span>🔍</span>
                Run Fact-Check Analysis
              </button>
            </>
          ) : null}

          {/* Progress */}
          {phase === "analyzing" && (
            <div className="progress-block">
              <div className="progress-label">
                <span className="spin">⟳</span>
                Analyzing document…
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
              </div>
              <div className="progress-steps">
                {steps.map((st, i) => (
                  <div
                    key={i}
                    className={`progress-step${i < activeStep ? " done" : i === activeStep ? " active" : ""}`}
                  >
                    <span className="step-dot" />
                    {i < activeStep ? "✓ " : ""}{st}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {phase === "done" && (
            <>
              <div className="results-header">
                <div className="results-title">Fact-Check Report</div>
                <div className="results-count">{merged.length} claims analyzed</div>
              </div>

              <div className="score-row">
                <div className="score-chip chip-v">✓ {verdictCounts.verified} Verified</div>
                <div className="score-chip chip-i">⚠ {verdictCounts.inaccurate} Inaccurate</div>
                <div className="score-chip chip-f">✗ {verdictCounts.false} False</div>
              </div>

              <div className="claims-list">
                {merged.map((claim) => {
                  const verdict = claim.verdict || "false";
                  const badgeClass = { verified: "badge-verified", inaccurate: "badge-inaccurate", false: "badge-false" }[verdict] || "badge-false";
                  const cardClass = { verified: "verified", inaccurate: "inaccurate", false: "false" }[verdict] || "false";
                  const icon = { verified: "✓", inaccurate: "⚠", false: "✗" }[verdict] || "✗";

                  return (
                    <div key={claim.id} className={`claim-card ${cardClass}`}>
                      <div className="claim-top">
                        <span className={`verdict-badge ${badgeClass}`}>{icon} {verdict}</span>
                        <div className="claim-content">
                          <div className="claim-text">{claim.text}</div>
                          <div className="claim-type">{claim.type}</div>
                        </div>
                      </div>
                      <div className="claim-detail">
                        {claim.explanation && (
                          <div className="detail-row">
                            <span className="detail-icon">💬</span>
                            <span className="detail-label">Finding</span>
                            <span className="detail-value">{claim.explanation}</span>
                          </div>
                        )}
                        {claim.correct_fact && (
                          <div className="detail-row">
                            <span className="detail-icon">📌</span>
                            <span className="detail-label">Correct fact</span>
                            <span className="detail-value correct">{claim.correct_fact}</span>
                          </div>
                        )}
                        {claim.source && (
                          <div className="detail-row">
                            <span className="detail-icon">🔗</span>
                            <span className="detail-label">Source</span>
                            <span className="detail-value source">{claim.source}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {summary && (
                <div className="summary-box">
                  <div className="summary-title">Editorial Summary</div>
                  <div className="summary-text">{summary}</div>
                </div>
              )}

              <button className="reset-btn" onClick={reset}>← Analyze Another Document</button>
            </>
          )}
        </main>
      </div>
    </>
  );
}
