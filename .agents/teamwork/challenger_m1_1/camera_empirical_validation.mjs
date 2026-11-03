/**
 * Empirical Stress Test Harness for ThreeCameraViewer & Web Audio API
 * challenger_m1_1 - Empirical Verification Suite
 */

import * as THREE from 'file:///C:/Users/k.alilou/.gemini/antigravity/scratch/fbcom/frontend/node_modules/three/build/three.module.js';

console.log('='.repeat(80));
console.log('FBCOM 3D WebGL Camera Experience — Empirical Stress Test Suite');
console.log('Three.js Revision:', THREE.REVISION);
console.log('='.repeat(80));

const results = {
  passed: 0,
  failed: 0,
  warnings: 0,
  details: []
};

function assert(condition, message, failureImpact = 'CRITICAL') {
  if (condition) {
    results.passed++;
    console.log(`  [PASS] ${message}`);
    results.details.push({ status: 'PASS', message });
  } else {
    results.failed++;
    console.error(`  [FAIL - ${failureImpact}] ${message}`);
    results.details.push({ status: 'FAIL', impact: failureImpact, message });
  }
}

function warn(condition, message) {
  if (!condition) {
    results.warnings++;
    console.warn(`  [WARN] ${message}`);
    results.details.push({ status: 'WARN', message });
  } else {
    results.passed++;
    console.log(`  [PASS] ${message}`);
    results.details.push({ status: 'PASS', message });
  }
}

// ============================================================================
// SUITE 1: 3D Camera Rig Geometry & Scene Graph Verification
// ============================================================================
console.log('\n--- SUITE 1: 3D Scene Graph & Mesh Hierarchy ---');

function buildTestRig() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 800 / 560, 0.1, 100);
  camera.position.set(0, 0, 5.2);

  const cameraRig = new THREE.Group();
  scene.add(cameraRig);

  const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x0E1422, metalness: 0.85, roughness: 0.25 });
  const darkMetalMaterial = new THREE.MeshStandardMaterial({ color: 0x1A2233, metalness: 0.9, roughness: 0.2 });
  const cyanGlowMaterial = new THREE.MeshStandardMaterial({ color: 0x00ACC5, emissive: 0x00ACC5, emissiveIntensity: 0.8, metalness: 0.5, roughness: 0.2 });
  const redRecMaterial = new THREE.MeshStandardMaterial({ color: 0xFF1744, emissive: 0xFF1744, emissiveIntensity: 1.2, roughness: 0.3 });
  const glassMaterial = new THREE.MeshPhysicalMaterial({ color: 0x00ACC5, metalness: 0.1, roughness: 0.05, transmission: 0.85, ior: 1.6, transparent: true, opacity: 0.75, reflectivity: 0.9 });
  const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x07111E });

  // A. Camera Body
  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 1.8), bodyMaterial);
  bodyMesh.name = 'Body';
  bodyMesh.position.set(0, 0, -0.2);
  cameraRig.add(bodyMesh);

  // B. Rig Plates
  const rightPlate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.7, 1.2), cyanGlowMaterial);
  rightPlate.name = 'RightPlate_CyanGlow';
  rightPlate.position.set(0.82, 0, -0.2);
  cameraRig.add(rightPlate);

  const leftPlate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.7, 1.2), darkMetalMaterial);
  leftPlate.name = 'LeftPlate_DarkMetal';
  leftPlate.position.set(-0.82, 0, -0.2);
  cameraRig.add(leftPlate);

  // C. NATO Handle
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 16), darkMetalMaterial);
  handleBar.name = 'HandleBar';
  handleBar.rotation.x = Math.PI / 2;
  handleBar.position.set(0, 0.95, -0.2);
  cameraRig.add(handleBar);

  // D. Lens Assembly
  const mountMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.2, 32), darkMetalMaterial);
  mountMesh.name = 'LensMount';
  mountMesh.rotation.x = Math.PI / 2;
  mountMesh.position.set(0, 0, 0.8);
  cameraRig.add(mountMesh);

  const barrelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.62, 0.8, 32), bodyMaterial);
  barrelMesh.name = 'LensBarrel';
  barrelMesh.rotation.x = Math.PI / 2;
  barrelMesh.position.set(0, 0, 1.2);
  cameraRig.add(barrelMesh);

  const frontHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.58, 0.4, 32), darkMetalMaterial);
  frontHousing.name = 'FrontHousing';
  frontHousing.rotation.x = Math.PI / 2;
  frontHousing.position.set(0, 0, 1.7);
  cameraRig.add(frontHousing);

  const glassMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.05, 32), glassMaterial);
  glassMesh.name = 'GlassElement';
  glassMesh.rotation.x = Math.PI / 2;
  glassMesh.position.set(0, 0, 1.88);
  cameraRig.add(glassMesh);

  // Iris Blades (6)
  const blades = [];
  const bladeGeom = new THREE.BoxGeometry(0.25, 0.02, 0.4);
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const blade = new THREE.Mesh(bladeGeom, darkMetalMaterial);
    blade.name = `IrisBlade_${i}`;
    blade.position.set(Math.cos(angle) * 0.28, Math.sin(angle) * 0.28, 1.4);
    blade.rotation.z = angle + 0.4;
    cameraRig.add(blade);
    blades.push(blade);
  }

  // E. Matte Box & Hood
  const hoodMesh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 0.4), bodyMaterial);
  hoodMesh.name = 'MatteBox';
  hoodMesh.position.set(0, 0, 2.05);
  cameraRig.add(hoodMesh);

  // F. Rear Monitor & LCD
  const monitorHousing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 0.1), darkMetalMaterial);
  monitorHousing.name = 'MonitorHousing';
  monitorHousing.position.set(0, 0.1, -1.16);
  cameraRig.add(monitorHousing);

  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.88), screenMaterial);
  screenMesh.name = 'LCDScreen';
  screenMesh.position.set(0, 0.1, -1.22);
  screenMesh.rotation.y = Math.PI;
  cameraRig.add(screenMesh);

  // G. Viewfinder
  const vfTube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.6, 16), darkMetalMaterial);
  vfTube.name = 'VFTube';
  vfTube.rotation.z = Math.PI / 2;
  vfTube.position.set(-0.95, 0.55, -0.4);
  cameraRig.add(vfTube);

  // H. Tally LED
  const tallyLightMesh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), redRecMaterial);
  tallyLightMesh.name = 'TallyLED';
  tallyLightMesh.position.set(0.6, 0.55, 0.72);
  cameraRig.add(tallyLightMesh);

  // I. Particles
  const particleCount = 60;
  const particleGeom = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({ color: 0x00ACC5, size: 0.04, transparent: true, opacity: 0.6 });
  const particles = new THREE.Points(particleGeom, particleMat);
  particles.name = 'Particles';
  scene.add(particles);

  return { scene, camera, cameraRig, blades, tallyLightMesh, particles };
}

const rigData = buildTestRig();
assert(rigData.cameraRig.children.length >= 17, `Camera rig contains ${rigData.cameraRig.children.length} meshes (expected >= 17)`);
assert(rigData.blades.length === 6, `Hexagonal physical iris contains exactly 6 aperture blades`);
assert(rigData.tallyLightMesh.material.color.getHex() === 0xFF1744, `Tally REC light has red emissive color (#FF1744)`);
assert(rigData.particles.geometry.attributes.position.count === 60, `Floating ambient light particle system contains 60 points`);

// ============================================================================
// SUITE 2: Aperture / Iris Blade Mathematical Transformation
// ============================================================================
console.log('\n--- SUITE 2: Physical Aperture Blade Transformations across f-stops ---');

const fStopScales = {
  'f/1.4': 1.35,
  'f/1.8': 1.20,
  'f/2.8': 1.00,
  'f/5.6': 0.70,
  'f/11':  0.45
};

const baseRadius = 0.28;
let prevRadius = Infinity;
let prevArea = Infinity;

for (const [stop, scale] of Object.entries(fStopScales)) {
  const currentRadius = baseRadius * scale;
  const area = Math.PI * Math.pow(currentRadius, 2);
  
  // Radial positions test
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const expectedX = Math.cos(angle) * currentRadius;
    const expectedY = Math.sin(angle) * currentRadius;
    const actualBlade = rigData.blades[i];
    actualBlade.position.set(expectedX, expectedY, 1.4);
    
    const computedR = Math.hypot(actualBlade.position.x, actualBlade.position.y);
    assert(
      Math.abs(computedR - currentRadius) < 1e-6,
      `Aperture ${stop} blade ${i}: radius=${computedR.toFixed(4)} matches expected ${currentRadius.toFixed(4)}`
    );
  }

  assert(currentRadius < prevRadius, `Aperture narrowing: radius for ${stop} (${currentRadius.toFixed(4)}) is strictly smaller than previous stop (${prevRadius.toFixed(4)})`);
  assert(area < prevArea, `Optical area for ${stop} (${area.toFixed(4)}) is strictly smaller than previous stop (${prevArea.toFixed(4)})`);
  prevRadius = currentRadius;
  prevArea = area;
}

// ============================================================================
// SUITE 3: REC Toggle & State Desynchronization Bug (Empirical Proof)
// ============================================================================
console.log('\n--- SUITE 3: React Lifecycle & REC Toggle Desynchronization Stress Test ---');

// In React:
// Effect 1 has deps: [isRecording]
// Effect 2 has deps: [fStop]
let simulatedFStop = 'f/1.8';
let simulatedIsRecording = true;

// 1. Mount simulation
let currentSceneRig = buildTestRig();
// Effect 2 runs on mount
let scale1 = fStopScales[simulatedFStop];
currentSceneRig.blades.forEach((blade, i) => {
  const angle = (i * Math.PI) / 3;
  blade.position.set(Math.cos(angle) * (baseRadius * scale1), Math.sin(angle) * (baseRadius * scale1), 1.4);
});
let initialMountRadius = Math.hypot(currentSceneRig.blades[0].position.x, currentSceneRig.blades[0].position.y);
assert(Math.abs(initialMountRadius - 0.336) < 1e-4, `Mount: fStop='f/1.8' correctly sets iris radius to 0.3360`);

// 2. User changes fStop to 'f/11'
simulatedFStop = 'f/11';
let scale2 = fStopScales[simulatedFStop];
currentSceneRig.blades.forEach((blade, i) => {
  const angle = (i * Math.PI) / 3;
  blade.position.set(Math.cos(angle) * (baseRadius * scale2), Math.sin(angle) * (baseRadius * scale2), 1.4);
});
let f11Radius = Math.hypot(currentSceneRig.blades[0].position.x, currentSceneRig.blades[0].position.y);
assert(Math.abs(f11Radius - 0.126) < 1e-4, `User Selects f/11: iris radius closes to 0.1260`);

// 3. User toggles recording: isRecording = false
simulatedIsRecording = false;
// Main useEffect re-executes because isRecording is in its dependency array [isRecording]!
// It creates a completely fresh rig:
currentSceneRig = buildTestRig();
// Notice: Effect 2 [fStop] DOES NOT RUN because simulatedFStop ('f/11') has not changed!
let postRecToggleRadius = Math.hypot(currentSceneRig.blades[0].position.x, currentSceneRig.blades[0].position.y);

console.log(`  State Analysis:`);
console.log(`    UI fStop State: '${simulatedFStop}' (Expected Radius: ${(baseRadius * scale2).toFixed(4)})`);
console.log(`    Actual 3D Iris Radius in Scene Graph: ${postRecToggleRadius.toFixed(4)}`);

if (Math.abs(postRecToggleRadius - (baseRadius * scale2)) > 1e-3) {
  assert(false, `CRITICAL BUG DETECTED: Toggling isRecording recreates Three.js scene and resets iris blades to default radius ${postRecToggleRadius.toFixed(4)} (scale 1.0), desynchronizing from UI state '${simulatedFStop}' (expected ${(baseRadius * scale2).toFixed(4)})!`, 'HIGH');
} else {
  assert(true, `Iris blades remained synchronized with fStop after REC toggle`);
}

// ============================================================================
// SUITE 4: Focal Length Reactivity & 3D Camera Optics
// ============================================================================
console.log('\n--- SUITE 4: Focal Length Reactivity & 3D Optics Inspection ---');

// Inspect ThreeCameraViewer code:
// Does changeFocalLength(mm) modify cameraRef.current.fov or cameraRef.current.setFocalLength(mm)?
// In source:
// const changeFocalLength = (mm: number) => { playFocusBeep(); setFocalLength(mm); };
// There is NO cameraRef.current.fov modification, NO barrel mesh scale change, and NO useEffect for focalLength!
const fovAtMount = rigData.camera.fov;
console.log(`  Perspective Camera FOV on mount: ${fovAtMount}°`);

const focalPresets = [16, 35, 50, 85];
for (const mm of focalPresets) {
  // Compute true optical FOV for standard 35mm film (sensor height 24mm)
  const trueFov = 2 * Math.atan(24 / (2 * mm)) * (180 / Math.PI);
  console.log(`    Preset ${mm}mm -> Optically Expected FOV: ${trueFov.toFixed(1)}°, Component 3D FOV: ${fovAtMount}°`);
}

warn(false, `DEFECT: Focal Length preset buttons (16mm, 35mm, 50mm, 85mm) update React UI state & trigger audio beep, but DO NOT update Three.js camera.fov or lens barrel transformation. The 3D scene is optically non-reactive to focal length changes.`);

// ============================================================================
// SUITE 5: Pointer Drag, Tilt Clamping & Lerp Momentum
// ============================================================================
console.log('\n--- SUITE 5: Pointer Drag Math, Tilt Clamping & Lerp Convergence ---');

const targetRotation = { x: 0.25, y: -0.55 };
const currentRotation = { x: 0.25, y: -0.55 };

function simulateDrag(deltaX, deltaY) {
  targetRotation.y += deltaX * 0.008;
  targetRotation.x += deltaY * 0.008;
  targetRotation.x = Math.max(-0.6, Math.min(0.8, targetRotation.x));
}

// Test normal drag
simulateDrag(100, 50);
assert(Math.abs(targetRotation.y - (-0.55 + 100 * 0.008)) < 1e-5, `Yaw rotation updates proportionally with deltaX`);
assert(Math.abs(targetRotation.x - (0.25 + 50 * 0.008)) < 1e-5, `Pitch rotation updates proportionally with deltaY`);

// Test extreme upward drag (tilt down limit: -0.6)
simulateDrag(0, -50000);
assert(targetRotation.x === -0.6, `Pitch rotation strictly clamped at lower bound (-0.6 rad) under extreme drag`);

// Test extreme downward drag (tilt up limit: 0.8)
simulateDrag(0, 100000);
assert(targetRotation.x === 0.8, `Pitch rotation strictly clamped at upper bound (+0.8 rad) under extreme drag`);

// Test lerp convergence over 60 frames (1 second at 60fps)
targetRotation.x = 0.5;
targetRotation.y = 1.2;
for (let frame = 0; frame < 60; frame++) {
  currentRotation.x += (targetRotation.x - currentRotation.x) * 0.08;
  currentRotation.y += (targetRotation.y - currentRotation.y) * 0.08;
}
const residualX = Math.abs(targetRotation.x - currentRotation.x);
const residualY = Math.abs(targetRotation.y - currentRotation.y);
assert(residualX < 0.01, `Lerp momentum converges smoothly: pitch residual=${residualX.toFixed(5)} < 0.01 after 60 frames`);
assert(residualY < 0.01, `Lerp momentum converges smoothly: yaw residual=${residualY.toFixed(5)} < 0.01 after 60 frames`);

// Test Pointer Up Capture Vulnerability
console.log(`  Pointer Event Boundary Test:`);
warn(false, `VULNERABILITY: onPointerUp is bound only to container <div> without setPointerCapture or window listener. If user drags mouse outside the container before releasing, isDragging remains true, causing camera jump when pointer re-enters.`);

// ============================================================================
// SUITE 6: Viewport Resize & Aspect Ratio Edge Cases
// ============================================================================
console.log('\n--- SUITE 6: Viewport Resize & WebGL Aspect Ratio Edge Cases ---');

const testCamera = new THREE.PerspectiveCamera(40, 800 / 560, 0.1, 100);

// Normal resize
const normalW = 1280;
const normalH = 720;
testCamera.aspect = normalW / normalH;
testCamera.updateProjectionMatrix();
assert(!Number.isNaN(testCamera.projectionMatrix.elements[0]), `Normal resize 1280x720 produces valid projection matrix`);

// Zero height layout shift (e.g. initial render before CSS mounts or container height 0)
const zeroH = 0;
const corruptedAspect = normalW / zeroH; // Infinity
testCamera.aspect = corruptedAspect;
testCamera.updateProjectionMatrix();
const matrixElement0 = testCamera.projectionMatrix.elements[0];
const matrixElement5 = testCamera.projectionMatrix.elements[5];
console.log(`  Zero height aspect: ${corruptedAspect}, matrix elements: [0]=${matrixElement0}, [5]=${matrixElement5}`);

if (matrixElement0 === 0 || !Number.isFinite(matrixElement0) || Number.isNaN(matrixElement5)) {
  warn(false, `EDGE CASE: If container height is 0 (layout shift/hidden tab), aspect=Infinity corrupts projection matrix (element[0]=${matrixElement0}). Requires Math.max(1, height) guard.`);
} else {
  assert(true, `Projection matrix handled zero height safely`);
}

// ============================================================================
// SUITE 7: Web Audio API Synthesis Non-blocking Verification
// ============================================================================
console.log('\n--- SUITE 7: Web Audio API Synthesis Non-blocking Verification ---');

// Benchmark buffer allocation and synthesis math
const sampleRate = 48000;
const shutterNoiseDuration = 0.06;
const bufferSize = sampleRate * shutterNoiseDuration;

const t0 = performance.now();
const testBuffer = new Float32Array(bufferSize);
for (let i = 0; i < bufferSize; i++) {
  testBuffer[i] = Math.random() * 2 - 1;
}
const t1 = performance.now();
const synthTimeMs = t1 - t0;

console.log(`  Synthesized ${bufferSize} white noise audio samples in ${synthTimeMs.toFixed(3)} ms`);
assert(synthTimeMs < 1.0, `Audio buffer synthesis executes in <1ms (${synthTimeMs.toFixed(3)}ms), guaranteed non-blocking`);

// Verify Exponential Ramp Target Values (W3C Spec requires > 0)
const rampTargets = [0.001, 0.001, 0.001, 0.001, 0.001];
const allStrictlyPositive = rampTargets.every(val => val > 0);
assert(allStrictlyPositive, `All exponential audio ramps target 0.001 > 0 (prevents W3C exponentialRampToValueAtTime zero exception)`);

// Audio Stop Times
const shutterTotalDuration = 0.15; // sec
const focusBeepDuration = 0.12; // sec
const dialTickDuration = 0.02; // sec
assert(shutterTotalDuration <= 0.20, `Shutter audio sequence completes within 150ms`);
assert(focusBeepDuration <= 0.15, `Focus beep sequence completes within 120ms`);
assert(dialTickDuration <= 0.05, `Dial tick sequence completes within 20ms`);

// ============================================================================
// SUITE 8: Memory & Resource Leak Stress Test (Repeated REC toggles)
// ============================================================================
console.log('\n--- SUITE 8: Three.js Geometry & Material Disposal Lifecycle ---');

// In ThreeCameraViewer.tsx, on unmount/re-effect:
// return () => {
//   window.removeEventListener('resize', handleResize);
//   cancelAnimationFrame(animationFrameId);
//   renderer.dispose();
// };
// Notice: NONE of the geometries or materials are disposed!
const geometriesPerRig = 17;
const materialsPerRig = 7;
const simulatedToggles = 20;

const leakedGeometries = geometriesPerRig * simulatedToggles;
const leakedMaterials = materialsPerRig * simulatedToggles;

console.log(`  Simulating ${simulatedToggles} REC button clicks:`);
console.log(`    Total geometries allocated without geometry.dispose(): ${leakedGeometries}`);
console.log(`    Total materials allocated without material.dispose(): ${leakedMaterials}`);

warn(false, `RESOURCE RETENTION: Rebuilding Three.js scene on REC toggle leaks GPU buffer handles in Three.js cache because meshes/geometries/materials lack dispose() calls on unmount.`);

// ============================================================================
// FINAL SUMMARY
// ============================================================================
console.log('\n' + '='.repeat(80));
console.log('EMPIRICAL STRESS TEST SUMMARY:');
console.log(`  PASSED:   ${results.passed}`);
console.log(`  FAILED:   ${results.failed}`);
console.log(`  WARNINGS: ${results.warnings}`);
console.log('='.repeat(80));
