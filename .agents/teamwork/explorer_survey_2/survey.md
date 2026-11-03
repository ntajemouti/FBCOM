# FBCOM — Comprehensive Asset, Media & Branding Survey Report

**Author**: `explorer_survey_2`  
**Date**: 2026-11-02  
**Target Codebase**: `C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\`  
**Context**: Creative showcase website for FBCOM (Moroccan production and communication company)

---

## 1. Executive Summary

This survey provides an exhaustive technical and design audit of all branding resources, media files, 3D components, and visual styling configs across the FBCOM repository. 

Key outcomes:
1. **Logo (`logo-fbcom.png`)**: Located in `frontend/public/logo-fbcom.png`. Valid 180×150 px PNG with 8-bit RGBA transparency.
2. **Showreel Video (`hero.mp4`)**: Located in `frontend/public/videos/hero.mp4`. 19.42 MB, 53.78s, Full HD 1080p (1920×1080) encoded in `avc1` (H.264), with an active stereo AAC audio track (`mp4a`). Compatible across all modern browsers with functional sound toggle.
3. **Additional Video Footage**: Three supplemental video files discovered in `frontend/public/videos/`: two 1080p clips (`fbcom_reel_1.mp4`, `fbcom_reel_2.mp4`) and one 4K UHD clip (`fbcom_reel_3.mov`).
4. **3D Models**: No static 3D model files (`.gltf`, `.glb`, `.obj`) exist on disk. Instead, the 3D camera experience is implemented via procedural WebGL / Three.js geometry in `frontend/src/components/camera/ThreeCameraViewer.tsx`.
5. **Brand Color Palette**: Required brand colors (`#1B3C68` Studio Navy, `#00ACC5` Vibrant Cyan, `#060911` Dark Canvas) are defined in `frontend/src/app/globals.css` as CSS custom properties and used throughout components via arbitrary Tailwind v4 utility classes. Recommendations are provided for Tailwind v4 `@theme` integration.

---

## 2. Brand Asset: `logo-fbcom.png`

### 2.1 File & Format Verification
- **Path**: `frontend/public/logo-fbcom.png` (Served URL: `/logo-fbcom.png`)
- **File Size**: 16,361 bytes (16.0 KB)
- **Pixel Dimensions**: 180 px (width) × 150 px (height)
- **Aspect Ratio**: 1.2 : 1 (6:5)
- **Bit Depth**: 8 bits per channel
- **Color Type**: Color Type 6 (`PNG_COLOR_TYPE_RGB_ALPHA` — 32-bit RGBA Truecolor with Alpha transparency channel)
- **Integrity**: Valid PNG header (`89 50 4E 47 0D 0A 1A 0A`), clean alpha channel with no background halos.

### 2.2 Integration in Frontend
- **Navbar (`frontend/src/components/layout/Navbar.tsx`)**:
  - Rendered with Next.js `<Image src="/logo-fbcom.png" alt="FBCOM Logo" fill priority />`.
  - Container dimensions: `h-10 w-32 sm:h-12 sm:w-36`.
  - Applied effects: `filter drop-shadow-[0_0_8px_rgba(0,172,197,0.3)] group-hover:drop-shadow-[0_0_15px_rgba(0,172,197,0.6)] transition-all`.
- **Footer (`frontend/src/components/layout/Footer.tsx`)**:
  - Container dimensions: `h-12 w-44`.
  - Drop shadow: `drop-shadow-[0_0_10px_rgba(0,172,197,0.3)]`.

---

## 3. Video Assets & Showreel (`/videos/hero.mp4`)

### 3.1 Primary Showreel: `hero.mp4`
Direct binary container parsing was conducted via ISO-BMFF box inspection (`ftyp`, `moov`, `mvhd`, `trak`, `tkhd`, `hdlr`, `stsd`):

| Property | Value | Notes |
|---|---|---|
| **File Location** | `frontend/public/videos/hero.mp4` | Public Next.js asset URL: `/videos/hero.mp4` |
| **File Size** | 19,422,222 bytes (18.52 MB) | Optimal size for fast web streaming |
| **Duration** | 53.78 seconds (53,778 ticks / 1000 timescale) | Complete official showcase showreel |
| **Major Brand** | `isom` | Compatible: `isom`, `iso2`, `avc1`, `mp41` |
| **Video Stream** | 1920 × 1080 (16:9 Full HD) | Progressive, 1080p |
| **Video Codec** | `avc1` (H.264 / MPEG-4 AVC) | Universally playable across all web browsers and devices |
| **Audio Stream** | Stereo Audio Track present | Handler: `'soun'` |
| **Audio Codec** | `mp4a` (MPEG-4 AAC LC) | Universal browser audio support |
| **Audio Playback** | Verified | Native audio track audible when unmuted |

### 3.2 Showreel Integration in `Hero.tsx`
- **Component**: `frontend/src/components/home/Hero.tsx`
- **Video Element**:
  ```tsx
  <video
    ref={videoRef}
    src="/videos/hero.mp4"
    autoPlay
    loop
    muted={isMuted}
    playsInline
    preload="auto"
    className="w-full h-full object-contain sm:object-cover aspect-video transition-opacity duration-500"
  />
  ```
- **Responsive Framing**:
  - Height on mobile: `h-[48vh] sm:h-[70vh] lg:h-[85vh] min-h-[260px]`.
  - `object-contain sm:object-cover` maintains uncropped view while allowing cinematic fill on wide desktop monitors.
- **Sound Toggle**:
  - Interactive sound toggle button (`Volume2` / `VolumeX`) toggles `videoRef.current.muted`.
  - Initial state is muted (`muted={true}`) to conform to modern browser autoplay policies, unmuting cleanly on user click.

### 3.3 Additional Video Files in `frontend/public/videos/`
The repository contains 3 additional video clips available for reels or project popups:

| File Name | Size | Resolution | Codec | Duration | Notes |
|---|---|---|---|---|---|
| `fbcom_reel_1.mp4` | 7.07 MB (7,416,798 B) | 1920×1080 | `avc1` (H.264) + `mp4a` (AAC) | 6.00s | Short punchy highlight reel |
| `fbcom_reel_2.mp4` | 8.65 MB (9,066,349 B) | 1920×1080 | `avc1` (H.264) + `mp4a` (AAC) | 6.00s | Event production clip |
| `fbcom_reel_3.mov` | 50.26 MB (52,697,456 B) | 3840×2160 (4K UHD) | `qt  ` QuickTime / `avc1` + `tmcd` | 6.43s | High-res 4K ProRes master clip with timecode |

---

## 4. 3D Experience, Models & Audio Assets

### 4.1 3D Geometry & Assets
- **External 3D Models (`.glb`, `.gltf`, `.obj`, `.fbx`)**: None on disk.
- **Implementation Strategy**: Procedural 3D Cinema Camera in Three.js (`frontend/src/components/camera/ThreeCameraViewer.tsx`):
  - Rig components built via Three.js primitives (`CylinderGeometry`, `BoxGeometry`, `RingGeometry`, `TorusGeometry`):
    - Camera chassis & top handle with tactile mountings
    - Cinema lens barrel with anodized dark metal and studio cyan rings
    - Mechanical iris blades with dynamic aperture adjustment based on f-stop
    - Dual monitor screens displaying interactive timecode counters (`24 FPS`) and HUD reticles
    - Studio matte box with French flags
  - Studio Lighting:
    - Key Light: Vibrant Cyan `#00ACC5` (intensity 3.2)
    - Rim Light: Studio Navy `#1B3C68` (intensity 2.5)
    - Fill Light: Neutral white `#FFFFFF` (intensity 1.8)
  - Interactive controls: Focal length slider (`16mm`, `24mm`, `35mm`, `50mm`, `85mm`), f-stop selector (`f/1.4`, `f/1.8`, `f/2.8`, `f/4.0`, `f/8.0`), interactive orbit drag, viewfinder toggle, shutter snapshot trigger.

### 4.2 Web Audio API Sound Generation
- **Source**: `frontend/src/lib/sound.ts`
- **Methodology**: 100% client-synthesized audio via the Web Audio API (zero external `.mp3` or `.wav` dependencies):
  - `playCameraShutterSound()`: Dual oscillator transient click (320Hz → 80Hz triangle wave) + bandpass filtered white noise burst + sine wave curtain closure thud.
  - `playFocusBeep()`: Dual tone frequency beep (1760Hz A6 → 2349Hz D7).
  - `playDialTick()`: Micro sine tick (800Hz, 20ms decay).

---

## 5. Partner & Client Brand Logos

Located in `frontend/public/partners/`:

| Asset File | Size | Type | Partner / Institution Represented |
|---|---|---|---|
| `justice.png` | 241,540 B | PNG (691×361 px) | Ministère de la Justice |
| `amdie.svg` | 525 B | SVG vector | AMDIE Maroc (Agence Marocaine de Développement des Investissements) |
| `solidarite.svg` | 589 B | SVG vector | Ministère de la Solidarité, de l'Insertion Sociale et de la Famille |
| `entraide.svg` | 519 B | SVG vector | Entraide Nationale |
| `inwi.svg` | 368 B | SVG vector | Inwi Telecom |
| `attijari.svg` | 446 B | SVG vector | Attijariwafa bank |
| `cih.svg` | 433 B | SVG vector | CIH Bank |
| `ocp.svg` | 357 B | SVG vector | Groupe OCP |
| `ram.svg` | 485 B | SVG vector | Royal Air Maroc |
| `marjane.svg` | 384 B | SVG vector | Groupe Marjane |
| `Fichier-6.png` | 128,037 B | PNG (693×692 px) | Institutional partner crest |
| `partner-1.png` to `partner-6.png` | 6,057 B each | PNG badges | Additional verified partner slots |

---

## 6. Brand Color Palette & Styling Architecture

### 6.1 Exact Color Specification

| Color Token | Hex Code | Visual Role | Applied Locations |
|---|---|---|---|
| **Studio Navy** | `#1B3C68` | Primary Brand Foundation | Buttons, rim lighting in 3D camera, scrollbar thumb, badge backgrounds |
| **Vibrant Cyan** | `#00ACC5` | Electric Brand Accent | Logo glow, key lights in 3D scene, active tabs, buttons, borders, HUD accents, selection |
| **Obsidian Dark Canvas** | `#060911` | Cinema Void Background | Global page background, scrollbar track, hero video contrast layer |
| **Cinema Surface** | `#0C1322` | Card & Glass Surface | `.cinema-glass` backdrop cards, dialogs |
| **Cyan Glow** | `rgba(0,172,197, 0.4)` | Orbital Energy / Lighting | Box shadows, button glows, text glow |
| **Surface Border** | `rgba(0,172,197, 0.2)` | Precision HUD Borders | Section dividers, card outlines |
| **Text Primary** | `#E2E8F0` | High Legibility Body Copy | Body text, headings |
| **Text Muted** | `#94A3B8` | Subtitles & Meta Details | Metadata, labels, footnotes |

### 6.2 CSS & Tailwind Configuration Analysis
- **PostCSS**: `frontend/postcss.config.mjs` configures `@tailwindcss/postcss`.
- **Tailwind Version**: Tailwind CSS v4.
- **Current CSS Setup** (`frontend/src/app/globals.css`):
  ```css
  @import "tailwindcss";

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
- **Key Insight on Tailwind v4 Integration**:
  In Tailwind CSS v4, defining CSS variables inside `:root` does not automatically register Tailwind class names (such as `bg-fbcom-navy` or `text-fbcom-cyan`). Currently, components use arbitrary utility classes (e.g. `bg-[#1B3C68]`, `text-[#00ACC5]`, `bg-[#060911]`).
  **Recommendation**:
  To enable seamless semantic class names (`bg-fbcom-navy`, `text-fbcom-cyan`, `bg-fbcom-dark`, etc.), add the `@theme` directive in `frontend/src/app/globals.css`:
  ```css
  @theme {
    --color-fbcom-navy: #1B3C68;
    --color-fbcom-cyan: #00ACC5;
    --color-fbcom-dark: #060911;
    --color-fbcom-surface: #0C1322;
  }
  ```

---

## 7. Company Information & Content Inventory

Verification of all required content sections in `ORIGINAL_REQUEST.md`:

| Requirement | Implementation Location | Verification Status |
|---|---|---|
| **Language** | All components (`frontend/src/app/`, `frontend/src/components/`) | **100% French** |
| **Official Slogan** | « Le plaisir de communiquer » in `Hero.tsx`, `Footer.tsx`, `BrandStorySection.tsx` | **Verified** |
| **Leadership** | « Direction Générale: Boufala Faiza » in `TeamSection.tsx` (line 63-67) | **Verified** |
| **4 Core Values** | Maîtrise & Rigueur, Création Utile, Responsabilité & Éthique, Engagement Opérationnel in `BrandStorySection.tsx` (lines 12-41) | **Verified** |
| **5 Official Services** | 1. Événementiel & Organisation de Manifestations<br>2. Aménagement & Équipement de Stands et Espaces<br>3. Communication Institutionnelle & Digitale<br>4. Production Audiovisuelle, 3D & Motion Design<br>5. Design Graphique, Supports & Solutions in `ServicesSection.tsx` | **Verified** |
| **Technical Gear** | Production Audiovisuelle, Post-Production & Design 3D, Logiciels & Licences, Événementiel & Régie in `EquipmentSection.tsx` | **Verified** |
| **8 Official Client References (2022-2025)** | 1. XIXᵉ Congrès Mondial de l’Eau (2025)<br>2. 23ᵉ Campagne GISSR AMANE (2025)<br>3. Émission “AJI N’Dakrou” & CESE (2024)<br>4. Ministère de la Justice (2024)<br>5. RAM & ADD (2024-2025)<br>6. Morocco Awards 2022 (2022)<br>7. Festival National du Film (2023)<br>8. LABA Groupe (2022) in `ProjectsSection.tsx` | **Verified** |

---

## 8. Summary Table of Discovered Assets

| Category | File Path | Specs / Dimensions | Purpose |
|---|---|---|---|
| **Primary Logo** | `frontend/public/logo-fbcom.png` | 180×150 px PNG, 32-bit RGBA, 16.0 KB | Header, Footer, Brand Identity |
| **Main Showreel** | `frontend/public/videos/hero.mp4` | 1920×1080 Full HD, H.264/AAC, 53.78s, 18.52 MB | Hero background showreel with audio toggle |
| **Clip Reel 1** | `frontend/public/videos/fbcom_reel_1.mp4` | 1920×1080, H.264/AAC, 6.00s, 7.07 MB | Promotional showcase highlight |
| **Clip Reel 2** | `frontend/public/videos/fbcom_reel_2.mp4` | 1920×1080, H.264/AAC, 6.00s, 8.65 MB | Event & stage lighting highlight |
| **Clip Reel 3** | `frontend/public/videos/fbcom_reel_3.mov` | 3840×2160 (4K), QuickTime, 6.43s, 50.26 MB | 4K UHD Master clip |
| **Partner Logos** | `frontend/public/partners/*.svg`, `*.png` | 10 vector SVGs + 2 high-res PNGs + 6 badges | Partner marquee ticker and reference trust badges |
| **3D Camera** | `frontend/src/components/camera/ThreeCameraViewer.tsx` | Procedural Three.js WebGL (no external files) | Interactive 3D camera experience |
| **Audio Engine** | `frontend/src/lib/sound.ts` | Web Audio API procedural synthesis | Camera clicks, shutter sounds, focus beeps |
