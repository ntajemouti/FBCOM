'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProjectsSection from '@/components/home/ProjectsSection';
import { useSite } from '@/context/SiteContext';

export default function RealisationsPage() {
  const { lang, theme } = useSite();

  return (
    <div className="min-h-screen bg-transparent text-gray-900 dark:text-white flex flex-col transition-colors duration-300">
      <Navbar />
      <div className="pt-24 flex-1">
        <ProjectsSection />
        <ThreeCameraViewer />
      </div>
      <Footer />
    </div>
  );
}
