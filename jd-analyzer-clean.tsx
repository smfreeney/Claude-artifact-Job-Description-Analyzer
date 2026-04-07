import { useState } from "react";

const COLORS = {
  bg: "#faf8f5",
  card: "#ffffff",
  border: "#e8e0d5",
  bronze: "#8B6F47",
  bronzeLight: "#f0e8dc",
  text: "#2c2417",
  muted: "#7a6a57",
  green: "#4a7c59",
  greenBg: "#edf5f0",
  red: "#8b3a3a",
  redBg: "#fdf0f0",
  amber: "#8B6F47",
  amberBg: "#fdf5eb",
  blue: "#2d5a8b",
  blueBg: "#eef3fa",
};

// ─── CUSTOMIZE THIS SECTION WITH YOUR OWN INFO ───────────────────────────────
const USER_CONTEXT = `You are analyzing a job description for [YOUR FULL NAME], an experienced [YOUR ROLE/TITLE] with approximately [X] years of background in [YOUR KEY INDUSTRIES OR DOMAINS].

Key background:
- Most recent role: [Job Title] at [Company] ([brief description]), [Start Date] to [End Date]. [1-2 key achievements or responsibilities.]
- Prior role: [Job Title] at [Company], [Start Date] to [End Date]. [1-2 key achievements or responsibilities.]
- Earlier: [Brief summary of earlier career.]
- Target roles: [What kinds of roles are you looking for?]
- Core philosophy: [How do you describe your approach to your work?]
- Tool proficiency: [List your key tools]
- Domain expertise: [Industries, processes, compliance areas you know well]
- Certifications/training: [Any relevant certs or coursework]

IMPORTANT WRITING RULES:
- No em dashes
- Plain, direct language, no corporate-speak
- Be honest, not optimistic. Flag real concerns.

Analyze the job description and return a JSON object ONLY (no markdown, no backticks, no preamble) with this exact structure:
{
  "companyName": "<name of the company>",
  "fitScore": <number 1-10>,
  "fitSummary": "<1-2 sentence honest summary of overall fit>",
  "mustHaves": ["<requirement>"],
  "niceToHaves": ["<requirement>"],
  "greenFlags": ["<flag>"],
  "redFlags": ["<flag>"],
  "talkingPoints": ["<point>"],
  "gaps": ["<gap>"],
  "questionsToAsk": ["<question>"],
  "applyRecommendation": "<yes or no>",
  "applyReason": "<1 sentence honest reason>",
  "companyIntel": {
    "summary": "<2-3 sentence overview based on search results>",
    "positives": ["<positive signal>"],
    "concerns": ["<concern>"],
    "recentNews": ["<news item>"]
  }
}`;
// ─────────────────────────────────────────────────────────────────────────────

const ScoreMeter = ({ score }) => {
  const color = score >= 7 ? COLORS.green : score >= 5 ? COLORS.amber : COLORS.red;
  const label = score >= 7 ? "Strong Fit" : score >= 5 ? "Moderate Fit" : "Weak Fit";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
      <div style={{ position: "relative", width: 72, height: 72 }}>
        <svg viewBox="0 0 72 72" width="72" height="72">
          <circle cx="36" cy="36" r="30" fill="none" stroke={COLORS.border} strokeWidth="6" />
          <circle cx="36" cy="36" r="30" fill="none" stroke={color} strokeWidth="6"
            strokeDasharray={`${(score / 10) * 188.5} 188.5`}
            strokeLinecap="round" transform="rotate(-90 36 36)" />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: 20, fontWeight: 700, color
        }}>{score}</div>
      </div>
      <div>
        <div style={{ fontWeight: 700, color, fontSize: 16 }}>{label}</div>
        <div style={{ fontSize: 13, color: COLORS.muted }}>out of 10</div>
      </div>
    </div>
  );
};

const Section = ({ title, items, bgColor, textColor, borderColor, emoji }) => (
  <div style={{
    background: bgColor || COLORS.card,
    border: `1px solid ${borderColor || COLORS.border}`,
    borderRadius: 10, padding: "14px 16px", marginBottom: 12,
  }}>
    <div style={{ fontWeight: 700, fontSize: 14, color: textColor || COLORS.bronze, marginBottom: 8 }}>
      {emoji} {title}
    </div>
    <ul style={{ margin: 0, padding: "0 0 0 18px" }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: 14, color: COLORS.text, marginBottom: 5, lineHeight: 1.5 }}>{item}</li>
      ))}
    </ul>
  </div>
);

const exportToPDF = (result) => {
  const win = window.open("", "_blank");
  const applyColor = result.applyRecommendation === "yes" ? "#4a7c59" : "#8b3a3a";
  const scoreColor = result.fitScore >= 7 ? "#4a7c59" : result.fitScore >= 5 ? "#8B6F47" : "#8b3a3a";
  const sectionHTML = (title, items, color) => `
    <div style="margin-bottom:16px;">
      <h3 style="color:${color};font-size:14px;margin:0 0 6px;font-weight:700;">${title}</h3>
      <ul style="margin:0;padding-left:18px;">
        ${items.map(i => `<li style="font-size:13px;margin-bottom:4px;line-height:1.5;">${i}</li>`).join("")}
      </ul>
    </div>`;
  win.document.write(`
    <html><head><title>JD Analysis - ${result.companyName || "Report"}</title>
    <style>
      body { font-family: Georgia, serif; color: #2c2417; background: #fff; padding: 40px; max-width: 750px; margin: 0 auto; }
      h1 { font-size: 22px; margin-bottom: 4px; }
      .meta { color: #7a6a57; font-size: 13px; margin-bottom: 24px; }
      .score-row { display: flex; align-items: center; gap: 24px; margin-bottom: 20px; padding: 16px; background: #faf8f5; border: 1px solid #e8e0d5; border-radius: 8px; }
      .score-num { font-size: 36px; font-weight: 800; color: ${scoreColor}; line-height: 1; }
      .score-label { font-size: 11px; color: #7a6a57; margin-top: 2px; }
      .apply-box { text-align: center; padding: 10px 20px; border: 2px solid ${applyColor}; border-radius: 8px; }
      .apply-word { font-size: 28px; font-weight: 800; color: ${applyColor}; }
      .apply-label { font-size: 11px; color: #7a6a57; }
      .apply-reason { font-size: 12px; color: #7a6a57; margin-top: 4px; max-width: 200px; }
      hr { border: none; border-top: 1px solid #e8e0d5; margin: 20px 0; }
      @media print { body { padding: 20px; } }
    </style></head><body>
    <h1>Job Description Analysis${result.companyName ? " — " + result.companyName : ""}</h1>
    <div class="meta">Generated ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
    <div class="score-row">
      <div><div class="score-num">${result.fitScore}<span style="font-size:16px;color:#7a6a57;">/10</span></div><div class="score-label">FIT SCORE</div></div>
      <div class="apply-box"><div class="apply-label">APPLY?</div><div class="apply-word">${result.applyRecommendation === "yes" ? "Yes" : "No"}</div>${result.applyReason ? `<div class="apply-reason">${result.applyReason}</div>` : ""}</div>
      <div style="flex:1;font-size:13px;line-height:1.5;">${result.fitSummary}</div>
    </div>
    <hr/>
    ${sectionHTML("Must-Haves", result.mustHaves, "#2c2417")}
    ${sectionHTML("Nice-to-Haves", result.niceToHaves, "#2c2417")}
    <hr/>
    ${sectionHTML("Green Flags", result.greenFlags, "#4a7c59")}
    ${sectionHTML("Red Flags", result.redFlags, "#8b3a3a")}
    <hr/>
    ${sectionHTML("Your Strongest Talking Points", result.talkingPoints, "#8B6F47")}
    ${sectionHTML("Gaps to Address", result.gaps, "#8B6F47")}
    <hr/>
    ${sectionHTML("Questions to Ask the Interviewer", result.questionsToAsk, "#2d5a8b")}
    ${result.companyIntel ? `
    <hr/>
    <h2 style="font-size:16px;color:#2c2417;">Company Intel</h2>
    <p style="font-size:13px;line-height:1.6;">${result.companyIntel.summary}</p>
    ${result.companyIntel.positives?.length ? sectionHTML("Positives", result.companyIntel.positives, "#4a7c59") : ""}
    ${result.companyIntel.concerns?.length ? sectionHTML("Concerns", result.companyIntel.concerns, "#8b3a3a") : ""}
    ${result.companyIntel.recentNews?.length ? sectionHTML("Recent News", result.companyIntel.recentNews, "#2d5a8b") : ""}
    ` : ""}
    <script>window.onload = () => { window.print(); }<\/script>
    </body></html>`);
  win.document.close();
};

export default function JDAnalyzer() {
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyze = async () => {
    if (!jd.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const userMsg = `Analyze this job description and return only a valid JSON object with no markdown, no backticks, no explanation. Use web search to research the company first:\n\n${jd}`;
      let messages = [{ role: "user", content: userMsg }];
      let parsed = null;

      for (let i = 0; i < 6; i++) {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 2000,
            system: USER_CONTEXT,
            messages,
            tools: [{ type: "web_search_20250305", name: "web_search" }],
          }),
        });
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        const data = await res.json();
        messages.push({ role: "assistant", content: data.content });

        if (data.stop_reason === "end_turn") {
          const text = data.content.filter(b => b.type === "text").map(b => b.text).join("");
          const match = text.match(/\{[\s\S]*\}/);
          if (match) { parsed = JSON.parse(match[0]); break; }
          throw new Error("No JSON found in final response");
        }

        if (data.stop_reason === "tool_use") {
          const toolResults = data.content
            .filter(b => b.type === "tool_use")
            .map(b => ({ type: "tool_result", tool_use_id: b.id, content: b.content || "Search complete" }));
          messages.push({ role: "user", content: toolResults });
        }
      }

      if (!parsed) throw new Error("Could not extract analysis after search");
      setResult(parsed);
    } catch (e) {
      setError(`Error: ${e.message}`);
    }
    setLoading(false);
  };

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", padding: "24px 16px", fontFamily: "'Work Sans', sans-serif" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, margin: 0 }}>Job Description Analyzer</h1>
          <p style={{ fontSize: 14, color: COLORS.muted, marginTop: 4 }}>Paste a job description below for a personalized fit analysis.</p>
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 8 }}>JOB DESCRIPTION</label>
          <textarea
            value={jd}
            onChange={e => setJd(e.target.value)}
            placeholder="Paste the full job description here..."
            rows={10}
            style={{
              width: "100%", boxSizing: "border-box",
              border: `1px solid ${COLORS.border}`, borderRadius: 8,
              padding: "12px 14px", fontSize: 14, color: COLORS.text,
              background: COLORS.bg, resize: "vertical", lineHeight: 1.6,
              fontFamily: "inherit", outline: "none",
            }}
          />
          <button
            onClick={analyze}
            disabled={loading || !jd.trim()}
            style={{
              marginTop: 12,
              background: loading || !jd.trim() ? COLORS.border : COLORS.bronze,
              color: loading || !jd.trim() ? COLORS.muted : "#fff",
              border: "none", borderRadius: 8, padding: "11px 28px",
              fontSize: 14, fontWeight: 700, cursor: loading || !jd.trim() ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Researching and analyzing..." : "Analyze This Role"}
          </button>
          {error && <div style={{ marginTop: 10, color: COLORS.red, fontSize: 13 }}>{error}</div>}
        </div>

        {result && (
          <div>
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.muted, marginBottom: 12 }}>
                OVERALL FIT{result.companyName ? ` — ${result.companyName.toUpperCase()}` : ""}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                <ScoreMeter score={result.fitScore} />
                {result.applyRecommendation && (
                  <div style={{
                    background: result.applyRecommendation === "yes" ? COLORS.greenBg : COLORS.redBg,
                    border: `2px solid ${result.applyRecommendation === "yes" ? COLORS.green : COLORS.red}`,
                    borderRadius: 12, padding: "12px 20px", textAlign: "center", minWidth: 120,
                  }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, letterSpacing: 1, marginBottom: 4 }}>APPLY?</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: result.applyRecommendation === "yes" ? COLORS.green : COLORS.red }}>
                      {result.applyRecommendation === "yes" ? "Yes" : "No"}
                    </div>
                    {result.applyReason && (
                      <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4, maxWidth: 180, lineHeight: 1.4 }}>{result.applyReason}</div>
                    )}
                  </div>
                )}
              </div>
              <p style={{ fontSize: 14, color: COLORS.text, margin: "12px 0 0", lineHeight: 1.6 }}>{result.fitSummary}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Section title="Must-Haves" items={result.mustHaves} emoji="✅" />
              <Section title="Nice-to-Haves" items={result.niceToHaves} emoji="⭐" />
            </div>

            <Section title="Green Flags" items={result.greenFlags} bgColor={COLORS.greenBg} textColor={COLORS.green} borderColor="#c3dece" emoji="🟢" />
            <Section title="Red Flags" items={result.redFlags} bgColor={COLORS.redBg} textColor={COLORS.red} borderColor="#f0c8c8" emoji="🔴" />
            <Section title="Your Strongest Talking Points" items={result.talkingPoints} bgColor={COLORS.bronzeLight} textColor={COLORS.bronze} borderColor="#d9c4a8" emoji="💬" />
            <Section title="Gaps to Address" items={result.gaps} bgColor={COLORS.amberBg} textColor={COLORS.amber} borderColor="#e8d4b0" emoji="⚠️" />
            <Section title="Questions to Ask the Interviewer" items={result.questionsToAsk} bgColor={COLORS.blueBg} textColor={COLORS.blue} borderColor="#b8cfe8" emoji="🎯" />

            {result.companyIntel && (
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.muted, marginBottom: 10 }}>
                  🔍 COMPANY INTEL{result.companyName ? ` — ${result.companyName.toUpperCase()}` : ""}
                </div>
                {result.companyIntel.summary && (
                  <p style={{ fontSize: 14, color: COLORS.text, margin: "0 0 12px", lineHeight: 1.6 }}>{result.companyIntel.summary}</p>
                )}
                {result.companyIntel.positives?.length > 0 && (
                  <Section title="What People Say (Positives)" items={result.companyIntel.positives} bgColor={COLORS.greenBg} textColor={COLORS.green} borderColor="#c3dece" emoji="👍" />
                )}
                {result.companyIntel.concerns?.length > 0 && (
                  <Section title="What People Say (Concerns)" items={result.companyIntel.concerns} bgColor={COLORS.redBg} textColor={COLORS.red} borderColor="#f0c8c8" emoji="⚠️" />
                )}
                {result.companyIntel.recentNews?.length > 0 && (
                  <Section title="Recent News" items={result.companyIntel.recentNews} bgColor={COLORS.blueBg} textColor={COLORS.blue} borderColor="#b8cfe8" emoji="📰" />
                )}
              </div>
            )}

            <div style={{ textAlign: "center", marginTop: 8, marginBottom: 24, display: "flex", gap: 10, justifyContent: "center" }}>
              <button
                onClick={() => exportToPDF(result)}
                style={{
                  background: COLORS.bronze, border: "none", borderRadius: 8,
                  padding: "9px 20px", fontSize: 13, color: "#fff", cursor: "pointer", fontWeight: 700,
                }}
              >
                Export to PDF
              </button>
              <button
                onClick={() => { setResult(null); setJd(""); }}
                style={{
                  background: "transparent", border: `1px solid ${COLORS.border}`,
                  borderRadius: 8, padding: "9px 20px", fontSize: 13,
                  color: COLORS.muted, cursor: "pointer",
                }}
              >
                Analyze Another Role
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
