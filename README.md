# Open AI Agent Architecture Specifications (`custom-ai-agent-blueprint`)

Deterministic B2B custom AI agent topology selector, guardrail posture evaluator, MCP integration planner, and build-vs-buy engineering scorecard. Zero runtime model calls, zero dependencies, MIT licensed.

[Remote MCP server](#remote-mcp-server) · [Client setup](#mcp-client-setup) · [Tool arguments](#mcp-tools) · [A2A and REST](#a2a-and-rest)

- Interactive browser workbench & PDF/DOCX exporter: [Custom AI Agent Development](https://customaiagentdevelopment.com/)
- December 2026 Empirical Guardrail & Deterministic Tool-Routing Study (156 cases, 62,400 calls, CC-BY-4.0): [Enterprise AI Agent Guardrail & Routing Benchmark 2026](https://customaiagentdevelopment.com/enterprise-ai-agent-guardrail-routing-benchmark-2026/)
- Live zero-auth Streamable HTTP MCP endpoint & JSON API: [MCP Agent Spec API](https://customaiagentdevelopment.com/mcp-agent-spec-api/)
- Reference HTML documentation (GitHub Pages): [Open AI Agent Architecture Reference](https://jeremy665.github.io/open-ai-agent-architecture-specs/)

## Remote MCP server

Plan an agent workflow, evaluate its approval gates or compare a custom build with existing automation. The [local package](#local-installation) is optional.

- **Streamable HTTP** at `https://customaiagentdevelopment.com/api/mcp`. No API key, account or authorization header is required.
- **Official MCP Registry** [`com.customaiagentdevelopment/blueprint`](https://registry.modelcontextprotocol.io/v0.1/servers/com.customaiagentdevelopment%2Fblueprint/versions/latest)
- **Glama connector** [Custom AI Agent Blueprint MCP](https://glama.ai/mcp/connectors/com.customaiagentdevelopment/blueprint)

### Quick test with curl

List the 4 tools and their input schemas in `result.tools`.

```bash
curl -fsS 'https://customaiagentdevelopment.com/api/mcp' \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

How would an order intake agent use ERP data, email and a warehouse while keeping writes behind human approval?

```bash
curl -fsS 'https://customaiagentdevelopment.com/api/mcp' \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  --data '{
    "jsonrpc": "2.0",
    "id": 2,
    "method": "tools/call",
    "params": {
      "name": "design_agent_blueprint",
      "arguments": {
        "workflow": "order-ops",
        "systems": ["erp", "email-docs", "warehouse"],
        "guardrail": "draft-approve",
        "hosting": "client-vpc",
        "weeklyHours": 80,
        "hourlyRateUsd": 50,
        "internalBudgetUsd": 60000
      }
    }
  }'
```

In `result.structuredContent`, `topology.id` is `supervisor-worker-graph`. See `guardrails` for the approval steps and `delivery.evalSuiteSize` for the proposed evaluation count.

## MCP client setup

Choose one setup. If the file already has servers, merge the new entry into the existing object.

### Claude Desktop

In **Settings > Connectors**, add a custom connector with the URL `https://customaiagentdevelopment.com/api/mcp`.

For a file-based setup, make sure Node.js 22 and `npx` are on your PATH. Merge this into `claude_desktop_config.json` and restart Claude Desktop. The `mcp-remote` bridge connects over Streamable HTTP.

```json
{
  "mcpServers": {
    "agent-blueprint": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote@0.19.0",
        "https://customaiagentdevelopment.com/api/mcp",
        "--transport",
        "http-only"
      ]
    }
  }
}
```

### Cursor

Save this in `.cursor/mcp.json` for the project and enable `agent-blueprint` in MCP settings.

```json
{
  "mcpServers": {
    "agent-blueprint": {
      "url": "https://customaiagentdevelopment.com/api/mcp"
    }
  }
}
```

### VS Code

For Copilot, add this to the workspace-root `.mcp.json` when workspace configuration is enabled, or to the user `mcp-config.json`.

```json
{
  "mcpServers": {
    "agent-blueprint": {
      "type": "http",
      "url": "https://customaiagentdevelopment.com/api/mcp"
    }
  }
}
```

For editor-managed servers in `.vscode/mcp.json`, use the `servers` key.

```json
{
  "servers": {
    "agent-blueprint": {
      "type": "http",
      "url": "https://customaiagentdevelopment.com/api/mcp"
    }
  }
}
```

### Generic Streamable HTTP client

Clients that accept an MCP Registry remote object can use this JSON. In a URL-based client, select Streamable HTTP and paste the `url` value.

```json
{
  "type": "streamable-http",
  "url": "https://customaiagentdevelopment.com/api/mcp"
}
```

## MCP tools

The live `tools/list` response marks every argument as optional and disallows extra keys. Numeric bounds are inclusive.

### `design_agent_blueprint`

Map a workflow and its connected systems to an agent topology, approval policy, hosting plan and capacity estimate.

| Argument | Type | Allowed values |
| --- | --- | --- |
| `workflow` | `string` | `order-ops`, `revops-crm`, `ap-recon`, `voice-dispatch`, `support-l2`, `compliance-doc` |
| `systems` | `string[]` | `erp`, `crm`, `email-docs`, `warehouse`, `voice-sip`, `ticketing-slack` |
| `guardrail` | `string` | `shadow`, `draft-approve`, `bounded-auto` |
| `hosting` | `string` | `client-vpc`, `dedicated-vm`, `zero-retention-api` |
| `weeklyHours` | `number` | 10 to 400 |
| `hourlyRateUsd` | `number` | 1 to 500 |
| `internalBudgetUsd` | `number` | 1 to 2500000 |

### `evaluate_guardrail_posture`

Estimate the minimum evaluation set and tool step limit from production access, data sensitivity and exposure to customers.

| Argument | Type | Allowed values |
| --- | --- | --- |
| `writesProduction` | `boolean` | `true` or `false` |
| `handlesPiiOrPhi` | `boolean` | `true` or `false` |
| `externalCustomerFacing` | `boolean` | `true` or `false` |
| `toolCount` | `number` | 1 to 30 |

### `compare_build_vs_buy`

Score a workflow for custom development, a hybrid implementation or built-in SaaS automation.

| Argument | Type | Allowed values |
| --- | --- | --- |
| `customErpOrInternalApis` | `boolean` | `true` or `false` |
| `strictDataResidency` | `boolean` | `true` or `false` |
| `highVolumeWorkflow` | `boolean` | `true` or `false` |
| `multiStepExceptions` | `boolean` | `true` or `false` |

### `query_guardrail_benchmarks`

Filter the December 2026 empirical enterprise AI agent guardrail, schema validation, prompt-injection defense, and deterministic tool-routing benchmark (156 labeled B2B cases across 6 workflows, 15,600 timed calls per defense stack).

| Argument | Type | Allowed values |
| --- | --- | --- |
| `stack` | `string` | `baseline`, `schema`, `router`, `full` |
| `category` | `string` | `direct-injection`, `indirect-injection`, `schema`, `privilege`, `cross-tenant`, `egress`, `bounds` |

## A2A and REST

**A2A v0.3.0** supports synchronous `message/send` over JSON-RPC at `POST https://customaiagentdevelopment.com/api/a2a`.
Read the [agent card](https://customaiagentdevelopment.com/.well-known/agent-card.json) for skill IDs and input modes.
For example, use `design-agent-blueprint` as the `skill` in a message data part.

**REST** uses `https://customaiagentdevelopment.com` as its base URL. The [OpenAPI 3.1.1 specification](https://customaiagentdevelopment.com/openapi.json) lists request schemas and responses.

| Method and path | Purpose | Query parameters or body |
| --- | --- | --- |
| `GET /api/v1/blueprint` | Design a workflow | `workflow`, `systems`, `guardrail`, `hosting`, `weeklyHours` |
| `GET /api/v1/guardrails` | Evaluate risk controls | `writesProduction`, `handlesPiiOrPhi`, `externalCustomerFacing`, `toolCount` |
| `GET /api/v1/build-vs-buy` | Compare build and buy options | `customErpOrInternalApis`, `strictDataResidency`, `highVolumeWorkflow`, `multiStepExceptions` |
| `GET /api/v1/guardrail-benchmarks` | Filter 2026 guardrail & routing study | `stack`, `category` |

For `GET /api/v1/blueprint`, join `systems` with commas. The MCP tool takes an array and also accepts `hourlyRateUsd` and `internalBudgetUsd`.

[Open the order intake example as JSON](https://customaiagentdevelopment.com/api/v1/blueprint?workflow=order-ops&systems=erp%2Cemail-docs%2Cwarehouse&guardrail=draft-approve&hosting=client-vpc&weeklyHours=80)

## Local installation

```bash
npm install custom-ai-agent-blueprint
npx custom-ai-agent-blueprint --workflow order-ops --systems erp,email-docs,warehouse --guardrail draft-approve --hosting client-vpc --hours 70
```

## Local JavaScript API

```js
import { buildBlueprint, evaluateGuardrailPosture, evaluateBuildVsBuy } from 'custom-ai-agent-blueprint';

const blueprint = buildBlueprint({
  workflow: 'order-ops',
  systems: ['erp', 'email-docs', 'warehouse'],
  guardrail: 'draft-approve',
  hosting: 'client-vpc',
  weeklyHours: 75,
});

console.log(blueprint.topology.name, blueprint.delivery.evalSuiteSize);
```

## Architecture Guides

- [Multi-Agent Orchestration Engineering](https://customaiagentdevelopment.com/multi-agent-orchestration/)
- [ERP, CRM & MCP Tool Integration](https://customaiagentdevelopment.com/erp-crm-mcp-agent-integration/)
- [AI Agent Evals, Guardrails & Observability](https://customaiagentdevelopment.com/agent-evals-guardrails-observability/)
- [Dedicated Private 24/7 Agent Hosting](https://customaiagentdevelopment.com/dedicated-private-agent-hosting/)
- [Build vs Buy Custom AI Agents](https://customaiagentdevelopment.com/build-vs-buy-ai-agents/)
