# Comprehensive Frontend Survey Report — FBCOM Showcase Website

**Survey Date**: 2026-11-02  
**Investigator**: explorer_survey_1  
**Target Codebase**: `C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\frontend\`

---

## Executive Summary

The FBCOM frontend codebase is a Next.js App Router application in `frontend/` designed around FBCOM's brand identity (Studio Navy `#1B3C68`, Vibrant Cyan `#00ACC5`, and Dark Obsidian `#060911`). The project already contains extensive component implementations covering the 3D WebGL Camera experience (`ThreeCameraViewer.tsx`), the Hero video player (`Hero.tsx` referencing `/videos/hero.mp4`), the 5 official service divisions, the 4 core values, the technical equipment catalog, and the 8 official client references (2022–2025).

However, **both `npm run lint` and `npm run build` currently fail**. The failures have been isolated to:
1. **ESLint (4 errors)**: Unused reassignment `let clock` in `ThreeCameraViewer.tsx`, unescaped quote `'` in `IntroSection.tsx`, and `@typescript-eslint/no-explicit-any` instances in `api.ts` and `sound.ts`.
2. **Build Failure 1 (Turbopack on Windows)**: Turbopack attempts to canonicalize path with Rust `canonicalize()`, resulting in `Accès refusé. (os error 5)` on Windows inside `.gemini`.
3. **Build Failure 2 (Offline Google Fonts in Webpack)**: `layout.tsx` imports `Geist` and `Geist_Mono` from `next/font/google`, which fails in the offline sandbox with `ENOTFOUND fonts.googleapis.com`.

Once these exact fixes are applied, `npm run build` and `npm run lint` will succeed with exit code 0.

---

## 1. Frameworks, Packages, and Dependencies (`package.json`)

### Core Dependencies
| Package | Version | Purpose & Status |
| :--- | :--- | :--- |
| `next` | `16.3.5` | Next.js App Router framework. Default bundler in v16 is Turbopack. |
| `react` / `react-dom` | `19.2.8` | React 19 production build. |
| `three` | `^0.187.0` | 3D WebGL graphics engine. **Installed and actively used**. |
| `@types/three` | `^0.187.0` | TypeScript definitions for Three.js. **Installed**. |
| `framer-motion` | `^13.2.0` | UI animations and spring physics. **Installed**. |
| `lucide-react` | `^1.45.0` | Iconography. **Installed and actively used**. |
| `clsx` / `tailwind-merge`| `^2.1.1` / `^3.7.0` | Class merging utilities. |

### Dev Dependencies
| Package | Version | Purpose & Status |
| :--- | :--- | :--- |
| `tailwindcss` | `^4` | Tailwind CSS v4. Configured via `@import "tailwindcss";` in `globals.css`. |
| `@tailwindcss/postcss` | `^4` | PostCSS plugin for Tailwind v4. |
| `typescript` | `^5` | TypeScript compiler. `npx tsc --noEmit` passes with 0 errors. |
| `eslint` | `^9` | Flat config ESLint. |
| `eslint-config-next` | `16.3.5` | Core Web Vitals & TypeScript ESLint rules. |

### Missing / Optional Dependencies Note:
- **GSAP (`gsap`)**: Not in `package.json`. Animation is currently handled through `framer-motion`, CSS keyframes (`@keyframes marquee`), and Three.js `requestAnimationFrame` lerp momentum. If GSAP is required, it can be installed, or Framer Motion can continue to serve motion needs.

---

## 2. Architecture & File Structure

```
frontend/
├── public/
│   ├── logo-fbcom.png                 # Official brand logo (16 KB)
│   ├── videos/
│   │   ├── hero.mp4                   # Official local showreel video (19.4 MB)
│   │   ├── fbcom_reel_1.mp4           # Secondary video reel (7.4 MB)
│   │   ├── fbcom_reel_2.mp4           # Secondary video reel (9.0 MB)
│   │   └── fbcom_reel_3.mov           # High-res MOV reel (52.6 MB)
│   └── partners/                      # 17 partner SVG and PNG assets (AMDIE, RAM, Justice, OCP, etc.)
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout (lang="en", Google Fonts fetch issue)
│   │   ├── page.tsx                   # Main showcase landing page
│   │   ├── globals.css                # Tailwind v4 theme, brand CSS variables, custom classes
│   │   ├── a-propos/page.tsx          # About FBCOM, mission, vision, values, team
│   │   ├── contact/page.tsx           # Contact form, direct WhatsApp, interactive quote
│   │   ├── equipe/page.tsx            # Direction Générale (Boufala Faiza) & departments
│   │   ├── realisations/page.tsx      # Real projects showcase & 3D camera
│   │   └── services/page.tsx          # 5 official service divisions & equipment
│   ├── components/
│   │   ├── camera/
│   │   │   └── ThreeCameraViewer.tsx  # 3D WebGL Camera Experience (27.7 KB)
│   │   ├── home/
│   │   │   ├── Hero.tsx               # Uncropped hero video with audio toggle (7.5 KB)
│   │   │   ├── BrandStorySection.tsx  # Mission, vision, 4 core values (9.2 KB)
│   │   │   ├── ServicesSection.tsx    # 5 official service divisions (12.1 KB)
│   │   │   ├── EquipmentSection.tsx   # 4 technical gear categories (9.5 KB)
│   │   │   ├── ProjectsSection.tsx    # 8 official client references 2022-2025 (12.9 KB)
│   │   │   ├── TeamSection.tsx        # Direction Générale (Boufala Faiza) & roles (9.0 KB)
│   │   │   ├── PartnersTicker.tsx     # Infinite marquee of official partners (3.6 KB)
│   │   │   ├── CtaBanner.tsx          # Call to action strip (4.1 KB)
│   │   │   ├── AboutSection.tsx       # Additional about section component
│   │   │   ├── IntroSection.tsx       # Secondary intro component (lint issue)
│   │   │   └── TestimonialsSection.tsx
│   │   └── layout/
│   │       ├── Navbar.tsx             # Fixed header with logo, nav links, 3D studio CTA
│   │       └── Footer.tsx             # Complete footer with brand info, slogan, social, contact
│   ├── lib/
│   │   ├── api.ts                     # API client with fallback data (19.5 KB)
│   │   ├── sound.ts                   # Web Audio API procedural shutter/focus sounds (3.5 KB)
│   │   └── utils.ts                   # cn() class utility
│   └── types/
│       └── index.ts                   # TypeScript interfaces (Service, Project, Partner, etc.)
├── eslint.config.mjs
├── next.config.mjs
├── package.json
└── tsconfig.json
```

---

## 3. Build & Lint Diagnostics

### A. TypeScript Check (`npx tsc --noEmit`)
- **Status**: **PASSED** (Exit code 0, 0 errors).
- TypeScript typing across the entire frontend is fully sound.

### B. Lint Status (`npm run lint`)
- **Status**: **FAILED** (Exit code 1, 4 errors, 50 warnings).
- **Exact Errors**:
  1. `src/components/camera/ThreeCameraViewer.tsx:285:9`:
     ```typescript
     let clock = new THREE.Clock(); // prefer-const error: clock is never reassigned
     ```
     *Fix*: Change `let clock` to `const clock`.
  2. `src/components/home/IntroSection.tsx:47:104`:
     ```tsx
     <div className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Années d'expérience</div>
     ```
     *Fix*: Replace straight apostrophe `'` with `&apos;` or typographic right apostrophe `’` (`Années d’expérience`).
  3. `src/lib/api.ts:254:80`:
     ```typescript
     async login(email: string, password: string): Promise<{ token: string; user: any }>
     ```
     *Fix*: Replace `user: any` with `user: Record<string, unknown>`.
  4. `src/lib/sound.ts:9:65`:
     ```typescript
     const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
     ```
     *Fix*: Use type assertion without `any`:
     ```typescript
     const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
     ```

### C. Build Status (`npm run build`)
- **Status**: **FAILED** (Exit code 1).
- **Turbopack Canonicalization Failure**:
  When Next.js 16 runs default `next build`, Turbopack attempts to canonicalize paths using Rust `std::fs::canonicalize()`. Inside `C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\frontend`, Windows throws:
  `Error: failed to canonicalize path C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\frontend: Accès refusé. (os error 5)`
- **Webpack Build (`next build --webpack`)**:
  When running with `--webpack`, Turbopack's Rust canonicalization is bypassed completely.
  However, Webpack halts on:
  ```
  Error: getaddrinfo ENOTFOUND fonts.googleapis.com
  Failed to fetch Geist from Google Fonts.
  Failed to fetch Geist Mono from Google Fonts.
  ```
  In `src/app/layout.tsx`:
  `import { Geist, Geist_Mono } from "next/font/google";`
  Because this sandbox is network-isolated, build-time font fetching fails.
- **Solution for 100% Build Success**:
  1. Remove `next/font/google` from `src/app/layout.tsx` and use system/sans-serif font stack.
  2. Update `package.json` `"build"` script from `"next build"` to `"next build --webpack"`.
  3. Set `html lang="fr"` in `src/app/layout.tsx` and provide valid French metadata.

---

## 4. Requirements & Acceptance Criteria Verification Matrix

| Requirement / Acceptance Criterion | Implementation Status in Codebase | Location / Evidence |
| :--- | :--- | :--- |
| **R1. Brand Identity & Colors** | **Implemented** | `#1B3C68` (Studio Navy), `#00ACC5` (Vibrant Cyan), `#060911` (Obsidian Canvas) defined in `globals.css:4-18` and throughout components. |
| **Official Logo (`logo-fbcom.png`)** | **Implemented** | `public/logo-fbcom.png` (16,361 bytes) rendered in `Navbar.tsx:47` and `Footer.tsx:27`. |
| **R2. 3D Camera Experience** | **Implemented** | `ThreeCameraViewer.tsx` (649 lines). Custom procedural 3D cinema camera rig, dual studio cyan/navy lighting, viewport HUD reticle, focal length/aperture selectors, mouse drag with inertia lerp, Web Audio shutter sounds. |
| **Local Hero Video (`/videos/hero.mp4`)** | **Implemented** | `Hero.tsx:39`. Plays `/videos/hero.mp4` (19.4 MB), uncropped aspect ratio (`aspect-video object-contain sm:object-cover`), autoPlay, loop, playsInline, discrete mute/unmute audio button. |
| **R3. Official French Content** | **Implemented** | All content across all pages is written in high-quality French. |
| **Slogan: « Le plaisir de communiquer »** | **Implemented** | Displayed in `Hero.tsx:94`, `Footer.tsx:35`, `AProposPage:23`, `BrandStorySection:58`. |
| **Direction Générale: Boufala Faiza** | **Implemented** | Displayed prominently in `TeamSection.tsx:63-68` with executive organigram badge. |
| **4 Core Values** | **Implemented** | `BrandStorySection.tsx:12-41`: Maîtrise & rigueur, Création utile, Responsabilité & éthique professionnelle, Engagement opérationnel. |
| **5 Official Services** | **Implemented** | `ServicesSection.tsx:11-80`: 1. Événementiel & organisation de manifestations; 2. Aménagement et équipement de stands & espaces événementiels; 3. Communication institutionnelle & digitale; 4. Production audiovisuelle, 3D & motion design; 5. Design graphique, supports & solutions de communication. |
| **Technical Equipment** | **Implemented** | `EquipmentSection.tsx:10-103`: 1. Production Audiovisuelle; 2. Post-Production & Design 3D (Informatique & Design); 3. Logiciels & Licences Officielles; 4. Événementiel, Régie & Connectique. |
| **8 Official References (2022-2025)**| **Implemented** | `ProjectsSection.tsx:11-92`: 1. XIXᵉ Congrès Mondial de l’Eau (2025); 2. 23ᵉ Campagne & Plateforme GISSR AMANE (2025); 3. Émission “AJI N’Dakrou” (2024); 4. Capsules 3D Ministère de la Justice (2024); 5. Achat d'espaces RAM & ADD (2024-2025); 6. Morocco Awards 2022; 7. Plateau TV Festival National du Film (2023); 8. Régie Hybride LABA Groupe (2022). |

---

## 5. Actionable Implementation Plan

To bring the codebase to full 100% build, lint, and compliance status:

1. **`frontend/package.json`**:
   - Change `"build": "next build"` to `"build": "next build --webpack"`.
2. **`frontend/src/app/layout.tsx`**:
   - Remove `Geist` and `Geist_Mono` from `next/font/google`.
   - Set `<html lang="fr" className="h-full antialiased font-sans">`.
   - Update `metadata` with official FBCOM title and description in French.
3. **`frontend/src/components/camera/ThreeCameraViewer.tsx`**:
   - Change `let clock = new THREE.Clock()` to `const clock = new THREE.Clock()`.
   - Clean up unused variable warnings (`delta`, unused Lucide icons).
4. **`frontend/src/components/home/IntroSection.tsx`**:
   - Replace straight quote `'` with `’` (`Années d’expérience`).
5. **`frontend/src/lib/api.ts`**:
   - Replace `user: any` with `user: Record<string, unknown>`.
6. **`frontend/src/lib/sound.ts`**:
   - Fix `(window as any).webkitAudioContext` type assertion.
7. **Clean Unused Imports across components**:
   - Remove unused imports in `Hero.tsx`, `AboutSection.tsx`, `BrandStorySection.tsx`, `EquipmentSection.tsx`, `ProjectsSection.tsx`, `TeamSection.tsx`, `Footer.tsx`, `Navbar.tsx`, `a-propos/page.tsx`, `contact/page.tsx`, `services/page.tsx`.
