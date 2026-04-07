# Job Description Analyzer — Setup Guide

> # ⚠️ IMPORTANT: This tool only works inside Claude.ai.
> It will not run in a browser, CodeSandbox, VS Code, or any other environment. You must have a Claude.ai account to use it.

This tool analyzes job descriptions and gives you a personalized fit score, apply recommendation, talking points, gaps to prep for, interview questions, and company intel pulled from the web — all based on your background.

It was built to run as a React artifact inside Claude.ai. No coding experience needed.

---

## How to Get Started

### Step 1 — Copy the code
Copy the full artifact code from the shared conversation.

### Step 2 — Open a new Claude chat
Go to [claude.ai](https://claude.ai) and start a new conversation.

### Step 3 — Paste and run
Paste the code into the chat and send this message along with it:

> "Please run this as a React artifact."

Claude will render the tool and it'll be ready to use.

---

## How to Personalize It

The tool uses a background profile to tailor every analysis to you. Right now it has someone else's info in it. You'll need to swap it out with your own.

### Find the profile section

Look for the block of text that starts with:

```
const SONYA_CONTEXT = `You are analyzing a job description for...
```

Replace everything inside the backticks with your own version. Here's a template:

---

```
You are analyzing a job description for [YOUR FULL NAME], an experienced [YOUR ROLE/TITLE] with approximately [X] years of background in [YOUR KEY INDUSTRIES OR DOMAINS].

Key background:
- Most recent role: [Job Title] at [Company] ([brief description]), [Start Date] to [End Date]. [1-2 key achievements or responsibilities.]
- Prior role: [Job Title] at [Company], [Start Date] to [End Date]. [1-2 key achievements or responsibilities.]
- Earlier: [Brief summary of earlier career — can be 1 sentence.]
- Target roles: [What kinds of roles are you looking for?]
- Core philosophy: [How do you describe your approach to your work?]
- Tool proficiency: [List your key tools — CRMs, project management, analytics, etc.]
- Domain expertise: [Industries, processes, compliance areas, competitive landscape you know well]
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
}
```

---

## Tips for a Better Profile

- **Be specific.** The more detail you give about your background, the more useful the analysis will be. Vague profiles produce generic output.
- **Include your target verticals.** If you're only looking at certain industries, say so. The tool will use this when scoring fit.
- **Mention real tools and systems you've used.** This helps the tool match you to technical requirements in JDs.
- **Add metrics where you can.** ARR managed, accounts owned, revenue generated — these help the tool build stronger talking points for you.
- **Keep the JSON structure intact.** The profile text above the JSON block is what you customize. Do not change the JSON structure below it — that's what tells the AI how to format the output.

---

## How to Use It

1. Find a job description you're interested in.
2. Copy the full text of the JD.
3. Paste it into the text box in the tool.
4. Click **Analyze This Role**.
5. Wait about 15-30 seconds — the tool searches the web for company info before generating your report.
6. Review your results, then click **Export to PDF** to save the report.

---

## Notes

- This tool only works inside Claude.ai. It will not run in CodeSandbox, VS Code, or a browser on its own without additional setup.
- Each analysis uses your Claude.ai account's API usage, the same as a normal conversation.
- The tool does not save your results automatically — use the Export to PDF button before closing.
