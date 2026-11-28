import { readFileSync } from "node:fs";

const MODEL = "gemini-3.1-flash-lite"; 
const ENDPOINT = `https://api.sprites.dev/v1/gateway/gemini/WWW8qv487o84N0_fGH1AEQ/v1beta/models/${MODEL}:generateContent`;

const instructions = readFileSync(new URL("./analysis.md", import.meta.url), "utf8");

export async function getAnalysis(prices, riskResult) {
  const riskText = riskResult
    ? `Label: ${riskResult.label} (${riskResult.reds}/${riskResult.checks.length} red)\n` +
      riskResult.checks.map(c => `${c.red ? "RED" : "ok"} - ${c.name}: ${c.value}`).join("\n")
    : "Risk checks unavailable.";

  const prompt = `${instructions}\n\nDATA\n\nPRICES\n${prices}\n\nRISK CHECKS\n${riskText}`;

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}`);
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.map(p => p.text ?? "").join("").trim();
  if (!text) throw new Error("empty Gemini response");
  return text;
}