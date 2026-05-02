'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { BookMarked, Code2, Compass } from 'lucide-react';

export default function IndexPage() {
  const router = useRouter();

  const handleNavigate = (path: string) => {
    router.push(path);
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-full">
      {/* Left Page (Blank inside cover) */}
      <div className="flex-1 p-8 md:p-12 md:pr-16 md:border-r border-black/80 relative bg-gradient-to-l from-black/40 to-transparent flex flex-col justify-center items-center opacity-30 pointer-events-none">
      </div>

      {/* Right Page (Index Content) */}
      <div className="flex-1 p-8 md:p-12 md:pl-16 relative overflow-y-auto flex flex-col justify-center bg-gradient-to-r from-black/40 to-transparent">
        <h2 className="text-4xl font-cinzel text-gray-100 mb-12 uppercase tracking-widest border-b border-gray-600 pb-6 inline-block">
          Index
        </h2>
        
        <div className="flex flex-col gap-6 w-full max-w-sm">
          <button 
            onClick={() => handleNavigate('/about')}
            className="flex items-center gap-6 p-6 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <BookMarked className="text-gray-400 group-hover:text-gray-200 transition-colors w-8 h-8 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-cinzel text-gray-200 uppercase tracking-wider mb-1">About Myself</h3>
              <p className="text-gray-400 text-sm tracking-wider">The Biography</p>
            </div>
          </button>

          <button 
            onClick={() => handleNavigate('/projects')}
            className="flex items-center gap-6 p-6 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <Code2 className="text-gray-400 group-hover:text-gray-200 transition-colors w-8 h-8 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-cinzel text-gray-200 uppercase tracking-wider mb-1">Project Repo</h3>
              <p className="text-gray-400 text-sm tracking-wider">The Incantations</p>
            </div>
          </button>

          <button 
            onClick={() => handleNavigate('/quests')}
            className="flex items-center gap-6 p-6 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <Compass className="text-gray-400 group-hover:text-gray-200 transition-colors w-8 h-8 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-cinzel text-gray-200 uppercase tracking-wider mb-1">Side Quests</h3>
              <p className="text-gray-400 text-sm tracking-wider">Beyond the Screen</p>
            </div>
          </button>

          <div className="w-full h-px bg-gray-600 my-4"></div>

          <button 
            onClick={() => handleNavigate('/')}
            className="flex items-center justify-center gap-3 p-3 border border-gray-500 text-gray-200 hover:bg-gray-800/60 hover:text-white hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-300 rounded-sm w-full group"
          >
            <span className="text-sm tracking-widest uppercase">Close Grimoire</span>
          </button>
        </div>
      </div>
    </div>
  );
}
