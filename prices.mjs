const HL = "https://api.hyperliquid.xyz/info";

async function mids(dex) {
  const res = await fetch(HL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dex ? { type: "allMids", dex } : { type: "allMids" }),
  });
  if (!res.ok) throw new Error(`Hyperliquid ${res.status}`);
  return res.json();
}

const fmt = (v) =>
  Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export async function getPrices() {
  const [core, xyz] = await Promise.all([mids(), mids("xyz")]);
  const rows = [
    ["BTC", "$" + fmt(core.BTC)],
    ["ETH", "$" + fmt(core.ETH)],
    ["S&P 500", fmt(xyz["xyz:SP500"])],
    ["Gold", "$" + fmt(xyz["xyz:GOLD"])],
    ["Silver", "$" + fmt(xyz["xyz:SILVER"])],
    ["OIL", "$" + fmt(xyz["xyz:BRENTOIL"])],
  ];
  return rows.map(([n, v]) => `${n.padEnd(8)}${v.padStart(12)}`).join("\n");
}