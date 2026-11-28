# macrometer

A market-brief agent that runs on a [Fly.io Sprite](https://docs.sprites.dev) and posts a daily macro snapshot to Slack: prices, rule-based risk checks, and a short LLM commentary.

## What it posts

1. **Quote:** a curated market quote or short original thought.
2. **Prices:** BTC, ETH, S&P 500, Gold, Silver, Brent oil.
3. **Risk:** 5 deterministic checks and an overall label (CALM / ELEVATED / CRISIS / WATCH CLOSELY).
4. **Analysis:** 3-4 sentences from Gemini that interpret the numbers above.

## Architecture

```
laptop                         Fly.io Sprite "macrometer"
deploy.mjs  --upload files-->  agent.mjs
            --exec agent---->    |- prices.mjs   -> Hyperliquid API
                                 |- risk.mjs     -> Hyperliquid, mempool.space
                                 |- analysis.mjs -> Gemini    (via connector gateway)
                                 '- Slack post   -> Slack     (via connector gateway)
```

- **Gateway calls:** `https://api.sprites.dev/v1/gateway/<provider>/<connection_id>/<path>`. No `Authorization` header; the gateway identifies the calling Sprite and applies the connector's access policy.
- **Credentials:** provider keys are stored encrypted in Fly. Only `SPRITE_TOKEN` (used locally by `deploy.mjs`) is a secret you hold.
- **Connector IDs** in the code are identifiers. They only work from Sprites your access policy allows.

## Design notes

- **Rules decide, the model explains.** Risk flags come from fixed thresholds in `risk.mjs`; Gemini only comments on them.
- **Prompt as a file.** `analysis.md` holds the analyst instructions and is read at runtime. Edit it without touching code.
- **Failure isolation.** If the risk checks or Gemini fail, the brief still posts with that section marked unavailable. A price failure aborts the run.
- **Small footprint.** One short run per brief, a handful of HTTP calls, no server, no stored state.

## Risk checks

| Check | Red trigger |
|---|---|
| Bitcoin's first 50 BTC output | spent |
| S&P 500 drawdown from 30d high | below -10% |
| Gold/S&P 500 ratio vs 30 candles ago | up more than 15% |
| Gold/Silver ratio | above 100 |
| Brent 1-day move | more than 7% |

Label: 0 red = CALM, 1 = ELEVATED, 2+ = CRISIS, and WATCH CLOSELY if the Bitcoin check is red.

If you change a threshold in `risk.mjs`, update `analysis.md` too.

## Setup

Requirements: Node 24+, a Fly.io account, a Sprites token.

1. `npm install`
2. Copy `.env.example` to `.env` and set `SPRITE_TOKEN`.
3. Create the Sprite once: `node --env-file=.env setup.mjs`
4. In the Fly dashboard, add **Slack (Bot)** and **Google Gemini** connectors. Grant access to Sprites, and invite the Slack bot to your channel.

## Run

```bash
node --env-file=.env deploy.mjs                      # upload files, run the agent on the Sprite
node --env-file=.env deploy.mjs "ls -la ~"           # run any command on the Sprite
```

## Notes

- **Data quality:** prices come from Hyperliquid tokenized perpetuals (`xyz` dex) and are not cross-checked against a second source. Treat them as indicative.
- **Scheduling:** runs on demand.
- **Observability:** failures surface as text in the Slack message and in the `deploy.mjs` output only.
- **Not financial advice.** The analysis describes the data and makes no predictions.

## License

MIT. See `LICENSE`.