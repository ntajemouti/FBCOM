# Forensic Integrity Audit Report — Milestone 1 Iteration 2

**Work Product**: Milestone 1 Iteration 2 Hardening (`ThreeCameraViewer.tsx`, `Hero.tsx`, `DatabaseSeeder.php`, frontend build/lint, SQLite backend database)  
**Profile**: General Project (Integrity Mode: `demo`)  
**Auditor**: auditor_m1_it2  
**Date**: 2026-11-02T23:47:45Z  
**Verdict**: **CLEAN**

---

## 1. Observation

Direct empirical observations gathered by the forensic auditor:

### 1.1 Pre-Populated Artifact Detection (Phase 1)
- Scanned for `*.log`, `*result*`, `*output*` files across the workspace excluding `node_modules`, `vendor`, `.git`, `.next`.
- Tool results:
  - `*result*`: 0 results.
  - `*output*`: 0 results.
  - `*log*`: Found standard Laravel runtime logging (`backend/storage/logs/laravel.log`) and image asset `frontend/public/logo-fbcom.png`.
- Zero fabricated verification logs or pre-baked test assertions detected.

### 1.2 Prohibited Patterns & Facade Detection (Phase 1)
- Searched `frontend/src` for test bypass keywords (`TODO`, `FIXME`, `test-only`, `mock-pass`, `fake-test`): 0 matches.
- Audited `ThreeCameraViewer.tsx` (667 lines):
  - Lines 31–35: `isRecordingRef` initialized to `useRef<boolean>(isRecording)` and synchronized via `useEffect([isRecording])`.
  - Line 310: Tally light blinking directly reads `isRecordingRef.current ? Math.floor(elapsed * 2) % 2 === 0 : false` inside `animate()`.
  - Line 340: The primary Three.js initialization `useEffect` dependency array is `[]`. No remounting or scene destruction occurs when REC is toggled.
  - Lines 343–348: Optical field-of-view reactivity implemented via:
    ```ts
    useEffect(() => {
      if (!cameraRef.current) return;
      const fov = 2 * Math.atan(24 / (2 * focalLength)) * (180 / Math.PI);
      cameraRef.current.fov = fov;
      cameraRef.current.updateProjectionMatrix();
    }, [focalLength]);
    ```
  - Lines 323–331: Bounds protection clamps dimensions:
    ```ts
    const w = Math.max(containerRef.current.clientWidth, 1);
    const h = Math.max(containerRef.current.clientHeight, 1);
    ```
    preventing division by zero or NaN projection matrices.
  - Line 368: `(e.target as HTMLElement).setPointerCapture(e.pointerId);` implemented for uninterrupted 3D drag manipulation.
- Audited `Hero.tsx` (149 lines):
  - Line 47: `className="w-full h-full object-contain aspect-video transition-opacity duration-500"` ensures uncropped 16:9 framing on all viewports without pixel loss.
  - Lines 20–22: `if (!nextMuted && videoRef.current.paused) { videoRef.current.play().catch(() => {}); }` gracefully handles browser autoplay policy resumes on unmute.
- Audited `backend/database/seeders/DatabaseSeeder.php` (394 lines):
  - Line 135: `Service::truncate();` before populating the 5 official services.
  - Line 273: `Project::truncate();` before populating the 8 official project references.
  - Line 292: `Partner::truncate();` before populating partner logos.

### 1.3 Independent Runtime Verification (Phase 2)
1. **ESLint Execution**:
   - Command: `npm run lint` in `frontend/`
   - Exit code: `0`
   - Output:
     ```text
     > frontend@0.1.0 lint
     > eslint
     ```
   - Total errors: 0, Total warnings: 0.

2. **Next.js Production Build Execution**:
   - Command: `npm run build` in `frontend/`
   - Exit code: `0`
   - Output:
     ```text
     > frontend@0.1.0 build
     > next build --webpack

     ▲ Next.js 16.3.5 (webpack)
     ✓ Compiled successfully in 1621ms
       Running TypeScript ...
       Finished TypeScript in 2.0s ...
       Collecting page data using 10 workers ...
     ✓ Generating static pages using 10 workers (9/9) in 1457ms
       Finalizing page optimization ...
       Collecting build traces ...

     Route (app)
     ┌ ƒ /
     ├ ○ /_not-found
     ├ ○ /a-propos
     ├ ○ /contact
     ├ ○ /equipe
     ├ ○ /realisations
     └ ○ /services
     ```
   - Build status: Clean pass across all 7 routes with zero TypeScript errors.

3. **Independent SQLite Database Inspection & Seeder Idempotency**:
   - Direct PDO inspection of `backend/database/database.sqlite`:
     - `services`: exactly 5 rows (IDs 1–5: Événementiel, Stands & Espaces, Communication institutionnelle, Production audiovisuelle/3D, Design graphique & supports).
     - `projects`: exactly 8 rows (IDs 1–8: XIXᵉ Congrès Mondial de l’Eau, GISSR AMANE, AJI N’Dakrou, Ministère de la Justice, RAM & ADD, MOROCCO AWARDS 2022, Festival National du Film, LABA Groupe).
     - `team_members`: 1 row (Boufala Faiza - Direction Générale).
     - `site_settings`: 18 rows (Slogan « Le plaisir de communiquer », 4 valeurs, missions, vision).
   - Re-executed `php artisan db:seed` in `backend/`:
     - Exit code: `0`
     - Re-inspected table counts: `services` remained at exactly 5 rows; `projects` remained at exactly 8 rows.

---

## 2. Logic Chain

1. **Decoupled Three.js Rendering Loop**:
   - Observation: `ThreeCameraViewer.tsx` uses `useRef<boolean>` synced to `isRecording` with an isolated effect, while the primary Three.js effect dependencies are `[]`.
   - Inference: Toggling REC does not remount the Three.js canvas or reset iris geometry or rotation angles. The tally light state updates seamlessly within the existing `requestAnimationFrame` loop.
   - Conclusion: Defect 1 identified by challenger is genuinely resolved without facade hacks.

2. **Optical FOV Physics**:
   - Observation: `cameraRef.current.fov = 2 * Math.atan(24 / (2 * focalLength)) * (180 / Math.PI)` is called on `[focalLength]` changes and immediately invokes `updateProjectionMatrix()`.
   - Inference: For $f \in \{16, 35, 50, 85\}\text{mm}$, the vertical FOV evaluates to real 35mm optical angles ($73.7^\circ, 37.8^\circ, 27.0^\circ, 16.1^\circ$), altering the Three.js camera projection dynamically.
   - Conclusion: Genuine optical interaction is implemented in full compliance with Requirement R2.

3. **Showreel Framing**:
   - Observation: `Hero.tsx` applies `object-contain aspect-video` uniformly without breakpoint overrides.
   - Inference: Across portrait mobile screens, tablet displays, and ultrawide desktops, the 16:9 showreel maintains its full aspect ratio without cropping any picture information.
   - Conclusion: Defect 2 is genuinely resolved and strictly fulfills Requirement R2.

4. **Database Integrity & Idempotency**:
   - Observation: `DatabaseSeeder.php` applies `Service::truncate()` and `Project::truncate()` prior to seeding, and PDO inspection confirms exact row counts before and after seeding.
   - Inference: No duplicate or stale records accumulate across repeated seed operations.
   - Conclusion: Defect 3 is genuinely resolved.

5. **Integrity Mode Compliance**:
   - `ORIGINAL_REQUEST.md` specifies `Integrity mode: demo` with the constraint: "The team must NOT: copy code from existing open-source projects for core logic".
   - Procedural 3D camera model, custom Web Audio synthesis, and Next.js showcase components are custom authored and authentic.

---

## 3. Caveats

- End-to-end multi-viewport browser automation tests (Playwright/Puppeteer) are scheduled under Milestone 2 (Dual Track E2E Testing). Milestone 1 focuses on build verification, lint validation, static source auditing, and SQLite consistency.
- `contact_messages` currently retains 20 rows because it is an operational inbound message log (rather than a static catalog table) and is not truncated on seed. This is standard behavior for transactional audit records.

---

## 4. Conclusion

**Verdict**: **CLEAN**

All acceptance criteria for Milestone 1 Iteration 2 have been empirically verified:
1. Static analysis reveals zero hardcoded test outputs, zero facades, zero stub returns, and zero fabricated verification artifacts.
2. `ThreeCameraViewer.tsx`, `Hero.tsx`, and `DatabaseSeeder.php` contain genuine, robust logic.
3. `npm run lint` passes independently with 0 errors and 0 warnings.
4. `npm run build` passes independently with exit code 0 and successful static route generation.
5. SQLite database records contain exactly 5 services and 8 project references matching R3 specifications, with fully idempotent seeding.

---

## 5. Verification Method

To independently re-verify all claims:

1. **Verify Frontend Lint & Build**:
   ```powershell
   cd C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\frontend
   npm run lint
   npm run build
   ```
   *Expected outcome*: Both exit with code 0.

2. **Verify Database Records & Seed Idempotency**:
   ```powershell
   cd C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\backend
   php artisan db:seed
   php -r "$p = new PDO('sqlite:database/database.sqlite'); echo 'Services: ' . $p->query('SELECT COUNT(*) FROM services')->fetchColumn() . PHP_EOL . 'Projects: ' . $p->query('SELECT COUNT(*) FROM projects')->fetchColumn() . PHP_EOL;"
   ```
   *Expected outcome*: `Services: 5`, `Projects: 8`.
