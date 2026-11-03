'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  Camera, RotateCcw, 
  Sparkles, Aperture, Eye, CircleDot, Radio
} from 'lucide-react';
import { playCameraShutterSound, playFocusBeep, playDialTick } from '@/lib/sound';

export default function ThreeCameraViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [focalLength, setFocalLength] = useState<number>(35);
  const [fStop, setFStop] = useState<string>('f/1.8');
  const [isRecording, setIsRecording] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'3d-camera' | 'viewfinder'>('3d-camera');
  const [isShutterActive, setIsShutterActive] = useState<boolean>(false);
  const [timecode, setTimecode] = useState<string>('01:23:45:18');
  const cameraStatus = '8K RAW • PRORES 4444 XQ';

  // Three.js internal references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRigRef = useRef<THREE.Group | null>(null);
  const irisBladesRef = useRef<THREE.Mesh[]>([]);
  const isDraggingRef = useRef<boolean>(false);
  const prevMousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const targetRotation = useRef<{ x: number; y: number }>({ x: 0.25, y: -0.55 });
  const currentRotation = useRef<{ x: number; y: number }>({ x: 0.25, y: -0.55 });
  const isRecordingRef = useRef<boolean>(isRecording);

  useEffect(() => {
    isRecordingRef.current = isRecording;
  }, [isRecording]);

  // Timecode counter simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      const f = String(Math.floor((now.getMilliseconds() / 1000) * 24)).padStart(2, '0');
      setTimecode(`${h}:${m}:${s}:${f}`);
    }, 42); // 24 FPS
    return () => clearInterval(interval);
  }, []);

  // Initialize Three.js 3D Scene
  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 560;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = null; // Transparent canvas

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);
    cameraRef.current = camera;

    // 3. Renderer with high visual fidelity
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Studio Lighting setup tailored to FBCOM colors
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    // Key light (Cyan Studio Light - FBCOM Accent)
    const keyLight = new THREE.DirectionalLight(0x00ACC5, 3.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    // Rim light (Deep Navy fill)
    const rimLight = new THREE.DirectionalLight(0x1B3C68, 2.5);
    rimLight.position.set(-5, 3, -3);
    scene.add(rimLight);

    // Front soft fill
    const frontFill = new THREE.PointLight(0xffffff, 1.8, 10);
    frontFill.position.set(0, 1, 3);
    scene.add(frontFill);

    // 5. Build Comprehensive 3D Cinema Camera Rig
    const cameraRig = new THREE.Group();
    scene.add(cameraRig);
    cameraRigRef.current = cameraRig;

    // Materials
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x0E1422,
      metalness: 0.85,
      roughness: 0.25,
    });

    const darkMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x1A2233,
      metalness: 0.9,
      roughness: 0.2,
    });

    const cyanGlowMaterial = new THREE.MeshStandardMaterial({
      color: 0x00ACC5,
      emissive: 0x00ACC5,
      emissiveIntensity: 0.8,
      metalness: 0.5,
      roughness: 0.2,
    });

    const redRecMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF1744,
      emissive: 0xFF1744,
      emissiveIntensity: 1.2,
      roughness: 0.3,
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x00ACC5,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.85,
      ior: 1.6,
      transparent: true,
      opacity: 0.75,
      reflectivity: 0.9,
    });

    // A. Camera Main Body (Matte Cinema Block)
    const bodyGeometry = new THREE.BoxGeometry(1.6, 1.3, 1.8);
    const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
    bodyMesh.position.set(0, 0, -0.2);
    cameraRig.add(bodyMesh);

    // B. Beveled Side Rig Plates (FBCOM Branding Plate)
    const plateGeometry = new THREE.BoxGeometry(0.04, 0.7, 1.2);
    const rightPlate = new THREE.Mesh(plateGeometry, cyanGlowMaterial);
    rightPlate.position.set(0.82, 0, -0.2);
    cameraRig.add(rightPlate);

    const leftPlate = new THREE.Mesh(plateGeometry, darkMetalMaterial);
    leftPlate.position.set(-0.82, 0, -0.2);
    cameraRig.add(leftPlate);

    // C. Top NATO Handle Rig
    const handleBarGeom = new THREE.CylinderGeometry(0.06, 0.06, 1.4, 16);
    const handleBar = new THREE.Mesh(handleBarGeom, darkMetalMaterial);
    handleBar.rotation.x = Math.PI / 2;
    handleBar.position.set(0, 0.95, -0.2);
    cameraRig.add(handleBar);

    const handlePostGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.35, 16);
    const postFront = new THREE.Mesh(handlePostGeom, darkMetalMaterial);
    postFront.position.set(0, 0.8, 0.4);
    cameraRig.add(postFront);

    const postBack = new THREE.Mesh(handlePostGeom, darkMetalMaterial);
    postBack.position.set(0, 0.8, -0.8);
    cameraRig.add(postBack);

    // D. Multi-Element Cinema Lens Barrel
    // 1. Mount flange
    const mountGeom = new THREE.CylinderGeometry(0.65, 0.65, 0.2, 32);
    const mountMesh = new THREE.Mesh(mountGeom, darkMetalMaterial);
    mountMesh.rotation.x = Math.PI / 2;
    mountMesh.position.set(0, 0, 0.8);
    cameraRig.add(mountMesh);

    // 2. Main Barrel with Focus Ribs
    const barrelGeom = new THREE.CylinderGeometry(0.58, 0.62, 0.8, 32);
    const barrelMesh = new THREE.Mesh(barrelGeom, bodyMaterial);
    barrelMesh.rotation.x = Math.PI / 2;
    barrelMesh.position.set(0, 0, 1.2);
    cameraRig.add(barrelMesh);

    // 3. Front Cinema Element Housing (Flared)
    const frontHousingGeom = new THREE.CylinderGeometry(0.72, 0.58, 0.4, 32);
    const frontHousing = new THREE.Mesh(frontHousingGeom, darkMetalMaterial);
    frontHousing.rotation.x = Math.PI / 2;
    frontHousing.position.set(0, 0, 1.7);
    cameraRig.add(frontHousing);

    // 4. Front Glass Optical Element (Multi-coated Cyan sheen)
    const glassGeom = new THREE.CylinderGeometry(0.68, 0.68, 0.05, 32);
    const glassMesh = new THREE.Mesh(glassGeom, glassMaterial);
    glassMesh.rotation.x = Math.PI / 2;
    glassMesh.position.set(0, 0, 1.88);
    cameraRig.add(glassMesh);

    // 5. Internal Physical Aperture Blades (6 Blades)
    const blades: THREE.Mesh[] = [];
    const bladeGeom = new THREE.BoxGeometry(0.25, 0.02, 0.4);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const blade = new THREE.Mesh(bladeGeom, darkMetalMaterial);
      blade.position.set(Math.cos(angle) * 0.28, Math.sin(angle) * 0.28, 1.4);
      blade.rotation.z = angle + 0.4;
      cameraRig.add(blade);
      blades.push(blade);
    }
    irisBladesRef.current = blades;

    // E. Matte Box (Sunshade) with Barn Doors / Flags
    const hoodGeom = new THREE.BoxGeometry(1.6, 1.2, 0.4);
    const hoodMesh = new THREE.Mesh(hoodGeom, bodyMaterial);
    hoodMesh.position.set(0, 0, 2.05);
    cameraRig.add(hoodMesh);

    // Top Flag
    const topFlagGeom = new THREE.BoxGeometry(1.7, 0.04, 0.5);
    const topFlag = new THREE.Mesh(topFlagGeom, darkMetalMaterial);
    topFlag.position.set(0, 0.62, 2.2);
    topFlag.rotation.x = 0.25;
    cameraRig.add(topFlag);

    // F. Rear High-Res Monitor Screen
    const monitorHousingGeom = new THREE.BoxGeometry(1.4, 1.0, 0.1);
    const monitorHousing = new THREE.Mesh(monitorHousingGeom, darkMetalMaterial);
    monitorHousing.position.set(0, 0.1, -1.16);
    cameraRig.add(monitorHousing);

    // Glowing Viewfinder LCD Screen
    const screenGeom = new THREE.PlaneGeometry(1.28, 0.88);
    const screenMaterial = new THREE.MeshBasicMaterial({
      color: 0x07111E,
    });
    const screenMesh = new THREE.Mesh(screenGeom, screenMaterial);
    screenMesh.position.set(0, 0.1, -1.22);
    screenMesh.rotation.y = Math.PI;
    cameraRig.add(screenMesh);

    // G. Side Viewfinder Eyepiece
    const vfTubeGeom = new THREE.CylinderGeometry(0.16, 0.16, 0.6, 16);
    const vfTube = new THREE.Mesh(vfTubeGeom, darkMetalMaterial);
    vfTube.rotation.z = Math.PI / 2;
    vfTube.position.set(-0.95, 0.55, -0.4);
    cameraRig.add(vfTube);

    const vfEyepieceGeom = new THREE.CylinderGeometry(0.24, 0.16, 0.25, 16);
    const vfEyepiece = new THREE.Mesh(vfEyepieceGeom, bodyMaterial);
    vfEyepiece.position.set(-1.25, 0.55, -0.4);
    vfEyepiece.rotation.x = Math.PI / 2;
    cameraRig.add(vfEyepiece);

    // H. Front Tally LED Light (Blinks when recording)
    const tallyGeom = new THREE.SphereGeometry(0.06, 16, 16);
    const tallyLightMesh = new THREE.Mesh(tallyGeom, redRecMaterial);
    tallyLightMesh.position.set(0.6, 0.55, 0.72);
    cameraRig.add(tallyLightMesh);

    // I. Floating Ambient Cinematic Light Particles
    const particleCount = 60;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;
      positions[i + 1] = (Math.random() - 0.5) * 6;
      positions[i + 2] = (Math.random() - 0.5) * 8;
    }
    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00ACC5,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth Lerp for rotation (inertia & momentum)
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;

      if (cameraRigRef.current) {
        cameraRigRef.current.rotation.x = currentRotation.current.x;
        cameraRigRef.current.rotation.y = currentRotation.current.y;
        
        // Subtle organic breathing float
        cameraRigRef.current.position.y = Math.sin(elapsed * 1.5) * 0.05;
      }

      // Blink Tally REC light
      if (tallyLightMesh) {
        tallyLightMesh.visible = isRecordingRef.current ? Math.floor(elapsed * 2) % 2 === 0 : false;
      }

      // Slow particle drift
      if (particles) {
        particles.rotation.y = elapsed * 0.05;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler with zero-height / zero-width guard
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = Math.max(containerRef.current.clientWidth, 1);
      const h = Math.max(containerRef.current.clientHeight, 1);
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }, []);

  // Dynamically update 3D camera FOV to mirror lens optics across focal lengths
  useEffect(() => {
    if (!cameraRef.current) return;
    const fov = 2 * Math.atan(24 / (2 * focalLength)) * (180 / Math.PI);
    cameraRef.current.fov = fov;
    cameraRef.current.updateProjectionMatrix();
  }, [focalLength]);

  // Adjust Iris Aperture physically in 3D when f-stop changes
  useEffect(() => {
    let scale = 1.0;
    if (fStop === 'f/1.4') scale = 1.35;
    else if (fStop === 'f/1.8') scale = 1.2;
    else if (fStop === 'f/2.8') scale = 1.0;
    else if (fStop === 'f/5.6') scale = 0.7;
    else if (fStop === 'f/11') scale = 0.45;

    irisBladesRef.current.forEach((blade, i) => {
      const angle = (i * Math.PI) / 3;
      const radius = 0.28 * scale;
      blade.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 1.4);
    });
  }, [fStop]);

  // Mouse & Touch interaction handlers for smooth 3D orbiting
  const handlePointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    prevMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - prevMousePos.current.x;
    const deltaY = e.clientY - prevMousePos.current.y;

    targetRotation.current.y += deltaX * 0.008;
    targetRotation.current.x += deltaY * 0.008;

    // Clamp vertical tilt
    targetRotation.current.x = Math.max(-0.6, Math.min(0.8, targetRotation.current.x));

    prevMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const resetCameraAngle = () => {
    playDialTick();
    targetRotation.current = { x: 0.25, y: -0.55 };
  };

  // Trigger Mechanical Shutter Click with Sound & Flash
  const handleShutterCapture = () => {
    playCameraShutterSound();
    setIsShutterActive(true);
    setTimeout(() => {
      setIsShutterActive(false);
    }, 180);
  };

  const changeFocalLength = (mm: number) => {
    playFocusBeep();
    setFocalLength(mm);
  };

  const changeFStop = (val: string) => {
    playDialTick();
    setFStop(val);
  };

  return (
    <section id="camera-experience" className="relative py-24 bg-[#060911] text-white overflow-hidden border-b border-[#00ACC5]/20 select-none">
      
      {/* Background cinematic lighting & subtle grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,172,197,0.12),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-40" />

      {/* Shutter Flash Animation */}
      {isShutterActive && (
        <div className="fixed inset-0 bg-white z-[9999] pointer-events-none animate-out fade-out duration-200" />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-widest mb-4">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#00ACC5]" />
            <span>Expérience Interactive 3D WebGL</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            Au Cœur de la Prise de Vue <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-[#00ACC5]">
              Studio Caméra 3D Immersif
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Manipulez notre système de prise de vue 3D en temps réel. Ajustez la focale, dilatez le diaphragme, 
            passez en mode Viseur Réalisateur et déclenchez un cliché avec notre obturateur mécanique sonore.
          </p>
        </div>

        {/* Studio Viewport Card */}
        <div className="relative rounded-3xl overflow-hidden cinema-glass border border-[#00ACC5]/30 shadow-[0_25px_80px_rgba(0,0,0,0.8)]">
          
          {/* Top Cinema HUD Bar */}
          <div className="flex flex-wrap items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#090F1C]/80 backdrop-blur-md text-xs font-mono-tech gap-3">
            <div className="flex items-center gap-4">
              {/* Tally / REC Indicator */}
              <button
                type="button"
                onClick={() => setIsRecording((prev) => !prev)}
                className="flex items-center gap-2 cursor-pointer focus:outline-none"
                title="Basculer Enregistrement REC"
              >
                <span className={`w-3 h-3 rounded-full ${isRecording ? 'bg-red-500 shadow-[0_0_10px_#EF4444] animate-pulse' : 'bg-gray-600'}`} />
                <span className="font-bold text-red-400 tracking-wider">
                  {isRecording ? 'REC 24FPS' : 'STBY'}
                </span>
              </button>
              <span className="text-slate-600">|</span>
              <span className="text-cyan-400 font-semibold">{timecode}</span>
              <span className="hidden sm:inline text-slate-500">FORMAT: {cameraStatus}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden md:inline px-2.5 py-1 rounded bg-[#00ACC5]/20 text-[#00ACC5] font-bold text-[10px]">
                OPTICAL 35MM F/1.4 ASPH
              </span>
              <button
                onClick={resetCameraAngle}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                title="Recentrer la caméra 3D"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive 3D Canvas / Viewfinder Container */}
          <div 
            className="relative w-full h-[450px] sm:h-[580px] bg-gradient-to-b from-[#080E1B] to-[#04060C] cursor-grab active:cursor-grabbing overflow-hidden"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          >
            {/* Three.js WebGL canvas Mount */}
            <div ref={containerRef} className="w-full h-full" />

            {/* Viewfinder Mode Overlay (Cinema Reticles & Grids) */}
            {viewMode === 'viewfinder' && (
              <div className="absolute inset-0 pointer-events-none p-6 sm:p-12 flex flex-col justify-between">
                {/* 4 Corner Framers */}
                <div className="viewfinder-corner top-6 left-6 border-t-2 border-l-2" />
                <div className="viewfinder-corner top-6 right-6 border-t-2 border-r-2" />
                <div className="viewfinder-corner bottom-6 left-6 border-b-2 border-l-2" />
                <div className="viewfinder-corner bottom-6 right-6 border-b-2 border-r-2" />

                {/* Central Cinema Crosshair */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center">
                  <div className="w-12 h-12 border border-[#00ACC5]/40 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00ACC5] shadow-[0_0_8px_#00ACC5]" />
                  </div>
                  <div className="absolute w-20 h-[1px] bg-[#00ACC5]/30" />
                  <div className="absolute h-20 w-[1px] bg-[#00ACC5]/30" />
                </div>

                {/* 2.39:1 Anamorphic Cinema Scope Guides */}
                <div className="absolute top-12 left-0 right-0 h-[1px] bg-cyan-400/20 border-b border-dashed border-cyan-400/30" />
                <div className="absolute bottom-12 left-0 right-0 h-[1px] bg-cyan-400/20 border-t border-dashed border-cyan-400/30" />

                {/* HUD Values on Screen */}
                <div className="flex justify-between items-start text-[11px] font-mono-tech text-cyan-300">
                  <div className="space-y-1 bg-black/40 p-2.5 rounded-lg border border-cyan-500/20 backdrop-blur-sm">
                    <div>FOCAL: <span className="font-bold text-white">{focalLength}mm</span></div>
                    <div>IRIS: <span className="font-bold text-white">{fStop}</span></div>
                    <div>SHUTTER: <span className="font-bold text-white">180.0° (1/48)</span></div>
                  </div>

                  <div className="space-y-1 bg-black/40 p-2.5 rounded-lg border border-cyan-500/20 backdrop-blur-sm text-right">
                    <div>ISO: <span className="font-bold text-white">800 NATIVE</span></div>
                    <div>WB: <span className="font-bold text-white">5600K DAYLIGHT</span></div>
                    <div>LUT: <span className="font-bold text-[#00ACC5]">FBCOM_FILM_V1</span></div>
                  </div>
                </div>

                <div className="flex justify-between items-end text-[11px] font-mono-tech text-slate-400">
                  <div className="bg-black/40 px-3 py-1.5 rounded-md border border-white/10">
                    STABILISATION: <span className="text-emerald-400 font-bold">ACTIVE (3-AXIS)</span>
                  </div>
                  <div className="bg-black/40 px-3 py-1.5 rounded-md border border-white/10">
                    AUDIO: L <span className="text-emerald-400">▮▮▮▮▯</span> R <span className="text-emerald-400">▮▮▮▯▯</span>
                  </div>
                </div>
              </div>
            )}

            {/* Hint overlay on bottom right */}
            <div className="absolute bottom-4 right-4 pointer-events-none text-[11px] text-slate-400 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 font-mono-tech flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00ACC5]" />
              <span>Glissez pour faire pivoter la caméra en 3D</span>
            </div>
          </div>

          {/* Bottom Interactive Control Center */}
          <div className="p-5 sm:p-6 bg-[#080E1A] border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              
              {/* 1. Focal Length Presets */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-[#00ACC5]" />
                    FOCALE OBJECTIF
                  </span>
                  <span className="font-bold text-[#00ACC5]">{focalLength} mm</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[16, 35, 50, 85].map((mm) => (
                    <button
                      key={mm}
                      onClick={() => changeFocalLength(mm)}
                      className={`py-2 text-xs font-bold font-mono-tech rounded-lg border transition-all ${
                        focalLength === mm
                          ? 'bg-[#00ACC5] border-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)] scale-105'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {mm}mm
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Aperture f-stop Presets */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Aperture className="w-3.5 h-3.5 text-[#00ACC5]" />
                    DIAPHRAGME (IRIS 3D)
                  </span>
                  <span className="font-bold text-[#00ACC5]">{fStop}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {['f/1.4', 'f/2.8', 'f/5.6', 'f/11'].map((stop) => (
                    <button
                      key={stop}
                      onClick={() => changeFStop(stop)}
                      className={`py-2 text-xs font-bold font-mono-tech rounded-lg border transition-all ${
                        fStop === stop
                          ? 'bg-[#1B3C68] border-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.3)] scale-105'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {stop}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. View Mode Toggle */}
              <div className="space-y-2">
                <div className="text-xs font-mono-tech text-slate-400 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#00ACC5]" />
                  MODE AFFICHAGE
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      playDialTick();
                      setViewMode('3d-camera');
                    }}
                    className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1.5 ${
                      viewMode === '3d-camera'
                        ? 'bg-gradient-to-r from-[#1B3C68] to-[#00ACC5] border-[#00ACC5] text-white shadow-md'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span>Caméra 3D</span>
                  </button>
                  <button
                    onClick={() => {
                      playFocusBeep();
                      setViewMode('viewfinder');
                    }}
                    className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1.5 ${
                      viewMode === 'viewfinder'
                        ? 'bg-gradient-to-r from-[#1B3C68] to-[#00ACC5] border-[#00ACC5] text-white shadow-md'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span>Viseur Pro</span>
                  </button>
                </div>
              </div>

              {/* 4. Action: Mechanical Shutter Snapshot Button */}
              <div className="space-y-2">
                <div className="text-xs font-mono-tech text-slate-400 flex items-center gap-1.5">
                  <CircleDot className="w-3.5 h-3.5 text-red-400" />
                  DÉCLENCHEUR OBTURATEUR
                </div>
                <button
                  onClick={handleShutterCapture}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:scale-105 active:scale-95 group"
                >
                  <Camera className="w-4 h-4 transition-transform group-hover:rotate-12" />
                  <span>Prendre un Cliché</span>
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
