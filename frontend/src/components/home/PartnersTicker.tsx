'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Partner } from '@/types';
import { useSite } from '@/context/SiteContext';

interface Props {
  partners: Partner[];
}

export default function PartnersTicker({ partners }: Props) {
  if (!partners || partners.length === 0) return null;

  // Clone 3 sets to allow continuous infinite dragging in both left and right directions
  const list = [...partners, ...partners, ...partners];

  const scrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);
  const [isCursorDown, setIsCursorDown] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const animFrameRef = useRef<number | null>(null);

  // Initialize scroll position to the center clone
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      if (el && el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth / 3;
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [partners]);

  // Seamless wrap function to keep scroll loop infinite
  const checkWrap = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const third = el.scrollWidth / 3;
    if (third <= 0) return;

    if (el.scrollLeft >= third * 2) {
      el.scrollLeft -= third;
    } else if (el.scrollLeft <= 20) {
      el.scrollLeft += third;
    }
  }, []);

  // Continuous smooth auto-glide when idle
  useEffect(() => {
    const speed = 0.75; // Calm, elegant speed

    const loop = () => {
      const el = scrollRef.current;
      if (el && !isHovered && !isDraggingRef.current) {
        el.scrollLeft += speed;
        checkWrap();
      }
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isHovered, checkWrap]);

  // Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
    setIsCursorDown(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.35;
    if (Math.abs(walk) > 5) {
      hasMovedRef.current = true;
    }
    el.scrollLeft = scrollLeftRef.current - walk;
    checkWrap();
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
    setIsCursorDown(false);
    setTimeout(() => {
      hasMovedRef.current = false;
    }, 60);
  };

  const handleMouseLeave = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsCursorDown(false);
      setTimeout(() => {
        hasMovedRef.current = false;
      }, 60);
    }
    setIsHovered(false);
  };

  // Touch Swipe Handlers for mobile & touchscreens
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.touches[0].pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
    setIsHovered(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    const x = e.touches[0].pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.35;
    if (Math.abs(walk) > 5) {
      hasMovedRef.current = true;
    }
    el.scrollLeft = scrollLeftRef.current - walk;
    checkWrap();
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
    setTimeout(() => {
      hasMovedRef.current = false;
      setIsHovered(false);
    }, 60);
  };

  // Handle card click
  const handleCardClick = (e: React.MouseEvent, website?: string) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (website) {
      window.open(website, '_blank', 'noopener,noreferrer');
    }
  };

  const { t } = useSite();

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-14 sm:py-16 bg-transparent text-gray-900 dark:text-white relative overflow-hidden select-none transition-colors duration-300"
    >
      {/* Reflets de lumière ambiants doux et clairs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#00ACC5]/5 dark:bg-[#00ACC5]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-sky-100/40 dark:bg-[#1B3C67]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Header épuré avec titre agrandi et sans puce */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 relative z-20">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.partners.title}
          </h2>
        </div>

        <div className="text-xs sm:text-sm font-semibold text-[#00ACC5] uppercase tracking-wider">
          {t.partners.badge}
        </div>
      </div>

      {/* Zone du carrousel interactif sans flèches */}
      <div 
        className="relative w-full overflow-hidden group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        {/* Masques de dégradé élégants sur les bords latéraux */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white/60 dark:from-[#06080F]/60 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white/60 dark:from-[#06080F]/60 to-transparent z-10 pointer-events-none" />

        {/* Conteneur défilable et glissable librement à la souris */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`flex items-center gap-6 sm:gap-10 py-4 px-6 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            isCursorDown ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {list.map((p, idx) => {
            const hasLink = Boolean(p.website);

            return (
              <div
                key={`${p.id}-${idx}`}
                onClick={(e) => handleCardClick(e, p.website)}
                role={hasLink ? 'button' : undefined}
                tabIndex={hasLink ? 0 : undefined}
                className="relative flex flex-col items-center justify-center shrink-0 h-22 sm:h-24 px-6 sm:px-8 py-3 rounded-2xl bg-white dark:bg-[#0B111E] hover:bg-slate-50/90 dark:hover:bg-[#121A2D] border border-slate-200/90 dark:border-white/10 hover:border-[#00ACC5] dark:hover:border-[#00ACC5] transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_25px_rgba(0,172,197,0.15)] hover:-translate-y-1 group/item select-none"
              >
                {/* Logo officiel authentique sans aucun fond blanc en Dark Mode */}
                <div className="relative h-14 sm:h-16 w-44 sm:w-52 flex items-center justify-center transition-all duration-300 pointer-events-none rounded-xl">
                  <Image
                    src={p.logo_url}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 176px, 208px"
                    className="object-contain p-1 transition-all duration-300 dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.22)] dark:brightness-105"
                    draggable={false}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
