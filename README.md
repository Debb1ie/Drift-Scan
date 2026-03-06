<div align="center">

```
██████╗ ██████╗ ██╗███████╗████████╗███████╗ ██████╗ █████╗ ███╗   ██╗
██╔══██╗██╔══██╗██║██╔════╝╚══██╔══╝██╔════╝██╔════╝██╔══██╗████╗  ██║
██║  ██║██████╔╝██║█████╗     ██║   ███████╗██║     ███████║██╔██╗ ██║
██║  ██║██╔══██╗██║██╔══╝     ██║   ╚════██║██║     ██╔══██║██║╚██╗██║
██████╔╝██║  ██║██║██║        ██║   ███████║╚██████╗██║  ██║██║ ╚████║
╚═════╝ ╚═╝  ╚═╝╚═╝╚═╝        ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝╚═╝  ╚═══╝
```

### AI Content Forensics Engine `v2.4`

**Detect invisible manipulation. Expose narrative drift. See through the noise.**

[![Built with Claude](https://img.shields.io/badge/Powered%20by-Claude%20Sonnet-00FFB4?style=flat-square&labelColor=0a0f1e)](https://anthropic.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=0a0f1e)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-JSX-3178C6?style=flat-square&logo=typescript&logoColor=white&labelColor=0a0f1e)](https://typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-white?style=flat-square&labelColor=0a0f1e)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Live-00FFB4?style=flat-square&labelColor=0a0f1e)](#)

<br/>

> *"The most dangerous manipulation is the kind you can't see."*

<br/>

---

</div>

## The Problem Nobody Has Solved

Every day, **billions of people** consume content shaped by invisible forces — subtle word choices engineered to trigger emotion, strategic omissions that distort reality, rhetorical fingerprints that leave no obvious trace. Fact-checkers catch false claims. Nobody catches **how** you're being made to feel about true ones.

- 📰 A news article uses "radical extremists" vs. "activists" — same event, different reality
- 🛒 A product page buries the 1-star reviews in passive voice while amplifying 5-stars in bold
- 📖 A Wikipedia article gets quietly reworded over 47 edits to favor one political interpretation
- 🧵 A viral thread uses 6 different manipulation tactics in 280 characters

**DriftScan** is the first tool that doesn't just check facts — it forensically analyzes the *architecture of persuasion* itself, powered by Claude AI.

<br/>

---

## What It Does

```
INPUT: Any text — paste it in
   ↓
FORENSIC ANALYSIS via Claude Sonnet
   ↓
OUTPUT: Full manipulation profile
```

DriftScan runs every piece of text through **5 forensic dimensions**:

| Dimension | What It Catches |
|-----------|----------------|
| 🔲 **Narrative Framing** | The invisible assumptions baked into how reality is described |
| ⚡ **Emotional Loading** | Words engineered to trigger feelings rather than convey information |
| 🎯 **Bias Vectors** | Political, commercial, and ideological fingerprints |
| 🕳️ **Omission Signals** | What's conspicuously absent — the questions it refuses to ask |
| 🎭 **Manipulation Tactics** | Named rhetorical tricks: false dichotomy, appeal to fear, bandwagon, etc. |

Each dimension gets a **severity score**, flagged phrases highlighted, and a human-readable explanation of *why it matters*.

<br/>

---

## The Output

### Trust Score `0 – 100`
A composite confidence rating for the content's neutrality and factual integrity. Not just "is it true" — but "is it trying to manipulate you while being technically true."

### Drift Risk `LOW → CRITICAL`
How likely the content has been altered from a neutral original — the invisible history of a text.

### Verdict
One of four conclusions:

```
✓  CLEAN        No significant manipulation detected
⚠  SUSPICIOUS   Mild bias patterns present  
⚡ MANIPULATED  Active narrative manipulation
☢  WEAPONIZED   Sophisticated influence operation
```

### Flagged Phrases
Exact phrases from your text, extracted and labeled with the manipulation technique they employ.

<br/>

---

## Demo

Try these examples built into the app:

<details>
<summary><strong>🗞️ Example: Slanted News Article</strong></summary>

```
The radical left-wing extremists in Congress are once again attempting to 
destroy America's economic freedom with their latest socialist spending scheme. 
Hard-working taxpayers are being forced to foot the bill for this reckless 
agenda that will inevitably lead to skyrocketing inflation and national 
bankruptcy. Real Americans across the heartland are fighting back...
```

**DriftScan returns:** `WEAPONIZED` · Trust Score: 12 · Drift Risk: CRITICAL

Flagged tactics: *Tribal labeling, False equivalence, Fear appeal, Us-vs-them framing*

</details>

<details>
<summary><strong>🛒 Example: Manipulative Product Review</strong></summary>

```
Everyone is switching to this amazing supplement! I lost 23 pounds in just 
2 weeks without changing anything about my diet or exercise routine. Doctors 
don't want you to know about this ancient secret that Big Pharma has been 
hiding for decades...
```

**DriftScan returns:** `MANIPULATED` · Trust Score: 8 · Drift Risk: HIGH

Flagged tactics: *Bandwagon effect, Appeal to conspiracy, Social proof manipulation*

</details>

<details>
<summary><strong>📖 Example: Subtly Biased Wikipedia-style Text</strong></summary>

```
The theory, which some controversial fringe scientists allegedly support, 
claims that climate patterns have shifted marginally in recent decades. 
While a small number of so-called experts maintain this position...
```

**DriftScan returns:** `SUSPICIOUS` · Trust Score: 34 · Drift Risk: MEDIUM

Flagged tactics: *Weasel words, Delegitimization by adjective, Strategic hedging*

</details>

<br/>

---

## Tech Stack

```
┌─────────────────────────────────────────────────┐
│                   DRIFTSCAN                      │
├─────────────────────────────────────────────────┤
│  Frontend        React 18 + JSX                  │
│  Styling         Pure CSS-in-JS (zero deps)      │
│  Fonts           IBM Plex Mono · Bebas Neue      │
│                  Crimson Pro                     │
│  AI Engine       Claude Sonnet (Anthropic API)   │
│  Analysis        Structured JSON prompting       │
│  State           React hooks (useState/useRef)   │
│  Animations      CSS keyframes (no library)      │
└─────────────────────────────────────────────────┘
```

**Zero external UI dependencies.** No Tailwind, no component libraries, no icon packs. Everything — including the animated scan lines, rotating radar rings, pulsing particles, and arc gauge — is hand-coded.

<br/>

---

## Architecture

```
User Input
    │
    ▼
┌──────────────┐
│  Text Input  │  Minimum 40 chars · real-time char count
│   + Examples │  3 pre-loaded test cases
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Scan Phase  │  7-step animated progress
│              │  Radar ring pulse · terminal log
└──────┬───────┘
       │
       ▼
┌──────────────┐     ┌─────────────────────────┐
│ Claude API   │────▶│  Structured JSON prompt  │
│   Sonnet     │◀────│  5 forensic categories   │
└──────┬───────┘     │  Severity + scores       │
       │             │  Flagged phrases          │
       │             └─────────────────────────┘
       ▼
┌──────────────┐
│   Results    │  Trust Arc gauge (animated)
│   Renderer   │  Verdict badge
│              │  Drift risk bar
│              │  5x expandable finding cards
│              │  Flagged phrase chips
│              │  Recommendation
└──────────────┘
```

<br/>

---

## API Integration

DriftScan uses the Anthropic Messages API with structured output prompting:

```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "anthropic-version": "2023-06-01",
    "anthropic-dangerous-direct-browser-access": "true",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1500,
    messages: [{ role: "user", content: forensicPrompt }]
  })
});
```

The prompt instructs Claude to return **only valid JSON** in a strict schema — no markdown fences, no preamble. The response parser uses regex extraction (`/\{[\s\S]*\}/`) as a safety net for edge cases.

### Response Schema

```typescript
interface DriftScanResult {
  trustScore: number;           // 0–100
  driftRisk: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  driftRiskScore: number;       // 0–100
  summary: string;              // One-sentence forensic summary
  dominantTactic: string;       // Primary manipulation technique
  verdict: "CLEAN" | "SUSPICIOUS" | "MANIPULATED" | "WEAPONIZED";
  recommendation: string;       // Actionable reader advice
  findings: Finding[];          // 5 dimensional analyses
}

interface Finding {
  category: string;             // Forensic dimension name
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  severityScore: number;        // 0–100
  headline: string;             // Punchy finding title
  detail: string;               // 2–3 sentence explanation
  flaggedPhrases: string[];     // Exact phrases from source text
}
```

<br/>

---

## UI Components

### `<TrustArc />` 
Animated SVG donut gauge. Draws from 135° using stroke-dasharray transitions. Color shifts green→yellow→red based on score. Counts up from 0 on mount.

### `<ScanLines />`
CRT-style scanline overlay during analysis. Uses a moving gradient div + static 1px horizontal rules for authentic terminal texture.

### `<FindingCard />`
Expandable accordion cards per forensic dimension. Each has a colored severity sidebar, mini progress bar, and reveal animation. Flagged phrases render as styled chips on expand.

### `<Particles />` *(Mood Weather heritage)*
Background visual system — scrolling grid, rotating logo mark, pulsing radar rings, blinking status dot.

<br/>

---

## Getting Started

### Run in Claude.ai
Open the `.jsx` file directly as a React artifact — no build step required.

### Run Locally

```bash
# Clone
git clone https://github.com/yourname/driftscan
cd driftscan

# Install
npm install

# Set your Anthropic API key
echo "VITE_ANTHROPIC_KEY=sk-ant-..." > .env

# Dev server
npm run dev
```

> **Note:** The `anthropic-dangerous-direct-browser-access` header is required for direct browser→API calls. In production, route requests through a backend proxy to keep your API key secure.

<br/>

---

## Roadmap

- [ ] **URL mode** — paste a URL, DriftScan fetches and analyzes automatically
- [ ] **Diff mode** — paste two versions of a text, see exactly what drifted and how
- [ ] **History timeline** — track how a specific page has changed over time
- [ ] **Browser extension** — scan any page with one click
- [ ] **Batch mode** — analyze multiple sources simultaneously and compare bias profiles
- [ ] **Source fingerprinting** — identify when two articles share a hidden origin
- [ ] **Export PDF report** — full forensic report with citations

<br/>

---

## The Unsolved Problem

Content manipulation at scale is **the defining epistemological crisis of the internet age.** Every platform, algorithm, and actor has learned that you don't need to lie — you just need to *frame*, *omit*, and *load* the right words in the right order.

No existing tool addressed this:

| Tool | What It Does | What It Misses |
|------|-------------|----------------|
| Fact-checkers | Verify individual claims | The framing around true claims |
| Ad-blockers | Block paid ads | Organic narrative manipulation |
| Media bias sites | Rate outlets | Analyze specific texts |
| Grammar checkers | Fix writing | Rhetorical intent |
| **DriftScan** | **Forensic manipulation analysis** | — |

DriftScan is the first attempt to make **rhetorical forensics** accessible to anyone who reads the internet.

<br/>

---

## Contributing

Pull requests welcome. Areas especially needed:

- **Prompt engineering** — improving the forensic analysis quality
- **More example texts** — diverse languages, domains, and manipulation styles  
- **Calibration testing** — verifying trust scores against known manipulated content

<br/>

---

<div align="center">

**Built with Claude Sonnet · React · zero UI dependencies**

*"We don't always know when we're being manipulated.*
*Now we can find out."*

<br/>

[![Star this repo](https://img.shields.io/github/stars/yourname/driftscan?style=social)](https://github.com/yourname/driftscan)

</div>
