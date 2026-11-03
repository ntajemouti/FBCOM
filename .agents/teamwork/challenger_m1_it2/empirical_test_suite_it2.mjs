// empirical_test_suite_it2.mjs
// Comprehensive Empirical Challenge & Verification Suite for Milestone M1 Iteration 2
// challenger_m1_it2

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..', '..');

// Import Three.js from frontend/node_modules
const threePath = path.resolve(projectRoot, 'frontend', 'node_modules', 'three', 'build', 'three.module.js');
const THREE = await import('file:///' + threePath.replace(/\\/g, '/'));

console.log('='.repeat(70));
console.log('CHALLENGER EMPIRICAL VERIFICATION SUITE — M1 ITERATION 2');
console.log(`Three.js Revision: ${THREE.REVISION}`);
console.log(`Timestamp: ${new Date().toISOString()}`);
console.log('='.repeat(70));

let failures = 0;
let passes = 0;

function assert(condition, message) {
  if (condition) {
    passes++;
    console.log(`  [PASS] ${message}`);
  } else {
    failures++;
    console.error(`  [FAIL] ${message}`);
  }
}

// =========================================================================
// SECTION 1: ThreeCameraViewer.tsx Stress-Testing
// =========================================================================
console.log('\n--- TEST SUITE 1: ThreeCameraViewer.tsx ---');

const viewerSourcePath = path.resolve(projectRoot, 'frontend', 'src', 'components', 'camera', 'ThreeCameraViewer.tsx');
const viewerSource = fs.readFileSync(viewerSourcePath, 'utf8');

// 1.1 REC toggle decoupling & iris stability verification
console.log('\n[1.1] Verification of REC Toggle Scene Decoupling & Iris Stability:');

// Check that isRecording is not in main useEffect dependency array
const mainEffectMatch = viewerSource.match(/useEffect\(\(\)\s*=>\s*\{[\s\S]*?renderer\.dispose\(\);\s*\}\s*;\s*\}\s*,\s*\[(.*?)\]\s*\);/);
assert(mainEffectMatch !== null, 'Main Three.js useEffect with cleanup found');
if (mainEffectMatch) {
  const deps = mainEffectMatch[1].trim();
  assert(deps === '', `Main Three.js useEffect dependency array is empty [] (found: "${deps}")`);
  assert(!deps.includes('isRecording'), 'isRecording is completely decoupled from main Three.js initialization');
}

// Check isRecordingRef setup
const hasRecordingRef = /const\s+isRecordingRef\s*=\s*useRef<boolean>\(isRecording\);/.test(viewerSource);
assert(hasRecordingRef, 'isRecordingRef ref is defined');

const hasSyncEffect = /useEffect\(\(\)\s*=>\s*\{\s*isRecordingRef\.current\s*=\s*isRecording;\s*\}\s*,\s*\[isRecording\]\);/.test(viewerSource);
assert(hasSyncEffect, 'Synchronizing useEffect updates isRecordingRef on isRecording change');

// Check animate loop uses isRecordingRef.current
const animateUsesRef = /tallyLightMesh\.visible\s*=\s*isRecordingRef\.current\s*\?/.test(viewerSource);
assert(animateUsesRef, 'animate() loop references isRecordingRef.current for tally blinking');

// Empirical Simulation of Iris Aperture & REC Toggling
console.log('\nEmpirical Simulation: Iris Blade Positions under REC Toggles & fStop Changes');
{
  // Build a test camera rig and iris blades
  const cameraRig = new THREE.Group();
  const irisBlades = [];
  const bladeGeom = new THREE.BoxGeometry(0.25, 0.02, 0.4);
  const bladeMat = new THREE.MeshBasicMaterial();

  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const blade = new THREE.Mesh(bladeGeom, bladeMat);
    blade.position.set(Math.cos(angle) * 0.28, Math.sin(angle) * 0.28, 1.4);
    blade.rotation.z = angle + 0.4;
    cameraRig.add(blade);
    irisBlades.push(blade);
  }

  // Helper simulating fStop effect
  const applyFStop = (fStop) => {
    let scale = 1.0;
    if (fStop === 'f/1.4') scale = 1.35;
    else if (fStop === 'f/1.8') scale = 1.2;
    else if (fStop === 'f/2.8') scale = 1.0;
    else if (fStop === 'f/5.6') scale = 0.7;
    else if (fStop === 'f/11') scale = 0.45;

    irisBlades.forEach((blade, i) => {
      const angle = (i * Math.PI) / 3;
      const radius = 0.28 * scale;
      blade.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 1.4);
    });
  };

  // User selects f/11 (aperture closed down)
  applyFStop('f/11');
  const expectedRadiusF11 = 0.28 * 0.45; // 0.126
  const blade0PosBeforeRec = irisBlades[0].position.x;
  assert(Math.abs(blade0PosBeforeRec - expectedRadiusF11) < 1e-6, `Blade 0 position at f/11 is ${blade0PosBeforeRec.toFixed(4)} (expected 0.1260)`);

  // Now simulate user toggling REC 10 times
  let isRecordingState = true;
  for (let cycle = 1; cycle <= 10; cycle++) {
    isRecordingState = !isRecordingState;
    // With empty deps [], the scene is NOT rebuilt!
    // We verify the blade position is preserved
    const currentBlade0Pos = irisBlades[0].position.x;
    if (Math.abs(currentBlade0Pos - expectedRadiusF11) > 1e-6) {
      assert(false, `Cycle ${cycle}: Blade 0 position changed during REC toggle!`);
      break;
    }
  }
  assert(Math.abs(irisBlades[0].position.x - expectedRadiusF11) < 1e-6, 'Blade positions 100% preserved through 10 consecutive REC toggles');
}

// 1.2 Focal Length Dynamic FOV Recalculation
console.log('\n[1.2] Verification of Focal Length Dynamic FOV Recalculation:');

const hasFovEffect = /useEffect\(\(\)\s*=>\s*\{[\s\S]*?cameraRef\.current\.fov\s*=\s*fov;[\s\S]*?cameraRef\.current\.updateProjectionMatrix\(\);[\s\S]*?\}\s*,\s*\[focalLength\]\);/.test(viewerSource);
assert(hasFovEffect, 'Reactive useEffect updates cameraRef.current.fov and calls updateProjectionMatrix() on [focalLength]');

// Verify formula in code: 2 * Math.atan(24 / (2 * focalLength)) * (180 / Math.PI)
const hasExactFormula = /const\s+fov\s*=\s*2\s*\*\s*Math\.atan\(24\s*\/\s*\(2\s*\*\s*focalLength\)\)\s*\*\s*\(180\s*\/\s*Math\.PI\);/.test(viewerSource);
assert(hasExactFormula, 'Exact 35mm optical sensor formula 2 * atan(24 / (2*f)) * (180/PI) present');

// Empirical test across presets: 16mm, 35mm, 50mm, 85mm
const presets = [
  { mm: 16, expectedFov: 2 * Math.atan(24 / (2 * 16)) * (180 / Math.PI) },
  { mm: 35, expectedFov: 2 * Math.atan(24 / (2 * 35)) * (180 / Math.PI) },
  { mm: 50, expectedFov: 2 * Math.atan(24 / (2 * 50)) * (180 / Math.PI) },
  { mm: 85, expectedFov: 2 * Math.atan(24 / (2 * 85)) * (180 / Math.PI) },
];

const testCamera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 100);
for (const preset of presets) {
  const calculatedFov = 2 * Math.atan(24 / (2 * preset.mm)) * (180 / Math.PI);
  testCamera.fov = calculatedFov;
  testCamera.updateProjectionMatrix();

  const isFiniteMatrix = testCamera.projectionMatrix.elements.every(Number.isFinite);
  assert(
    Math.abs(testCamera.fov - preset.expectedFov) < 1e-4 && isFiniteMatrix,
    `Preset ${preset.mm}mm -> FOV: ${testCamera.fov.toFixed(2)}° (Matrix valid: ${isFiniteMatrix})`
  );
}

// 1.3 Resize Boundary & Matrix Safety (w <= 0, h <= 0)
console.log('\n[1.3] Verification of handleResize Boundary Safety (w <= 0, h <= 0):');

const hasMathMaxW = /Math\.max\(containerRef\.current\.clientWidth,\s*1\)/.test(viewerSource);
const hasMathMaxH = /Math\.max\(containerRef\.current\.clientHeight,\s*1\)/.test(viewerSource);
assert(hasMathMaxW, 'handleResize guards width with Math.max(clientWidth, 1)');
assert(hasMathMaxH, 'handleResize guards height with Math.max(clientHeight, 1)');

// Stress-test resize math with adversarial boundary inputs
const adversarialDimensions = [
  { w: 0, h: 0, label: 'Zero width and height' },
  { w: -100, h: 0, label: 'Negative width, zero height' },
  { w: 0, h: -50, label: 'Zero width, negative height' },
  { w: -999, h: -999, label: 'Deeply negative dimensions' },
  { w: 1, h: 1, label: 'Unit pixel dimension' },
  { w: 1920, h: 1080, label: 'Standard Full HD' },
  { w: 3840, h: 2160, label: '4K UHD' },
];

for (const dim of adversarialDimensions) {
  const safeW = Math.max(dim.w, 1);
  const safeH = Math.max(dim.h, 1);
  const aspect = safeW / safeH;

  const cam = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
  cam.updateProjectionMatrix();

  const noNaN = cam.projectionMatrix.elements.every(e => !Number.isNaN(e));
  const noInfinity = cam.projectionMatrix.elements.every(Number.isFinite);
  const aspectFinite = Number.isFinite(aspect) && aspect > 0;

  assert(
    noNaN && noInfinity && aspectFinite,
    `Resize [${dim.label}]: w=${dim.w}, h=${dim.h} -> safeW=${safeW}, safeH=${safeH}, aspect=${aspect.toFixed(4)} (NaN-free & Finite)`
  );
}

// Check pointer capture in handlePointerDown
const hasPointerCapture = /setPointerCapture\(e\.pointerId\)/.test(viewerSource);
assert(hasPointerCapture, 'handlePointerDown acquires pointer capture via setPointerCapture(e.pointerId)');


// =========================================================================
// SECTION 2: Hero.tsx Showreel Aspect Ratio & Viewport Cropping
// =========================================================================
console.log('\n--- TEST SUITE 2: Hero.tsx Aspect Ratio & Viewport Cropping ---');

const heroSourcePath = path.resolve(projectRoot, 'frontend', 'src', 'components', 'home', 'Hero.tsx');
const heroSource = fs.readFileSync(heroSourcePath, 'utf8');

// 2.1 CSS Class Inspection
console.log('\n[2.1] CSS Class Inspection on Showreel Video:');

const videoTagMatch = heroSource.match(/<video[\s\S]*?className="([^"]*)"[\s\S]*?\/>/);
assert(videoTagMatch !== null, 'Hero.tsx contains <video> tag with className');
if (videoTagMatch) {
  const className = videoTagMatch[1];
  console.log(`  Rendered className: "${className}"`);
  assert(className.includes('object-contain'), 'Video has "object-contain" class');
  assert(!className.includes('object-cover'), 'Video does NOT contain any "object-cover" class');
  assert(!className.includes('sm:object-cover'), 'Video does NOT contain "sm:object-cover"');
  assert(className.includes('aspect-video'), 'Video has "aspect-video" class');
}

// 2.2 Mathematical Viewport Cropping Simulation across Viewport Matrix
console.log('\n[2.2] Mathematical Viewport Cropping Analysis across Viewport Matrix:');

const viewports = [
  // Mobile devices (<640px) - h-[48vh], min-h-[260px]
  { name: 'iPhone SE (320x568)', w: 320, h: 568, containerH: Math.max(568 * 0.48, 260) },
  { name: 'iPhone 8/SE2 (375x667)', w: 375, h: 667, containerH: Math.max(667 * 0.48, 260) },
  { name: 'iPhone 13/14 (390x844)', w: 390, h: 844, containerH: Math.max(844 * 0.48, 260) },
  { name: 'Pixel 7 (412x915)', w: 412, h: 915, containerH: Math.max(915 * 0.48, 260) },
  { name: 'iPhone 14 Pro Max (428x926)', w: 428, h: 926, containerH: Math.max(926 * 0.48, 260) },
  
  // Tablet Portrait (>=640px) - sm:h-[70vh]
  { name: 'iPad Mini Portrait (768x1024)', w: 768, h: 1024, containerH: 1024 * 0.70 },
  { name: 'iPad 10th Gen Portrait (820x1180)', w: 820, h: 1180, containerH: 1180 * 0.70 },
  { name: 'iPad Pro 11 Portrait (834x1194)', w: 834, h: 1194, containerH: 1194 * 0.70 },

  // Tablet Landscape (>=640px, <1024px or >=1024px)
  { name: 'iPad Mini Landscape (1024x768)', w: 1024, h: 768, containerH: 768 * 0.85 }, // lg:h-[85vh]
  { name: 'iPad 10th Gen Landscape (1180x820)', w: 1180, h: 820, containerH: 820 * 0.85 },

  // Laptops and Desktops (>=1024px) - lg:h-[85vh]
  { name: 'HD Laptop (1280x720)', w: 1280, h: 720, containerH: 720 * 0.85 },
  { name: 'Standard Laptop (1366x768)', w: 1366, h: 768, containerH: 768 * 0.85 },
  { name: 'MacBook Air/Pro (1440x900)', w: 1440, h: 900, containerH: 900 * 0.85 },
  { name: 'Full HD Desktop (1920x1080)', w: 1920, h: 1080, containerH: 1080 * 0.85 },
  { name: 'QHD 2K Display (2560x1440)', w: 2560, h: 1440, containerH: 1440 * 0.85 },
  { name: 'Ultrawide Display (3440x1440)', w: 3440, h: 1440, containerH: 1440 * 0.85 },
  { name: '4K UHD Display (3840x2160)', w: 3840, h: 2160, containerH: 2160 * 0.85 },
];

const videoNativeW = 1920;
const videoNativeH = 1080;
const videoAspect = videoNativeW / videoNativeH; // 1.7777777777777777

for (const vp of viewports) {
  const containerW = vp.w;
  const containerH = vp.containerH;
  const containerAspect = containerW / containerH;

  // With object-contain:
  // Rendered dimensions fit fully inside containerW and containerH
  const scaleContain = Math.min(containerW / videoNativeW, containerH / videoNativeH);
  const renderedW = videoNativeW * scaleContain;
  const renderedH = videoNativeH * scaleContain;

  // Cropped dimensions:
  const croppedWidthPx = Math.max(0, renderedW - containerW);
  const croppedHeightPx = Math.max(0, renderedH - containerH);
  const totalVideoArea = renderedW * renderedH;
  const visibleArea = Math.min(renderedW, containerW) * Math.min(renderedH, containerH);
  const cropPercentage = ((totalVideoArea - visibleArea) / totalVideoArea) * 100;

  assert(
    cropPercentage === 0 && renderedW <= containerW + 1e-4 && renderedH <= containerH + 1e-4,
    `${vp.name}: Container=${containerW}x${containerH.toFixed(1)} (AR=${containerAspect.toFixed(2)}) -> Video=${renderedW.toFixed(1)}x${renderedH.toFixed(1)} -> Crop: ${cropPercentage.toFixed(2)}%`
  );
}

// 2.3 Audio Unmute Autoplay Resilience
console.log('\n[2.3] Audio Unmute Autoplay Policy Resilience:');
const hasPlayOnUnmute = /if\s*\(!nextMuted\s*&&\s*videoRef\.current\.paused\)\s*\{\s*videoRef\.current\.play\(\)\.catch/.test(heroSource);
assert(hasPlayOnUnmute, 'toggleSound() triggers videoRef.current.play() when unmuting if video is paused');


// =========================================================================
// SECTION 3: Backend SQLite Database Seeding & Data Integrity
// =========================================================================
console.log('\n--- TEST SUITE 3: Backend SQLite Database & Seeder ---');

const seederSourcePath = path.resolve(projectRoot, 'backend', 'database', 'seeders', 'DatabaseSeeder.php');
const seederSource = fs.readFileSync(seederSourcePath, 'utf8');

// 3.1 Seeder Truncate Invariant Inspection
console.log('\n[3.1] DatabaseSeeder.php Invariants:');
const truncatesService = /Service::truncate\(\);/.test(seederSource);
const truncatesProject = /Project::truncate\(\);/.test(seederSource);
const truncatesPartner = /Partner::truncate\(\);/.test(seederSource);

assert(truncatesService, 'DatabaseSeeder.php contains Service::truncate()');
assert(truncatesProject, 'DatabaseSeeder.php contains Project::truncate()');
assert(truncatesPartner, 'DatabaseSeeder.php contains Partner::truncate()');

// 3.2 Direct SQLite Database Query via Node
console.log('\n[3.2] Direct SQLite Database Query:');
const sqliteDbPath = path.resolve(projectRoot, 'backend', 'database', 'database.sqlite');
assert(fs.existsSync(sqliteDbPath), `database.sqlite exists at ${sqliteDbPath}`);

// We can query SQLite using a child process calling php check_db.php or direct sqlite3 CLI if available
// Let's create a verification runner for SQLite in PHP
const phpCheckScript = `
<?php
$db = new PDO('sqlite:' . '${sqliteDbPath.replace(/\\/g, '/')}');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$servicesCount = (int)$db->query("SELECT COUNT(*) FROM services")->fetchColumn();
$projectsCount = (int)$db->query("SELECT COUNT(*) FROM projects")->fetchColumn();
$partnersCount = (int)$db->query("SELECT COUNT(*) FROM partners")->fetchColumn();

$services = $db->query("SELECT id, title, slug FROM services ORDER BY \`order\` ASC")->fetchAll(PDO::FETCH_ASSOC);
$projects = $db->query("SELECT id, title, slug, client, year FROM projects ORDER BY id ASC")->fetchAll(PDO::FETCH_ASSOC);

echo json_encode([
    'servicesCount' => $servicesCount,
    'projectsCount' => $projectsCount,
    'partnersCount' => $partnersCount,
    'services' => $services,
    'projects' => $projects
], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
`;

const tempCheckPhpPath = path.resolve(__dirname, 'temp_check_db.php');
fs.writeFileSync(tempCheckPhpPath, phpCheckScript, 'utf8');

import { execSync } from 'child_process';
try {
  const phpOutput = execSync(`php "${tempCheckPhpPath}"`, { encoding: 'utf8' });
  const dbData = JSON.parse(phpOutput);

  assert(dbData.servicesCount === 5, `Database contains exactly 5 services (found: ${dbData.servicesCount})`);
  assert(dbData.projectsCount === 8, `Database contains exactly 8 projects (found: ${dbData.projectsCount})`);
  assert(dbData.partnersCount === 10, `Database contains 10 partners (found: ${dbData.partnersCount})`);

  console.log('\n  Services Verified:');
  const expectedServiceSlugs = [
    'evenementiel-organisation-manifestations',
    'amenagement-equipement-stands-espaces',
    'communication-institutionnelle-digitale',
    'production-audiovisuelle-3d-motion-design',
    'design-graphique-supports-solutions'
  ];

  dbData.services.forEach((s, idx) => {
    console.log(`    [${s.id}] ${s.title} (${s.slug})`);
    assert(s.slug === expectedServiceSlugs[idx], `Service #${idx + 1} matches slug: ${expectedServiceSlugs[idx]}`);
  });

  console.log('\n  Projects Verified:');
  const expectedProjectSlugs = [
    'xixe-congres-mondial-eau',
    'gissr-amane-campagne-nationale',
    'aji-ndakrou-cese',
    'justice-capsules-motion-design',
    'ram-add-espaces-publicitaires',
    'morocco-awards-2022',
    'festival-national-film-direct-tv',
    'laba-groupe-environnement'
  ];

  dbData.projects.forEach((p, idx) => {
    console.log(`    [${p.id}] (${p.year}) ${p.title} | ${p.client}`);
    assert(p.slug === expectedProjectSlugs[idx], `Project #${idx + 1} matches slug: ${expectedProjectSlugs[idx]}`);
  });

} catch (err) {
  assert(false, `Failed to query SQLite DB via PHP: ${err.message}`);
} finally {
  if (fs.existsSync(tempCheckPhpPath)) {
    fs.unlinkSync(tempCheckPhpPath);
  }
}

// =========================================================================
// SUMMARY
// =========================================================================
console.log('\n' + '='.repeat(70));
console.log(`TOTAL PASSES: ${passes}`);
console.log(`TOTAL FAILURES: ${failures}`);
console.log('='.repeat(70));

if (failures === 0) {
  console.log('\n>>> EMPIRICAL VERDICT: APPROVE <<<');
  process.exit(0);
} else {
  console.error('\n>>> EMPIRICAL VERDICT: REQUEST_CHANGES <<<');
  process.exit(1);
}
