# Open AI Agent Architecture Specifications (`custom-ai-agent-blueprint`)

Deterministic B2B custom AI agent topology selector, guardrail posture evaluator, MCP integration planner, and build-vs-buy engineering scorecard. Zero runtime model calls, zero dependencies, MIT licensed.

- Interactive browser workbench & PDF/DOCX exporter: [Custom AI Agent Development](https://customaiagentdevelopment.com/)
- Live zero-auth Streamable HTTP MCP endpoint & JSON API: [MCP Agent Spec API](https://customaiagentdevelopment.com/mcp-agent-spec-api/)
- Reference HTML documentation (GitHub Pages): [Open AI Agent Architecture Reference](https://jeremy665.github.io/open-ai-agent-architecture-specs/)

## Install & Run

```bash
npm install custom-ai-agent-blueprint
npx custom-ai-agent-blueprint --workflow order-ops --systems erp,email-docs,warehouse --guardrail draft-approve --hosting client-vpc --hours 70
```

## Programmatic API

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
