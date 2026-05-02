'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Music, Map, ArrowLeft, BookMarked, Code2 } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';

export default function QuestsPage() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const handleNavigate = (path: string) => {
    router.push(path);
  };

  return (
    <>
    <div className="flex flex-col md:flex-row w-full h-full">
      {/* Left Page (Navigation Hub) */}
      <div className="flex-1 p-8 md:p-12 md:pr-16 md:border-r border-black/80 relative bg-gradient-to-l from-black/40 to-transparent flex flex-col justify-center">
        <h2 className="text-3xl font-cinzel text-gray-100 mb-10 uppercase tracking-widest border-b border-gray-600 pb-4 inline-block">
          Navigation
        </h2>
        
        <div className="flex flex-col gap-6 w-full max-w-sm">
          <button 
            onClick={() => handleNavigate('/index-page')}
            className="flex items-center gap-4 p-4 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <ArrowLeft className="text-gray-400 group-hover:text-gray-200 transition-colors w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-cinzel text-gray-200 uppercase tracking-wider mb-1">Back to Index</h3>
            </div>
          </button>

          <button 
            onClick={() => handleNavigate('/about')}
            className="flex items-center gap-4 p-4 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <BookMarked className="text-gray-400 group-hover:text-gray-200 transition-colors w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-cinzel text-gray-200 uppercase tracking-wider mb-1">Go to About Myself</h3>
            </div>
          </button>

          <button 
            onClick={() => handleNavigate('/projects')}
            className="flex items-center gap-4 p-4 border border-gray-600 bg-black/20 hover:bg-gray-700 hover:border-gray-300 transition-all duration-300 rounded-sm text-left group"
          >
            <Code2 className="text-gray-400 group-hover:text-gray-200 transition-colors w-6 h-6 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-cinzel text-gray-200 uppercase tracking-wider mb-1">Go to Project Repo</h3>
            </div>
          </button>
        </div>
      </div>

      {/* Right Page (Content) */}
      <div className="flex-1 p-8 md:p-12 md:pl-16 relative overflow-y-auto bg-gradient-to-r from-black/40 to-transparent">
        <div className="max-w-4xl mx-auto space-y-24 pb-16">
          
          {/* Header */}
          <header className="border-b border-gray-600 pb-6 relative">
            <h1 className="text-4xl md:text-5xl font-cinzel text-gray-100 tracking-widest uppercase mb-3">
              Side Quests
            </h1>
            <p className="text-gray-400 uppercase tracking-widest text-sm flex items-center gap-4">
              <span className="w-8 h-px bg-gray-200/40"></span>
              Hobbies & Extracurriculars
              <span className="w-8 h-px bg-gray-200/40"></span>
            </p>
          </header>

          {/* Photography */}
          <section className="space-y-8 relative">
            <div className="flex items-center gap-4 mb-8 border-b border-gray-700 pb-4">
              <Camera className="text-gray-200 w-8 h-8" />
              <h2 className="text-3xl font-cinzel text-gray-200 tracking-widest uppercase">
                Photography
              </h2>
            </div>
            
            <p className="text-lg text-gray-300 font-crimson leading-loose max-w-2xl mb-8">
              Capturing the fleeting moments of light and shadow. A visual diary of the realms I have traversed, documented through a glass lens.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Image Grid items */}
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div 
                  key={item}
                  onClick={() => setSelectedImage(`/photos/${item}.jpg`)}
                  className="relative group aspect-square overflow-hidden border-2 border-gray-600 rounded-sm bg-grim-dark/80 hover:border-gray-300 hover:shadow-anti-magic transition-all duration-500 shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                >
                  {/* Weathered overlay */}
                  <div className="absolute inset-0 bg-gray-700 mix-blend-overlay z-10 pointer-events-none opacity-50 group-hover:opacity-0 transition-opacity duration-500"></div>
                  
                  {/* Placeholder text (visible if image is missing) */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-cinzel text-sm tracking-widest uppercase z-0 border border-gray-700 m-2 border-dashed">
                    Plate {item}
                  </div>
                  
                  <Image
                    src={`/photos/${item}.jpg`}
                    alt="Visual Archive Entry"
                    fill
                    className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale-[40%] group-hover:grayscale-0 relative z-20"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>

            {/* Instagram Link */}
            <div className="flex justify-center mt-8 pb-8">
              <a 
                href="https://www.instagram.com/__tuwurjo__/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 border border-gray-600 hover:border-gray-300 text-gray-200 hover:text-white transition-all font-cinzel tracking-widest text-sm uppercase"
              >
                <FaInstagram className="w-5 h-5" />
                See more of my photography
              </a>
            </div>
          </section>

          {/* Playing Guitar */}
          <section className="space-y-8 relative">
            <div className="flex items-center gap-4 mb-8 border-b border-gray-700 pb-4">
              <Music className="text-gray-200 w-8 h-8" />
              <h2 className="text-3xl font-cinzel text-gray-200 tracking-widest uppercase">
                Playing Guitar
              </h2>
            </div>
            
            <div className="space-y-8 text-lg md:text-xl text-gray-200 leading-loose font-crimson pl-0 md:pl-12 border-l-0 md:border-l border-gray-600 relative">
              <div className="absolute -left-12 -top-4 text-gray-700 text-9xl font-cinzel leading-none hidden md:block select-none pointer-events-none">
                &quot;
              </div>
              <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-gray-200">
                My foundation in music was forged in the raw, thunderous resonance of Rock &apos;n&apos; Roll. To me, music is a powerful catalyst—it must inspire, liberate, and deliver an adrenaline rush, yet possess the power to ground and calm the mind when needed. It is a medium that embodies deep respect, but never shies away from fierce, rebellious resistance when the world demands it. Music is the universal incantation that speaks for the solitary individual and the collective alike.
              </p>
            </div>
          </section>

          {/* Travelling */}
          <section className="space-y-8 relative">
            <div className="flex items-center gap-4 mb-8 border-b border-gray-700 pb-4">
              <Map className="text-gray-200 w-8 h-8" />
              <h2 className="text-3xl font-cinzel text-gray-200 tracking-widest uppercase">
                Travelling
              </h2>
            </div>
            
            <div className="space-y-8 text-lg md:text-xl text-gray-200 leading-loose font-crimson">
              <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-gray-200">
                My ultimate quest beyond the screen is to traverse every city and realm across the globe. I am driven to witness the world in its absolute entirety—from its most breathtaking zeniths to its grimmest depths. I travel to absorb the raw truth of human existence, ensuring that when my final chapter closes, it does so without a single regret.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>

    {/* Lightbox Modal */}
    {mounted && createPortal(
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 cursor-zoom-out"
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Expanded view"
              className="max-w-full max-h-[90vh] object-contain rounded-md border border-gray-600 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            />
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    )}
    </>
  );
}

