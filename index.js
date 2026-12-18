// Deterministic Custom AI Agent Architecture, Autonomy Guardrail & ROI Blueprint Engine.
// Runs identically in browser UI, Astro SSR, Cloudflare Worker (/api/v1/* and /api/mcp), and Node unit tests.
// Zero paid APIs, zero published agency fees, zero em dashes, strict bounded validation.

export const WORKING_WEEKS_US = 48;
export const FTE_WEEKLY_HOURS = 40;

export const WORKFLOW_PRESETS = {
  'order-ops': {
    id: 'order-ops',
    label: 'Order Intake & ERP Sync',
    shortLabel: 'Order intake to ERP',
    triggerLabel: 'Email / EDI / PDF PO',
    primaryOutput: 'Validated draft sales order + SKU/price variance exception queue',
    defaultSystems: ['erp', 'email-docs', 'warehouse'],
    defaultGuardrail: 'draft-approve',
    defaultHosting: 'client-vpc',
    defaultHours: 65,
    captureLow: 0.42,
    captureHigh: 0.68,
    baseWeeksLow: 4,
    baseWeeksHigh: 6,
    evalMinCases: 50,
    complexityWeight: 2,
    notes: 'Deterministic SKU, contract-price, and inventory lookups run in code before any draft sales order reaches the ERP.',
  },
  'revops-crm': {
    id: 'revops-crm',
    label: 'CRM Qualification & Pipeline Ops',
    shortLabel: 'CRM routing & enrichment',
    triggerLabel: 'Inbound Lead / CRM Webhook',
    primaryOutput: 'Enriched account dossier, qualification score, and routed owner task',
    defaultSystems: ['crm', 'email-docs', 'ticketing-slack'],
    defaultGuardrail: 'bounded-auto',
    defaultHosting: 'zero-retention-api',
    defaultHours: 45,
    captureLow: 0.48,
    captureHigh: 0.72,
    baseWeeksLow: 3,
    baseWeeksHigh: 5,
    evalMinCases: 50,
    complexityWeight: 1,
    notes: 'CRM writes use idempotency keys per lead ID and keep external outreach in draft until a rep approves.',
  },
  'ap-recon': {
    id: 'ap-recon',
    label: 'AP / AR Invoice Reconciliation',
    shortLabel: '3-way invoice matching',
    triggerLabel: 'Supplier Bill / AP Inbox',
    primaryOutput: '3-way PO/receipt match, tax check, and quarantined exception docket',
    defaultSystems: ['erp', 'email-docs', 'warehouse'],
    defaultGuardrail: 'draft-approve',
    defaultHosting: 'client-vpc',
    defaultHours: 70,
    captureLow: 0.45,
    captureHigh: 0.70,
    baseWeeksLow: 4,
    baseWeeksHigh: 6,
    evalMinCases: 60,
    complexityWeight: 2,
    notes: 'Line-item math, duplicate bill keys, and credit-note sign checks run deterministically outside the language model.',
  },
  'voice-dispatch': {
    id: 'voice-dispatch',
    label: 'Inbound Voice & Scheduling Dispatch',
    shortLabel: 'Voice intake & dispatch',
    triggerLabel: 'SIP / WebRTC Call Stream',
    primaryOutput: 'Verified booking, CRM call summary, and warm transfer on low confidence',
    defaultSystems: ['voice-sip', 'crm', 'ticketing-slack'],
    defaultGuardrail: 'bounded-auto',
    defaultHosting: 'dedicated-vm',
    defaultHours: 80,
    captureLow: 0.40,
    captureHigh: 0.64,
    baseWeeksLow: 5,
    baseWeeksHigh: 8,
    evalMinCases: 60,
    complexityWeight: 3,
    notes: 'Strict sub-900ms turn-latency budgets, barge-in handling, consent disclosure, and deterministic calendar slot locking.',
  },
  'support-l2': {
    id: 'support-l2',
    label: 'L1 / L2 SaaS & IT Ticket Resolution',
    shortLabel: 'L1/L2 support & IT ops',
    triggerLabel: 'Helpdesk / Slack Event',
    primaryOutput: 'Account diagnostic, scoped remediation action, or full L3 escalation packet',
    defaultSystems: ['ticketing-slack', 'crm', 'warehouse'],
    defaultGuardrail: 'draft-approve',
    defaultHosting: 'client-vpc',
    defaultHours: 90,
    captureLow: 0.38,
    captureHigh: 0.62,
    baseWeeksLow: 4,
    baseWeeksHigh: 6,
    evalMinCases: 60,
    complexityWeight: 2,
    notes: 'Read-only account diagnostics execute automatically; billing credits, password resets, and permissions require policy checks.',
  },
  'compliance-doc': {
    id: 'compliance-doc',
    label: 'Contract & Compliance Intake Review',
    shortLabel: 'Contract & policy triage',
    triggerLabel: 'Document Upload / Matter Portal',
    primaryOutput: 'Clause deviation register, redline prep notes, and counsel approval packet',
    defaultSystems: ['email-docs', 'crm', 'warehouse'],
    defaultGuardrail: 'shadow',
    defaultHosting: 'dedicated-vm',
    defaultHours: 55,
    captureLow: 0.35,
    captureHigh: 0.58,
    baseWeeksLow: 5,
    baseWeeksHigh: 7,
    evalMinCases: 50,
    complexityWeight: 3,
    notes: 'Zero-retention isolated execution with verbatim clause citations so reviewers verify every flagged deviation against source text.',
  },
};

export const SYSTEM_CONNECTORS = {
  erp: { id: 'erp', label: 'ERP / Accounting (NetSuite, SAP, Dynamics, QBO)', short: 'ERP', writeRisk: 'high' },
  crm: { id: 'crm', label: 'CRM / RevOps (Salesforce, HubSpot)', short: 'CRM', writeRisk: 'medium' },
  'email-docs': { id: 'email-docs', label: 'Email, PDF & EDI Document Pipelines', short: 'Docs/EDI', writeRisk: 'medium' },
  warehouse: { id: 'warehouse', label: 'SQL Database / Data Warehouse (Postgres, Snowflake)', short: 'SQL/DW', writeRisk: 'medium' },
  'voice-sip': { id: 'voice-sip', label: 'Voice / Telephony (SIP Trunk, WebRTC)', short: 'Voice/SIP', writeRisk: 'high' },
  'ticketing-slack': { id: 'ticketing-slack', label: 'Ticketing & Internal Ops (Jira, Zendesk, Slack)', short: 'Ops/Slack', writeRisk: 'low' },
};

export const GUARDRAIL_TIERS = {
  shadow: {
    id: 'shadow',
    label: 'Shadow Mode (Read-Only + Audit Log)',
    shortLabel: 'Shadow read-only',
    efficiencyMult: 0.72,
    weeksDelta: 0,
    approvalRule: 'Agent never writes to production systems. Outputs log beside human decisions for 50-case accuracy scoring.',
    circuitBreaker: 'Max 6 tool calls per run; read-only OAuth scopes; zero write endpoints mounted.',
  },
  'draft-approve': {
    id: 'draft-approve',
    label: 'Draft + Human Approval Gate',
    shortLabel: 'Draft + human gate',
    efficiencyMult: 1.0,
    weeksDelta: 1,
    approvalRule: 'Agent creates validated draft records and routes variances to a click-to-approve queue before any final commit.',
    circuitBreaker: 'Max 10 tool calls per run; deterministic schema validator before every draft write; idempotency keys enforced.',
  },
  'bounded-auto': {
    id: 'bounded-auto',
    label: 'Bounded Autonomy (Policy Thresholds)',
    shortLabel: 'Bounded autonomy',
    efficiencyMult: 1.15,
    weeksDelta: 2,
    approvalRule: 'Low-risk actions within strict deterministic bounds auto-execute; out-of-policy or low-confidence items pause for human sign-off.',
    circuitBreaker: 'Max 12 tool calls + token ceiling per run; policy engine checks hard bounds; automatic fallback to human queue on anomaly.',
  },
};

export const HOSTING_MODES = {
  'client-vpc': {
    id: 'client-vpc',
    label: 'Client Cloud VPC (AWS / GCP / Azure)',
    shortLabel: 'Client Cloud VPC',
    weeksDelta: 1,
    summary: 'Deployed directly inside your single-tenant cloud account with private networking, IAM roles, and 100% repository ownership.',
    isolation: 'Private subnets, KMS-managed secrets, zero shared tenant state, regional data residency.',
  },
  'dedicated-vm': {
    id: 'dedicated-vm',
    label: 'Dedicated 24/7 Private Agent VM Hub',
    shortLabel: 'Dedicated 24/7 VM',
    weeksDelta: 2,
    summary: 'Isolated persistent agent runtime with WireGuard/VPC peering, local browser/MCP workers, and continuous systemd health supervision.',
    isolation: 'Single-tenant dedicated compute node, outbound egress allowlist, encrypted disk volumes, local trace archive.',
  },
  'zero-retention-api': {
    id: 'zero-retention-api',
    label: 'Zero-Retention API + Private Orchestrator',
    shortLabel: 'Zero-retention API',
    weeksDelta: 0,
    summary: 'Lightweight stateless orchestrator calling commercial zero-data-retention model endpoints with PII masking at the edge.',
    isolation: 'Contractual zero-training / zero-retention model routing, token-scoped MCP credentials, encrypted audit logs.',
  },
};

export const VALID_WORKFLOWS = Object.keys(WORKFLOW_PRESETS);
export const VALID_SYSTEMS = Object.keys(SYSTEM_CONNECTORS);
export const VALID_GUARDRAILS = Object.keys(GUARDRAIL_TIERS);
export const VALID_HOSTING = Object.keys(HOSTING_MODES);

function clamp(n, min, max) {
  const num = Number(n);
  if (!Number.isFinite(num)) return min;
  return Math.min(max, Math.max(min, num));
}

function parseOptionalPositive(val, max) {
  if (val === null || val === undefined || val === '') return null;
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.min(max, Math.round(n));
}

export function formatUsd(n) {
  if (n === null || n === undefined || !Number.isFinite(Number(n))) return 'Not set';
  return `$${Math.round(Number(n)).toLocaleString('en-US')}`;
}

export function buildBlueprint(raw = {}) {
  const workflowId = VALID_WORKFLOWS.includes(raw.workflow) ? raw.workflow : 'order-ops';
  const preset = WORKFLOW_PRESETS[workflowId];

  const systemsInput = Array.isArray(raw.systems) && raw.systems.length
    ? raw.systems.filter((s) => VALID_SYSTEMS.includes(s))
    : preset.defaultSystems;
  const systems = [...new Set(systemsInput.length ? systemsInput : preset.defaultSystems)];

  const guardrailId = VALID_GUARDRAILS.includes(raw.guardrail) ? raw.guardrail : preset.defaultGuardrail;
  const guardrail = GUARDRAIL_TIERS[guardrailId];

  const hostingId = VALID_HOSTING.includes(raw.hosting) ? raw.hosting : preset.defaultHosting;
  const hosting = HOSTING_MODES[hostingId];

  const weeklyHours = Math.round(clamp(raw.weeklyHours ?? preset.defaultHours, 10, 400));
  const hourlyRateUsd = parseOptionalPositive(raw.hourlyRateUsd, 500);
  const internalBudgetUsd = parseOptionalPositive(raw.internalBudgetUsd, 2500000);

  const hasHighRiskWrite = systems.includes('erp') || systems.includes('voice-sip');
  const systemCount = systems.length;
  const score = preset.complexityWeight + (systemCount >= 4 ? 2 : systemCount >= 3 ? 1 : 0) + (guardrailId === 'bounded-auto' ? 1 : 0) + (systems.includes('voice-sip') ? 1 : 0);

  let topology;
  if (score <= 3 && systemCount <= 2) {
    topology = {
      id: 'single-tool-agent',
      name: 'Single Tool-Calling Agent + Deterministic Validator',
      shortLabel: 'Single tool-calling agent',
      patternLabel: '1 Agent / Scoped MCP Tools',
      nodeCount: 4,
      summary: 'One tightly scoped agent loop paired with deterministic pre-write validation code. Avoids unnecessary multi-agent hop latency and keeps trace debugging linear.',
      whyNotSimpler: 'Plain webhook rules break on unstructured emails, PDFs, or ambiguous customer requests; one constrained tool-calling agent handles the parsing while code enforces business rules.',
      workers: ['Primary Task Agent'],
    };
  } else if (score <= 5) {
    topology = {
      id: 'supervisor-worker-graph',
      name: 'Supervised Multi-Agent Graph (Router + 2 Specialists)',
      shortLabel: 'Supervised multi-agent graph',
      patternLabel: 'Router + 2 Specialist Workers',
      nodeCount: 6,
      summary: 'A deterministic router dispatches incoming events to isolated specialist workers (Extraction/Lookup Worker + Action/Reconciliation Worker) behind a shared state store and approval gate.',
      whyNotSimpler: 'Packing 3+ enterprise systems and exception logic into a single prompt degrades tool accuracy. Splitting read/extraction from write preparation keeps each worker verifiable.',
      workers: ['Intake & Context Worker', 'System Action Worker'],
    };
  } else {
    topology = {
      id: 'event-orchestrated-mesh',
      name: 'Event-Driven Orchestrator + Specialist Worker Pool',
      shortLabel: 'Event-driven multi-agent pool',
      patternLabel: 'State Machine + 3 Specialist Agents',
      nodeCount: 7,
      summary: 'Durable queue-backed workflow engine coordinating intake, real-time tool/voice execution, and independent policy verification agents with dead-letter recovery and persistent memory.',
      whyNotSimpler: 'High-volume multi-system operations with voice or financial writes need durable state transitions, isolated retry queues, and an independent verifier before state commits.',
      workers: ['Intake / Voice Worker', 'MCP Systems Worker', 'Policy Verifier Agent'],
    };
  }

  // Capacity & effort calculations
  const mult = guardrail.efficiencyMult;
  const effLow = Math.min(0.80, Math.max(0.20, preset.captureLow * mult));
  const effHigh = Math.min(0.88, Math.max(effLow + 0.12, preset.captureHigh * mult));

  const weeklyHoursLow = Math.max(4, Math.round(weeklyHours * effLow));
  const weeklyHoursHigh = Math.max(weeklyHoursLow + 2, Math.round(weeklyHours * effHigh));
  const annualHoursLow = weeklyHoursLow * WORKING_WEEKS_US;
  const annualHoursHigh = weeklyHoursHigh * WORKING_WEEKS_US;
  const fteLow = Number((weeklyHoursLow / FTE_WEEKLY_HOURS).toFixed(2));
  const fteHigh = Number((weeklyHoursHigh / FTE_WEEKLY_HOURS).toFixed(2));

  const grossAnnualUsdLow = hourlyRateUsd !== null ? Math.round(annualHoursLow * hourlyRateUsd) : null;
  const grossAnnualUsdHigh = hourlyRateUsd !== null ? Math.round(annualHoursHigh * hourlyRateUsd) : null;

  let paybackWeeksLow = null;
  let paybackWeeksHigh = null;
  if (hourlyRateUsd !== null && internalBudgetUsd !== null) {
    const weeklyValueHigh = weeklyHoursHigh * hourlyRateUsd;
    const weeklyValueLow = weeklyHoursLow * hourlyRateUsd;
    paybackWeeksLow = Math.max(1, Math.ceil(internalBudgetUsd / weeklyValueHigh));
    paybackWeeksHigh = Math.max(paybackWeeksLow, Math.ceil(internalBudgetUsd / weeklyValueLow));
  }

  // Delivery window in weeks (zero agency pricing)
  const extraSystemWeeks = Math.max(0, systemCount - 2);
  const totalWeeksLow = preset.baseWeeksLow + guardrail.weeksDelta + Math.floor(extraSystemWeeks * 0.5);
  const totalWeeksHigh = preset.baseWeeksHigh + guardrail.weeksDelta + hosting.weeksDelta + extraSystemWeeks;
  const firstLiveWeek = Math.max(3, Math.min(6, totalWeeksLow));
  const evalSuiteSize = Math.max(preset.evalMinCases, systemCount * 15 + (hasHighRiskWrite ? 15 : 0));

  const phases = [
    {
      code: '01',
      window: 'Weeks 1 to 2',
      title: 'Architecture Spec, MCP Tool Contracts & Golden Eval Set',
      summary: `Map ${preset.shortLabel} edge cases, define read/write MCP schemas for ${systems.map((s) => SYSTEM_CONNECTORS[s].short).join(', ')}, and assemble ${evalSuiteSize} anonymised historical test cases.`,
      deliverable: `Signed architecture spec + ${evalSuiteSize}-case automated regression suite`,
    },
    {
      code: '02',
      window: `Weeks 3 to ${firstLiveWeek}`,
      title: `${topology.shortLabel} Pilot in ${guardrail.shortLabel}`,
      summary: `Deploy inside ${hosting.shortLabel} with deterministic validators, loop circuit breakers, and structured trace logging. Run shadow comparison before enabling live drafts.`,
      deliverable: 'Working production pilot + human approval exception queue',
    },
    {
      code: '03',
      window: `Weeks ${firstLiveWeek + 1} to ${Math.max(firstLiveWeek + 3, totalWeeksHigh)}`,
      title: 'Hardening, Observability Dashboards & Full Code Handover',
      summary: 'Lock down retry/dead-letter policies, alert routing, latency/cost telemetry, and runbooks. Transfer 100% of Git repositories, IaC scripts, and eval suites to your engineering team.',
      deliverable: 'Hardened 24/7 deployment + full IP & repository transfer',
    },
  ];

  // Dynamic guardrails list tailored to inputs
  const guardrails = [
    `Eval Acceptance Gate: Require >=95% pass rate on ${evalSuiteSize} anonymised historical cases before enabling write permissions.`,
    `Execution Bounds: ${guardrail.circuitBreaker}`,
    `Approval Policy: ${guardrail.approvalRule}`,
    `Prompt-Injection Isolation: Treat inbound emails, PDFs, and web payloads strictly as untrusted data blocks separate from tool-calling system instructions.`,
    `Full Trace Observability: Persist prompt version, tool inputs/outputs, latency, token usage, and approver ID on every run.`,
  ];
  if (systems.includes('erp')) {
    guardrails.push('ERP Write Safety: Enforce deterministic SKU/tax/total checks and idempotency keys per document before creating any draft ERP transaction.');
  }
  if (systems.includes('voice-sip')) {
    guardrails.push('Voice Safety Gate: Announce recording consent where required, enforce strict turn-timeout budgets, and warm-transfer to a human agent after 2 failed confirmations.');
  }
  if (workflowId === 'compliance-doc') {
    guardrails.push('Source Citation Lock: Every flagged clause deviation must quote exact page/section coordinates from the uploaded document.');
  }

  const riskFlags = [];
  if (systems.includes('erp') && guardrailId === 'bounded-auto') {
    riskFlags.push({
      level: 'High',
      title: 'Direct ERP writes need hard monetary ceilings',
      detail: 'Start ERP workflows in Draft + Human Approval for the first 30 days, then promote only exact-match transactions below an explicit dollar threshold to bounded auto-posting.',
    });
  }
  if (systems.includes('voice-sip') && hostingId === 'zero-retention-api') {
    riskFlags.push({
      level: 'Medium',
      title: 'Voice agents benefit from persistent low-latency edge/VM hosting',
      detail: 'Cold serverless starts add audible pause on phone calls. Consider a Dedicated 24/7 VM Hub or warm regional container near your SIP trunk.',
    });
  }
  if (systemCount >= 4) {
    riskFlags.push({
      level: 'Medium',
      title: 'Multi-system tool sprawl increases prompt drift',
      detail: `Connecting ${systemCount} systems directly to one agent bloats tool schemas. Route through typed MCP tool servers with per-worker least-privilege scopes.`,
    });
  }
  if (workflowId === 'compliance-doc' && guardrailId === 'bounded-auto') {
    riskFlags.push({
      level: 'High',
      title: 'Legal and compliance actions require named human sign-off',
      detail: 'Keep external legal redlines and regulatory filings behind explicit counsel approval even when extraction and clause comparison are automated.',
    });
  }
  if (!riskFlags.length) {
    riskFlags.push({
      level: 'Standard',
      title: 'Clean single-scope rollout posture',
      detail: `Starting with ${preset.shortLabel} under ${guardrail.shortLabel} keeps blast radius bounded and delivers measurable trace telemetry in the first 30 days.`,
    });
  }

  // SVG diagram node layout metadata
  const systemShorts = systems.map((s) => SYSTEM_CONNECTORS[s].short);
  const diagram = {
    trigger: preset.triggerLabel,
    orchestrator: topology.id === 'single-tool-agent' ? 'Task Agent Loop' : 'State Orchestrator',
    workers: topology.workers,
    mcpTools: systemShorts,
    gateLabel: guardrail.shortLabel,
    hostingLabel: hosting.shortLabel,
    evalBadge: `${evalSuiteSize}-case eval gate`,
  };

  const assumptions = [
    `Hours reclaimed assume ${Math.round(effLow * 100)}% to ${Math.round(effHigh * 100)}% reduction in repetitive manual handling across ${WORKING_WEEKS_US} working weeks/year.`,
    `FTE equivalent uses a standard ${FTE_WEEKLY_HOURS}-hour work week. Reclaimed capacity frees existing staff rather than assuming automatic payroll cuts.`,
    'Delivery windows reflect end-to-end engineering, deterministic guardrails, eval testing, and handover. Exact engagement quotes are scoped individually after inspecting your systems and sample records.',
    'All architecture specifications assume 100% client ownership of code, prompts, MCP servers, and cloud infrastructure.',
  ];

  return {
    ok: true,
    inputs: {
      workflow: workflowId,
      workflowLabel: preset.label,
      systems,
      systemLabels: systems.map((s) => SYSTEM_CONNECTORS[s].label),
      systemShorts,
      guardrail: guardrailId,
      guardrailLabel: guardrail.label,
      hosting: hostingId,
      hostingLabel: hosting.label,
      weeklyHours,
      hourlyRateUsd,
      internalBudgetUsd,
    },
    topology,
    guardrails,
    hosting: {
      id: hosting.id,
      label: hosting.label,
      shortLabel: hosting.shortLabel,
      summary: hosting.summary,
      isolation: hosting.isolation,
    },
    capacity: {
      weeklyHoursLow,
      weeklyHoursHigh,
      annualHoursLow,
      annualHoursHigh,
      fteLow,
      fteHigh,
      workingWeeks: WORKING_WEEKS_US,
      grossAnnualUsdLow,
      grossAnnualUsdHigh,
      paybackWeeksLow,
      paybackWeeksHigh,
    },
    delivery: {
      totalWeeksLow,
      totalWeeksHigh,
      firstLiveWeek,
      evalSuiteSize,
      phases,
    },
    riskFlags,
    diagram,
    presetNote: preset.notes,
    primaryOutput: preset.primaryOutput,
    assumptions,
  };
}

/** Deterministic Guardrail & Eval Posture Evaluator (/agent-evals-guardrails-observability/ + API/MCP). */
export function evaluateGuardrailPosture(raw = {}) {
  const writesProduction = raw.writesProduction === true || raw.writesProduction === 'true' || raw.writesProduction === 'yes';
  const handlesPiiOrPhi = raw.handlesPiiOrPhi === true || raw.handlesPiiOrPhi === 'true' || raw.handlesPiiOrPhi === 'yes';
  const externalCustomerFacing = raw.externalCustomerFacing === true || raw.externalCustomerFacing === 'true' || raw.externalCustomerFacing === 'yes';
  const toolCount = Math.round(clamp(raw.toolCount ?? 4, 1, 30));

  let score = 2;
  if (writesProduction) score += 3;
  if (handlesPiiOrPhi) score += 3;
  if (externalCustomerFacing) score += 2;
  if (toolCount >= 6) score += 2;

  const tier = score >= 9 ? 'Tier 3: Strict Regulated & Audited' : score >= 6 ? 'Tier 2: Production Draft + Policy Gate' : 'Tier 1: Read-Only / Internal Assistant';
  const minEvalCases = score >= 9 ? 100 : score >= 6 ? 60 : 40;
  const maxToolSteps = score >= 9 ? 8 : score >= 6 ? 10 : 12;

  const controls = [
    `Golden Regression Suite: Maintain at least ${minEvalCases} real anonymised cases covering edge inputs and adversarial prompt-injection payloads.`,
    `Loop & Budget Circuit Breaker: Hard cap at ${maxToolSteps} tool calls and strict per-run token ceiling with deterministic fallback.`,
    'Schema & Boundary Validation: Validate every tool argument against strict JSON Schema before dispatch.',
  ];
  if (writesProduction) controls.push('Write Idempotency & Draft Staging: Route production writes through idempotent draft endpoints with named human sign-off.');
  if (handlesPiiOrPhi) controls.push('PII/PHI Boundary: Redact sensitive fields prior to model context assembly, use zero-retention endpoints, and store traces inside client VPC.');
  if (externalCustomerFacing) controls.push('Outbound Policy Filter: Run deterministic tone, claim, and citation verification before any customer message or voice turn.');
  if (toolCount >= 6) controls.push('Least-Privilege MCP Scopes: Partition tools across narrow specialist workers so no single prompt holds broad write permissions.');

  return {
    ok: true,
    riskScore: score,
    tier,
    minEvalCases,
    maxToolSteps,
    controls,
  };
}

/** Deterministic Build vs Buy Decision Scorecard (/build-vs-buy-ai-agents/ + API/MCP). */
export function evaluateBuildVsBuy(raw = {}) {
  const customErpOrInternalApis = raw.customErpOrInternalApis === true || raw.customErpOrInternalApis === 'true' || raw.customErpOrInternalApis === 'yes';
  const strictDataResidency = raw.strictDataResidency === true || raw.strictDataResidency === 'true' || raw.strictDataResidency === 'yes';
  const highVolumeWorkflow = raw.highVolumeWorkflow === true || raw.highVolumeWorkflow === 'true' || raw.highVolumeWorkflow === 'yes';
  const multiStepExceptions = raw.multiStepExceptions === true || raw.multiStepExceptions === 'true' || raw.multiStepExceptions === 'yes';

  let customScore = 0;
  if (customErpOrInternalApis) customScore += 3;
  if (strictDataResidency) customScore += 3;
  if (highVolumeWorkflow) customScore += 2;
  if (multiStepExceptions) customScore += 2;

  let verdict;
  let recommendation;
  if (customScore >= 6) {
    verdict = 'Build Custom Agent in Your Cloud';
    recommendation = 'Off-the-shelf SaaS wrappers and no-code drag-and-drop bots will hit integration ceilings, per-seat lock-in, or compliance blockers. Commission a client-owned custom agent behind typed MCP servers.';
  } else if (customScore >= 3) {
    verdict = 'Hybrid: Native SaaS First, Custom Agent for Core Bottleneck';
    recommendation = 'Keep commodity notifications in native software, and build a focused custom agent solely for the unstructured multi-step workflow where deterministic rules and code ownership matter.';
  } else {
    verdict = 'Use Existing Software / Simple Deterministic Automation';
    recommendation = 'Do not build a custom AI agent yet. Standard deterministic webhooks or built-in ERP/CRM automation will be faster, cheaper, and easier to maintain.';
  }

  return {
    ok: true,
    customScore,
    maxScore: 10,
    verdict,
    recommendation,
    reasons: [
      customErpOrInternalApis ? 'Custom internal APIs or ERP schemas require typed MCP connectors and deterministic validation code.' : 'Standard SaaS connectors may already cover your stack natively.',
      strictDataResidency ? 'Strict data residency / zero-retention requirements favor single-tenant client VPC deployment.' : 'Standard commercial cloud controls are sufficient.',
      highVolumeWorkflow ? 'High recurring task volume compounds vendor per-action markup over 24 to 36 months.' : 'Low task volume rarely justifies custom engineering overhead.',
      multiStepExceptions ? 'Branching exceptions require stateful retries, eval suites, and human approval queues.' : 'Linear single-step triggers can stay in deterministic rules.',
    ],
  };
}

export const LANDING_PATHS = [
  '/',
  '/multi-agent-orchestration/',
  '/ai-voice-and-phone-agents/',
  '/erp-crm-mcp-agent-integration/',
  '/autonomous-back-office-agents/',
  '/agent-evals-guardrails-observability/',
  '/dedicated-private-agent-hosting/',
  '/ai-agents-for-manufacturing-and-supply-chain/',
  '/ai-agents-for-finance-and-accounting/',
  '/ai-agents-for-healthcare-and-clinical-ops/',
  '/ai-agents-for-legal-and-compliance/',
  '/ai-agents-for-logistics-and-freight/',
  '/ai-agents-for-saas-and-customer-operations/',
  '/ai-agents-for-real-estate-and-property-ops/',
  '/custom-ai-agent-roi-and-scope-calculator/',
  '/build-vs-buy-ai-agents/',
  '/mcp-agent-spec-api/',
  '/about/',
  '/contact/',
];

const PAGE_ID_VALUES = [
  'hub',
  'hub-closing',
  'calculator',
  'contact',
  'multi-agent',
  'voice-agents',
  'mcp-integration',
  'back-office',
  'evals-guardrails',
  'private-hosting',
  'build-vs-buy',
  'mcp-api',
  'vertical',
  'about',
];

export const REVIEW_CONTEXT_SCHEMA = {
  page: PAGE_ID_VALUES,
  workflow: VALID_WORKFLOWS,
  topology: ['single-tool-agent', 'supervisor-worker-graph', 'event-orchestrated-mesh'],
  guardrail: VALID_GUARDRAILS,
  hosting: VALID_HOSTING,
  weekly_hours: { min: 10, max: 400 },
  systems: 'string',
  calc_summary: 'string',
  landing: LANDING_PATHS,
  utm_source: ['direct', 'organic', 'github', 'npm', 'rtd', 'directory', 'referral'],
};

export function buildReviewContext(blueprint, pageId = 'hub', shortSummary = '', firstTouch = null) {
  const ctx = {
    page: PAGE_ID_VALUES.includes(pageId) ? pageId : 'hub',
  };
  if (blueprint && blueprint.inputs && blueprint.topology) {
    ctx.workflow = blueprint.inputs.workflow;
    ctx.topology = blueprint.topology.id;
    ctx.guardrail = blueprint.inputs.guardrail;
    ctx.hosting = blueprint.inputs.hosting;
    ctx.weekly_hours = blueprint.inputs.weeklyHours;
    ctx.systems = blueprint.inputs.systemShorts.join(', ').slice(0, 80);
  }
  const cleanSummary = String(shortSummary || '').replace(/[\u2014\u2013]/g, '-').replace(/\s+/g, ' ').trim().slice(0, 80);
  if (cleanSummary) ctx.calc_summary = cleanSummary;
  if (firstTouch && LANDING_PATHS.includes(firstTouch.landing)) {
    ctx.landing = firstTouch.landing;
  }
  if (firstTouch && REVIEW_CONTEXT_SCHEMA.utm_source.includes(firstTouch.utm_source)) {
    ctx.utm_source = firstTouch.utm_source;
  }
  return ctx;
}
