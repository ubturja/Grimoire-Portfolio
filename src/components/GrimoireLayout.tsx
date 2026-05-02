'use client';

import React from 'react';
import DesktopSpread from './DesktopSpread';
import MobilePage from './MobilePage';

export default function GrimoireLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4 lg:p-8">
      {/* Desktop View */}
      <div className="hidden md:block w-full max-w-6xl">
        <DesktopSpread>{children}</DesktopSpread>
      </div>
      
      {/* Mobile View */}
      <div className="block md:hidden w-full max-w-md mx-auto">
        <MobilePage>{children}</MobilePage>
      </div>
    </div>
  );
}


