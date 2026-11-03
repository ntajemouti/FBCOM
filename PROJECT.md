# Project: FBCOM Premium Showcase

## Architecture
- **Frontend**: Next.js 16.3.5 (App Router, Webpack engine), React 19.2.8, Three.js 0.187.0 (procedural WebGL 3D camera), Lucide React, Framer Motion, Tailwind CSS v4. Standalone capable with fallback in-memory stores.
- **Backend**: Laravel 12.69.2 REST API with SQLite database (`backend/database/database.sqlite`), Sanctum authentication, 32 API endpoints for quotes, contact, services, projects, team, settings.
- **Static Media**: `frontend/public/logo-fbcom.png`, `frontend/public/videos/hero.mp4` (1080p, H.264/AAC), 17 partner SVG/PNG logos.

## Feature Inventory
Every feature from the Survey phase appears here with its assigned milestone:
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Brand Identity & Visual Language | Official logo `logo-fbcom.png`, Studio Navy `#1B3C68`, Vibrant Cyan `#00ACC5`, dark canvas `#060911` | M1 | ORIGINAL_REQUEST §R1 |
| 2 | 3D Camera Experience | Interactive WebGL Three.js 3D camera / director's viewport / lens controls | M1 | ORIGINAL_REQUEST §R2 |
| 3 | Cinematic Showreel Video | Local `/videos/hero.mp4`, uncropped responsive aspect-ratio, audio mute/unmute toggle | M1 | ORIGINAL_REQUEST §R2 |
| 4 | Official Slogan & Leadership | Slogan « Le plaisir de communiquer », Direction Générale: Boufala Faiza | M1 | ORIGINAL_REQUEST §R3 |
| 5 | Missions, Vision & 4 Valeurs | Maîtrise & rigueur, Création utile, Responsabilité & éthique professionnelle, Engagement opérationnel | M1 | ORIGINAL_REQUEST §R3 |
| 6 | 5 Official Service Divisions | Événementiel & orga manifestations, Stands & espaces, Comm institutionnelle & digitale, Prod audiovisuelle/3D/motion, Design graphique & supports | M1 | ORIGINAL_REQUEST §R3 |
| 7 | Technical Equipment Categories | Audiovisuel, Informatique & Design, Logiciels, Événementiel | M1 | ORIGINAL_REQUEST §R3 |
| 8 | 8 Official Client References | XIXᵉ Congrès Mondial de l’Eau, GISSR AMANE, AJI N’Dakrou, Ministère de la Justice, RAM & ADD, MOROCCO AWARDS 2022, Festival National du Film, LABA Groupe | M1 | ORIGINAL_REQUEST §R3 |
| 9 | Automated Build & Lint Quality | `npm run build` succeeds exit code 0, `npm run lint` passes zero unhandled errors, offline font safety, `--webpack` build script | M1 | ORIGINAL_REQUEST Acceptance Criteria |
| 10 | Backend Seeder & API Alignment | Sync Laravel seeder and frontend fallback data with R3 verified content | M1 | ORIGINAL_REQUEST §R4 |
| 11 | E2E Testing Suite | Comprehensive Tiers 1-4 opaque-box verification test harness | M2 | ORIGINAL_REQUEST Acceptance Criteria |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | Build, Code Quality & Feature Hardening | Fix lint errors, offline font fallback, webpack build script, verify all R1-R4 content and features | Survey | DONE |
| M2 | Dual Track: E2E Testing & Hardening | Opaque-box E2E test suite (Tiers 1-4), adversarial stress testing, forensic integrity audit | M1 | IN_PROGRESS |

## Code Layout
- `frontend/src/app/layout.tsx`: RootLayout, system font stack, French locale (`lang="fr"`)
- `frontend/src/app/page.tsx`: Showcase page orchestrating Hero, Story, Services, 3D Studio, Equipment, Projects, Team, Partners, Contact
- `frontend/src/app/globals.css`: Brand color tokens (`--fbcom-navy`, `--fbcom-cyan`, `--fbcom-midnight`)
- `frontend/src/components/camera/ThreeCameraViewer.tsx`: WebGL Three.js 3D interactive camera component
- `frontend/src/components/home/Hero.tsx`: Showreel video player with responsive aspect ratio and sound toggle
- `frontend/src/components/home/BrandStorySection.tsx`: Slogan, mission, vision, 4 core values
- `frontend/src/components/home/ServicesSection.tsx`: 5 official services
- `frontend/src/components/home/EquipmentSection.tsx`: 4 technical equipment categories
- `frontend/src/components/home/ProjectsSection.tsx`: 8 official client references
- `frontend/src/components/home/TeamSection.tsx`: Direction Générale: Boufala Faiza
- `frontend/src/lib/api.ts`: API client with offline fallback data
- `frontend/src/lib/sound.ts`: Procedural Web Audio API sound synthesis
- `backend/database/seeders/DatabaseSeeder.php`: Laravel database seeder
