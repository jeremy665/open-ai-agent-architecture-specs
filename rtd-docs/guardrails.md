# Guardrails, Golden Evals & Production Observability

Probabilistic language models require deterministic code boundaries before touching live customer or financial data. See the full interactive evaluator at [AI Agent Evals, Guardrails & Observability](https://customaiagentdevelopment.com/agent-evals-guardrails-observability/).

## Minimum Production Controls

1. **Golden Offline Regression Suite:** At least 50 to 100+ anonymised historical records covering routine cases, missing fields, duplicate document keys, and prompt-injection payloads, gating every CI deploy at >=95% pass rate.
2. **Deterministic Math & Schema Checks:** Never rely on a language model for tax calculations, unit conversions, duplicate invoice normalization, or JSON field validation.
3. **Loop & Token Circuit Breakers:** Hard tool-call ceiling (6 to 12 calls per run), strict token cap, and automated dead-letter escalation to a named operator.
4. **Draft-First Human Approval:** Route initial production writes to a click-to-approve draft queue before earning bounded autonomy on narrow exact-match transactions.
5. **Immutable Trace Logs:** Persist prompt versions, tool arguments, deterministic verdicts, latency, and human approver IDs inside client-owned cloud infrastructure.
