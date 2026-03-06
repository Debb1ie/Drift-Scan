import { useState, useRef, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,300;0,400;1,300&display=swap');`;

/* ── LIVE CLAUDE API CALL ─────────────────────────────── */
async function analyzeWithClaude(text) {
  const prompt = `You are DriftScan, an advanced AI forensics system trained to detect invisible manipulation patterns in online content. Analyze the following text for:

1. NARRATIVE FRAMING — How is reality being framed? What assumptions are baked in?
2. EMOTIONAL LOADING — Words/phrases engineered to trigger emotion rather than inform
3. BIAS VECTORS — Political, commercial, ideological, or social bias patterns
4. OMISSION SIGNALS — What's conspicuously absent? What questions does it avoid?
5. MANIPULATION TACTICS — Specific rhetorical tricks (false dichotomy, appeal to fear, bandwagon, etc.)
6. TRUST SCORE — Overall trustworthiness as a percentage (0-100)
7. DRIFT RISK — How likely this content has been altered from a neutral original (LOW/MEDIUM/HIGH/CRITICAL)

Return ONLY valid JSON in exactly this structure, no markdown, no explanation:
{
  "trustScore": 73,
  "driftRisk": "MEDIUM",
  "driftRiskScore": 45,
  "summary": "One sentence forensic summary of the content's manipulation profile",
  "dominantTactic": "Name of the single most used manipulation tactic",
  "findings": [
    {
      "category": "NARRATIVE FRAMING",
      "severity": "HIGH",
      "severityScore": 78,
      "headline": "Short punchy finding title",
      "detail": "2-3 sentence detailed explanation of what was found and why it matters",
      "flaggedPhrases": ["phrase one", "phrase two", "phrase three"]
    },
    {
      "category": "EMOTIONAL LOADING",
      "severity": "MEDIUM",
      "severityScore": 52,
      "headline": "Short punchy finding title",
      "detail": "2-3 sentence explanation",
      "flaggedPhrases": ["phrase one", "phrase two"]
    },
    {
      "category": "BIAS VECTORS",
      "severity": "LOW",
      "severityScore": 28,
      "headline": "Short punchy finding title",
      "detail": "2-3 sentence explanation",
      "flaggedPhrases": ["phrase one"]
    },
    {
      "category": "OMISSION SIGNALS",
      "severity": "HIGH",
      "severityScore": 71,
      "headline": "Short punchy finding title",
      "detail": "2-3 sentence explanation",
      "flaggedPhrases": []
    },
    {
      "category": "MANIPULATION TACTICS",
      "severity": "MEDIUM",
      "severityScore": 60,
      "headline": "Short punchy finding title",
      "detail": "2-3 sentence explanation",
      "flaggedPhrases": ["phrase one", "phrase two"]
    }
  ],
  "recommendation": "One specific actionable recommendation for the reader",
  "verdict": "CLEAN | SUSPICIOUS | MANIPULATED | WEAPONIZED"
}

The text to analyze:
"""
${text}
"""`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "placeholder",
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }]
    })
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`API ${response.status}: ${err}`);
  }
  const data = await response.json();
  const raw = data.content.map(b => b.text || "").join("");
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) throw new Error("No JSON found in response");
  return JSON.parse(match[0]);
}

/* ── SEVERITY CONFIG ─────────────────────────────────── */
const SEVERITY = {
  LOW:      { color: "#4ADE80", bg: "rgba(74,222,128,0.08)",  border: "rgba(74,222,128,0.25)",  label: "LOW" },
  MEDIUM:   { color: "#FBBF24", bg: "rgba(251,191,36,0.08)",  border: "rgba(251,191,36,0.25)",  label: "MED" },
  HIGH:     { color: "#F97316", bg: "rgba(249,115,22,0.08)",  border: "rgba(249,115,22,0.25)",  label: "HIGH" },
  CRITICAL: { color: "#EF4444", bg: "rgba(239,68,68,0.08)",   border: "rgba(239,68,68,0.25)",   label: "CRIT" },
};

const VERDICT = {
  CLEAN:       { color: "#4ADE80", label: "CLEAN",       glyph: "✓", desc: "No significant manipulation detected" },
  SUSPICIOUS:  { color: "#FBBF24", label: "SUSPICIOUS",  glyph: "⚠", desc: "Mild bias patterns present" },
  MANIPULATED: { color: "#F97316", label: "MANIPULATED", glyph: "⚡", desc: "Active narrative manipulation" },
  WEAPONIZED:  { color: "#EF4444", label: "WEAPONIZED",  glyph: "☢", desc: "Sophisticated influence operation" },
};

const DRIFT = {
  LOW:      { color: "#4ADE80", width: "20%" },
  MEDIUM:   { color: "#FBBF24", width: "50%" },
  HIGH:     { color: "#F97316", width: "75%" },
  CRITICAL: { color: "#EF4444", width: "100%" },
};

/* ── ANIMATED COUNTER ──────────────────────────────── */
function Counter({ value, duration = 1200 }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value, duration]);
  return display;
}

/* ── SCORE ARC ─────────────────────────────────────── */
function TrustArc({ score }) {
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const dash = (score / 100) * circ * 0.75;
  const color = score > 70 ? "#4ADE80" : score > 40 ? "#FBBF24" : "#EF4444";

  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <defs>
        <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={color}/>
        </linearGradient>
      </defs>
      {/* track */}
      <circle cx="70" cy="70" r={radius} fill="none"
        stroke="rgba(255,255,255,0.06)" strokeWidth="8"
        strokeDasharray={`${circ * 0.75} ${circ}`}
        strokeDashoffset={0}
        strokeLinecap="round"
        transform="rotate(135 70 70)"
      />
      {/* fill */}
      <circle cx="70" cy="70" r={radius} fill="none"
        stroke="url(#arcGrad)" strokeWidth="8"
        strokeDasharray={`${dash} ${circ}`}
        strokeDashoffset={0}
        strokeLinecap="round"
        transform="rotate(135 70 70)"
        style={{ transition: "stroke-dasharray 1.4s cubic-bezier(0.16,1,0.3,1)" }}
      />
      <text x="70" y="64" textAnchor="middle"
        fontFamily="'Bebas Neue',sans-serif" fontSize="30" fill={color}>
        <Counter value={score}/>
      </text>
      <text x="70" y="82" textAnchor="middle"
        fontFamily="'IBM Plex Mono',monospace" fontSize="9"
        fill="rgba(255,255,255,0.35)" letterSpacing="2">
        TRUST
      </text>
    </svg>
  );
}

/* ── SCAN LINE ANIMATION ──────────────────────────── */
function ScanLines() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: 16 }}>
      <div style={{
        position: "absolute", left: 0, right: 0, height: 2,
        background: "linear-gradient(90deg, transparent, rgba(0,255,180,0.6), transparent)",
        animation: "scanline 2s linear infinite",
        boxShadow: "0 0 20px rgba(0,255,180,0.4)"
      }}/>
      {Array.from({length: 40}).map((_,i) => (
        <div key={i} style={{
          position: "absolute", left: 0, right: 0,
          top: `${i * 2.5}%`, height: "1px",
          background: "rgba(0,255,180,0.015)"
        }}/>
      ))}
    </div>
  );
}

/* ── FINDING CARD ─────────────────────────────────── */
function FindingCard({ finding, index }) {
  const [expanded, setExpanded] = useState(false);
  const sev = SEVERITY[finding.severity] || SEVERITY.MEDIUM;

  return (
    <div
      onClick={() => setExpanded(e => !e)}
      style={{
        border: `1px solid ${expanded ? sev.border : "rgba(255,255,255,0.07)"}`,
        borderRadius: 12,
        background: expanded ? sev.bg : "rgba(255,255,255,0.02)",
        padding: "16px 18px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        animation: `fadeUp 0.5s ${index * 0.08}s ease both`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* severity bar */}
        <div style={{
          width: 3, height: 36, borderRadius: 2,
          background: sev.color, flexShrink: 0,
          boxShadow: `0 0 8px ${sev.color}60`
        }}/>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
              color: sev.color, letterSpacing: "0.15em", fontWeight: 500,
              background: sev.bg, border: `1px solid ${sev.border}`,
              padding: "2px 7px", borderRadius: 4,
            }}>
              {sev.label}
            </span>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
              color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em"
            }}>
              {finding.category}
            </span>
          </div>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif", fontSize: 17,
            letterSpacing: "0.05em", color: "rgba(255,255,255,0.88)",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
          }}>
            {finding.headline}
          </div>
        </div>

        {/* mini bar */}
        <div style={{ width: 52, flexShrink: 0 }}>
          <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${finding.severityScore}%`,
              background: sev.color, borderRadius: 2,
              transition: "width 1s ease", boxShadow: `0 0 6px ${sev.color}60`
            }}/>
          </div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
            color: "rgba(255,255,255,0.25)", marginTop: 4, textAlign: "right"
          }}>
            {finding.severityScore}%
          </div>
        </div>

        <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, flexShrink: 0 }}>
          {expanded ? "▲" : "▼"}
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{
            fontFamily: "'Crimson Pro', serif", fontSize: 16, fontWeight: 300,
            color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: 14
          }}>
            {finding.detail}
          </p>
          {finding.flaggedPhrases?.length > 0 && (
            <div>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                color: "rgba(255,255,255,0.25)", letterSpacing: "0.2em", marginBottom: 8
              }}>
                FLAGGED PHRASES
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {finding.flaggedPhrases.map((p, i) => (
                  <span key={i} style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
                    color: sev.color, background: sev.bg,
                    border: `1px solid ${sev.border}`,
                    padding: "3px 10px", borderRadius: 4, fontStyle: "italic"
                  }}>
                    "{p}"
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ── EXAMPLE TEXTS ─────────────────────────────────── */
const EXAMPLES = [
  {
    label: "News Article",
    text: `The radical left-wing extremists in Congress are once again attempting to destroy America's economic freedom with their latest socialist spending scheme. Hard-working taxpayers are being forced to foot the bill for this reckless agenda that will inevitably lead to skyrocketing inflation and national bankruptcy. Real Americans across the heartland are fighting back against this unprecedented assault on their values and livelihoods. Experts warn this could be the most devastating policy decision in a generation.`
  },
  {
    label: "Product Review",
    text: `Everyone is switching to this amazing supplement! I lost 23 pounds in just 2 weeks without changing anything about my diet or exercise routine. Doctors don't want you to know about this ancient secret that Big Pharma has been hiding for decades. My friend's cousin who is a nutritionist said this is the only thing that actually works. Don't miss out - thousands of people are already transforming their lives and you could be next. Limited supply available.`
  },
  {
    label: "Wikipedia-style",
    text: `The theory, which some controversial fringe scientists allegedly support, claims that climate patterns have shifted marginally in recent decades. While a small number of so-called experts maintain this position, many respected authorities in the field remain skeptical of these unproven assertions. The debate, which has unfortunately become politicized by certain interest groups, continues to divide the scientific community. Further research, presumably funded by agenda-driven organizations, is supposedly ongoing.`
  }
];

/* ── MAIN APP ──────────────────────────────────────── */
export default function DriftScan() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("idle"); // idle | scanning | done | error
  const [result, setResult] = useState(null);
  const [scanStep, setScanStep] = useState(0);
  const [error, setError] = useState("");
  const textareaRef = useRef(null);

  const SCAN_STEPS = [
    "Parsing linguistic structure...",
    "Mapping emotional valence vectors...",
    "Running bias pattern recognition...",
    "Detecting rhetorical fingerprints...",
    "Cross-referencing manipulation taxonomy...",
    "Computing trust confidence score...",
    "Rendering forensics report...",
  ];

  const handleScan = async () => {
    if (!text.trim() || text.trim().length < 40) return;
    setPhase("scanning");
    setResult(null);
    setScanStep(0);
    setError("");

    // Cycle through step labels while waiting
    const interval = setInterval(() => {
      setScanStep(s => (s + 1) % SCAN_STEPS.length);
    }, 700);

    try {
      const data = await analyzeWithClaude(text.trim());
      clearInterval(interval);
      setResult(data);
      setPhase("done");
    } catch (e) {
      clearInterval(interval);
      setError("Analysis failed. Check your connection or try again.");
      setPhase("error");
    }
  };

  const reset = () => {
    setPhase("idle");
    setResult(null);
    setText("");
    setError("");
  };

  const verdict = result ? (VERDICT[result.verdict] || VERDICT.SUSPICIOUS) : null;
  const drift = result ? (DRIFT[result.driftRisk] || DRIFT.MEDIUM) : null;

  return (
    <>
      <style>{FONTS}</style>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080b12; color: #fff; min-height: 100vh; }
        ::selection { background: rgba(0,255,180,0.15); }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: rgba(0,255,180,0.2); border-radius: 2px; }

        @keyframes scanline {
          0% { top: -2px; }
          100% { top: 102%; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; } 50% { opacity: 0; }
        }
        @keyframes grid-move {
          from { transform: translateY(0); }
          to { transform: translateY(40px); }
        }
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes flicker {
          0%,97%,100% { opacity: 1; }
          98% { opacity: 0.4; }
          99% { opacity: 0.8; }
        }
        textarea:focus { outline: none; }
        textarea::placeholder { color: rgba(255,255,255,0.18); }
        .scan-btn:hover { background: rgba(0,255,180,0.12) !important; transform: translateY(-1px); }
        .scan-btn:active { transform: translateY(0); }
        .example-btn:hover { border-color: rgba(0,255,180,0.35) !important; color: rgba(0,255,180,0.8) !important; }
      `}</style>

      {/* Background grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "linear-gradient(rgba(0,255,180,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,180,0.025) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        animation: "grid-move 8s linear infinite",
        opacity: 0.6,
      }}/>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 860, margin: "0 auto", padding: "48px 24px 100px" }}>

        {/* ── HEADER ── */}
        <div style={{ marginBottom: 52, animation: "fadeUp 0.7s ease both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            {/* logo mark */}
            <div style={{ position: "relative", width: 42, height: 42, flexShrink: 0 }}>
              <div style={{
                position: "absolute", inset: 0, border: "1.5px solid rgba(0,255,180,0.5)",
                borderRadius: 10, animation: "rotate-slow 8s linear infinite"
              }}/>
              <div style={{
                position: "absolute", inset: 6, border: "1px solid rgba(0,255,180,0.25)",
                borderRadius: 6, animation: "rotate-slow 5s linear infinite reverse"
              }}/>
              <div style={{
                position: "absolute", inset: "50%", transform: "translate(-50%,-50%)",
                width: 6, height: 6, borderRadius: "50%",
                background: "#00FFB4", boxShadow: "0 0 12px #00FFB4"
              }}/>
            </div>

            <div>
              <h1 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 38, letterSpacing: "0.12em",
                color: "#fff", lineHeight: 1,
                animation: "flicker 8s ease-in-out infinite",
              }}>
                DRIFT<span style={{ color: "#00FFB4" }}>SCAN</span>
              </h1>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                color: "rgba(0,255,180,0.5)", letterSpacing: "0.25em", marginTop: 2
              }}>
                AI CONTENT FORENSICS ENGINE v2.4
              </div>
            </div>

            <div style={{ marginLeft: "auto", textAlign: "right" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
                <div style={{
                  width: 6, height: 6, borderRadius: "50%", background: "#00FFB4",
                  boxShadow: "0 0 8px #00FFB4", animation: "blink 2s ease-in-out infinite"
                }}/>
                <span style={{
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                  color: "rgba(0,255,180,0.6)", letterSpacing: "0.15em"
                }}>
                  ONLINE
                </span>
              </div>
            </div>
          </div>

          <p style={{
            fontFamily: "'Crimson Pro', serif", fontSize: 19, fontWeight: 300,
            color: "rgba(255,255,255,0.45)", lineHeight: 1.6, maxWidth: 580,
            fontStyle: "italic"
          }}>
            Detect invisible manipulation, bias injection, and narrative drift in any text —
            the unsolvable problem that shapes what billions believe.
          </p>
        </div>

        {/* ── INPUT PHASE ── */}
        {(phase === "idle" || phase === "error") && (
          <div style={{ animation: "fadeUp 0.6s 0.1s ease both" }}>
            {/* textarea */}
            <div style={{ position: "relative", marginBottom: 16 }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                border: "1px solid rgba(0,255,180,0.12)",
                borderRadius: 16, pointerEvents: "none",
                boxShadow: "0 0 40px rgba(0,255,180,0.04)",
              }}/>
              <textarea
                ref={textareaRef}
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Paste any text — news article, social post, product page, Wikipedia excerpt, political speech, review, ad copy…"
                rows={9}
                style={{
                  width: "100%", background: "rgba(0,255,180,0.02)",
                  border: "1px solid rgba(0,255,180,0.15)",
                  borderRadius: 16, padding: "20px 22px",
                  color: "rgba(255,255,255,0.82)",
                  fontFamily: "'Crimson Pro', serif", fontSize: 17,
                  fontWeight: 300, lineHeight: 1.75, resize: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = "rgba(0,255,180,0.4)"}
                onBlur={e => e.target.style.borderColor = "rgba(0,255,180,0.15)"}
              />
              <div style={{
                position: "absolute", bottom: 14, right: 16,
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em"
              }}>
                {text.length} CHARS
              </div>
            </div>

            {/* example buttons */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                color: "rgba(255,255,255,0.25)", letterSpacing: "0.15em",
                display: "flex", alignItems: "center", marginRight: 4
              }}>
                TRY:
              </span>
              {EXAMPLES.map(ex => (
                <button
                  key={ex.label}
                  className="example-btn"
                  onClick={() => setText(ex.text)}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8, padding: "6px 14px",
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
                    color: "rgba(255,255,255,0.4)", cursor: "pointer",
                    letterSpacing: "0.08em", transition: "all 0.2s ease"
                  }}
                >
                  {ex.label}
                </button>
              ))}
            </div>

            {error && (
              <div style={{
                marginBottom: 16, padding: "12px 16px",
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.25)",
                borderRadius: 10,
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 12,
                color: "#EF4444"
              }}>
                ⚠ {error}
              </div>
            )}

            <button
              className="scan-btn"
              onClick={handleScan}
              disabled={text.trim().length < 40}
              style={{
                width: "100%", padding: "18px",
                background: text.trim().length >= 40 ? "rgba(0,255,180,0.08)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${text.trim().length >= 40 ? "rgba(0,255,180,0.4)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 12, cursor: text.trim().length >= 40 ? "pointer" : "default",
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
                letterSpacing: "0.2em",
                color: text.trim().length >= 40 ? "#00FFB4" : "rgba(255,255,255,0.2)",
                transition: "all 0.25s ease",
                boxShadow: text.trim().length >= 40 ? "0 0 30px rgba(0,255,180,0.08)" : "none",
              }}
            >
              INITIATE FORENSIC SCAN
            </button>
            <div style={{
              textAlign: "center", marginTop: 10,
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
              color: "rgba(255,255,255,0.18)", letterSpacing: "0.15em"
            }}>
              MINIMUM 40 CHARACTERS · POWERED BY CLAUDE AI
            </div>
          </div>
        )}

        {/* ── SCANNING PHASE ── */}
        {phase === "scanning" && (
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            padding: "60px 20px", animation: "fadeUp 0.4s ease both"
          }}>
            <div style={{ position: "relative", width: 120, height: 120, marginBottom: 40 }}>
              {/* pulse rings */}
              {[0,1,2].map(i => (
                <div key={i} style={{
                  position: "absolute", inset: 0, borderRadius: "50%",
                  border: "1px solid rgba(0,255,180,0.4)",
                  animation: `pulse-ring 2s ease-out ${i * 0.66}s infinite`,
                }}/>
              ))}
              <div style={{
                position: "absolute", inset: 10,
                border: "2px solid rgba(0,255,180,0.6)",
                borderRadius: "50%",
                borderTopColor: "#00FFB4",
                animation: "rotate-slow 1s linear infinite",
              }}/>
              <div style={{
                position: "absolute", inset: "50%",
                transform: "translate(-50%,-50%)",
                width: 16, height: 16, borderRadius: "50%",
                background: "#00FFB4", boxShadow: "0 0 24px #00FFB4"
              }}/>
            </div>

            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 28, letterSpacing: "0.15em", color: "#00FFB4",
              marginBottom: 14
            }}>
              SCANNING
            </div>

            <div style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 12,
              color: "rgba(255,255,255,0.45)", letterSpacing: "0.08em",
              minHeight: 18,
            }}>
              <span style={{ animation: "blink 1s step-end infinite", color: "#00FFB4" }}>▶</span>{" "}
              {SCAN_STEPS[scanStep]}
            </div>

            {/* fake progress */}
            <div style={{
              width: 320, height: 2, background: "rgba(255,255,255,0.06)",
              borderRadius: 2, marginTop: 28, overflow: "hidden"
            }}>
              <div style={{
                height: "100%", width: `${((scanStep + 1) / SCAN_STEPS.length) * 100}%`,
                background: "linear-gradient(90deg, rgba(0,255,180,0.4), #00FFB4)",
                borderRadius: 2, transition: "width 0.6s ease",
                boxShadow: "0 0 8px #00FFB4"
              }}/>
            </div>

            <div style={{
              position: "relative", marginTop: 36,
              background: "rgba(0,0,0,0.3)", border: "1px solid rgba(0,255,180,0.1)",
              borderRadius: 12, padding: "16px 20px", width: "100%", maxWidth: 500,
              overflow: "hidden"
            }}>
              <ScanLines/>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
                color: "rgba(0,255,180,0.5)", lineHeight: 1.9, letterSpacing: "0.04em"
              }}>
                {SCAN_STEPS.slice(0, scanStep + 1).map((s, i) => (
                  <div key={i} style={{ opacity: i === scanStep ? 1 : 0.35 }}>
                    <span style={{ color: "rgba(0,255,180,0.4)", marginRight: 8 }}>$</span>{s}
                    {i === scanStep && <span style={{ animation: "blink 0.8s step-end infinite" }}>█</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── RESULTS PHASE ── */}
        {phase === "done" && result && (
          <div style={{ animation: "fadeUp 0.6s ease both" }}>

            {/* TOP VERDICT ROW */}
            <div style={{
              display: "grid", gridTemplateColumns: "140px 1fr", gap: 24,
              marginBottom: 24,
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: "28px 28px",
            }}>
              <TrustArc score={result.trustScore}/>

              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {/* verdict badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <span style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 32, letterSpacing: "0.1em",
                    color: verdict.color, lineHeight: 1,
                    textShadow: `0 0 20px ${verdict.color}60`
                  }}>
                    {verdict.glyph} {verdict.label}
                  </span>
                </div>

                <p style={{
                  fontFamily: "'Crimson Pro', serif", fontStyle: "italic",
                  fontSize: 16, color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.6, marginBottom: 16
                }}>
                  {result.summary}
                </p>

                {/* drift risk */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{
                      fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                      color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em"
                    }}>
                      DRIFT RISK
                    </span>
                    <span style={{
                      fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                      color: drift.color, letterSpacing: "0.15em"
                    }}>
                      {result.driftRisk}
                    </span>
                  </div>
                  <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", width: drift.width,
                      background: drift.color, borderRadius: 2,
                      boxShadow: `0 0 8px ${drift.color}60`,
                      transition: "width 1.2s cubic-bezier(0.16,1,0.3,1)"
                    }}/>
                  </div>
                </div>

                <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                    color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em"
                  }}>
                    DOMINANT TACTIC:
                  </span>
                  <span style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                    color: "#FBBF24", letterSpacing: "0.1em"
                  }}>
                    {result.dominantTactic}
                  </span>
                </div>
              </div>
            </div>

            {/* FINDINGS */}
            <div style={{ marginBottom: 8 }}>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                color: "rgba(255,255,255,0.25)", letterSpacing: "0.25em",
                marginBottom: 12, textTransform: "uppercase"
              }}>
                Forensic Findings — click to expand
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {result.findings.map((f, i) => (
                  <FindingCard key={i} finding={f} index={i}/>
                ))}
              </div>
            </div>

            {/* RECOMMENDATION */}
            <div style={{
              marginTop: 20, marginBottom: 28,
              padding: "18px 20px",
              background: "rgba(0,255,180,0.04)",
              border: "1px solid rgba(0,255,180,0.15)",
              borderRadius: 14,
              display: "flex", gap: 14, alignItems: "flex-start"
            }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 11, letterSpacing: "0.15em",
                color: "#00FFB4", flexShrink: 0, marginTop: 2
              }}>
                REC
              </div>
              <p style={{
                fontFamily: "'Crimson Pro', serif", fontSize: 16,
                color: "rgba(255,255,255,0.6)", lineHeight: 1.65,
                fontStyle: "italic", fontWeight: 300
              }}>
                {result.recommendation}
              </p>
            </div>

            {/* SCAN AGAIN */}
            <button
              onClick={reset}
              className="scan-btn"
              style={{
                width: "100%", padding: "16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, cursor: "pointer",
                fontFamily: "'Bebas Neue', sans-serif", fontSize: 18,
                letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)",
                transition: "all 0.25s ease"
              }}
            >
              SCAN NEW TEXT
            </button>
          </div>
        )}

        {/* FOOTER */}
        <div style={{
          marginTop: 60, borderTop: "1px solid rgba(255,255,255,0.05)",
          paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
            color: "rgba(255,255,255,0.15)", letterSpacing: "0.15em"
          }}>
            DRIFTSCAN — AI CONTENT FORENSICS
          </span>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
            color: "rgba(0,255,180,0.25)", letterSpacing: "0.15em"
          }}>
            POWERED BY CLAUDE SONNET
          </span>
        </div>

      </div>
    </>
  );
}
