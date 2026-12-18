#!/usr/bin/env node
import { buildBlueprint, evaluateGuardrailPosture, evaluateBuildVsBuy } from '../index.js';

const args = process.argv.slice(2);
const get = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

if (args.includes('--help') || args.includes('-h')) {
  console.log(`custom-ai-agent-blueprint (https://customaiagentdevelopment.com/)

Usage:
  custom-ai-agent-blueprint [--workflow order-ops|revops-crm|ap-recon|voice-dispatch|support-l2|compliance-doc]
                            [--systems erp,email-docs,warehouse]
                            [--guardrail shadow|draft-approve|bounded-auto]
                            [--hosting client-vpc|dedicated-vm|zero-retention-api]
                            [--hours 65]
  custom-ai-agent-blueprint --mode guardrails [--writes] [--pii] [--external] [--tools 6]
  custom-ai-agent-blueprint --mode build-vs-buy [--custom-erp] [--residency] [--volume] [--exceptions]
`);
  process.exit(0);
}

const mode = get('--mode', 'blueprint');
if (mode === 'guardrails') {
  console.log(JSON.stringify(evaluateGuardrailPosture({
    writesProduction: args.includes('--writes'),
    handlesPiiOrPhi: args.includes('--pii'),
    externalCustomerFacing: args.includes('--external'),
    toolCount: Number(get('--tools', '6')),
  }), null, 2));
} else if (mode === 'build-vs-buy') {
  console.log(JSON.stringify(evaluateBuildVsBuy({
    customErpOrInternalApis: args.includes('--custom-erp'),
    strictDataResidency: args.includes('--residency'),
    highVolumeWorkflow: args.includes('--volume'),
    multiStepExceptions: args.includes('--exceptions'),
  }), null, 2));
} else {
  const sysArg = get('--systems', '');
  console.log(JSON.stringify(buildBlueprint({
    workflow: get('--workflow', 'order-ops'),
    systems: sysArg ? sysArg.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
    guardrail: get('--guardrail', undefined),
    hosting: get('--hosting', undefined),
    weeklyHours: Number(get('--hours', '65')),
  }), null, 2));
}
