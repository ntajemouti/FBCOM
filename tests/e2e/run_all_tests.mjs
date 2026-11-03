// tests/e2e/run_all_tests.mjs
// Master Test Harness for FBCOM Premium Showcase 4-Tier E2E Test Suite
// Executes Tier 1 (Feature Isolation), Tier 2 (Boundary), Tier 3 (Pairwise), and Tier 4 (Real-World)

import { performance } from 'node:perf_hooks';
import { runTier1 } from './tier1_feature.mjs';
import { runTier2 } from './tier2_boundary.mjs';
import { runTier3 } from './tier3_pairwise.mjs';
import { runTier4 } from './tier4_realworld.mjs';

async function main() {
  const globalStart = performance.now();

  console.log('\n' + '#'.repeat(74));
  console.log('#' + ' '.repeat(18) + 'FBCOM SHOWCASE E2E TEST SUITE' + ' '.repeat(25) + '#');
  console.log('#' + ' '.repeat(14) + '4-Tier Opaque-Box Verification Harness' + ' '.repeat(20) + '#');
  console.log('#'.repeat(74));

  const suiteResults = [];

  // --- TIER 1 ---
  const t1Start = performance.now();
  let t1Res;
  try {
    t1Res = await runTier1();
  } catch (err) {
    console.error('Fatal error in Tier 1:', err);
    t1Res = { passed: 0, failed: 1, total: 1 };
  }
  const t1Duration = ((performance.now() - t1Start) / 1000).toFixed(2);
  suiteResults.push({
    tier: 'Tier 1: Feature Isolation',
    scope: '10 Features Happy Path',
    passed: t1Res.passed,
    failed: t1Res.failed,
    total: t1Res.total,
    duration: `${t1Duration}s`,
    status: t1Res.failed === 0 ? 'PASS' : 'FAIL'
  });

  // --- TIER 2 ---
  const t2Start = performance.now();
  let t2Res;
  try {
    t2Res = await runTier2();
  } catch (err) {
    console.error('Fatal error in Tier 2:', err);
    t2Res = { passed: 0, failed: 1, total: 1 };
  }
  const t2Duration = ((performance.now() - t2Start) / 1000).toFixed(2);
  suiteResults.push({
    tier: 'Tier 2: Boundary & Edge',
    scope: 'Limits, Viewports & Zero-Resizes',
    passed: t2Res.passed,
    failed: t2Res.failed,
    total: t2Res.total,
    duration: `${t2Duration}s`,
    status: t2Res.failed === 0 ? 'PASS' : 'FAIL'
  });

  // --- TIER 3 ---
  const t3Start = performance.now();
  let t3Res;
  try {
    t3Res = await runTier3();
  } catch (err) {
    console.error('Fatal error in Tier 3:', err);
    t3Res = { passed: 0, failed: 1, total: 1 };
  }
  const t3Duration = ((performance.now() - t3Start) / 1000).toFixed(2);
  suiteResults.push({
    tier: 'Tier 3: Pairwise Combinations',
    scope: 'Cross-Feature Interactions & Sound',
    passed: t3Res.passed,
    failed: t3Res.failed,
    total: t3Res.total,
    duration: `${t3Duration}s`,
    status: t3Res.failed === 0 ? 'PASS' : 'FAIL'
  });

  // --- TIER 4 ---
  const t4Start = performance.now();
  let t4Res;
  try {
    t4Res = await runTier4();
  } catch (err) {
    console.error('Fatal error in Tier 4:', err);
    t4Res = { passed: 0, failed: 1, total: 1 };
  }
  const t4Duration = ((performance.now() - t4Start) / 1000).toFixed(2);
  suiteResults.push({
    tier: 'Tier 4: Real-World Workloads',
    scope: '5 E2E Application Workloads',
    passed: t4Res.passed,
    failed: t4Res.failed,
    total: t4Res.total,
    duration: `${t4Duration}s`,
    status: t4Res.failed === 0 ? 'PASS' : 'FAIL'
  });

  const totalDuration = ((performance.now() - globalStart) / 1000).toFixed(2);
  const totalPassed = suiteResults.reduce((acc, r) => acc + r.passed, 0);
  const totalFailed = suiteResults.reduce((acc, r) => acc + r.failed, 0);
  const totalAssertions = totalPassed + totalFailed;
  const allPassed = totalFailed === 0;

  // --- STRUCTURED SUMMARY REPORT ---
  console.log('\n\n' + '='.repeat(74));
  console.log('FBCOM E2E TEST SUITE EXECUTION SUMMARY');
  console.log('='.repeat(74));
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log(`Environment: Node ${process.version} | Three.js r187 | Next.js 16.3.5 | SQLite 3\n`);

  console.log(
    'Tier'.padEnd(30) +
    'Scope'.padEnd(35) +
    'Pass'.padStart(6) +
    'Fail'.padStart(6) +
    'Total'.padStart(8) +
    'Time'.padStart(8) +
    'Status'.padStart(8)
  );
  console.log('-'.repeat(101));

  for (const r of suiteResults) {
    console.log(
      r.tier.padEnd(30) +
      r.scope.padEnd(35) +
      String(r.passed).padStart(6) +
      String(r.failed).padStart(6) +
      String(r.total).padStart(8) +
      r.duration.padStart(8) +
      (` [${r.status}]`).padStart(8)
    );
  }

  console.log('-'.repeat(101));
  console.log(
    'TOTAL'.padEnd(65) +
    String(totalPassed).padStart(6) +
    String(totalFailed).padStart(6) +
    String(totalAssertions).padStart(8) +
    `${totalDuration}s`.padStart(8) +
    (` [${allPassed ? 'PASS' : 'FAIL'}]`).padStart(8)
  );
  console.log('='.repeat(101));

  if (allPassed) {
    console.log('\n>>> OVERALL SUITE VERDICT: 100% PASS <<<');
    console.log(`All ${totalAssertions} assertions verified successfully in ${totalDuration}s.`);
    process.exit(0);
  } else {
    console.error(`\n>>> OVERALL SUITE VERDICT: FAIL (${totalFailed} assertion failures) <<<`);
    process.exit(1);
  }
}

main().catch(err => {
  console.error('Unhandled fatal error in test runner:', err);
  process.exit(1);
});
