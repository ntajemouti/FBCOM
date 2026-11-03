# Rapport d'Exploration — Backend & Exigences de Contenu FBCOM (R3)

**Agent :** explorer_survey_3  
**Date :** 2026-11-02  
**Statut :** Analyse Complète & Synthèse Stratégique  

---

## 1. État des Lieux du Backend Laravel 12 API

### 1.1 Présence et Version
- **Emplacement :** `C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\backend\`
- **Framework :** Laravel Framework `12.69.2` (PHP 8.2.12 CLI).
- **Dépendances :** Répertoire `vendor/` et fichier `composer.lock` présents et installés.
- **Base de données :** SQLite configuré (`backend/database/database.sqlite`, taille: 172 Ko).
- **Fichier d'environnement :** `backend/.env` présent et configuré (`DB_CONNECTION=sqlite`, `APP_KEY` généré).

### 1.2 Routes API Disponibles (`routes/api.php`)
Le backend dispose de **32 routes API REST** actives, séparées en routes publiques et protégées par Sanctum :

#### Routes Publiques (Front-Office)
| Méthode | URI | Contrôleur / Action | Fonction |
|---|---|---|---|
| `POST` | `/api/auth/login` | `Api\AuthController@login` | Authentification administrateur |
| `POST` | `/api/quotes` | `Api\QuoteController@store` | Soumission de demande de devis |
| `POST` | `/api/contact` | `Api\ContactController@store` | Soumission de message de contact |
| `GET` | `/api/services` | `Api\ServiceController@index` | Liste des services actifs |
| `GET` | `/api/services/{slug}` | `Api\ServiceController@show` | Détail d'un service |
| `GET` | `/api/projects` | `Api\ProjectController@index` | Liste des réalisations (filtrable par catégorie/featured) |
| `GET` | `/api/projects/{slug}` | `Api\ProjectController@show` | Détail d'une réalisation |
| `GET` | `/api/partners` | `Api\PartnerController@index` | Liste des partenaires / clients |
| `GET` | `/api/posts` | `Api\PostController@index` | Liste des annonces / articles |
| `GET` | `/api/settings` | `Api\SiteSettingController@index` | Clés / valeurs des paramètres globaux du site |

#### Routes Protégées (Admin Dashboard `auth:sanctum`)
- `/api/auth/me`, `/api/auth/logout`
- `/api/admin/stats` (`DashboardController@stats` : comptages, conversion, pipeline DH, graphiques mensuels et statuts)
- `/api/admin/settings` (`SiteSettingController@update`)
- CRUD Devis : `/api/admin/quotes`, `/{id}`, `/{id}/status`, `/{id}` (DELETE)
- CRUD Messages : `/api/admin/messages`, `/{id}/read`, `/{id}` (DELETE)
- CRUD Projets : `POST /api/admin/projects`, `PUT /{id}`, `DELETE /{id}`
- CRUD Services : `POST /api/admin/services`, `PUT /{id}`, `DELETE /{id}`
- CRUD Partenaires : `POST /api/admin/partners`, `DELETE /{id}`
- CRUD Posts : `POST /api/admin/posts`, `PUT /{id}`, `DELETE /{id}`

### 1.3 Modèles & Migrations
Toutes les tables FBCOM ont été migrées avec succès dans `database.sqlite` (migration `2026_09_13_183106_create_fbcom_tables.php`) :
1. `quote_requests` (id, reference, service_type, client_name, company, email, phone, event_date, budget_range, description, status, admin_notes, timestamps)
2. `contact_messages` (id, full_name, company, email, phone, subject, message, is_read, timestamps)
3. `projects` (id, title, slug, client, year, category, description, cover_image, video_url, gallery [JSON], services_performed [JSON], is_featured, is_published, timestamps)
4. `services` (id, title, slug, category_name, tagline, description, icon, cover_image, deliverables [JSON], order, is_active, timestamps)
5. `team_members` (id, name, role, bio, photo, expertise, order, timestamps)
6. `partners` (id, name, logo_url, website, order, timestamps)
7. `posts` (id, title, slug, category, excerpt, content, cover_image, author, status, meta_title, meta_description, timestamps)
8. `site_settings` (id, key, value, timestamps)

### 1.4 Mode d'Exécution : Autonome (Standalone) vs Intégré
Le frontend Next.js implémente une **architecture résiliente à double mode** dans `frontend/src/lib/api.ts` :
- **Mode Intégré (API Live) :** Si le backend Laravel est lancé (`php artisan serve --port=8000`), le frontend effectue les requêtes HTTP réelles via `NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'`. Les formulaires de contact et devis sont enregistrés dans SQLite et visibles dans le dashboard admin.
- **Mode Autonome (Showcase Standalone / Démo) :** Si le serveur Laravel n'est pas démarré (ports 8000/3000 inactifs lors de l'inspection), `frontend/src/lib/api.ts` intercepte automatiquement l'erreur réseau (`catch`) et renvoie des données de secours complètes et des accusés de réception simulés réalistes (ex: `DEV-2026-XXXXX`). Les pages de présentation (`page.tsx`, `a-propos`, `services`, `realisations`) utilisent des composants intégrant directement les données certifiées FBCOM en mémoire (`OFFICIAL_SERVICES`, `REAL_REFERENCES`, `GEAR_CATEGORIES`, etc.).

---

## 2. Arborescence Globale du Workspace

```
C:\Users\k.alilou\.gemini\antigravity\scratch\fbcom\
├── README.md                           # Documentation globale du projet (commandes démarrage, credentials admin)
├── .gitignore
├── backend/                            # Application API REST Laravel 12
│   ├── .env / .env.example
│   ├── artisan
│   ├── composer.json / composer.lock
│   ├── app/
│   │   ├── Http/Controllers/Api/       # 9 contrôleurs API (Auth, Contact, Dashboard, Partner, Post, Project, Quote, Service, SiteSetting)
│   │   ├── Models/                     # 9 modèles Eloquent (ContactMessage, Partner, Post, Project, QuoteRequest, Service, SiteSetting, TeamMember, User)
│   │   └── Providers/
│   ├── database/
│   │   ├── database.sqlite             # Base SQLite active (172 Ko)
│   │   ├── migrations/                 # 5 migrations exécutées
│   │   └── seeders/DatabaseSeeder.php  # Seeder initial
│   └── routes/api.php                  # Définition des 32 routes
└── frontend/                           # Application Next.js 16 (App Router)
    ├── package.json                    # Next 16.3.5, React 19.2.8, Three 0.187, Lucide, Tailwind v4
    ├── next.config.mjs
    ├── tsconfig.json
    ├── public/
    │   ├── logo-fbcom.png              # Logo officiel officiel FBCOM (16 Ko)
    │   ├── videos/
    │   │   ├── hero.mp4                # Vidéo showreel locale principale (19,4 Mo)
    │   │   ├── fbcom_reel_1.mp4        # Reel secondaire (7,4 Mo)
    │   │   ├── fbcom_reel_2.mp4        # Reel secondaire (9 Mo)
    │   │   └── fbcom_reel_3.mov        # Rush haute résolution (52,6 Mo)
    │   └── partners/                   # 17 logos institutionnels (justice.png, ram.svg, amdie.svg, attijari.svg, etc.)
    └── src/
        ├── app/
        │   ├── page.tsx                # Page d'accueil showcase vitrine
        │   ├── layout.tsx              # RootLayout
        │   ├── globals.css             # Thème obsidian (#060911), Studio Navy (#1B3C68), Vibrant Cyan (#00ACC5)
        │   ├── a-propos/page.tsx       # Page Présentation, Mission, Vision, 4 Valeurs
        │   ├── services/page.tsx       # Page des 5 Domaines d'Intervention & Matériel
        │   ├── realisations/page.tsx   # Page des 8 Références Officielles & Studio 3D
        │   ├── equipe/page.tsx         # Page Organigramme & Direction Générale
        │   └── contact/page.tsx        # Formulaire de contact / devis
        ├── components/
        │   ├── camera/
        │   │   └── ThreeCameraViewer.tsx # Expérience WebGL interactive Caméra 3D & Viewport
        │   ├── home/
        │   │   ├── Hero.tsx            # Lecteur showreel hero.mp4 pleine largeur, son toggle
        │   │   ├── BrandStorySection.tsx # Slogan, Mission, Vision, 4 Valeurs fondamentales
        │   │   ├── ServicesSection.tsx # 5 Domaines d'intervention officiels
        │   │   ├── EquipmentSection.tsx # 4 Catégories d'équipements techniques
        │   │   ├── ProjectsSection.tsx # 8 Réalisations certifiées 2022-2025 avec modale vidéo
        │   │   ├── TeamSection.tsx     # Direction Générale: Boufala Faiza & Pôles
        │   │   ├── PartnersTicker.tsx  # Défilement dynamique des partenaires
        │   │   └── CtaBanner.tsx       # Bannière de conversion
        │   └── layout/
        │       ├── Navbar.tsx          # Navigation fixe, logo officiel FBCOM, lien Studio 3D
        │       └── Footer.tsx          # Mentions complètes, coordonnées Casablanca, réseaux
        ├── lib/
        │   ├── api.ts                  # Client d'accès API avec fallback mémoire
        │   ├── sound.ts                # Synthétiseur Web Audio API pour clic obturateur
        │   └── utils.ts
        └── types/index.ts              # Interfaces TypeScript complètes
```

---

## 3. Revue Rigoureuse des Exigences de Contenu (R3)

Toutes les exigences R3 ont été cartographiées et vérifiées :

### 3.1 Slogan Officiel : « Le plaisir de communiquer »
- **Spécification :** Slogan signature de FBCOM en français.
- **Présence constatée dans le code :**
  - `Hero.tsx` (ligne 94) : Badge mis en valeur `« Le plaisir de communiquer » • Agence Globale Casablanca`.
  - `BrandStorySection.tsx` (ligne 61) : Titre principal `Le Plaisir de Communiquer, L’Excellence de Réaliser`.
  - `Footer.tsx` (ligne 35) : Typographie accentuée en cyan vibrant `#00ACC5`.
  - `a-propos/page.tsx` (ligne 23) : Tagline d'en-tête.
  - `page.tsx` (ligne 16) : Métadonnées SEO.
- **Observation backend :** `backend/database/seeders/DatabaseSeeder.php` possédait une ancienne version (`Donner du sens. Créer de l’impact.`). Il est recommandé de synchroniser le seeder backend avec le slogan officiel.

### 3.2 Direction Générale : Boufala Faiza
- **Spécification :** Mention officielle du leadership exécutif.
- **Présence constatée dans le code :**
  - `TeamSection.tsx` (lignes 49-75) : Carte d'honneur dédiée à **Boufala Faiza**, avec le rôle exact **Direction Générale**, décrivant la définition des orientations stratégiques de l'agence, la supervision globale des activités, le respect des standards de qualité et le suivi des engagements contractuels.
  - Page `/equipe` et `/a-propos` : Composant `TeamSection` intégré.

### 3.3 Missions, Vision & 4 Valeurs Fondamentales
- **Spécification :** Énoncés institutionnels et 4 valeurs fondamentales :
  1. *Maîtrise & rigueur*
  2. *Création utile*
  3. *Responsabilité & éthique professionnelle*
  4. *Engagement opérationnel*
- **Présence constatée dans le code :**
  - `BrandStorySection.tsx` (lignes 12-41 et 77-151) :
    - **Mission :** Accompagnement stratégique, créatif et opérationnel des institutions et entreprises pour valoriser leur image et assurer le succès de leurs projets.
    - **Vision :** Acteur de référence combinant nouvelles technologies d'image, art narratif et ancrage terrain.
    - **Les 4 Valeurs :** Chaque valeur dispose d'une carte avec icône, sous-titre et descriptif rédigé :
      * *Maîtrise & Rigueur* (Planification & Précision)
      * *Création Utile* (Stratégie & Impact)
      * *Responsabilité & Éthique* (Transparence & Intégrité)
      * *Engagement Opérationnel* (Implication Totale)

### 3.4 Les 5 Services Officiels
- **Spécification :**
  1. Événementiel & organisation de manifestations
  2. Aménagement et équipement de stands & espaces événementiels
  3. Communication institutionnelle & digitale
  4. Production audiovisuelle, 3D & motion design
  5. Design graphique, supports & solutions de communication
- **Présence constatée dans le code :**
  - Défini dans `frontend/src/components/home/ServicesSection.tsx` (`OFFICIAL_SERVICES`, lignes 11-92) avec onglets interactifs, livrables détaillés et icônes adaptées.
  - Intégré sur la page d'accueil (`/`) et sur la page dédiée `/services`.
- **Observation backend :** Le seeder Laravel initial ne comportait que 4 services génériques.

### 3.5 Catégories de Matériel & Équipements Techniques
- **Spécification :** 4 familles d'équipements : Audiovisuel, Informatique & Design, Logiciels, Événementiel.
- **Présence constatée dans le code :**
  - `EquipmentSection.tsx` (lignes 10-103, `GEAR_CATEGORIES`) détaille le parc technique complet :
    1. **Audiovisuel :** Caméras 4K (Canon EOS R50, Sony ZV-E10), Optiques Cinéma (Sigma 16mm/30mm f/1.4), Trépieds Manfrotto / Fotopro Carbone, Gimbal DJI Osmo SE, Éclairage Godox SL60W / Neewer 660, Micros sans fil Rode Wireless Go II.
    2. **Informatique & Design :** Stations de travail Apple MacBook Pro M2 (ProRes), Dell XPS i7, Écrans 4K Dell UltraSharp étalonnés, Tablettes graphiques Wacom Intuos, SSD NVMe Samsung T7.
    3. **Logiciels :** Adobe Creative Cloud (Premiere Pro, After Effects, Photoshop, Illustrator, InDesign), Notion Pro, Trello, Meta Business Suite.
    4. **Événementiel :** Borne photo interactive Selfie Box, Fujifilm Instax, Imprimantes laser/A3 EcoTank, Talkies-walkies UHF professionnels, Routeur 4G Huawei B535 pour streaming.

### 3.6 Les 8 Références Clients Officielles (2022-2025)
- **Spécification :** Présentation des 8 projets réels majeurs avec commanditaires et années.
- **Présence constatée dans le code :**
  - `ProjectsSection.tsx` (lignes 11-92, `REAL_REFERENCES`) :
    1. **XIXᵉ Congrès Mondial de l’Eau — Marrakech 2025** (Ministère de l’Équipement et de l’Eau & DGE) — Film promotionnel de prestige.
    2. **23ᵉ Campagne Nationale & Plateforme GISSR AMANE (2025)** (Ministère de la Solidarité & UNFPA) — Campagne TV & capsule 3D immersive.
    3. **Émission Officielle “AJI N’Dakrou” & Rencontres CESE (2024)** (CESE) — Émission de débat public & régie multicaméras.
    4. **Capsules Motion Design en 3 Dialectes & Spot Radio 3D (2024)** (Ministère de la Justice) — Vulgarisation citoyenne & langage des signes.
    5. **Achat d’Espaces Publicitaires & Diffusion Stratégique (2024-2025)** (Royal Air Maroc & ADD) — Plan média et campagnes internationales.
    6. **Morocco Awards 2022 — Cérémonie du Football Marocain (2022)** (DUSHOW Maroc) — Stratégie de communication, charte et gala sportif.
    7. **Plateau TV Live Broadcast & Régie Multicaméras (2023)** (Festival National du Film) — Plateau en direct et diffusion broadcast.
    8. **Visioconférence Internationale & Régie Hybride (2022)** (LABA Groupe) — Régie audiovisuelle connectée Journée Mondiale de l'Environnement.

---

## 4. Données Simulées, Fichiers JSON et Actifs Existants

### 4.1 Fichiers Médias & Graphiques
- **Logo de marque :** `frontend/public/logo-fbcom.png` (PNG transparent haute qualité).
- **Vidéo Showreel Hero :** `frontend/public/videos/hero.mp4` (19,4 Mo, encodage H.264/AAC, parfaitement lisible en boucle et responsive).
- **Logos Partenaires :** `frontend/public/partners/` regroupe l'ensemble des logos vectoriels et matriciels officiels (`justice.png`, `ram.svg`, `amdie.svg`, `attijari.svg`, `cih.svg`, `ocp.svg`, `inwi.svg`, `entraide.svg`, `marjane.svg`, `solidarite.svg`).

### 4.2 Données dans le Code Frontend
- `frontend/src/lib/api.ts` : Contient des structures `fallbackServices`, `fallbackProjects`, `fallbackPartners`, `fallbackSettings`.
- `frontend/src/components/home/ServicesSection.tsx` : Exporte le tableau immuable `OFFICIAL_SERVICES`.
- `frontend/src/components/home/ProjectsSection.tsx` : Exporte le tableau immuable `REAL_REFERENCES`.
- `frontend/src/components/home/EquipmentSection.tsx` : Contient `GEAR_CATEGORIES`.

### 4.3 Données dans le Backend
- `backend/database/seeders/DatabaseSeeder.php` contient les semences de données pour l'administrateur (`admin@fbcom.ma` / `AdminFBCOM2026!`), des demandes de devis d'exemple (`DEV-2026-001` à `003`), des messages de contact et les réglages initiaux.

---

## 5. Points d'Attention & Recommandations Techniques

### 5.1 Bloqueurs de Build Frontend Détectés
1. **Google Fonts (`next/font/google`) dans `frontend/src/app/layout.tsx` :**
   - **Problème :** L'import de `Geist` et `Geist_Mono` depuis `next/font/google` échoue au build si le réseau externe n'a pas accès direct à Google (`getaddrinfo ENOTFOUND fonts.googleapis.com`).
   - **Solution recommandée :** Remplacer le téléchargement distant Google Fonts par une pile typographique locale ou sans-serif système dans `layout.tsx` / `globals.css` pour garantir un build 100% autonome et déterministe hors ligne.
2. **Turbopack sous Windows OS (`npm run build`) :**
   - **Problème :** Next.js 16 utilise par défaut Turbopack lors de `next build`, ce qui produit une erreur Windows de résolution de chemin (`Error: failed to canonicalize path ... Accès refusé (os error 5)`).
   - **Solution recommandée :** Configurer le script build ou le fichier `next.config.mjs` pour utiliser le moteur webpack stable (`next build --webpack`), qui compile correctement sans erreur de canonicalisation.
3. **Anomalies ESLint :**
   - 4 erreurs bloquantes sous `npm run lint` :
     * `ThreeCameraViewer.tsx:285` : `let clock = new THREE.Clock();` doit être `const clock = new THREE.Clock();`
     * `IntroSection.tsx:47` : apostrophe non échappée dans le JSX (`d'expérience`)
     * `api.ts:254` : typage explicite `user: any` à remplacer par `Record<string, unknown>`
     * `sound.ts:9` : `(window as any).webkitAudioContext` à typer proprement
     * Plus des avertissements sur des variables / icônes importées non utilisées dans `IntroSection.tsx`, `AboutSection.tsx`, etc.

### 5.2 Recommandation d'Harmonisation Backend
Afin d'éviter toute disparité si l'évaluateur ou l'utilisateur lance la commande `php artisan serve` :
- Mettre à jour `backend/database/seeders/DatabaseSeeder.php` pour que les semences de données de `services`, `projects`, `site_settings` et `team_members` correspondent exactement aux 5 services, 8 réalisations et à la direction générale Boufala Faiza de l'exigence R3.
- Mettre à jour `frontend/src/lib/api.ts` afin que ses structures de secours (`fallbackServices`, `fallbackProjects`) soient alignées avec `OFFICIAL_SERVICES` et `REAL_REFERENCES`.

---

## 6. Synthèse d'Évaluation de Conformité

| Exigence | Élément Spécifié | Présence dans le Code | Statut |
|---|---|---|---|
| **R1** | Logo officiel `logo-fbcom.png` | `Navbar.tsx`, `Footer.tsx`, `/public` | ✅ Conforme |
| **R1** | Palette `#1B3C68`, `#00ACC5`, `#060911` | `globals.css`, Tailwind classes | ✅ Conforme |
| **R2** | Caméra 3D Three.js interactive | `ThreeCameraViewer.tsx` | ✅ Conforme |
| **R2** | Showreel local `/videos/hero.mp4` avec toggle son | `Hero.tsx` | ✅ Conforme |
| **R3** | Slogan « Le plaisir de communiquer » | `Hero.tsx`, `BrandStorySection.tsx`, `Footer.tsx` | ✅ Conforme |
| **R3** | Direction Générale : Boufala Faiza | `TeamSection.tsx`, `/a-propos`, `/equipe` | ✅ Conforme |
| **R3** | Missions, Vision & 4 Valeurs | `BrandStorySection.tsx` | ✅ Conforme |
| **R3** | 5 Services Officiels | `ServicesSection.tsx`, `/services` | ✅ Conforme |
| **R3** | 4 Catégories de Matériel Technique | `EquipmentSection.tsx` | ✅ Conforme |
| **R3** | 8 Références Clients (2022-2025) | `ProjectsSection.tsx`, `/realisations` | ✅ Conforme |
| **R4** | Architecture Frontend / Backend | Dual-mode opérationnel (Standalone & API) | ✅ Conforme |
