'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSite } from '@/context/SiteContext';

interface CosmicParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  // Natural harmonic space oscillation (kt9arbo ktba3do)
  oscFreqX: number;
  oscFreqY: number;
  oscAmpX: number;
  oscAmpY: number;
  phaseX: number;
  phaseY: number;
  // Star twinkle pulse
  pulseSpeed: number;
  pulsePhase: number;
}

export default function AmbientInteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useSite();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse tracking with smooth spring inertia
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };

    const handleResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.active = true;
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    // Initial center position
    mouse.x = width * 0.5;
    mouse.y = height * 0.5;
    mouse.targetX = width * 0.5;
    mouse.targetY = height * 0.5;

    // Create celestial space particles (stars / cosmic dots)
    // Distributed organically across the entire viewport
    const particleCount = Math.min(Math.floor((width * height) / 14000), 110);
    const count = Math.max(particleCount, 65);
    const particles: CosmicParticle[] = [];

    for (let i = 0; i < count; i++) {
      const baseRadius = Math.random() * 1.8 + 1.1; // 1.1px to 2.9px
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        // Slow autonomous celestial drift
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        radius: baseRadius,
        baseRadius,
        // Harmonic orbital drift ("kt9arbo ktba3do")
        oscFreqX: 0.4 + Math.random() * 0.6,
        oscFreqY: 0.3 + Math.random() * 0.5,
        oscAmpX: 18 + Math.random() * 26,
        oscAmpY: 16 + Math.random() * 24,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        // Twinkling pulse
        pulseSpeed: 1.2 + Math.random() * 2.0,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;
    let isVisible = true;

    const onVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const glowRadius = 220; // Mouse spotlight interaction radius
    const connectMaxDist = 105; // Max distance for delicate cosmic filament

    const render = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      time += 0.014;

      // Smooth mouse spring interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';

      // -------------------------------------------------------------
      // 1. Two Soft Ambient Breathing Aurora Glows (Deep Space Aura)
      // -------------------------------------------------------------
      const blob1X = width * 0.25 + Math.sin(time * 0.6) * 120 + (mouse.x - width * 0.5) * 0.04;
      const blob1Y = height * 0.32 + Math.cos(time * 0.5) * 90 + (mouse.y - height * 0.5) * 0.04;
      const grad1 = ctx.createRadialGradient(blob1X, blob1Y, 0, blob1X, blob1Y, Math.max(width * 0.45, 500));
      if (isDark) {
        grad1.addColorStop(0, 'rgba(0, 209, 237, 0.15)');
        grad1.addColorStop(0.5, 'rgba(30, 58, 138, 0.07)');
        grad1.addColorStop(1, 'rgba(6, 8, 15, 0)');
      } else {
        grad1.addColorStop(0, 'rgba(0, 172, 197, 0.12)');
        grad1.addColorStop(0.5, 'rgba(186, 230, 253, 0.06)');
        grad1.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const blob2X = width * 0.78 + Math.cos(time * 0.45) * 130 + (mouse.x - width * 0.5) * 0.04;
      const blob2Y = height * 0.70 + Math.sin(time * 0.7) * 100 + (mouse.y - height * 0.5) * 0.04;
      const grad2 = ctx.createRadialGradient(blob2X, blob2Y, 0, blob2X, blob2Y, Math.max(width * 0.5, 550));
      if (isDark) {
        grad2.addColorStop(0, 'rgba(37, 99, 235, 0.14)');
        grad2.addColorStop(0.5, 'rgba(0, 209, 237, 0.05)');
        grad2.addColorStop(1, 'rgba(6, 8, 15, 0)');
      } else {
        grad2.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
        grad2.addColorStop(0.5, 'rgba(0, 172, 197, 0.05)');
        grad2.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // -------------------------------------------------------------
      // 2. Interactive Mouse Spotlight (Soft glow following the cursor)
      // -------------------------------------------------------------
      if (mouse.x > -500 && mouse.y > -500) {
        const mouseGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius * 1.5);
        if (isDark) {
          mouseGrad.addColorStop(0, 'rgba(0, 229, 255, 0.20)');
          mouseGrad.addColorStop(0.4, 'rgba(0, 172, 197, 0.07)');
          mouseGrad.addColorStop(1, 'rgba(6, 8, 15, 0)');
        } else {
          mouseGrad.addColorStop(0, 'rgba(0, 172, 197, 0.16)');
          mouseGrad.addColorStop(0.4, 'rgba(186, 230, 253, 0.08)');
          mouseGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        ctx.fillStyle = mouseGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // -------------------------------------------------------------
      // 3. Cosmic Particles: Autonomous Drift & Organic Resonance
      //    "Kithreko bouhdhom b chwi bhal fada2, kt9arbo ktba3do"
      // -------------------------------------------------------------
      // Precompute real positions including autonomous drifting and harmonic sway
      const computedPos: { x: number; y: number; p: CosmicParticle; distMouse: number; factorMouse: number }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 1. Autonomous slow velocity
        p.x += p.vx;
        p.y += p.vy;

        // Toroidal screen wrapping (infinite space feeling)
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
        if (p.y < -30) p.y = height + 30;
        if (p.y > height + 30) p.y = -30;

        // 2. Harmonic organic wave sway (particles gently converge and separate: "kt9arbo ktba3do")
        const swayX = Math.sin(time * p.oscFreqX + p.phaseX) * p.oscAmpX;
        const swayY = Math.cos(time * p.oscFreqY + p.phaseY) * p.oscAmpY;

        let posX = p.x + swayX;
        let posY = p.y + swayY;

        // 3. Mouse Interaction (Magnetic pull/push + Spotlight illumination)
        const dx = posX - mouse.x;
        const dy = posY - mouse.y;
        const dist = Math.hypot(dx, dy);

        let factorMouse = 0;
        if (dist < glowRadius) {
          factorMouse = 1 - dist / glowRadius;
          const ease = factorMouse * factorMouse;
          // Subtle magnetic displacement under cursor
          const angle = Math.atan2(dy, dx);
          const pull = ease * 7;
          posX += Math.cos(angle) * pull;
          posY += Math.sin(angle) * pull;
        }

        computedPos.push({ x: posX, y: posY, p, distMouse: dist, factorMouse });
      }

      // 4. Subtle Cosmic Filaments connecting particles that get close ("kt9arbo")
      for (let i = 0; i < computedPos.length; i++) {
        const p1 = computedPos[i];
        for (let j = i + 1; j < computedPos.length; j++) {
          const p2 = computedPos[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < connectMaxDist) {
            const connectFactor = 1 - dist / connectMaxDist;
            // Near cursor, connection lines light up more vibrantly
            const mouseBoost = Math.max(p1.factorMouse, p2.factorMouse);
            const baseAlpha = isDark ? 0.16 : 0.14;
            const lineAlpha = (connectFactor * baseAlpha) + (mouseBoost * 0.28);

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            if (isDark) {
              ctx.strokeStyle = mouseBoost > 0.1
                ? `rgba(0, 229, 255, ${lineAlpha})`
                : `rgba(255, 255, 255, ${lineAlpha})`;
            } else {
              ctx.strokeStyle = mouseBoost > 0.1
                ? `rgba(0, 172, 197, ${lineAlpha})`
                : `rgba(15, 23, 42, ${lineAlpha})`;
            }

            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // 5. Draw celestial star dots
      for (let i = 0; i < computedPos.length; i++) {
        const item = computedPos[i];
        const p = item.p;

        // Twinkling pulse
        const twinkle = 0.65 + 0.35 * Math.sin(time * p.pulseSpeed + p.pulsePhase);

        // Size & opacity amplification when near cursor
        const easeMouse = item.factorMouse * item.factorMouse;
        const currentRadius = p.baseRadius * (1 + easeMouse * 0.7);

        const baseOpacity = (isDark ? 0.35 : 0.30) * twinkle;
        const finalOpacity = Math.min(0.95, baseOpacity + easeMouse * 0.65);

        ctx.beginPath();
        ctx.arc(item.x, item.y, currentRadius, 0, Math.PI * 2);

        if (isDark) {
          if (item.factorMouse > 0.1) {
            ctx.fillStyle = `rgba(0, 229, 255, ${finalOpacity})`;
            ctx.shadowColor = '#00E5FF';
            ctx.shadowBlur = 6;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity})`;
            ctx.shadowBlur = 0;
          }
        } else {
          if (item.factorMouse > 0.1) {
            ctx.fillStyle = `rgba(0, 172, 197, ${finalOpacity})`;
            ctx.shadowColor = '#00ACC5';
            ctx.shadowBlur = 4;
          } else {
            ctx.fillStyle = `rgba(30, 41, 59, ${finalOpacity})`;
            ctx.shadowBlur = 0;
          }
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelAnimationFrame(animId);
    };
  }, [mounted, theme]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />
    </div>
  );
}
