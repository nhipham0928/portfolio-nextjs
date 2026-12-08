'use client';

import type { ReactNode } from 'react';
import { SiteProvider } from '@/context/SiteContext';
import CelestialCanvas from './CelestialCanvas';
import Navbar from './Navbar';

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SiteProvider>
      <div className="site-wrapper">
        <CelestialCanvas />
        <Navbar />
        <main className="container">{children}</main>
      </div>
    </SiteProvider>
  );
}