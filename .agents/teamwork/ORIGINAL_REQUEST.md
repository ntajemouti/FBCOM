# Original User Request

## Initial Request — 2026-11-02T23:06:37Z

Act as a world-class creative digital agency composed of: A Creative Director, A Senior UI/UX Designer, A Brand Identity Specialist, An Award-winning Motion Designer, A Senior Frontend Developer, A Three.js / WebGL Creative Developer, A GSAP Animation Specialist, and A Performance Engineer. Design and develop an exceptional, premium, highly immersive showcase website for FBCOM, a Moroccan production and communication company.

Working directory: C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom
Integrity mode: demo
The team must NOT: copy code from existing open-source projects for core logic

## Requirements

### R1. Brand Identity & Visual Language
Build the website around the official FBCOM logo (`logo-fbcom.png`) as the central brand identity. Use Studio Navy `#1B3C68` and Vibrant Cyan `#00ACC5` against an obsidian/dark cinematic canvas `#060911`, reflecting the orbital energy of the brand.

### R2. 3D Camera Experience & Motion Direction
Deliver an Awwwards/FWA-caliber motion experience featuring an interactive 3D camera animation experience (Three.js WebGL 3D camera / director's viewport / lens controls) and a cinematic showreel section using local video `/videos/hero.mp4` with responsive uncropped framing and sound toggle.

### R3. Official Company Content & Structure
Present the complete official FBCOM company information in French:
- Slogan: « Le plaisir de communiquer »
- Direction Générale: Boufala Faiza
- Missions, Vision & 4 Valeurs: Maîtrise & rigueur, Création utile, Responsabilité & éthique professionnelle, Engagement opérationnel
- 5 Official Services: Événementiel & organisation de manifestations; Aménagement et équipement de stands & espaces événementiels; Communication institutionnelle & digitale; Production audiovisuelle, 3D & motion design; Design graphique, supports & solutions de communication
- Technical equipment: Audiovisual, IT & Design, Software, and Events gear
- Official references (2022-2025): XIXᵉ Congrès Mondial de l’Eau, GISSR AMANE, AJI N’Dakrou, Ministère de la Justice, RAM & ADD, MOROCCO AWARDS 2022, Festival National du Film, LABA Groupe

### R4. Technical Architecture & Showcase Delivery
Develop the showcase website in `frontend/` (Next.js, Three.js, Lucide, Tailwind CSS) with full responsiveness across desktop and mobile. The team may decide whether to integrate with the Laravel 12 API in `backend/` (such as for contact form submissions) or handle interactions on the frontend.

## Acceptance Criteria

### Automated Build & Code Quality
- [ ] `npm run build` in `frontend/` succeeds with exit code 0 and zero TypeScript or compilation errors.
- [ ] `npm run lint` in `frontend/` passes with zero unhandled errors.

### Visual Identity & Motion Experience
- [ ] The official FBCOM logo (`logo-fbcom.png`) is visible in the header/branding.
- [ ] The primary color theme utilizes Studio Navy (`#1B3C68`), Vibrant Cyan (`#00ACC5`), and dark canvas (`#060911`).
- [ ] A WebGL / Three.js 3D interactive camera animation canvas is rendered and responds to user interaction (e.g. scroll, mouse move, or viewport controls).
- [ ] The local showreel video (`/videos/hero.mp4`) loads, plays, maintains uncropped aspect ratio, and includes an interactive audio mute/unmute toggle.

### Content Completeness
- [ ] All company content is presented in French.
- [ ] The official slogan « Le plaisir de communiquer » and leadership mention « Direction Générale: Boufala Faiza » are present in the page content.
- [ ] All 4 core values (Maîtrise & rigueur, Création utile, Responsabilité & éthique professionnelle, Engagement opérationnel) are displayed.
- [ ] All 5 official service divisions are present with their titles.
- [ ] Technical equipment categories (Audiovisuel, Informatique & Design, Logiciels, Événementiel) are displayed.
- [ ] All 8 official client references from 2022-2025 are displayed.
