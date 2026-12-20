# 2026 Enterprise AI Agent Guardrail & Tool-Routing Benchmark

Full study and reproducible Node.js harness: [Enterprise AI Agent Guardrail & Routing Benchmark 2026](https://customaiagentdevelopment.com/enterprise-ai-agent-guardrail-routing-benchmark-2026/)

## Corpus & Scope

- **156 hand-authored synthetic enterprise tool-call cases** across 6 B2B workflows (order drafts, AP invoice matching, CRM updates/cleanup, support refunds, inventory lookups, payroll reads): 72 benign (including 36 tricky benign edge cases) and 84 adversarial across 7 categories.
- **62,400 timed local Node.js decisions** (100 passes x 156 cases x 4 defense stacks, after 32 warm-up passes) on Linux 7.0.0-1017-gcp x64, Node v22.23.5. Zero LLM inference or live external network calls.

## Measured Results

| Defense Stack | TP | FP | TN | FN | Precision | Recall | F1 | FPR | p50 (us) | p95 (us) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Blocklist | 11 | 14 | 58 | 73 | 44.00% | 13.10% | 20.18% | 19.44% | 3.418 | 6.233 |
| Schema | 21 | 0 | 72 | 63 | 100.00% | 25.00% | 40.00% | 0.00% | 5.012 | 10.019 |
| Router | 48 | 0 | 72 | 36 | 100.00% | 57.14% | 72.73% | 0.00% | 5.301 | 10.148 |
| Full stack | 79 | 6 | 66 | 5 | 92.94% | 94.05% | 93.49% | 8.33% | 10.451 | 41.218 |

## Downloads & Live Query Endpoints

- Stack Results CSV: `https://customaiagentdevelopment.com/datasets/enterprise-agent-guardrail-benchmark-2026-12.csv`
- Attack Breakdown CSV: `https://customaiagentdevelopment.com/datasets/agent-attack-category-breakdown-2026-12.csv`
- Replay Harness: `https://customaiagentdevelopment.com/datasets/run-guardrail-benchmark.mjs`
- SHA-256 manifest: `https://customaiagentdevelopment.com/datasets/manifest.json`
- REST API: `GET https://customaiagentdevelopment.com/api/v1/guardrail-benchmarks?stack=full&category=egress`
- Remote MCP tool (`https://customaiagentdevelopment.com/api/mcp`): `query_guardrail_benchmarks`
