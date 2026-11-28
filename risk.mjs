const URL = "https://api.hyperliquid.xyz/info";

// ---------- thresholds ----------
// Bitcoin's early transaction canary: the first-ever 50 BTC mining reward (block 1). Output 0 has never been spent.
const CANARY_TXID = "0e3e2357e806b6cdb1f70b54c3a3a17b6714ee1f0e68bebb44a74b1efd512098";
const SP_DRAWDOWN = -0.10;     // SP500 vs 30d high
const GOLD_SP_RISE = 0.15;     // gold/SP500 ratio up vs 30 days ago
const GS_RATIO_MAX = 100;      // gold/silver level
const OIL_MOVE = 0.07;         // brent 1d abs move

// ---------- data ----------
async function candles(coin) {
  const end = Date.now();
  const start = end - 60 * 86400 * 1000;
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "candleSnapshot",
      req: { coin, interval: "1d", startTime: start, endTime: end },
    }),
  });
  const data = await res.json();
  if (!Array.isArray(data) || data.length < 32) throw new Error(`bad candle data for ${coin}`);
  return data.map(c => ({ t: c.t, h: +c.h, c: +c.c }));
}

// ratio series of a/b joined on timestamp
function ratioSeries(a, b) {
  const bm = new Map(b.map(x => [x.t, x.c]));
  return a.filter(x => bm.has(x.t)).map(x => x.c / bm.get(x.t));
}

// true = the early 50 BTC output has been spent (confirmed or pending in mempool)
async function earlyTxSpent() {
  const res = await fetch(`https://mempool.space/api/tx/${CANARY_TXID}/outspend/0`);
  if (!res.ok) throw new Error(`mempool.space ${res.status}`);
  const { spent } = await res.json();
  return spent;
}

// ---------- run ----------
export async function getRisk() {
  const [sp, gold, silver, oil] = await Promise.all(
    ["xyz:SP500", "xyz:GOLD", "xyz:SILVER", "xyz:BRENTOIL"].map(candles)
  );

  const checks = [];
  const add = (name, value, red) => checks.push({ name, value, red });

  // 1. BTC canary: has the first-ever 50 BTC reward moved?
  let canaryRed = false;
  try {
    canaryRed = await earlyTxSpent();
    add("Bitcoin's oldest coins", canaryRed ? "MOVED" : "untouched", canaryRed);
  } catch (e) {
    add("Bitcoin's oldest coins", "fetch failed", false);
  }

  // 2. SP500 drawdown from 30d high
  const hi = Math.max(...sp.slice(-30).map(x => x.h));
  const dd = sp[sp.length - 1].c / hi - 1;
  add("SP500 drawdown from 30d high", (dd * 100).toFixed(2) + "%", dd < SP_DRAWDOWN);

  // 3. Gold/SP500 ratio vs 30 candles ago
  const gsp = ratioSeries(gold, sp);
  const gspChg = gsp[gsp.length - 1] / gsp[gsp.length - 31] - 1;
  add("Gold/SP500 change vs 30d ago", (gspChg * 100).toFixed(2) + "%", gspChg > GOLD_SP_RISE);

  // 4. Gold/Silver level
  const gs = ratioSeries(gold, silver);
  const gsLvl = gs[gs.length - 1];
  add("Gold/Silver ratio", gsLvl.toFixed(2), gsLvl > GS_RATIO_MAX);

  // 5. Brent 1-day move
  const o = oil[oil.length - 1].c / oil[oil.length - 2].c - 1;
  add("Brent Oil 1d move", (o * 100).toFixed(2) + "%", Math.abs(o) > OIL_MOVE);

  // ---------- output ----------
  const reds = checks.filter(c => c.red).length;
  const label = canaryRed ? "WATCH CLOSELY" : reds >= 2 ? "CRISIS" : reds === 1 ? "ELEVATED" : "CALM";
  return { checks, reds, label };
}
