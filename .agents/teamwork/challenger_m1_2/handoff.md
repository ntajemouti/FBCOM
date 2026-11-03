# Handoff Report — challenger_m1_2

**Milestone**: M1 (Build, Code Quality & Feature Hardening)  
**Agent**: challenger_m1_2 (EMPIRICAL CHALLENGER: critic, specialist)  
**Date**: 2026-11-02T23:33:00Z  
**Verdict**: **REQUEST_CHANGES**

---

## 1. Observation

### 1.1 Showreel Video Format, Metadata, and Audio Track
Direct binary parsing of `frontend/public/videos/hero.mp4` (via `inspect_video.mjs` using Node.js binary buffer inspection of ISO-BMFF boxes) revealed:
- **File Path**: `frontend/public/videos/hero.mp4`
- **File Size**: `19,422,222 bytes` (~18.52 MB)
- **Top-Level Box Structure**: `ftyp` (32 bytes), `moov` (39,224 bytes at offset 32), `free` (8 bytes), `mdat` (19,382,958 bytes at offset 39,264).
  * Fast-Start (`moov` before `mdat`): **VERIFIED**. Progressive streaming begins immediately without waiting for download completion.
- **Duration**: `53.78 seconds` (`mvhd`: timescale 1000, duration 53,778).
- **Track 1 (Video)**:
  * Handler: `vide`
  * Codec: `avc1` (H.264 Baseline/Main profile)
  * Resolution: `1920x1080` (Aspect ratio: `16:9` / 1.7778)
- **Track 2 (Audio)**:
  * Handler: `soun`
  * Codec: `mp4a` (AAC LC)
  * Channels: `2` (Stereo)
  * Sample Rate: `44,100 Hz`

### 1.2 Aspect Ratio Preservation & Viewport Cropping Discrepancy
Inspection of `frontend/src/components/home/Hero.tsx` lines 32–45:
```tsx
32: <section className="relative w-full h-[48vh] sm:h-[70vh] lg:h-[85vh] min-h-[260px] bg-black overflow-hidden flex items-center justify-center select-none pt-12 sm:pt-0">
33:   <div className="relative w-full h-full flex items-center justify-center bg-black overflow-hidden">
34:     <video
35:       ref={videoRef}
36:       src="/videos/hero.mp4"
37:       autoPlay
38:       loop
39:       muted={isMuted}
40:       playsInline
41:       preload="auto"
42:       className="w-full h-full object-contain sm:object-cover aspect-video transition-opacity duration-500"
43:     />
```
Running `test_viewport_crop.mjs` against standard device viewports produced the following empirical dimensions and cropping metrics:
- **Mobile (320px–428px)**: `object-contain` applied. Container aspect ratio is ~0.963–1.174. The video scales to full width (e.g., 390x219.4px in a 405.1px container) with black pillar/letterbox padding. **0% cropped (100% visible)**.
- **Tablet Portrait (iPad 768x1024)**: `sm:object-cover` applied. Container is 768.0 x 716.8 px (Aspect ratio: 1.071). To cover the height, the video scales to 1274.3 x 716.8 px. **39.73% of the video is cropped (506.3 px clipped horizontally: 253.2 px off each side)**.
- **Tablet Landscape (iPad 1024x768)**: `sm:object-cover` applied. Container is 1024.0 x 652.8 px. **11.76% of the video is cropped (136.5 px clipped horizontally)**.
- **Laptop (1366x768)**: `sm:object-cover` applied. Container is 1366.0 x 652.8 px (Aspect ratio: 2.093). **15.04% of the video is cropped (115.6 px clipped vertically: 57.8 px top/bottom)**.
- **Desktop Full HD (1920x1080)**: `sm:object-cover` applied. Container is 1920.0 x 918.0 px (Aspect ratio: 2.092). **15.00% of the video is cropped (162.0 px clipped vertically: 81.0 px top/bottom)**.
- **Desktop QHD (2560x1440)**: `sm:object-cover` applied. Container is 2560.0 x 1224.0 px. **15.00% of the video is cropped (216.0 px clipped vertically)**.
- **Ultrawide (3440x1440)**: `sm:object-cover` applied. Container is 3440.0 x 1224.0 px (Aspect ratio: 2.810). **36.74% of the video is cropped (711.0 px clipped vertically: 355.5 px top/bottom)**.

### 1.3 Hero.tsx Audio Toggle & Accessibility
Inspection of `frontend/src/components/home/Hero.tsx` lines 10–21 and 61–75:
- `useState(true)`: initial muted state complies with standard browser autoplay policies.
- `toggleSound()`:
  ```tsx
  const toggleSound = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };
  ```
  Synchronizes native `videoRef.current.muted` and React state `isMuted`.
- Accessibility attributes on the toggle button:
  * `title={isMuted ? 'Activer le son' : 'Couper le son'}`
  * `aria-label={isMuted ? 'Activer le son' : 'Couper le son'}`
  * Dynamic visual icon: `<Volume2 className="... text-[#00ACC5] animate-pulse" />` when active, `<VolumeX className="... text-white/70" />` when muted.
- Edge case: If browser autoplay is suspended or the video is paused, clicking unmute toggles the mute flag but does not call `videoRef.current.play()`.

### 1.4 API Client Standalone Resilience
Inspection of `frontend/src/lib/api.ts`:
- Network failure catch blocks:
  * `getServices()` returns 5 official R3 services.
  * `getProjects()` returns 8 official 2022-2025 client references.
  * `getPartners()` returns 10 official partner logos.
  * `getSettings()` returns official slogan « Le plaisir de communiquer » and leadership details.
  * `submitQuote()` catches network errors and returns a simulated reference: `'DEV-2026-' + Math.random().toString(36).substring(2, 7).toUpperCase()` with success message.
  * `submitContact()` catches network errors and returns a success confirmation message.
- Standalone edge case: In `getProjects(category?: string)`, the catch block returns `fallbackProjects` directly without filtering by `category`.

### 1.5 Live Backend Database Pollution
Direct query of `backend/database/database.sqlite` via `check_db.php` revealed:
- `services` table row count: **9** (expected: 5).
  * Rows 1–4: `[Événementiel] Événementiel`, `[Communication] Communication`, `[Audiovisuel] Production Audiovisuelle`, `[Création Digitale] Motion Design & 3D` (legacy generic placeholders).
  * Rows 5–9: The 5 official services from R3.
- `projects` table row count: **12** (expected: 8).
  * Rows 1–4: `Sommet International de l’Innovation`, `Campagne Nationale de Marque`, `Identité & Habillage Motion Design`, `Gala Annuel & Célébration des 20 Ans` (legacy placeholders).
  * Rows 5–12: The 8 official references from R3.
- In `backend/database/seeders/DatabaseSeeder.php`:
  * Line 290 has `Partner::truncate();`
  * But lines 136 and 273 use `updateOrCreate(['slug' => ...])` without truncating `Service` or `Project`.
  * Consequently, running `php artisan db:seed` on the existing SQLite database leaves the legacy dummy services and projects active in the database. When queried via `GET /api/services` and `GET /api/projects`, the API returns the 4 dummy services and 4 dummy projects ahead of the official references.

---

## 2. Logic Chain

1. **Aspect Ratio Preservation Failure**:
   - `ORIGINAL_REQUEST.md` § R2 explicitly requires: *"a cinematic showreel section using local video `/videos/hero.mp4` with responsive uncropped framing and sound toggle."*
   - Acceptance Criteria explicitly requires: *"`/videos/hero.mp4` loads, plays, maintains uncropped aspect ratio..."*
   - `Hero.tsx` line 29 internal comments declare: *"- Vidéo 100% visible, claire, nette, HD 1080p sans AUCUN rognage"*.
   - However, line 42 applies `sm:object-cover`. By definition, `object-fit: cover` clips any dimension that exceeds the container aspect ratio.
   - Mathematical and empirical execution across standard viewports proves that `sm:object-cover` crops up to 39.73% of the showreel horizontally on tablets (768x1024) and 15% to 36.74% vertically on desktop/ultrawide displays (1366x768, 1920x1080, 3440x1440).
   - Therefore, the current implementation violates Requirement R2 on screens >= 640px.

2. **Backend Database Consistency Failure**:
   - Worker `worker_m1` claimed in Section 1.1 & 4 that `DatabaseSeeder.php` was updated to match R3 and `php artisan db:seed` succeeded.
   - However, because `Service::truncate()` and `Project::truncate()` were omitted in `DatabaseSeeder.php`, the 4 preexisting legacy services and 4 placeholder projects were not purged.
   - The live SQLite database currently contains 9 services and 12 projects.
   - In live backend mode, `GET /api/services` and `GET /api/projects` serve the unapproved placeholder data to the frontend.
   - Therefore, the backend database and API seeder are out of alignment with the R3 specification.

---

## 3. Caveats

- **Audio Autoplay Edge Case**: Browser autoplay policy behavior varies across operating systems and user interaction histories. While initial muting and button `aria-label` / `title` toggling are fully compliant, an explicit call to `videoRef.current.play()` when unmuting was not included in `toggleSound`.
- **Standalone Category Filtering**: `api.getProjects(category)` in standalone mode falls back to returning all projects without filtering by category in the catch block. This is a minor resilience edge case rather than a breaking bug.
- **Build & Lint Stability**: `npm run lint` and `npm run build` both exit with code 0 on the frontend. The challenges identified are functional and specification-level discrepancies, not compile-time errors.

---

## 4. Conclusion

Empirical verdict: **REQUEST_CHANGES**

Two concrete, reproducible issues must be addressed before approval:

1. **Fix Showreel Uncropped Framing in `Hero.tsx`**:
   - Change `className` on `<video>` in `frontend/src/components/home/Hero.tsx:44`:
     Replace `object-contain sm:object-cover` with `object-contain` across all breakpoints:
     ```tsx
     className="w-full h-full object-contain aspect-video transition-opacity duration-500"
     ```
   - Optional enhancement: In `toggleSound`, add `if (videoRef.current.paused) { videoRef.current.play().catch(() => {}); }` to ensure seamless playback when unmuted.

2. **Cleanse Backend Database Seeder & Purge Legacy Records**:
   - In `backend/database/seeders/DatabaseSeeder.php`:
     Add `Service::truncate();` before seeding services (before line 135).
     Add `Project::truncate();` before seeding projects (before line 272).
   - Execute database wipe and re-seed:
     ```powershell
     cd C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\backend
     php artisan db:seed
     ```
   - Verify that `services` table contains exactly 5 records and `projects` table contains exactly 8 records.

---

## 5. Verification Method

To independently reproduce and verify all findings:

1. **Verify Video Format, Metadata & Audio Track**:
   ```powershell
   node C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\.agents\teamwork\challenger_m1_2\inspect_video.mjs
   ```
   *Expected output*: 1920x1080, avc1, 53.78s, mp4a stereo 44.1kHz, moov at front.

2. **Verify Viewport Cropping Metrics**:
   ```powershell
   node C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\.agents\teamwork\challenger_m1_2\test_viewport_crop.mjs
   ```
   *Expected output*: Demonstrates 39.73% horizontal cropping at 768x1024 and 15% vertical cropping at 1920x1080 due to `sm:object-cover`.

3. **Verify SQLite Database Row Counts**:
   ```powershell
   php C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\.agents\teamwork\challenger_m1_2\check_db.php
   ```
   *Expected output*: Shows 9 services and 12 projects in the SQLite database.

4. **Run Full Challenger Test Suite**:
   ```powershell
   node C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\.agents\teamwork\challenger_m1_2\test_empirical_suite.mjs
   ```
