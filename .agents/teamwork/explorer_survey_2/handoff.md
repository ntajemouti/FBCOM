# Handoff Report — Asset, Media & Branding Survey

**Agent**: `explorer_survey_2`  
**Task**: Survey all assets, media files, branding resources, and static content for FBCOM showcase  
**Date**: 2026-11-02  
**Target Directory**: `C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\`

---

## 1. Observation

1. **Logo File (`logo-fbcom.png`)**:
   - Location: `frontend/public/logo-fbcom.png`
   - Size: 16,361 bytes
   - Binary IHDR inspection: Width = 180 px, Height = 150 px, Bit Depth = 8, Color Type = 6 (RGBA Truecolor with Alpha transparency channel).
   - Usage:
     - `frontend/src/components/layout/Navbar.tsx:47`: `<Image src="/logo-fbcom.png" alt="FBCOM Logo" fill className="object-contain filter drop-shadow-[0_0_8px_rgba(0,172,197,0.3)] group-hover:drop-shadow-[0_0_15px_rgba(0,172,197,0.6)] transition-all" priority />`
     - `frontend/src/components/layout/Footer.tsx:27`: `<Image src="/logo-fbcom.png" alt="FBCOM Logo" fill className="object-contain filter drop-shadow-[0_0_10px_rgba(0,172,197,0.3)]" />`

2. **Showreel Video (`hero.mp4`)**:
   - Location: `frontend/public/videos/hero.mp4`
   - Size: 19,422,222 bytes (18.52 MB)
   - MP4 ISO-BMFF box parsing:
     - Major brand: `isom`, Compatible: `isom, iso2, avc1, mp41`
     - Movie duration: 53.78s (53,778 ticks / timescale 1000)
     - Video Track 1: Dimensions 1920×1080, Handler `'vide'`, Codec `'avc1'` (H.264)
     - Audio Track 2: Handler `'soun'`, Codec `'mp4a'` (MPEG-4 AAC)
   - Usage in `frontend/src/components/home/Hero.tsx:39`:
     - `<video ref={videoRef} src="/videos/hero.mp4" autoPlay loop muted={isMuted} playsInline preload="auto" className="w-full h-full object-contain sm:object-cover aspect-video transition-opacity duration-500" />`
     - Audio toggle in `Hero.tsx:16-22` toggles native `videoRef.current.muted` state with `Volume2` and `VolumeX` button.

3. **Supplemental Media Files**:
   - `frontend/public/videos/fbcom_reel_1.mp4`: 7,416,798 bytes (7.07 MB), 6.00s, 1920×1080, `avc1` + `mp4a`
   - `frontend/public/videos/fbcom_reel_2.mp4`: 9,066,349 bytes (8.65 MB), 6.00s, 1920×1080, `avc1` + `mp4a`
   - `frontend/public/videos/fbcom_reel_3.mov`: 52,697,456 bytes (50.26 MB), 6.43s, 3840×2160, `avc1` + `tmcd`
   - Partner assets in `frontend/public/partners/`: 10 vector logos (`amdie.svg`, `attijari.svg`, `cih.svg`, `entraide.svg`, `inwi.svg`, `marjane.svg`, `ocp.svg`, `ram.svg`, `solidarite.svg`), 2 PNG logos (`justice.png` 691×361 px, `Fichier-6.png` 693×692 px), and 6 badges (`partner-1.png` to `partner-6.png`).

4. **3D Models**:
   - Zero `.glb`, `.gltf`, `.obj`, or `.fbx` files found across the workspace.
   - 3D experience is procedurally generated in `frontend/src/components/camera/ThreeCameraViewer.tsx` (649 lines of code, Three.js meshes, materials, interactive studio lights, focal length / f-stop dials, Web Audio API procedural sound effects).

5. **Brand Color Scheme & Tailwind**:
   - `frontend/src/app/globals.css:6-18`:
     ```css
     :root {
       --fbcom-navy: #1B3C68;
       --fbcom-cyan: #00ACC5;
       --fbcom-cyan-glow: rgba(0, 172, 197, 0.4);
       --fbcom-midnight: #060911;
       --fbcom-surface: #0C1322;
       --fbcom-surface-border: rgba(0, 172, 197, 0.2);
       --primary: #1B3C68;
       --primary-accent: #00ACC5;
       --text-dark: #E2E8F0;
       --text-muted: #94A3B8;
       --bg-dark: #060911;
     }
     ```
   - Dependencies in `frontend/package.json`: `tailwindcss: ^4`, `@tailwindcss/postcss: ^4`.
   - In Tailwind v4, arbitrary utilities like `bg-[#1B3C68]`, `text-[#00ACC5]`, and `bg-[#060911]` are currently used; an `@theme` block in CSS has not yet been declared.

---

## 2. Logic Chain

1. From **Observation 1**, `logo-fbcom.png` is placed directly in `frontend/public/` where Next.js serves static files at root `/logo-fbcom.png`. Its dimensions of 180×150 px with an 8-bit RGBA alpha channel allow clean transparent rendering over dark backgrounds with custom cyan drop-shadow filters.
2. From **Observation 2**, `hero.mp4` is located at `frontend/public/videos/hero.mp4`. Its format (H.264 `avc1` progressive video + AAC `mp4a` audio, 1920×1080 resolution, 53.78s duration) is the industry standard for web playback. Its presence satisfies acceptance criterion R2. The embedded audio track allows the mute toggle in `Hero.tsx` to provide authentic sound upon user interaction.
3. From **Observation 3**, additional video clips (`fbcom_reel_1.mp4`, `fbcom_reel_2.mp4`) and institutional logos in `frontend/public/partners/` are fully accessible for video modals, project showcases, and the infinite marquee ticker.
4. From **Observation 4**, the absence of static 3D files (.gltf/.glb) is not an omission, but an architectural design decision: the 3D camera is synthesized via Three.js primitives in `ThreeCameraViewer.tsx`, eliminating external file loading latencies, asset 404 risks, or CORS errors.
5. From **Observation 5**, the brand colors (`#1B3C68` Studio Navy, `#00ACC5` Vibrant Cyan, `#060911` Dark Canvas) are active in both CSS variables and component styling. In Tailwind CSS v4, registering `@theme { --color-fbcom-navy: #1B3C68; --color-fbcom-cyan: #00ACC5; ... }` will allow semantic utility usage (`bg-fbcom-navy`, `text-fbcom-cyan`) alongside the existing arbitrary utilities.

---

## 3. Caveats

- **External Video URLs**: Some project gallery items in `backend/database/seeders/DatabaseSeeder.php` reference Vimeo or YouTube IDs (e.g., `KoRJ7JxoUMc`, `kPP8Mh8Dz8w`). If internet access is offline, the local `/videos/hero.mp4` and local reel clips serve as the primary reliable local media assets.
- **`fbcom_reel_3.mov`**: The QuickTime container `.mov` format is not universally supported on all Android / Chromium distributions. If used on the web, it is recommended to prioritize `.mp4` files (`hero.mp4`, `fbcom_reel_1.mp4`, `fbcom_reel_2.mp4`).

---

## 4. Conclusion

All required media assets, branding files, colors, and static resources for FBCOM are fully present, accurately located, and ready for showcase delivery:
- **Logo**: `frontend/public/logo-fbcom.png` (180×150 px, RGBA).
- **Hero Showreel**: `frontend/public/videos/hero.mp4` (1920×1080, 53.78s, H.264 + AAC).
- **3D Interactive Experience**: Fully implemented via procedural Three.js in `ThreeCameraViewer.tsx`.
- **Palette**: Studio Navy `#1B3C68`, Vibrant Cyan `#00ACC5`, Canvas `#060911` configured and verified.
- **Detailed Report**: Saved at `C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\.agents\teamwork\explorer_survey_2\survey.md`.

---

## 5. Verification Method

1. **Verify Logo Existence & Format**:
   ```bash
   node -e "const fs = require('fs'); const b = fs.readFileSync('frontend/public/logo-fbcom.png'); console.log('Logo:', b.readUInt32BE(16) + 'x' + b.readUInt32BE(20), 'bytes:', b.length);"
   ```
   *Expected*: `Logo: 180x150 bytes: 16361`

2. **Verify Hero Video & Audio Track**:
   ```bash
   node -e "const fs = require('fs'); const b = fs.readFileSync('frontend/public/videos/hero.mp4'); console.log('Hero size:', b.length, 'has_avc1:', b.includes('avc1'), 'has_mp4a:', b.includes('mp4a'));"
   ```
   *Expected*: `Hero size: 19422222 has_avc1: true has_mp4a: true`

3. **Verify Brand Colors in CSS**:
   Inspect `frontend/src/app/globals.css` lines 6-18 to confirm `--fbcom-navy: #1B3C68;`, `--fbcom-cyan: #00ACC5;`, and `--fbcom-midnight: #060911;`.
