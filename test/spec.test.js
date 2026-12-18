import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBlueprint, evaluateGuardrailPosture, evaluateBuildVsBuy } from '../index.js';

test('deterministic blueprint, guardrails, and build-vs-buy outputs', () => {
  const bp = buildBlueprint({ workflow: 'order-ops', systems: ['erp', 'email-docs', 'warehouse'], guardrail: 'draft-approve', hosting: 'client-vpc', weeklyHours: 70 });
  assert.equal(bp.ok, true);
  assert.equal(bp.topology.id, 'supervisor-worker-graph');
  assert.ok(bp.guardrails.length >= 5);

  const gr = evaluateGuardrailPosture({ writesProduction: true, handlesPiiOrPhi: true, externalCustomerFacing: false, toolCount: 6 });
  assert.equal(gr.ok, true);
  assert.ok(gr.minEvalCases >= 60);

  const bvb = evaluateBuildVsBuy({ customErpOrInternalApis: true, strictDataResidency: true, highVolumeWorkflow: true, multiStepExceptions: true });
  assert.equal(bvb.customScore, 10);
});
