import { getRandomQuote } from "./market-quotes.mjs";
import { getRisk } from "./risk.mjs";
import { getPrices } from "./prices.mjs";
import { getAnalysis } from "./analysis.mjs";

const SLACK_URL = "https://api.sprites.dev/v1/gateway/slack_bot/iPE0SEwxpUGadGwEEaO2UQ/chat.postMessage";
const CHANNEL = "#new-channel";

// ---------- message sections ----------
function quoteSection() {
  const q = getRandomQuote();
  const icon = q.type === "thought" ? "💡" : "❝";
  return `${icon} _${q.text}_\n— *${q.author}*`;
}

function riskSection(risk, error) {
  if (!risk) return `*Risk:* unavailable (${error?.message ?? "unknown error"})`;
  const { checks, reds, label } = risk;
  const emoji = { CALM: "🟢", ELEVATED: "🟡", CRISIS: "🔴", "WATCH CLOSELY": "🚨" }[label] ?? "⚪";
  const lines = checks.map(c => `${c.red ? "🔴" : "🟢"} ${c.name}: *${c.value}*`);
  return `*Risk: ${emoji} ${label}*  (${reds}/${checks.length} red flags)\n${lines.join("\n")}`;
}

async function analysisSection(prices, risk) {
  try {
    return `*Analysis*\n${await getAnalysis(prices, risk)}`;
  } catch (e) {
    return `*Analysis:* unavailable (${e.message})`;
  }
}

// ---------- build + post ----------i
let risk = null, riskError = null;
const [prices] = await Promise.all([
  getPrices(),
  getRisk().then(r => { risk = r; }).catch(e => { riskError = e; }),
]);

const analysis = await analysisSection(prices, risk);
const date = new Date().toISOString().slice(0, 10);

const blocks = [
  { type: "header", text: { type: "plain_text", text: `📊 macrometer · ${date}` } },
  { type: "section", text: { type: "mrkdwn", text: quoteSection() } },
  { type: "divider" },
  { type: "section", text: { type: "mrkdwn", text: "*Prices*\n```" + prices + "```" } },
  { type: "divider" },
  { type: "section", text: { type: "mrkdwn", text: riskSection(risk, riskError) } },
  { type: "divider" },
  { type: "section", text: { type: "mrkdwn", text: analysis } },
];

const res = await fetch(SLACK_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ channel: CHANNEL, text: "macrometer market brief", blocks }),
});
const data = await res.json();
if (!data.ok) throw new Error(`Slack error: ${data.error}`);
console.log("posted to Slack");