'use client';

import React from 'react';

export default function MobilePage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col w-full h-full min-h-[85vh]">
      <div className="w-full h-full flex-1 border border-[#3d2b1f]/50 rounded-lg bg-[#2a0506] shadow-[0_0_30px_rgba(11,16,33,0.95)] p-4 relative overflow-y-auto flex flex-col">
        {/* Subtle page texture */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay z-0" 
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
        ></div>
        
        {/* Binding on the left for mobile */}
        <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-black/80 to-black/20 pointer-events-none z-20 border-r border-black/40 shadow-[inset_0_0_10px_rgba(0,0,0,0.8)]"></div>
        
        <div className="relative z-10 w-full flex-1 flex flex-col pl-4 pb-12 perspective-1000">
          {children}
        </div>
      </div>
    </div>
  );
}


