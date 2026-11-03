# E2E Test Infra: FBCOM Showcase

## Test Philosophy
- Opaque-box, requirement-driven derived from `ORIGINAL_REQUEST.md` and user-facing specifications.
- Methodology: Category-Partition + Boundary Value Analysis + Pairwise Combinations + Real-World Workload Scenarios.
- Zero dependency on internal private module states; exercises the showcase from the end-user perspective.

## Feature Inventory
| # | Feature | Source | Tier 1 | Tier 2 | Tier 3 |
|---|---------|--------|:------:|:------:|:------:|
| 1 | Brand Identity & Visual Language (logo, colors) | ORIGINAL_REQUEST §R1 | 5 | 5 | ✓ |
| 2 | 3D WebGL Camera Experience (optics, iris, controls) | ORIGINAL_REQUEST §R2 | 5 | 5 | ✓ |
| 3 | Showreel Video Player (hero.mp4, uncropped, audio toggle) | ORIGINAL_REQUEST §R2 | 5 | 5 | ✓ |
| 4 | Official Slogan & Leadership (Boufala Faiza) | ORIGINAL_REQUEST §R3 | 5 | 5 | ✓ |
| 5 | Missions, Vision & 4 Valeurs | ORIGINAL_REQUEST §R3 | 5 | 5 | ✓ |
| 6 | 5 Official Service Divisions | ORIGINAL_REQUEST §R3 | 5 | 5 | ✓ |
| 7 | Technical Equipment Categories | ORIGINAL_REQUEST §R3 | 5 | 5 | ✓ |
| 8 | 8 Official Client References (2022-2025) | ORIGINAL_REQUEST §R3 | 5 | 5 | ✓ |
| 9 | Automated Build & Code Quality (lint, build) | Acceptance Criteria | 5 | 5 | ✓ |
| 10 | Backend Seeder & API Resilience | ORIGINAL_REQUEST §R4 | 5 | 5 | ✓ |

## Test Architecture
- Test harness: `tests/e2e/run_all_tests.mjs`
- Test runners: Node.js test harness with DOM/HTML parsing, Webpack build inspection, video container verification, and SQLite database testing.
- Directory layout: `tests/e2e/tier1_feature.mjs`, `tests/e2e/tier2_boundary.mjs`, `tests/e2e/tier3_pairwise.mjs`, `tests/e2e/tier4_realworld.mjs`.

## Real-World Application Scenarios (Tier 4)
| # | Scenario | Features Exercised | Complexity |
|---|----------|--------------------|------------|
| 1 | Prospective Client Explores Showreel with Audio & Inquires Service | F1, F3, F6, F10 | Medium |
| 2 | Creative Director Interacts with 3D Camera Controls & Lens Presets | F1, F2, F7 | High |
| 3 | Institutional Partner Verifies Official Accreditations & References | F1, F4, F5, F8 | Medium |
| 4 | Mobile User Browses Complete French Showcase on Smartphone Viewport | F1, F2, F3, F4, F6, F8 | High |
| 5 | Production Lead Reviews Technical Equipment & Submits Quote | F1, F6, F7, F10 | High |

## Coverage Thresholds
- Tier 1: ≥5 per feature across 10 features (≥50 test assertions)
- Tier 2: ≥5 per feature across 10 features (≥50 test assertions)
- Tier 3: Pairwise coverage across major feature pairs (≥15 test assertions)
- Tier 4: Realistic end-to-end application scenarios (≥5 scenarios)
- Expected Total: ≥120 test assertions
