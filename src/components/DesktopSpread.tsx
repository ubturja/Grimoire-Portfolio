import React from 'react';

export default function DesktopSpread({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-6xl mx-auto h-[80vh] min-h-[600px] border border-[#3d2b1f]/50 rounded-lg overflow-hidden bg-[#2a0506] relative shadow-[0_0_40px_rgba(11,16,33,0.95)]">
      {/* Noise Texture Overlay for Rusty Paper Feel */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay z-0" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      {/* Book Center Binding */}
      <div className="absolute top-0 bottom-0 left-1/2 w-16 -ml-8 bg-gradient-to-r from-black/60 via-black/90 to-black/60 pointer-events-none z-20 shadow-[inset_0_0_20px_rgba(0,0,0,1)]"></div>
      
      {/* Book Binding Stitching Details */}
      <div className="absolute top-1/4 bottom-1/4 left-1/2 w-8 -ml-4 flex flex-col justify-between items-center z-30 pointer-events-none py-10">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-full h-1 bg-rust/20 shadow-sm"></div>
        ))}
      </div>
      
      {/* The Dynamic Content Area */}
      <div className="relative w-full h-full z-10 flex">
        {children}
      </div>
    </div>
  );
}

