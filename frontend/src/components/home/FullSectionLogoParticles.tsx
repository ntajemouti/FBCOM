'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSite } from '@/context/SiteContext';

interface Particle {
  originX: number;
  originY: number;
  originZ: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  g: number;
  b: number;
  colorStr: string;
  baseRadius: number;
  weight: number;
}

interface Props {
  containerRef: React.RefObject<HTMLElement | null>;
  anchorRef: React.RefObject<HTMLDivElement | null>;
  logoSrc?: string;
}

export default function FullSectionLogoParticles({
  containerRef,
  anchorRef,
  logoSrc = '/logo-fbcom.png',
}: Props) {
  const { theme } = useSite();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const anchor = anchorRef.current;
    if (!canvas || !container || !anchor) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId: number;
    let isVisible = true;
    let particles: Particle[] = [];
    let colorBuckets: Map<string, Particle[]> = new Map();

    let sectionW = container.clientWidth;
    let sectionH = container.clientHeight;

    // Mouse configuration: Low sensitivity, relaxed, gentle displacement (non-aggressive)
    const mouse = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      vx: 0,
      vy: 0,
      active: false,
      radius: 110, // Moderate, comfortable radius of influence
      strength: 14, // Gentle, relaxing force (no violent explosion)
    };

    // Load source PNG to sample 100% authentic vibrant brand colors
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = logoSrc;

    const setupParticles = () => {
      if (!container || !anchor || !img.complete) return;

      const cRect = container.getBoundingClientRect();
      const aRect = anchor.getBoundingClientRect();

      sectionW = cRect.width;
      sectionH = cRect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(sectionW * dpr);
      canvas.height = Math.round(sectionH * dpr);
      canvas.style.width = `${sectionW}px`;
      canvas.style.height = `${sectionH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Relative coordinates and size of the logo anchor
      const logoLeft = aRect.left - cRect.left;
      const logoTop = aRect.top - cRect.top;
      const logoW = aRect.width;
      const logoH = aRect.height;

      // Sample directly from the 180x150 source PNG without blur
      const srcW = 180;
      const srcH = 150;
      const offscreen = document.createElement('canvas');
      offscreen.width = srcW;
      offscreen.height = srcH;
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, srcW, srcH);
      const imgData = offCtx.getImageData(0, 0, srcW, srcH);
      const data = imgData.data;

      const scaleX = logoW / srcW;
      const scaleY = logoH / srcH;

      particles = [];
      colorBuckets = new Map();

      for (let y = 0; y < srcH; y++) {
        for (let x = 0; x < srcW; x++) {
          const idx = (y * srcW + x) * 4;
          const a = data[idx + 3];

          // Sample non-transparent pixels
          if (a > 50) {
            let r = data[idx];
            let g = data[idx + 1];
            let b = data[idx + 2];

            // Origin position scaled to anchor
            const originX = logoLeft + x * scaleX;
            const originY = logoTop + y * scaleY;
            const originZ = (Math.random() - 0.5) * 8; // subtle 3D depth

            // PRESERVE 100% AUTHENTIC VIBRANT LOGO COLORS:
            if (r < 70 && g < 70 && b < 70) {
              // High legibility typography: crisp white in Dark Mode, solid navy in Light Mode
              if (theme === 'dark') {
                r = 250;
                g = 252;
                b = 255;
              } else {
                r = 11;
                g = 25;
                b = 44;
              }
            } else {
              // Saturated aperture petals
              const maxVal = Math.max(r, g, b);
              const minVal = Math.min(r, g, b);
              if (maxVal - minVal > 30) {
                if (g > 140 && b > 140 && r < 100) {
                  // Cyan
                  r = 0; g = 188; b = 212;
                } else if (g > 140 && r < 100 && b < 100) {
                  // Green
                  r = 16; g = 185; b = 129;
                } else if (b > 140 && r < 100 && g < 100) {
                  // Blue
                  r = 37; g = 99; b = 235;
                } else if (r > 160 && g > 160 && b < 100) {
                  // Yellow
                  r = 250; g = 204; b = 21;
                } else if (r > 160 && g < 100 && b < 100) {
                  // Red
                  r = 239; g = 68; b = 68;
                } else if (r > 160 && b > 160 && g < 100) {
                  // Magenta
                  r = 236; g = 72; b = 153;
                }
              }
            }

            const colorKey = `rgb(${r},${g},${b})`;

            const p: Particle = {
              originX,
              originY,
              originZ,
              x: originX,
              y: originY,
              z: originZ,
              vx: 0,
              vy: 0,
              vz: 0,
              r,
              g,
              b,
              colorStr: colorKey,
              baseRadius: 2.1 + Math.random() * 0.4, // Consistent pointillism dot size
              weight: 0.85 + Math.random() * 0.3,
            };

            particles.push(p);

            if (!colorBuckets.has(colorKey)) {
              colorBuckets.set(colorKey, []);
            }
            colorBuckets.get(colorKey)!.push(p);
          }
        }
      }
    };

    img.onload = setupParticles;
    if (img.complete) setupParticles();

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      setupParticles();
    });
    resizeObserver.observe(container);
    resizeObserver.observe(anchor);

    // Intersection observer
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Mouse coordinates tracking
    const handleMove = (clientX: number, clientY: number) => {
      const cRect = container.getBoundingClientRect();
      const x = clientX - cRect.left;
      const y = clientY - cRect.top;

      mouse.vx = mouse.prevX === -9999 ? 0 : x - mouse.prevX;
      mouse.vy = mouse.prevY === -9999 ? 0 : y - mouse.prevY;
      mouse.prevX = x;
      mouse.prevY = y;
      mouse.x = x;
      mouse.y = y;
      mouse.active = true;
    };

    const onMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.prevX = -9999;
      mouse.prevY = -9999;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchEnd = () => {
      onMouseLeave();
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseleave', onMouseLeave);
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd);

    // 60-120 FPS Rendering & Gentle Fluid Physics Loop
    const fov = 500;

    const animate = () => {
      if (isVisible && particles.length > 0) {
        ctx.clearRect(0, 0, sectionW, sectionH);

        const radius = mouse.radius;
        const radiusSq = radius * radius;

        // 1. UPDATE PARTICLE PHYSICS (Calm, gentle, relaxing motion)
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // 2D distance to mouse cursor
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          // GENTLE DISPLACEMENT: Only reacts smoothly when cursor is nearby
          if (mouse.active && distSq < radiusSq && distSq > 0) {
            const dist = Math.sqrt(distSq);
            const normDist = 1 - dist / radius;
            
            // Soft, calm force (no violent scattering)
            const force = normDist * mouse.strength * p.weight;

            const dirX = dx / dist;
            const dirY = dy / dist;

            // Gentle push away
            p.vx += dirX * force * 0.65;
            p.vy += dirY * force * 0.65;

            // Very subtle 3D depth float
            p.vz += (Math.random() - 0.5) * force * 2.5;

            // Subtle swipe influence
            p.vx += mouse.vx * normDist * 0.1;
            p.vy += mouse.vy * normDist * 0.1;

            // Gentle organic swirl
            const swirl = force * 0.12;
            p.vx += -dirY * swirl;
            p.vy += dirX * swirl;
          }

          // SPEED CLAMP: Keeps motion calm, soothing, and relaxing
          const speed = Math.hypot(p.vx, p.vy);
          const maxSpeed = 6.5;
          if (speed > maxSpeed) {
            p.vx = (p.vx / speed) * maxSpeed;
            p.vy = (p.vy / speed) * maxSpeed;
          }

          // RECONSTRUCTION SPRING: Damped return to home pixel
          const homeDx = p.originX - p.x;
          const homeDy = p.originY - p.y;
          const homeDz = p.originZ - p.z;

          const springK = 0.042;
          const damping = 0.84;

          p.vx = (p.vx + homeDx * springK) * damping;
          p.vy = (p.vy + homeDy * springK) * damping;
          p.vz = (p.vz + homeDz * springK) * damping;

          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          // Snap to exact position when calm to avoid jitter
          const distToHome = Math.hypot(homeDx, homeDy, homeDz);
          if (distToHome < 0.22 && Math.hypot(p.vx, p.vy, p.vz) < 0.05) {
            p.x = p.originX;
            p.y = p.originY;
            p.z = p.originZ;
            p.vx = 0;
            p.vy = 0;
            p.vz = 0;
          }
        }

        // 2. BATCHED RENDERING: The logo is ALWAYS formed of beautiful, crisp colored dots
        for (const [colorStr, bucket] of colorBuckets) {
          ctx.fillStyle = colorStr;
          ctx.beginPath();

          for (let j = 0; j < bucket.length; j++) {
            const p = bucket[j];

            // 3D Perspective Projection
            const scale = fov / (fov + p.z);
            const projX = p.originX + (p.x - p.originX) * scale;
            const projY = p.originY + (p.y - p.originY) * scale;
            const r = Math.max(1.0, p.baseRadius * scale);

            ctx.moveTo(projX + r, projY);
            ctx.arc(projX, projY, r, 0, Math.PI * 2);
          }

          ctx.fill();
        }
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseleave', onMouseLeave);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      cancelAnimationFrame(animId);
    };
  }, [containerRef, anchorRef, logoSrc, prefersReducedMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 block touch-none"
    />
  );
}
