# Seges.ai MCP

<img src="https://seges.ai/brand/seges-mark-v2-512.png" alt="Seges.ai" width="96" height="96" />

### Make Earth's Weather Programmable.

[![npm version](https://img.shields.io/npm/v/@engineering-science/seges.ai.svg)](https://www.npmjs.com/package/@engineering-science/seges.ai)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://www.npmjs.com/package/@engineering-science/seges.ai)
[![MCP: Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP-6f42c1.svg)](https://seges.ai/api/mcp)
[![Auth: OAuth 2.1 PKCE](https://img.shields.io/badge/auth-OAuth%202.1%20PKCE-2ea44f.svg)](https://seges.ai/.well-known/oauth-authorization-server)
[![Live demo](https://img.shields.io/badge/demo-live%20farm%20demo-orange.svg)](https://seges.ai/demo/farm)

**Turn satellite imagery, soil and weather signals, and your own field records into clear, auditable daily decisions** across crops, forestry, aquaculture, livestock, and compliance.
Ask your AI assistant in plain language. Every answer is backed by evidence you can read and question.

- **Remote MCP endpoint:** `https://seges.ai/api/mcp` (Streamable HTTP)
- **Sign-in:** OAuth 2.1 with PKCE (CIMD / Dynamic Client Registration). No API key to copy.
- **18 tools:** 12 read-only, 6 write. Plus 3 resources and 2 prompts. The live catalogue is the public tools/list response from https://seges.ai/api/mcp.
- **Languages:** Traditional Chinese, Simplified Chinese, Japanese, English, Thai.
- **Platform assurance:** 4,066+ automated tests guard the live decision engine behind `https://seges.ai/api/mcp`.
- **Field proof:** commercial partner farm in Hokkaido, 36 fields across 89.44 ha.
- **Founder:** [Zereo Wu](https://zereo.me/) · **Contact:** [zereo@seges.ai](mailto:zereo@seges.ai)
- **Website:** [seges.ai](https://seges.ai) · **Demo:** [seges.ai/demo/farm](https://seges.ai/demo/farm) · **Contact:** [zereo@seges.ai](mailto:zereo@seges.ai)

---

## Who it is for

| You are… | Seges.ai MCP helps you… |
| --- | --- |
| **Farmers & commercial growers** | Know what to do on each field today: irrigation, fertilization, crop care, rain timing, and the harvest window, with cited quantities. |
| **Agricultural & environmental research labs** | Inspect the evidence behind each decision (sources, soil health, water balance, cited evidence) and follow how farmer experience moves through review. |
| **Forestry, aquaculture & livestock operators** | Check a forest stand, pond, or herd from the measurements you actually have, and get a clear verdict with citations and next steps. |
| **Agtech & AI agent builders** | Plug real field intelligence into Cursor, Claude, Grok, Windsurf, VS Code, or your own agent through clean, well-annotated read and write tools. |

## Why Seges.ai MCP?

- **No API key hassle.** Sign in once in your browser with OAuth 2.1 + PKCE. Nothing to copy, paste, or leak.
- **Working in about 60 seconds.** Add one URL, or run `npx -y @engineering-science/seges.ai` in clients that only launch local servers.
- **Real-world field + satellite intelligence.** Daily decisions combine satellite imagery, weather, soil data, and the records you keep on your own farm.
- **Safe by design.** Read-only and write tools are clearly separated and annotated (`readOnlyHint`, `destructiveHint`, `idempotentHint`), so your client can ask before anything is saved. Write tools never delete data.
- **Honest answers.** Checks return **ALLOWED**, **BLOCKED**, or **REFUSED_MISSING_EVIDENCE**, with the citation, one to three next steps, and an audit digest. Every value is traced to its recorded measurement.
- **Your data, your farms.** Every tool acts as the signed-in user, and each farm tool checks that the user is a member of that farm.

---

## 60-Second Quick Start

**Option A: connect the remote URL directly** (recommended for clients that support remote MCP servers):

```
https://seges.ai/api/mcp
```

**Option B: use the CLI launcher** (for clients that can run a local command but cannot connect to a remote server). Requires Node.js 18 or newer:

```bash
npx -y @engineering-science/seges.ai
```

On first connection your browser opens the Seges.ai sign-in page. Sign in, approve access, and you are ready. Then ask: *"List my farms."*

### Cursor

`~/.cursor/mcp.json` or the project's `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "seges": {
      "url": "https://seges.ai/api/mcp"
    }
  }
}
```

Or the local launcher:

```json
{
  "mcpServers": {
    "seges": {
      "command": "npx",
      "args": ["-y", "@engineering-science/seges.ai"]
    }
  }
}
```

### Claude Desktop

Edit `claude_desktop_config.json` and add the local launcher:

```json
{
  "mcpServers": {
    "seges": {
      "command": "npx",
      "args": ["-y", "@engineering-science/seges.ai"]
    }
  }
}
```

If your Claude version supports remote custom connectors, you can instead add `https://seges.ai/api/mcp` as a connector.

### Grok / Grok Bot

Add Seges.ai as a remote MCP server / connector with the URL:

```
https://seges.ai/api/mcp
```

Complete the Seges.ai sign-in when prompted. If your Grok client only supports local stdio servers, use `npx -y @engineering-science/seges.ai` as the command.

### Windsurf

`~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "seges": {
      "serverUrl": "https://seges.ai/api/mcp"
    }
  }
}
```

Or the local launcher:

```json
{
  "mcpServers": {
    "seges": {
      "command": "npx",
      "args": ["-y", "@engineering-science/seges.ai"]
    }
  }
}
```

### VS Code

`.vscode/mcp.json` (or run **MCP: Add Server** from the Command Palette):

```json
{
  "servers": {
    "seges": {
      "type": "http",
      "url": "https://seges.ai/api/mcp"
    }
  }
}
```

### Direct Streamable HTTP

Any MCP client or agent framework that speaks Streamable HTTP can connect to:

```
POST https://seges.ai/api/mcp
Content-Type: application/json
Accept: application/json, text/event-stream
```

`initialize`, `tools/list`, `resources/list`, and `prompts/list` answer without sign-in, so you can inspect the catalogue first. Tool calls require the OAuth 2.1 sign-in.

---

## What You Can Ask Your AI

- 🌾 **Farmer:** "What should I do on my north field today? Is rain coming, and when is the harvest window?"
- 🔬 **Research lab:** "Show me the evidence behind today's fertilization decision: sources, soil health, and water balance."
- 🌲 **Forestry:** "Check this stand's carbon balance and wildfire and drought risk, and whether its canopy passes the EUDR check."
- 🐟 **Aquaculture:** "Dissolved oxygen in pond 3 was low this morning. Does it need aeration, and is ammonia a concern?"
- 🐄 **Livestock & compliance:** "Is my herd under heat stress today, and is the pesticide spray I planned for Thursday allowed before harvest in the EU?"

---

## Tools Reference

All 18 live public tools. Tools marked **read-only** never change your data. Every tool accepts an optional `lang` (`zh-TW`, `zh-CN`, `ja`, `en`, `th`). Start with `list_my_farms`, then `get_today_decision`.

### Farms & field boundaries

| Tool | Access | What you get |
| --- | --- | --- |
| `list_my_farms` | Read-only | The farms you own or belong to, with crop, region, and timezone. |
| `confirm_field_ownership` | Read-only | Confirms you are an active member of a farm, with your role, and returns the saved farmer-confirmed field boundaries and boundary walks. |
| `save_field_boundary` | Write | Saves a confirmed field polygon (WGS84 vertices) for the farm, with optional parcel name, crop, and cultivar. |

### Daily decisions & analysis (crops)

| Tool | Access | What you get |
| --- | --- | --- |
| `get_today_decision` | Read-only | Today's decision for a farm: actions, cited quantities, rain timing, harvest window, and your goals and experience linked to the decision. |
| `get_farm_analysis` | Read-only | The evidence behind the decision: sources and evidence status, soil health, water balance, rain timing, harvest readiness, saved outcomes, and the cited evidence queue. |
| `write_decision_feedback` | Write | Tell Seges.ai whether a decision was adopted, rejected, or could not be done, what was actually used, and the later outcome, so the next brief can learn from it. |

> `get_today_decision` and `get_farm_analysis` ask you to confirm (`confirm_external_weather: true`) that the confirmed field centre may be sent to the weather provider, the same consent as on the web page.

### Records, experience & goals

| Tool | Access | What you get |
| --- | --- | --- |
| `read_my_records` | Read-only | Everything the farm has stored: goals and results, farming experience, decision feedback, soil tests, crop inputs, scouting, harvest notes, and observations. |
| `write_farm_record` | Write | Saves a farm record: soil test, soil transfer, crop inputs, scouting, harvest, note, observation, sector facts, water confirmation, harvest readiness, pilot outcome, outcome sharing, or evidence. |
| `write_farming_experience` | Write | Saves your own farming experience in your words, optionally linked to a decision and, with your consent, shared for evidence review. |
| `read_learning_status` | Read-only | Where each shared farming experience stands in farm-admin and lab review, in plain farmer language. |
| `write_goal` | Write | Saves a seasonal goal, such as a yield target or "reduce pesticide use", with an optional target date. |
| `write_goal_result` | Write | Records the result of a saved goal and shows it next to the goal. |

### Multi-domain & compliance checks

Each check answers **ALLOWED**, **BLOCKED**, or **REFUSED_MISSING_EVIDENCE**, with the citation, one to three next steps, and an audit digest. Every measurement you supply is evaluated exactly as recorded, in its stated units.

| Tool | Access | What you get |
| --- | --- | --- |
| `evaluate_legal_compliance` | Read-only | Checks whether a proposed act is allowed: irrigation, fertilization, pesticide application, timber harvest, aquaculture discharge, livestock stocking, weather modification (`weather_modification`, with `licensed_authority_ref`), or a carbon-credit claim, for the jurisdictions and date you give. |
| `evaluate_forestry_stand` | Read-only | Checks a forest stand: five-pool carbon balance, wildfire and drought alert, and canopy check against the EU Deforestation Regulation (EUDR, Regulation (EU) 2023/1115). |
| `evaluate_aquaculture_pond` | Read-only | Checks a pond: dissolved oxygen and aeration trigger, ammonia toxicity, thermal growth, nitrogen and phosphorus balance, and water exchange. |
| `evaluate_livestock_herd` | Read-only | Checks a herd: enteric methane, manure methane and nitrous oxide, pasture residual floor, and heat stress (temperature-humidity index). |


### Weather engineering & causal MRV

These two read-only tools cover Twin-Plot guidance, navigation, and control (GNC) and causal measurement, reporting, and verification (MRV) for weather engineering.

| Tool | Access | What you get |
| --- | --- | --- |
| `get_gnc_system_id` | Read-only | Twin-Plot B(t) snapshot for one `site_id`: matrix entries with `state_labels`, `actuator_labels`, and explicit SI `units`, plus 95% half-width, Gramian minimum eigenvalue, condition number, and the FAO-56 leave-one-out comparison. Optional `detail`: `summary`, `standard`, or `full`. |
| `get_causal_mrv` | Read-only | Twin-Plot difference-in-differences result for one `site_id`, with a 95% interval and a p-value. Financial-grade results require the causal check, a verified closed-loop record, and non-specimen grants. Optional `detail`: `summary`, `standard`, or `full`. |

### Strict output schemas

Every public tool publishes an `outputSchema`. Success and refusal branches are closed objects (`additionalProperties: false`). Results carry:

- `claim_tier`: `operational_verified`, `probabilistic_advisory`, or `research_hypothesis`.
- `audit_grade`: a closed object whose `permits_financial_use` flag opens when every audit check required by that grade is present.
- Structured refusals use one of 12 `gap_code` values: `schema_invalid`, `unit_mismatch`, `native_support_mismatch`, `missing_calibration`, `qc_rejected`, `replay_detected`, `mac_invalid`, `licence_blocked`, `legal_blocked`, `safety_envelope_violation`, `under_observed_degraded`, `consent_missing`.

The hosted server at `https://seges.ai/api/mcp` (`serverInfo.version: 0.5.0`) speaks MCP protocol `2026-07-28`.

### Resources & prompts

- **Resources:** `seges://farms` (my farms), `seges://farm/{farmId}/today` (today's decision), `seges://farm/{farmId}/status` (learning status).
- **Prompts:** `daily_farm_briefing` (today's decision for a farm) and `record_field_observation` (save what you just saw in the field).

---

## Try the Live Demo

See Seges.ai in action without signing in: **[seges.ai/demo/farm](https://seges.ai/demo/farm)**

## Security & Authentication

- **OAuth 2.1 with PKCE (S256).** You sign in through your browser; the client never sees your password.
- **No API keys.** Clients register automatically with Client ID Metadata Documents (CIMD) or Dynamic Client Registration.
- **Scoped access.** Public scopes are `farm.read`, `farm.write`, and `lab.review` (lab reviewer access only).
- **Membership checks.** Tool calls act as the signed-in user, and farm tools only work for farms that user is a member of.
- **Discovery:** [oauth-protected-resource](https://seges.ai/.well-known/oauth-protected-resource) · [oauth-authorization-server](https://seges.ai/.well-known/oauth-authorization-server)

## About this package

This package is a small local launcher. It starts a stdio bridge (via [`mcp-remote`](https://www.npmjs.com/package/mcp-remote)) to the public remote endpoint above, for MCP clients that can run a local command but cannot connect to a remote MCP server directly. If your client supports remote Streamable HTTP servers, add the endpoint URL directly and skip this package.

### Command-line options

```bash
npx -y @engineering-science/seges.ai --help
npx -y @engineering-science/seges.ai --version
npx -y @engineering-science/seges.ai --debug
npx -y @engineering-science/seges.ai --endpoint https://seges.ai/api/mcp
```

The package also installs the commands `seges-mcp` and `seges-ai-mcp`. Extra arguments other than `--endpoint`, `--help`, and `--version` are passed to `mcp-remote`.

### Programmatic use

```js
// ESM
import { ENDPOINT, metadata } from '@engineering-science/seges.ai';

// CommonJS
const { ENDPOINT, metadata } = require('@engineering-science/seges.ai');

console.log(ENDPOINT); // https://seges.ai/api/mcp
```

### Troubleshooting

- **The browser did not open.** The sign-in URL is printed in the client's MCP log. Open it yourself.
- **`npx` is not found.** Install Node.js 18 or newer from [nodejs.org](https://nodejs.org/).
- **Sign in again.** Clear the saved sign-in for this server in your local MCP auth cache, then reconnect.

## Links

- Website: [https://seges.ai](https://seges.ai)
- Founder: [Zereo Wu](https://zereo.me/)
- Live demo: [https://seges.ai/demo/farm](https://seges.ai/demo/farm)
- Privacy policy: [https://seges.ai/privacy](https://seges.ai/privacy)
- Terms of service: [https://seges.ai/terms](https://seges.ai/terms)
- Official MCP Registry: Seges.ai, served from `https://seges.ai/api/mcp`
- Contact: [zereo@seges.ai](mailto:zereo@seges.ai)

## License

MIT
