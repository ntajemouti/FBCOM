// tests/e2e/tier1_feature.mjs
// Tier 1: Feature Isolation Happy-Path Tests (10 features x >= 5 assertions = >= 50 assertions)
// Opaque-box verification against PROJECT.md and ORIGINAL_REQUEST.md requirements

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');

// Dynamically import Three.js
const threePath = path.resolve(projectRoot, 'frontend', 'node_modules', 'three', 'build', 'three.module.js');
const THREE = await import('file:///' + threePath.replace(/\\/g, '/'));

export async function runTier1() {
  console.log('\n' + '='.repeat(70));
  console.log('TIER 1: FEATURE ISOLATION TEST SUITE (10 FEATURES)');
  console.log('='.repeat(70));

  let passed = 0;
  let failed = 0;
  const featureResults = {};

  function assert(featureId, featureName, condition, message) {
    if (!featureResults[featureId]) {
      featureResults[featureId] = { name: featureName, passed: 0, failed: 0, total: 0 };
    }
    featureResults[featureId].total++;

    if (condition) {
      passed++;
      featureResults[featureId].passed++;
      console.log(`  [PASS] [F${featureId}] ${message}`);
    } else {
      failed++;
      featureResults[featureId].failed++;
      console.error(`  [FAIL] [F${featureId}] ${message}`);
    }
  }

  // -------------------------------------------------------------------------
  // FEATURE 1: Brand Identity & Visual Language (logo, colors)
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 1] Brand Identity & Visual Language ---');
  {
    const fId = 1;
    const fName = 'Brand Identity & Visual Language';

    // 1.1 Official logo asset existence & non-zero file size
    const logoPath = path.resolve(projectRoot, 'frontend', 'public', 'logo-fbcom.png');
    const logoExists = fs.existsSync(logoPath);
    const logoStats = logoExists ? fs.statSync(logoPath) : null;
    assert(fId, fName, logoExists && logoStats.size > 10000, `Official logo logo-fbcom.png exists (${logoStats ? logoStats.size : 0} bytes > 10KB)`);

    // 1.2 Navbar references official logo
    const navbarSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'layout', 'Navbar.tsx'), 'utf8');
    const hasLogoInNav = navbarSource.includes('src="/logo-fbcom.png"') || navbarSource.includes("src='/logo-fbcom.png'");
    assert(fId, fName, hasLogoInNav, 'Navbar.tsx contains reference to /logo-fbcom.png');

    // 1.3 Studio Navy #1B3C68 token defined in globals.css
    const cssSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'app', 'globals.css'), 'utf8');
    const hasNavyToken = /--fbcom-navy:\s*#1B3C68/i.test(cssSource);
    assert(fId, fName, hasNavyToken, 'globals.css defines --fbcom-navy as #1B3C68');

    // 1.4 Vibrant Cyan #00ACC5 token defined in globals.css
    const hasCyanToken = /--fbcom-cyan:\s*#00ACC5/i.test(cssSource);
    assert(fId, fName, hasCyanToken, 'globals.css defines --fbcom-cyan as #00ACC5');

    // 1.5 Obsidian dark canvas #060911 token and body background
    const hasMidnightToken = /--fbcom-midnight:\s*#060911/i.test(cssSource);
    const hasBodyBgDark = /background-color:\s*#060911/i.test(cssSource) || /bg-\[#060911\]/.test(cssSource);
    assert(fId, fName, hasMidnightToken && hasBodyBgDark, 'globals.css defines --fbcom-midnight as #060911 and applies it as dark canvas');

    // 1.6 Brand color contrast calculation (WCAG AA check for Vibrant Cyan on Obsidian Canvas)
    // Relative luminance of #00ACC5: R=0, G=172, B=197 -> sRGB ~ 0.354
    // Relative luminance of #060911: R=6, G=9, B=17 -> sRGB ~ 0.002
    const lumCyan = 0.2126 * Math.pow(0 / 255, 2.2) + 0.7152 * Math.pow(172 / 255, 2.2) + 0.0722 * Math.pow(197 / 255, 2.2);
    const lumDark = 0.2126 * Math.pow(6 / 255, 2.2) + 0.7152 * Math.pow(9 / 255, 2.2) + 0.0722 * Math.pow(17 / 255, 2.2);
    const contrastRatio = (lumCyan + 0.05) / (lumDark + 0.05);
    assert(fId, fName, contrastRatio >= 4.5, `Brand contrast ratio (Cyan #00ACC5 vs Dark #060911) is ${contrastRatio.toFixed(2)}:1 (>= 4.5:1 WCAG AA)`);
  }

  // -------------------------------------------------------------------------
  // FEATURE 2: 3D WebGL Camera Experience (optics, iris, controls)
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 2] 3D WebGL Camera Experience ---');
  {
    const fId = 2;
    const fName = '3D WebGL Camera Experience';
    const viewerSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'camera', 'ThreeCameraViewer.tsx'), 'utf8');

    // 2.1 Three.js module revision
    assert(fId, fName, parseInt(THREE.REVISION, 10) >= 180, `Three.js library is loaded and modern (Revision: ${THREE.REVISION} >= 180)`);

    // 2.2 35mm optical sensor FOV formula
    const hasOpticalFormula = /2\s*\*\s*Math\.atan\(24\s*\/\s*\(2\s*\*\s*focalLength\)\)\s*\*\s*\(180\s*\/\s*Math\.PI\)/.test(viewerSource);
    assert(fId, fName, hasOpticalFormula, 'ThreeCameraViewer.tsx contains exact 35mm sensor FOV optical formula');

    // 2.3 Six-blade iris aperture simulation
    const hasSixBlades = /for\s*\(\s*let\s+i\s*=\s*0;\s*i\s*<\s*6;\s*i\+\+\s*\)/.test(viewerSource);
    assert(fId, fName, hasSixBlades, 'ThreeCameraViewer.tsx builds 6-blade mechanical iris aperture');

    // 2.4 PerspectiveCamera projection matrix finite for default 35mm
    const fov35 = 2 * Math.atan(24 / (2 * 35)) * (180 / Math.PI);
    const cam35 = new THREE.PerspectiveCamera(fov35, 16 / 9, 0.1, 100);
    cam35.updateProjectionMatrix();
    const matrixFinite = cam35.projectionMatrix.elements.every(Number.isFinite);
    assert(fId, fName, matrixFinite && Math.abs(fov35 - 37.85) < 0.1, `35mm optical FOV is ${fov35.toFixed(2)}° and projection matrix is fully finite`);

    // 2.5 Pointer controls & gimbal rotation limits
    const hasRotationClamping = /Math\.max\(-0\.6,\s*Math\.min\(0\.8/.test(viewerSource);
    assert(fId, fName, hasRotationClamping, 'ThreeCameraViewer.tsx clamps vertical rotation between -0.6 and 0.8 rad to prevent gimbal flip');

    // 2.6 Studio lights with official brand colors
    const hasCyanKeyLight = viewerSource.includes('0x00ACC5');
    const hasNavyRimLight = viewerSource.includes('0x1B3C68');
    assert(fId, fName, hasCyanKeyLight && hasNavyRimLight, 'Three.js studio lights incorporate Cyan (0x00ACC5) key light and Navy (0x1B3C68) rim light');
  }

  // -------------------------------------------------------------------------
  // FEATURE 3: Showreel Video Player (hero.mp4, uncropped, audio toggle)
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 3] Showreel Video Player ---');
  {
    const fId = 3;
    const fName = 'Showreel Video Player';

    // 3.1 Local video file hero.mp4 existence and valid size (>10MB)
    const videoPath = path.resolve(projectRoot, 'frontend', 'public', 'videos', 'hero.mp4');
    const videoExists = fs.existsSync(videoPath);
    const videoStats = videoExists ? fs.statSync(videoPath) : null;
    assert(fId, fName, videoExists && videoStats.size > 10 * 1024 * 1024, `hero.mp4 exists in frontend/public/videos/ (${videoStats ? (videoStats.size / (1024 * 1024)).toFixed(2) : 0} MB > 10 MB)`);

    // 3.2 MP4 container header inspection (ftyp box)
    let hasValidFtyp = false;
    if (videoExists) {
      const buffer = Buffer.alloc(16);
      const fd = fs.openSync(videoPath, 'r');
      fs.readSync(fd, buffer, 0, 16, 0);
      fs.closeSync(fd);
      hasValidFtyp = buffer.toString('ascii', 4, 8) === 'ftyp';
    }
    assert(fId, fName, hasValidFtyp, 'hero.mp4 contains valid ISO base media file (ftyp box) header');

    // 3.3 Hero.tsx video tag with object-contain & aspect-video
    const heroSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'Hero.tsx'), 'utf8');
    const hasObjectContain = /<video[\s\S]*?className="[^"]*object-contain[^"]*"/.test(heroSource);
    const hasAspectVideo = /<video[\s\S]*?className="[^"]*aspect-video[^"]*"/.test(heroSource);
    assert(fId, fName, hasObjectContain && hasAspectVideo, 'Hero.tsx video tag has object-contain and aspect-video classes for uncropped framing');

    // 3.4 Hero.tsx strictly avoids object-cover
    const hasNoObjectCover = !heroSource.includes('object-cover');
    assert(fId, fName, hasNoObjectCover, 'Hero.tsx strictly avoids object-cover (preventing cropped presentation)');

    // 3.5 Native audio mute/unmute toggle logic
    const hasToggleSound = /const\s+toggleSound\s*=\s*\(\)\s*=>/.test(heroSource);
    const togglesMuted = /videoRef\.current\.muted\s*=\s*nextMuted/.test(heroSource);
    assert(fId, fName, hasToggleSound && togglesMuted, 'Hero.tsx provides interactive audio toggle controlling videoRef.current.muted');
  }

  // -------------------------------------------------------------------------
  // FEATURE 4: Official Slogan & Leadership (Boufala Faiza)
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 4] Official Slogan & Leadership ---');
  {
    const fId = 4;
    const fName = 'Official Slogan & Leadership';

    // 4.1 Official Slogan in Hero banner
    const heroSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'Hero.tsx'), 'utf8');
    const hasSloganInHero = heroSource.includes('« Le plaisir de communiquer »');
    assert(fId, fName, hasSloganInHero, 'Hero.tsx contains official slogan « Le plaisir de communiquer »');

    // 4.2 Slogan in layout.tsx metadata
    const layoutSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'app', 'layout.tsx'), 'utf8');
    const hasSloganInLayout = layoutSource.includes('Le plaisir de communiquer');
    assert(fId, fName, hasSloganInLayout, 'layout.tsx metadata includes « Le plaisir de communiquer »');

    // 4.3 Leadership Boufala Faiza in TeamSection.tsx
    const teamSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'TeamSection.tsx'), 'utf8');
    const hasBoufalaFaiza = teamSource.includes('Boufala Faiza');
    assert(fId, fName, hasBoufalaFaiza, 'TeamSection.tsx contains official leadership name « Boufala Faiza »');

    // 4.4 Direction Générale executive title
    const hasDirectionGenerale = teamSource.includes('Direction Générale');
    assert(fId, fName, hasDirectionGenerale, 'TeamSection.tsx attributes « Direction Générale » title to Boufala Faiza');

    // 4.5 French locale lang="fr" in RootLayout
    const hasFrenchLang = /<html[^>]*lang="fr"/.test(layoutSource);
    assert(fId, fName, hasFrenchLang, 'layout.tsx sets root html attribute to French (lang="fr")');
  }

  // -------------------------------------------------------------------------
  // FEATURE 5: Missions, Vision & 4 Valeurs
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 5] Missions, Vision & 4 Valeurs ---');
  {
    const fId = 5;
    const fName = 'Missions, Vision & 4 Valeurs';
    const storySource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'BrandStorySection.tsx'), 'utf8');

    // 5.1 Valeur 1: Maîtrise & Rigueur
    const hasVal1 = storySource.includes('Maîtrise & Rigueur') || storySource.includes('Maîtrise & rigueur');
    assert(fId, fName, hasVal1, 'BrandStorySection.tsx includes Valeur 1: « Maîtrise & Rigueur »');

    // 5.2 Valeur 2: Création Utile
    const hasVal2 = storySource.includes('Création Utile') || storySource.includes('Création utile');
    assert(fId, fName, hasVal2, 'BrandStorySection.tsx includes Valeur 2: « Création Utile »');

    // 5.3 Valeur 3: Responsabilité & Éthique
    const hasVal3 = storySource.includes('Responsabilité & Éthique') || storySource.includes('Responsabilité & éthique');
    assert(fId, fName, hasVal3, 'BrandStorySection.tsx includes Valeur 3: « Responsabilité & Éthique »');

    // 5.4 Valeur 4: Engagement Opérationnel
    const hasVal4 = storySource.includes('Engagement Opérationnel') || storySource.includes('Engagement opérationnel');
    assert(fId, fName, hasVal4, 'BrandStorySection.tsx includes Valeur 4: « Engagement Opérationnel »');

    // 5.5 Notre Mission & Notre Vision present
    const hasMission = storySource.includes('Notre Mission');
    const hasVision = storySource.includes('Notre Vision');
    assert(fId, fName, hasMission && hasVision, 'BrandStorySection.tsx defines both « Notre Mission » and « Notre Vision » sections');
  }

  // -------------------------------------------------------------------------
  // FEATURE 6: 5 Official Service Divisions
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 6] 5 Official Service Divisions ---');
  {
    const fId = 6;
    const fName = '5 Official Service Divisions';
    const apiSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'lib', 'api.ts'), 'utf8');
    const servicesSection = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'ServicesSection.tsx'), 'utf8');

    // 6.1 Service 1: Événementiel
    const s1 = apiSource.includes('evenementiel-organisation-manifestations');
    assert(fId, fName, s1, 'Service 1: « Événementiel & Organisation de Manifestations » defined');

    // 6.2 Service 2: Stands & Espaces
    const s2 = apiSource.includes('amenagement-equipement-stands-espaces');
    assert(fId, fName, s2, 'Service 2: « Aménagement & Équipement de Stands et Espaces » defined');

    // 6.3 Service 3: Communication Institutionnelle
    const s3 = apiSource.includes('communication-institutionnelle-digitale');
    assert(fId, fName, s3, 'Service 3: « Communication Institutionnelle & Digitale » defined');

    // 6.4 Service 4: Production Audiovisuelle & 3D
    const s4 = apiSource.includes('production-audiovisuelle-3d-motion-design');
    assert(fId, fName, s4, 'Service 4: « Production Audiovisuelle, 3D & Motion Design » defined');

    // 6.5 Service 5: Design Graphique & Supports
    const s5 = apiSource.includes('design-graphique-supports-solutions');
    assert(fId, fName, s5, 'Service 5: « Design Graphique, Supports & Solutions de Communication » defined');

    // 6.6 ServicesSection.tsx integrates and renders all 5 services
    const hasOfficialServices = servicesSection.includes('OFFICIAL_SERVICES') &&
                                servicesSection.includes('Événementiel & Organisation de Manifestations') &&
                                servicesSection.includes('Aménagement & Équipement de Stands et Espaces') &&
                                servicesSection.includes('Communication Institutionnelle & Digitale') &&
                                servicesSection.includes('Production Audiovisuelle, 3D & Motion Design') &&
                                servicesSection.includes('Design Graphique, Supports & Solutions de Communication');
    assert(fId, fName, hasOfficialServices, 'ServicesSection.tsx contains all 5 official services for client presentation');
  }

  // -------------------------------------------------------------------------
  // FEATURE 7: Technical Equipment Categories
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 7] Technical Equipment Categories ---');
  {
    const fId = 7;
    const fName = 'Technical Equipment Categories';
    const equipSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'EquipmentSection.tsx'), 'utf8');

    // 7.1 Catégorie Audiovisuel
    const hasAudiovisuel = equipSource.includes('audio-video') && equipSource.includes('Production Audiovisuelle');
    assert(fId, fName, hasAudiovisuel, 'Equipment Category 1: « Production Audiovisuelle » (audio-video) present');

    // 7.2 Catégorie Post-Production & IT Design
    const hasITDesign = equipSource.includes('it-design') && equipSource.includes('Post-Production & Design 3D');
    assert(fId, fName, hasITDesign, 'Equipment Category 2: « Post-Production & Design 3D » (it-design) present');

    // 7.3 Catégorie Logiciels
    const hasSoftware = equipSource.includes('software') && equipSource.includes('Logiciels & Licences Officielles');
    assert(fId, fName, hasSoftware, 'Equipment Category 3: « Logiciels & Licences Officielles » (software) present');

    // 7.4 Catégorie Événementiel & Régie
    const hasEventsRegie = equipSource.includes('events-regie') && equipSource.includes('Événementiel, Régie & Connectique');
    assert(fId, fName, hasEventsRegie, 'Equipment Category 4: « Événementiel, Régie & Connectique » (events-regie) present');

    // 7.5 Concrete equipment specifications listed
    const hasConcreteSpecs = equipSource.includes('Canon EOS R50') &&
                             equipSource.includes('Sigma 16mm') &&
                             equipSource.includes('Apple MacBook Pro M2') &&
                             equipSource.includes('Adobe Premiere Pro');
    assert(fId, fName, hasConcreteSpecs, 'Equipment specs list verified production gear (Canon, Sigma, Apple Silicon, Adobe Suite)');
  }

  // -------------------------------------------------------------------------
  // FEATURE 8: 8 Official Client References (2022-2025)
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 8] 8 Official Client References ---');
  {
    const fId = 8;
    const fName = '8 Official Client References (2022-2025)';
    const projSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'ProjectsSection.tsx'), 'utf8');

    // 8.1 Ref 1: XIXe Congrès Mondial de l’Eau (2025)
    assert(fId, fName, projSource.includes('XIXᵉ Congrès Mondial de l’Eau'), 'Ref 1: « XIXᵉ Congrès Mondial de l’Eau — Marrakech 2025 » present');

    // 8.2 Ref 2: GISSR AMANE (2025)
    assert(fId, fName, projSource.includes('GISSR AMANE'), 'Ref 2: « 23ᵉ Campagne Nationale & Plateforme GISSR AMANE » present');

    // 8.3 Ref 3: AJI N’Dakrou - CESE (2024)
    assert(fId, fName, projSource.includes('AJI N’Dakrou') && projSource.includes('CESE'), 'Ref 3: « Émission Officielle “AJI N’Dakrou” & Rencontres CESE » present');

    // 8.4 Ref 4: Ministère de la Justice (2024)
    assert(fId, fName, projSource.includes('Ministère de la Justice'), 'Ref 4: « Capsules Motion Design — Ministère de la Justice » present');

    // 8.5 Ref 5: RAM & ADD (2024-2025)
    assert(fId, fName, projSource.includes('Royal Air Maroc (RAM) & ADD'), 'Ref 5: « Achat d’Espaces Publicitaires — RAM & ADD » present');

    // 8.6 Ref 6: MOROCCO AWARDS 2022
    assert(fId, fName, projSource.includes('Morocco Awards 2022'), 'Ref 6: « Morocco Awards 2022 — Cérémonie du Football » present');

    // 8.7 Ref 7: Festival National du Film (2023)
    assert(fId, fName, projSource.includes('Festival National du Film'), 'Ref 7: « Plateau TV Live Broadcast — Festival National du Film » present');

    // 8.8 Ref 8: LABA Groupe (2022)
    assert(fId, fName, projSource.includes('LABA Groupe'), 'Ref 8: « Visioconférence Internationale — LABA Groupe » present');
  }

  // -------------------------------------------------------------------------
  // FEATURE 9: Automated Build & Code Quality
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 9] Automated Build & Code Quality ---');
  {
    const fId = 9;
    const fName = 'Automated Build & Code Quality';

    // 9.1 Package.json build script has --webpack flag
    const pkgSource = JSON.parse(fs.readFileSync(path.resolve(projectRoot, 'frontend', 'package.json'), 'utf8'));
    const hasWebpackBuild = pkgSource.scripts && pkgSource.scripts.build && pkgSource.scripts.build.includes('--webpack');
    assert(fId, fName, hasWebpackBuild, 'package.json build script includes explicit --webpack flag');

    // 9.2 Build artifact .next/BUILD_ID exists
    const buildIdPath = path.resolve(projectRoot, 'frontend', '.next', 'BUILD_ID');
    const hasBuildId = fs.existsSync(buildIdPath) && fs.readFileSync(buildIdPath, 'utf8').trim().length > 0;
    assert(fId, fName, hasBuildId, '.next/BUILD_ID exists and confirms successful Webpack compilation');

    // 9.3 Prerender manifest includes key routes
    const prerenderPath = path.resolve(projectRoot, 'frontend', '.next', 'prerender-manifest.json');
    let routesPrerendered = false;
    if (fs.existsSync(prerenderPath)) {
      const manifest = JSON.parse(fs.readFileSync(prerenderPath, 'utf8'));
      routesPrerendered = Boolean(
        manifest.routes['/services'] &&
        manifest.routes['/realisations'] &&
        manifest.routes['/equipe'] &&
        manifest.routes['/contact']
      );
    }
    assert(fId, fName, routesPrerendered, 'prerender-manifest.json validates static generation of all key routes');

    // 9.4 Offline font safety in globals.css
    const cssSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'app', 'globals.css'), 'utf8');
    const hasFontFallback = cssSource.includes('sans-serif') && cssSource.includes('monospace');
    assert(fId, fName, hasFontFallback, 'globals.css provides robust system font stack fallbacks (-apple-system, sans-serif, monospace)');

    // 9.5 Root page component imports all critical sections without crash
    const homePageSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'app', 'page.tsx'), 'utf8');
    const importsAllSections = homePageSource.includes('Hero') &&
                               homePageSource.includes('ThreeCameraViewer') &&
                               homePageSource.includes('BrandStorySection') &&
                               homePageSource.includes('ServicesSection') &&
                               homePageSource.includes('EquipmentSection') &&
                               homePageSource.includes('ProjectsSection') &&
                               homePageSource.includes('TeamSection');
    assert(fId, fName, importsAllSections, 'page.tsx composes all sections into integrated single-page showcase');
  }

  // -------------------------------------------------------------------------
  // FEATURE 10: Backend Seeder & API Resilience
  // -------------------------------------------------------------------------
  console.log('\n--- [FEATURE 10] Backend Seeder & API Resilience ---');
  {
    const fId = 10;
    const fName = 'Backend Seeder & API Resilience';

    // 10.1 DatabaseSeeder.php truncate statements for idempotency
    const seederSource = fs.readFileSync(path.resolve(projectRoot, 'backend', 'database', 'seeders', 'DatabaseSeeder.php'), 'utf8');
    const hasTruncates = seederSource.includes('Service::truncate()') &&
                         seederSource.includes('Project::truncate()') &&
                         seederSource.includes('Partner::truncate()');
    assert(fId, fName, hasTruncates, 'DatabaseSeeder.php enforces idempotent truncate before seeding');

    // 10.2 SQLite database exists and is readable
    const sqlitePath = path.resolve(projectRoot, 'backend', 'database', 'database.sqlite');
    assert(fId, fName, fs.existsSync(sqlitePath), `database.sqlite exists at ${sqlitePath}`);

    // 10.3 Direct SQLite query: exactly 5 services
    let dbServicesCount = 0;
    let dbProjectsCount = 0;
    try {
      const db = new DatabaseSync(sqlitePath);
      const svcRow = db.prepare('SELECT COUNT(*) as count FROM services').get();
      dbServicesCount = svcRow.count;
      const prjRow = db.prepare('SELECT COUNT(*) as count FROM projects').get();
      dbProjectsCount = prjRow.count;
      db.close();
    } catch (err) {
      console.error('Error querying SQLite:', err.message);
    }
    assert(fId, fName, dbServicesCount === 5, `SQLite services table contains exactly 5 rows (found: ${dbServicesCount})`);

    // 10.4 Direct SQLite query: exactly 8 projects
    assert(fId, fName, dbProjectsCount === 8, `SQLite projects table contains exactly 8 rows (found: ${dbProjectsCount})`);

    // 10.5 Frontend fallback resilience in api.ts
    const apiSource = fs.readFileSync(path.resolve(projectRoot, 'frontend', 'src', 'lib', 'api.ts'), 'utf8');
    const hasFallbackStore = apiSource.includes('fallbackServices') &&
                            apiSource.includes('fallbackProjects') &&
                            apiSource.includes('fallbackPartners') &&
                            apiSource.includes('fallbackSettings');
    assert(fId, fName, hasFallbackStore, 'api.ts includes complete fallback datasets for zero-downtime offline resilience');
  }

  // -------------------------------------------------------------------------
  // SUMMARY
  // -------------------------------------------------------------------------
  console.log('\n' + '-'.repeat(70));
  console.log(`TIER 1 RESULTS: ${passed} passed, ${failed} failed (Total: ${passed + failed})`);
  console.log('-'.repeat(70));

  return { passed, failed, total: passed + failed, featureResults };
}

// Direct execution support
if (process.argv[1] && process.argv[1].endsWith('tier1_feature.mjs')) {
  runTier1().then(results => {
    process.exit(results.failed === 0 ? 0 : 1);
  });
}
